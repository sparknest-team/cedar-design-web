import {
  createMapContext,
  createEventBridge,
  fetchRequestAdapter,
  PoiInfo,
  type EventSubscription,
  type GeocoderOptions,
  type IGeocoder,
  type ILngLat,
  type IMap,
  type ISearchService,
  type MapContext,
  type RequestAdapter,
} from "@nexivo/map-core";
import {
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  onMounted,
  onUnmounted,
  provide,
  ref,
  toRaw,
  useAttrs,
  useSlots,
  watch,
} from "vue";
import { IconEdit, IconSearch } from "@cedarjs/icons-vue";
import Input from "../input";
import { useI18n } from "../locale";
import Popconfirm from "../popconfirm";
import Loading from "../loading";
import Textarea from "../textarea";
import { useSuggest } from "../utils/suggest";
import {
  dataToScope,
  realTransformAlias,
  setValueWithAlias,
} from "../utils/useSetValueWithAlias";
import { mapProps, type PoiKeys } from "./props";
import { getMapInitData, useFetchGeocoder } from "./utils";
import { useFetch } from "../_utils/use-fetch";
import { createNamespace } from "../_utils/global-config";
import {
  mapKey as mapInstanceKey,
  mapContextKey,
  mapStatusKey,
  mapEventBridgeKey,
  lngLatFactoryKey,
  type MapStatus,
} from "./protocol";
import type { MapEventBridge } from "@nexivo/map-core";

const { name } = createNamespace("map");

export default defineComponent({
  name,

  props: mapProps,

  emits: [
    "change",
    "init",
    "loading:address",
    "loaded:address",
    "update:modelValue",
    // v2 事件（引擎透传）
    "click",
    "moveend",
    "zoomend",
    "status-change",
  ],

  setup(props, { emit }) {
    const { t } = useI18n();
    const attrs = useAttrs();
    const slots = useSlots();
    const instance = getCurrentInstance();

    // ---- v2 协议注入：状态 + 引擎实例 + 事件桥 + 坐标工厂 ----
    const mapStatus = ref<MapStatus>({ phase: "loading" });
    const mapInstanceRef = ref<IMap | undefined>();
    const mapContextRef = ref<MapContext | undefined>();
    const eventBridgeRef = ref<MapEventBridge | undefined>();
    const lngLatFactoryRef = ref<(lng: number, lat: number) => ILngLat>(() => {
      throw new Error("[cedar-map] engine not ready");
    });
    provide(mapStatusKey, mapStatus);
    provide(mapInstanceKey, mapInstanceRef);
    provide(mapContextKey, mapContextRef);
    provide(mapEventBridgeKey, eventBridgeRef);
    provide(lngLatFactoryKey, (lng: number, lat: number) => lngLatFactoryRef.value(lng, lat));

    // 引擎事件转发订阅（onUnmounted 统一清理）
    const engineSubs: EventSubscription[] = [];
    const forwardEngineEvent = (engineEvent: string, emitName: string) => {
      const sub = eventBridgeRef.value?.subscribe(engineEvent, (payload: any) => {
        emit(emitName as any, payload);
      });
      if (sub) engineSubs.push(sub);
    };

    const updateMapStatus = (next: MapStatus) => {
      mapStatus.value = next;
      emit("status-change", next);
    };

    const isUsingVModel = computed(() => {
      // 判断是否传入了 `modelValue` prop 并且有 `update:modelValue` 事件监听器
      return Boolean(
        instance?.vnode.props && instance.vnode.props["onUpdate:modelValue"],
      );
    });
    const valueKeyAlias = ((): {
      [key in PoiKeys]: string;
    } => {
      const defaultValueMap = {
        longitude: "longitude",
        latitude: "latitude",
        address: "address",
        name: "name",
        adcode: "adcode",
        countryCode: "countryCode",
        city: "city",
        country: "country",
        province: "province",
      };
      return { ...defaultValueMap, ...props.valueKeyAlias };
    })();
    const valueKeyScope = (() => {
      return [...props.valueKeyScope];
    })();
    const show = ref(false);
    const isInited = ref<boolean>(false);
    const searchVal = ref("");

    const searchRes = ref<{ list: PoiInfo[] }>({ list: [] });
    const value_ = ref<any>({});
    const value = ref<any>(props.modelValue);
    const valueModel_ = ref<any>({});
    const isMapInit = ref<boolean>(false);
    const isUpdating = ref(false);
    const isLoading = ref(false);
    let ctx: MapContext | undefined;
    const map = ref<IMap>();
    let service: ISearchService | undefined;
    const id = ref();
    // ---- 生命周期与竞态控制 ----
    let isUnmounted = false;
    let isInitializing = false;
    // 引擎加载失败后不再自动重试（避免每次 modelValue 变化都触发一次完整的 loader 超时）
    let engineLoadFailed = false;
    let updatingTimer: ReturnType<typeof setTimeout> | undefined;
    let searchDebounceTimer: ReturnType<typeof setTimeout> | undefined;
    // 逆地理请求序号：快速连续 moveend 时丢弃过期响应
    let geocodeSeq = 0;
    const markUpdating = (ms: number) => {
      if (updatingTimer) clearTimeout(updatingTimer);
      updatingTimer = setTimeout(() => {
        isUpdating.value = false;
      }, ms);
    };
    // 引擎就绪后的坐标构造入口（引擎不可用时抛错而非隐式崩溃）
    const lngLat = (lng: number, lat: number): ILngLat => {
      if (!ctx) {
        throw new Error("[cedar-map] map engine is not available");
      }
      return new ctx.LngLat(lng, lat);
    };

    function init() {
      value_.value = {};
      value_.value = dataToScope({
        origin: props.modelValue,
        scope: valueKeyScope,
        alias: valueKeyAlias,
      });
      valueModel_.value = {};
      valueModel_.value = dataToScope({
        origin: props.modelValue,
        scope: valueKeyScope,
        alias: valueKeyAlias,
      });
      if (props.isInternational) {
        value_.value[valueKeyAlias.latitude] =
          value_.value[valueKeyAlias.latitude] ??
          props.defaultValue?.[valueKeyAlias.latitude] ??
          -33.8688;
        value_.value[valueKeyAlias.longitude] =
          value_.value[valueKeyAlias.longitude] ??
          props.defaultValue?.[valueKeyAlias.longitude] ??
          151.2195;
      } else {
        value_.value[valueKeyAlias.latitude] =
          value_.value[valueKeyAlias.latitude] ??
          props.defaultValue?.[valueKeyAlias.latitude] ??
          39.984104;
        value_.value[valueKeyAlias.longitude] =
          value_.value[valueKeyAlias.longitude] ??
          props.defaultValue?.[valueKeyAlias.longitude] ??
          116.307503;
      }
    }
    const { fetch } = useFetch(props.fetch);

    const { fetchGeocoder } = useFetchGeocoder({
      mapType: props.mapType,
      basePath: props.basePath,
      fetch,
      geocoderHandler: props.geocoderHandler,
    });
    // Cedar 侧请求层（axios 风格 get/post）包装为引擎的 RequestAdapter
    const requestAdapter: RequestAdapter = props.fetch
      ? {
          get: async (url, options) => {
            const res = await props.fetch!.get(url, {
              params: options?.params,
            });
            return (res as any)?.data ?? res;
          },
          post: async (url, options) => {
            const res = await props.fetch!.post(url, options?.params as any);
            return (res as any)?.data ?? res;
          },
        }
      : fetchRequestAdapter;

    // 逆地理策略映射：handler（外部接管）> endpoint（geocoder-url 代理）> 默认 GIS 代理
    function buildGeocoderOptions(): GeocoderOptions {
      if (props.geocoderHandler) {
        return {
          handler: (lng: number, lat: number) =>
            Promise.resolve(props.geocoderHandler!(lng, lat)),
        };
      }
      if (props.geocoderUrl) {
        return { endpoint: props.geocoderUrl };
      }
      return {
        handler: (lng: number, lat: number) =>
          fetchGeocoder(String(lat), String(lng)) as unknown as Promise<Partial<IGeocoder>>,
      };
    }

    let suggestSearch: (params: {
      keywords: string;
      location?: string;
    }) => Promise<any[]> = async () => [];
    if (props.enableGisSearch) {
      suggestSearch = useSuggest(fetch, props.basePath).suggestSearch;
    }
    init();

    function updateModelValue() {
      const data = dataToScope({
        origin: value_.value,
        scope: valueKeyScope,
        alias: valueKeyAlias,
      });
      if (isUsingVModel.value) {
        if (typeof props.modelValue === "undefined") {
          // 外部未传初始对象：走标准 emit 通道
          emit("update:modelValue", data);
        } else {
          // 保持既有「直接改写外部对象引用」的策略以保留外部类型；
          // 关键修复：外部对象引用可能已被父组件替换，改写前先同步到最新引用，
          // 否则首次 emit 之后的更新会写进过期对象、外部从此收不到值。
          if (value.value !== props.modelValue) {
            value.value = props.modelValue;
          }
          setValueWithAlias({
            target: value,
            origin: value_.value,
            scope: valueKeyScope,
            alias: valueKeyAlias,
          });
        }
      }
      emit("change", data, toRaw(value_.value));
    }

    // moveend：拖动结束后的逆地理（请求序号守卫 + 异常兜底，保证 loading 与事件终态一定复位）
    const onMoveEnd = async () => {
      if (isUpdating.value || isUnmounted || !map.value || !service) {
        return;
      }
      const center = map.value.getCenter();
      const lng = center?.getLng();
      const lat = center?.getLat();
      if (
        typeof lng !== "number" ||
        typeof lat !== "number" ||
        (value_.value?.[valueKeyAlias.longitude] === lng &&
          value_.value?.[valueKeyAlias.latitude] === lat)
      ) {
        return;
      }
      const seq = ++geocodeSeq;
      isLoading.value = true;
      emit("loading:address");
      try {
        const data = await geocodeLatLng(lngLat(lng, lat));
        if (isUnmounted || seq !== geocodeSeq) {
          return;
        }
        value_.value = data;
        updateModelValue();
      } catch (error) {
        console.warn("[cedar-map] reverse geocode failed:", error);
      } finally {
        if (seq === geocodeSeq) {
          isLoading.value = false;
          emit("loaded:address");
        }
      }
    };

    const initMap = async () => {
      if (isInitializing || isMapInit.value || engineLoadFailed || isUnmounted) {
        return;
      }
      isInitializing = true;
      const startTime = Date.now();
      updateMapStatus({ phase: "loading" });
      // v2 优先：vendor 单枚举 > isInternational + mapType（旧路径）
      const vendor: "amap" | "qqmap" | "google" =
        (props.vendor as any) ??
        (props.isInternational
          ? "google"
          : props.mapType === "amaps"
            ? "amap"
            : "qqmap");
      // 以解析后的 vendor 为准获取对应厂商的 key（而非 props.mapType，
      // 因为新 API 只传 vendor 不传 mapType，默认 mapType='qqmaps' 会拿错 key）
      const legacy = getMapInitData(
        vendor === "amap" ? "amaps" : vendor === "qqmap" ? "qqmaps" : vendor,
        props.basePath,
      );
      let context: MapContext;
      try {
        context = await createMapContext({
          vendor,
          key: props.mapKey ?? legacy.key,
          securityJsCode: props.securityJsCode,
          request: requestAdapter,
          loader: { timeoutMs: 8000 },
        });
      } catch (error) {
        // 引擎不可用时降级为静态外壳（搜索框 + POI 卡片），不阻塞宿主渲染；
        // 标记失败避免后续每次 modelValue 变化都重试一轮完整的 loader 超时
        console.warn("[cedar-map] map engine unavailable:", error);
        engineLoadFailed = true;
        isInited.value = true;
        updateMapStatus({ phase: "error", error: error as Error });
        return;
      } finally {
        isInitializing = false;
      }
      if (isUnmounted) {
        return;
      }
      ctx = context;
      if (props.modelValue?.[valueKeyAlias.address]) {
        value_.value[valueKeyAlias.address] =
          props.modelValue[valueKeyAlias.address];
      }
      map.value = new context.Map({
        zoom: 15,
        center: lngLat(
          value_.value?.[valueKeyAlias.longitude],
          value_.value?.[valueKeyAlias.latitude],
        ),
        container: id.value,
        panControl: false,
        zoomEnable: true,
        zoomControlPosition: "RB",
      });

      // ---- v2：填充协议注入值 ----
      mapInstanceRef.value = map.value;
      mapContextRef.value = context;
      lngLatFactoryRef.value = (lng: number, lat: number) => new context.LngLat(lng, lat);
      eventBridgeRef.value = createEventBridge(map.value);
      // 引擎事件转发（click/moveend/zoomend）
      forwardEngineEvent("click", "click");
      forwardEngineEvent("moveend", "moveend");
      forwardEngineEvent("zoomend", "zoomend");
      updateMapStatus({ phase: "ready", duration: Date.now() - startTime });

      service = context.createSearchService({
        map: map.value,
        request: requestAdapter,
        geocoder: buildGeocoderOptions(),
        complete: (results: any, status: any) => {
          results.list = results.list.map((item) => ({
            label: item.address,
            value: item.name || item.address,
            ...item,
          })) as PoiInfo[];
          if (status === "success") {
            searchRes.value.list = [];
            searchRes.value = results;
          } else {
            searchRes.value.list = [];
          }
          isInited.value = true;
          show.value = true;
        },
      });

      map.value.on("moveend", onMoveEnd, null);

      if (
        map.value &&
        (!value_.value?.[valueKeyAlias.latitude] ||
          !value_.value?.[valueKeyAlias.longitude])
      ) {
        try {
          const center = map.value.getCenter();
          const data = await geocodeLatLng(
            lngLat(center.getLng(), center.getLat()),
          );
          if (
            !isUnmounted &&
            (!value_.value?.[valueKeyAlias.latitude] ||
              !value_.value?.[valueKeyAlias.longitude])
          ) {
            value_.value = data;
            updateModelValue();
          }
        } catch (error) {
          console.warn("[cedar-map] initial reverse geocode failed:", error);
        }
      }
      // 仅当 scope 内存在缺失字段时才反查补全，避免每次挂载都发一次无意义的逆地理请求
      await fillMissingFields(false);
      isMapInit.value = true;
      emit("init", toRaw(value_.value), toRaw(value_.value));
    };

    /**
     * 反查补全 value_ 中缺失的 scope 字段（仅填 undefined，不覆盖已有值）。
     * 使用场景：初始化 fixup、外部仅提供坐标的 modelValue 变更——
     * 后者因 setCenter 的 moveend 被抑制 + 坐标未变守卫，永远不会走拖动逆地理链路。
     */
    async function fillMissingFields(emitChange: boolean) {
      if (
        !service ||
        typeof value_.value?.[valueKeyAlias.longitude] !== "number" ||
        typeof value_.value?.[valueKeyAlias.latitude] !== "number"
      ) {
        return;
      }
      const missing = valueKeyScope.some(
        (key) =>
          key !== "longitude" &&
          key !== "latitude" &&
          typeof value_.value?.[valueKeyAlias[key]] === "undefined",
      );
      if (!missing) {
        return;
      }
      const seq = ++geocodeSeq;
      try {
        // 返回的对象数据是完整的 data，会自动补全其他值；
        // 经纬度保持原始值（GIS 返回的坐标存在偏差）
        const res = await service.geocoder(
          value_.value[valueKeyAlias.longitude],
          value_.value[valueKeyAlias.latitude],
        );
        if (isUnmounted || seq !== geocodeSeq) {
          return;
        }
        const data = realTransformAlias(res, valueKeyAlias);
        Object.keys(data).forEach((key) => {
          if (
            typeof data[key] !== "undefined" &&
            typeof value_.value[key] === "undefined"
          ) {
            value_.value[key] = data[key];
          }
        });
        if (emitChange) {
          updateModelValue();
        }
      } catch (error) {
        console.warn("[cedar-map] geocode fixup failed:", error);
      }
    }

    // 外部 modelValue 联动：在 setup 同步段注册（随组件卸载自动停止，不再泄漏），
    // 内部按引擎状态决定重新初始化还是仅平移地图
    watch(
      () => props.modelValue,
      (v) => {
        let isChanged = false;
        let isLocationChanged = false;
        // modelValue 是对象且会被原地改写，Vue 的新旧值引用相同，需自行备份对比
        if (
          v?.[valueKeyAlias.longitude] !==
            valueModel_.value?.[valueKeyAlias.longitude] &&
          v?.[valueKeyAlias.latitude] !==
            valueModel_.value?.[valueKeyAlias.latitude]
        ) {
          isLocationChanged = true;
        }
        // 只判断 scope 内值的变化
        valueKeyScope.forEach((key) => {
          if (
            v?.[valueKeyAlias[key]] !==
            valueModel_.value?.[valueKeyAlias[key]]
          ) {
            valueModel_.value[valueKeyAlias[key]] = v?.[valueKeyAlias[key]];
            isChanged = true;
          }
        });
        if (!isChanged) {
          return;
        }
        init();
        if (!isMapInit.value) {
          initMap();
          return;
        }
        if (isUpdating.value) {
          return;
        }
        if (isLocationChanged) {
          isUpdating.value = true;
          map.value?.setCenter(
            lngLat(
              value_.value[valueKeyAlias.longitude],
              value_.value[valueKeyAlias.latitude],
            ),
          );
          markUpdating(300);
          // 外部只给了坐标（无名称/地址）：setCenter 的 moveend 被 isUpdating 抑制、
          // 平移结束后又命中"坐标未变"守卫，拖动链路不会补全字段——这里显式反查
          fillMissingFields(true);
        }
      },
      { deep: true },
    );

    async function geocodeLatLng(latlng: ILngLat) {
      if (!service) {
        throw new Error("[cedar-map] map engine is not available");
      }
      const res = await service.geocoder(latlng.getLng(), latlng.getLat());
      const data = realTransformAlias(res, valueKeyAlias);
      if (data) {
        data[valueKeyAlias.longitude] = latlng.getLng();
        data[valueKeyAlias.latitude] = latlng.getLat();
      }
      return data;
    }

    const searchByLatLng = async (lng: number, lat: number) => {
      const latlng = lngLat(lng, lat);
      const res = await service!.geocoder(latlng.getLng(), latlng.getLat());
      value_.value = realTransformAlias(res, valueKeyAlias);
      // 经纬度必须用原始的，不能用gis返回的，否则有点地区会有偏差。
      if (value_.value) {
        value_.value[valueKeyAlias.longitude] = latlng.getLng();
        value_.value[valueKeyAlias.latitude] = latlng.getLat();
      }
      const p = new PoiInfo();
      Object.keys(res).forEach((key) => {
        p[key] = (res as any)[key];
      });
      searchRes.value.list = [p];
      updateModelValue();
    };

    // 统一的经纬度文本识别：支持负数（海外西经/南纬），格式 "lng,lat"
    const LNG_LAT_RE = /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/;

    const doSearch = async (value: string) => {
      const match = LNG_LAT_RE.exec(value);
      if (match) {
        // match[1] 是经度，match[2] 是纬度
        await searchByLatLng(Number(match[1]), Number(match[2]));
        return;
      }
      if (!props.isInternational && props.enableGisSearch) {
        // 国内环境且开启了 gis 推荐搜索
        const params: { keywords: string; city?: string; location?: string } =
          {
            keywords: value,
          };
        if (
          typeof value_.value?.[valueKeyAlias.latitude] === "number" &&
          typeof value_.value?.[valueKeyAlias.longitude] === "number"
        ) {
          // 如果长度过长，要裁减
          params.location =
            value_.value[valueKeyAlias.longitude].toFixed(6) +
            "," +
            value_.value[valueKeyAlias.latitude].toFixed(6);
        }
        searchRes.value.list = (await suggestSearch(
          params,
        )) as unknown as PoiInfo[];
        isInited.value = true;
        show.value = true;
      } else if (service) {
        // 海外环境走厂商搜索（引擎内部自带防抖）
        service.search(value);
      }
    };

    const handleSearch = (value: string) => {
      if (!value || isUnmounted) {
        return;
      }
      // 组件层防抖：引擎搜索路径自带 200ms 防抖，但 gis suggest 与坐标直查路径没有
      if (searchDebounceTimer) {
        clearTimeout(searchDebounceTimer);
      }
      searchDebounceTimer = setTimeout(() => {
        searchDebounceTimer = undefined;
        if (isUnmounted) {
          return;
        }
        doSearch(value).catch((error) => {
          console.warn("[cedar-map] search failed:", error);
        });
      }, 300);
    };

    async function getAddr(item: PoiInfo) {
      if (!service || !ctx) {
        return;
      }
      isUpdating.value = true;
      show.value = false;
      try {
        if (item?.updatePlaceDetail) {
          await item.updatePlaceDetail();
        }
        value_.value = realTransformAlias(item, valueKeyAlias);
        // 无有效坐标的结果（如城市名建议项）无法定位，直接终止
        if (
          typeof value_.value?.[valueKeyAlias.longitude] !== "number" ||
          typeof value_.value?.[valueKeyAlias.latitude] !== "number"
        ) {
          updateModelValue();
          return;
        }
        const res = await service.geocoder(
          value_.value[valueKeyAlias.longitude],
          value_.value[valueKeyAlias.latitude],
        );
        setValueWithAlias({
          target: value_,
          origin: realTransformAlias(res, valueKeyAlias),
          scope: valueKeyScope,
          exclude: ["address", "name", "longitude", "latitude"],
          alias: valueKeyAlias,
        });
        updateModelValue();
        map.value?.setCenter(
          lngLat(
            value_.value[valueKeyAlias.longitude],
            value_.value[valueKeyAlias.latitude],
          ),
        );
      } catch (error) {
        console.warn("[cedar-map] select poi failed:", error);
        updateModelValue();
      } finally {
        // setCenter 平移动画期间抑制 moveend 逆地理，避免覆盖刚选定的 POI
        markUpdating(500);
      }
    }

    const getCurrentPositionOnce = (
      timeoutMs: number,
    ): Promise<{ latitude: number; readonly longitude: number }> => {
      return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error("geolocation is not supported"));
          return
        }
        navigator.geolocation.getCurrentPosition(
          (position) => {
            if (position && position.coords) {
              resolve(position.coords)
            } else {
              reject(new Error("empty geolocation result"))
            }
          },
          (error) => reject(new Error(error?.message || "geolocation failed")),
          { timeout: timeoutMs, maximumAge: 30_000 },
        )
      })
    }

    /**
     * 获取当前位置（自动重试）。
     * macOS 的 kCLErrorLocationUnknown 经常是瞬态的（WiFi 三角定位初始化中），
     * 重试一次通常即可成功；浏览器控制台的 CoreLocation 日志是 WebKit 内部打的，无法从 JS 侧拦截。
     */
    const getCurrentLocation = async (): Promise<{
      latitude: number
      readonly longitude: number
    }> => {
      const MAX_RETRIES = 2
      const BASE_TIMEOUT = 6000
      let lastError: Error | undefined
      for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        try {
          return await getCurrentPositionOnce(
            BASE_TIMEOUT + attempt * 2000,
          )
        } catch (error) {
          lastError = error as Error
          // 仅对「位置未知」类瞬态错误重试；权限拒绝等终态错误直接抛出
          const msg = lastError.message || ""
          const isTransient = /location.*unknown|position.*unavailable|timeout/i.test(
            msg,
          )
          if (!isTransient || attempt === MAX_RETRIES) {
            throw lastError
          }
          // 等待 500ms 后重试
          await new Promise((r) => setTimeout(r, 500))
        }
      }
      throw lastError ?? new Error("geolocation failed")
    }

    const isLocating = ref(false);
    const locateFailed = ref(false);
    let locateFailedTimer: ReturnType<typeof setTimeout> | undefined;

    const locateMe = async () => {
      if (isLocating.value) {
        return;
      }
      locateFailed.value = false;
      isLocating.value = true;
      try {
        const coords = await getCurrentLocation();
        if (!isUnmounted && map.value && ctx) {
          // 值更新依赖随后触发的 moveend 逆地理链路
          map.value.setCenter(lngLat(coords.longitude, coords.latitude));
        }
      } catch (error) {
        // kCLErrorLocationUnknown / 权限拒绝等：按钮红闪提示而非静默
        console.warn("[cedar-map] locate failed:", error);
        locateFailed.value = true;
        if (locateFailedTimer) clearTimeout(locateFailedTimer);
        locateFailedTimer = setTimeout(() => {
          locateFailed.value = false;
        }, 2000);
      } finally {
        isLocating.value = false;
      }
    };

    const newAddress = ref("");

    onMounted(async () => {
      await initMap();
    });

    onUnmounted(() => {
      isUnmounted = true;
      if (updatingTimer) clearTimeout(updatingTimer);
      if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
      // v2：清理事件桥的引擎事件转发订阅
      engineSubs.forEach((sub) => {
        try {
          sub.unsubscribe();
        } catch {
          // ignore
        }
      });
      engineSubs.length = 0;
      try {
        (map.value as any)?.off?.("moveend", onMoveEnd, null);
      } catch {
        // 厂商实现差异兜底
      }
      try {
        eventBridgeRef.value?.destroy();
      } catch {
        // ignore
      }
      try {
        (service as any)?.destroy?.();
      } catch {
        // ignore
      }
      try {
        (map.value as any)?.destroy?.();
      } catch {
        // ignore
      }
      map.value = undefined;
      service = undefined;
      ctx = undefined;
      mapInstanceRef.value = undefined;
      mapContextRef.value = undefined;
      eventBridgeRef.value = undefined;
      updateMapStatus({ phase: "error", error: new Error("unmounted") });
    });

    return () => {
      // v2：error 插槽（引擎加载失败时的自定义降级 UI）
      const errorSlot = slots.error?.({ status: mapStatus.value });
      if (mapStatus.value.phase === "error" && errorSlot) {
        return (
          <>
            {props.showMapTips ? (
              <div class="map-tips">{t("map.dragAndSelectTips")}</div>
            ) : (
              ""
            )}
            {errorSlot}
          </>
        );
      }
      return (
        <>
          {props.showMapTips ? (
            <div class="map-tips">{t("map.dragAndSelectTips")}</div>
          ) : (
            ""
          )}
          <div class="map-wrapper">
          <div class="map-search">
            <Input
              class="map-search-input"
              modelValue={searchVal.value}
              onUpdate:modelValue={(v: string) => {
                searchVal.value = v;
                handleSearch(v);
              }}
              onFocus={() => (show.value = true)}
              placeholder={t("map.searchPlaceholder")}
              v-slots={{
                prefix: () => h(IconSearch),
              }}
            ></Input>
            {searchRes.value.list.length ? (
              <div
                class="map-search-box"
                style={{ display: show.value ? "block" : "none" }}
              >
                {searchRes.value.list.map((item) => (
                  <div
                    class="map-search-box-item"
                    role="button"
                    tabindex={0}
                    onClick={() => getAddr(item)}
                    onKeydown={(event: KeyboardEvent) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        getAddr(item);
                      }
                    }}
                  >
                    <div class="map-search-box-item-name">{item.name}</div>
                    <div class="map-search-box-item-address">
                      {item.address}
                    </div>
                  </div>
                ))}
              </div>
            ) : isInited.value ? (
              <div class="map-search-box-empty">{t("map.noData")}</div>
            ) : (
              ""
            )}
          </div>
          {/* 中心锚点（内联 SVG，替代外部死链图片） */}
          <svg class="position-dot" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 2v4M12 18v4M2 12h4M18 12h4"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              fill="none"
            />
            <circle cx="12" cy="12" r="3.5" fill="currentColor" />
          </svg>
          {props.showLocateMeButton ? (
            <div
              class={[
                "locate-me-btn",
                locateFailed.value ? "locate-me-btn--error" : "",
              ]}
              role="button"
              tabindex={0}
              aria-label={t("map.locateMe")}
              title={locateFailed.value ? t("map.locateFailed") : undefined}
              onClick={() => locateMe()}
              onKeydown={(event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  locateMe();
                }
              }}
            >
              {isLocating.value ? (
                <Loading />
              ) : (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                  <path
                    d="M12 2v3M12 19v3M2 12h3M19 12h3"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="7.5"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-opacity="0.35"
                    stroke-dasharray="3 2.5"
                  />
                </svg>
              )}
            </div>
          ) : null}
          <div class="poi">
            {isLoading.value ? (
              <Loading />
            ) : (
              <>
                {props.showName ? (
                  <div class="poi-name">
                    {value_.value[valueKeyAlias.name] || "-"}
                  </div>
                ) : null}
                <div class="poi-address">
                  <span>{value_.value[valueKeyAlias.address] || "-"}</span>
                  {props.showEditAddressButton ? (
                    <Popconfirm
                      v-slots={{
                        content: () => (
                          <Textarea
                            class="new-address-input"
                            modelValue={newAddress.value}
                            onUpdate:modelValue={(v: string) => {
                              newAddress.value = v;
                            }}
                            auto-size
                          ></Textarea>
                        ),
                        icon: () => <div style="display: none"></div>,
                      }}
                      onConfirm={() => {
                        value_.value[valueKeyAlias.address] = newAddress.value;
                        updateModelValue();
                      }}
                      onOpen-change={() =>
                        (newAddress.value = value_.value[valueKeyAlias.address])
                      }
                      onUpdate:open={() =>
                        (newAddress.value = value_.value[valueKeyAlias.address])
                      }
                    >
                      <IconEdit class="edit-address-btn" />
                    </Popconfirm>
                  ) : null}
                </div>
              </>
            )}
          </div>
          <div ref={id} {...attrs} v-slots={slots}></div>
          </div>
        </>
      );
    };
  },
});
