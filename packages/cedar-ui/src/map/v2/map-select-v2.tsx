/**
 * CMapSelect v2：弹窗选点表单器（终极方案 P4）。
 *
 * 核心变更 vs v1：
 * - v-model 纯 emit（标准受控，不突变 props）
 * - vendor 单枚举（收敛 mapType + isInternational）
 * - search/geocoder 对象化配置
 * - province 入列（9 个 POI 字段）
 * - 事件：geocoding/geocoded（替代 loading:address/loaded:address）
 *
 * 用法：
 * ```vue
 * <CMapSelectV2
 *   v-model="formData"
 *   vendor="amap"
 *   :map-key="AMAP_KEY"
 *   :security-js-code="SEC"
 *   :search="{ mode: 'vendor' }"
 *   :geocoder="{ handler: myGeocoder }"
 *   :value-key-alias="{ longitude: 'lng', latitude: 'lat' }"
 *   show-name
 *   clearable />
 * ```
 */
import {
  computed,
  defineComponent,
  h,
  onMounted,
  onUnmounted,
  ref,
  toRaw,
  watch,
  type PropType,
} from 'vue'
import { IconLocation, IconLoading } from '@cedarjs/icons-vue'
import Input from '../../input'
import Dialog from '../../dialog'
import { useI18n } from '../../locale'
import { createNamespace } from '../../_utils/global-config'
import Map from '../map'
import {
  dataToScope,
  realTransformAlias,
  setValueWithAlias,
} from '../../utils/useSetValueWithAlias'
import { useFetchGeocoder } from '../utils'
import { useFetch } from '../../_utils/use-fetch'
import {
  mapSelectV2Props,
  DEFAULT_POI_SCOPE,
  DEFAULT_POI_ALIAS,
  type PoiKeys,
  type MapSearchConfig,
  type MapGeocoderConfig,
} from '../props'

const { name } = createNamespace('map-select-v2')

export default defineComponent({
  name,

  props: mapSelectV2Props,

  emits: [
    'update:modelValue',
    'change',
    'clear',
    'init',
    'geocoding',
    'geocoded',
    'status-change',
    'click',
    'moveend',
    'zoomend',
  ],

  setup(props, { emit, slots }) {
    const { t } = useI18n()
    const { fetch } = useFetch(undefined)

    // ---- 值模型 ----
    const value_ = ref<Record<string, any>>({})
    const address = ref('')
    const show = ref(false)
    const isLoading = ref(false)
    const confirmDisabled = ref(false)

    const valueKeyAlias = computed(() => ({
      ...DEFAULT_POI_ALIAS,
      ...props.valueKeyAlias,
    } as Record<PoiKeys, string>))
    const valueKeyScope = computed(() => [...props.valueKeyScope])

    // ---- 纯 emit v-model（不突变 props） ----
    function updateModelValue() {
      const data = dataToScope({
        origin: value_.value,
        scope: valueKeyScope.value,
        alias: valueKeyAlias.value,
      })
      emit('update:modelValue', data)
      emit('change', data, toRaw(value_.value))
    }

    // ---- geocoder 配置解析（对象化 → 引擎选项） ----
    const { fetchGeocoder } = useFetchGeocoder({
      mapType: props.vendor === 'amap' ? 'amaps' : props.vendor === 'qqmap' ? 'qqmaps' : 'google',
      basePath: '/pe/powerpro',
      fetch,
      geocoderHandler: props.geocoder?.handler as any,
    })

    function buildGeocoderHandler() {
      const geo = props.geocoder
      if (geo?.handler) return geo.handler
      if (geo?.endpoint) {
        return async (lng: number, lat: number) => {
          const res = await fetch?.get?.(geo.endpoint!, { params: { location: `${lat},${lng}` } })
          return (res as any)?.data ?? res
        }
      }
      return async (lng: number, lat: number) => fetchGeocoder(String(lat), String(lng))
    }

    // ---- 搜索配置解析 ----
    function buildSearchHandler() {
      const search = props.search
      if (!search || search.mode === 'vendor') return undefined // 走引擎内置
      if (search.mode === 'handler' && search.handler) {
        return search.handler
      }
      return undefined
    }

    // ---- fallback（有经纬度无地址时的预解析） ----
    let fallbackSeq = 0
    async function fallback() {
      const v = props.modelValue
      if (typeof v?.[valueKeyAlias.value.longitude] !== 'number' || typeof v?.[valueKeyAlias.value.latitude] !== 'number') {
        return
      }
      if (v?.[valueKeyAlias.value.address]) {
        address.value = v[valueKeyAlias.value.address]
        return
      }
      const seq = ++fallbackSeq
      isLoading.value = true
      try {
        const handler = buildGeocoderHandler()
        const parsed = await handler(v[valueKeyAlias.value.longitude], v[valueKeyAlias.value.latitude])
        if (seq !== fallbackSeq) return
        const aliasData = realTransformAlias(parsed, valueKeyAlias.value)
        setValueWithAlias({
          target: value_,
          origin: aliasData,
          scope: valueKeyScope.value,
          alias: valueKeyAlias.value,
        })
        address.value = aliasData[valueKeyAlias.value.address] ?? ''
        updateModelValue()
      } catch (error) {
        console.warn('[c-map-select-v2] fallback geocode failed:', error)
      } finally {
        if (seq === fallbackSeq) {
          isLoading.value = false
        }
      }
    }

    // ---- 外部 modelValue 联动 ----
    watch(
      () => props.modelValue,
      (v) => {
        if (v) {
          value_.value = { ...v }
        } else {
          value_.value = {}
        }
        address.value = v?.[valueKeyAlias.value.address] ?? ''
        fallback()
      },
      { immediate: true, deep: true },
    )

    // ---- 交互 ----
    const openDialog = () => {
      if (props.disabled || isLoading.value) return
      if (props.modelValue) {
        value_.value = { ...props.modelValue }
      }
      show.value = true
    }

    const handleConfirm = () => {
      show.value = false
      updateModelValue()
    }

    const handleClear = (e: Event) => {
      e.stopPropagation()
      const data: Record<string, unknown> = {}
      valueKeyScope.value.forEach((key) => {
        data[valueKeyAlias.value[key]] = undefined
      })
      value_.value = data
      address.value = ''
      emit('update:modelValue', data)
      emit('clear')
    }

    function initHandler(v: any, fixedV: any) {
      setValueWithAlias({
        target: value_,
        origin: fixedV,
        scope: valueKeyScope.value,
        alias: valueKeyAlias.value,
      })
      emit('init', v, fixedV)
    }

    const changeHandler = (v: any) => {
      setValueWithAlias({
        target: value_,
        origin: v,
        scope: valueKeyScope.value,
        alias: valueKeyAlias.value,
      })
    }

    return () => (
      <>
        <Input
          class="map-select"
          modelValue={address.value}
          placeholder={t('common.placeholderSelect')}
          clearable={props.clearable}
          disabled={props.disabled}
          onClick={openDialog}
          onClear={handleClear}
          v-slots={{
            suffix: () => h(isLoading.value ? IconLoading : IconLocation),
          }}
        />
        <Dialog
          class="map-select-model"
          width="960px"
          title={t('map.title')}
          open={show.value}
          popupContainer={props.popupContainer}
          onUpdate:open={(v: boolean) => {
            show.value = v
          }}
          onCancel={() => {
            show.value = false
          }}
          onConfirm={handleConfirm}
          confirmButtonDisabled={confirmDisabled.value}
        >
          {show.value ? (
            <Map
              modelValue={value_.value}
              vendor={props.vendor}
              mapKey={props.mapKey}
              securityJsCode={props.securityJsCode}
              geocoderHandler={buildGeocoderHandler()}
              showName={props.showName}
              showLocateMeButton={props.showLocateMeButton}
              showEditAddressButton={props.showEditAddressButton}
              showMapTips={props.showMapTips}
              defaultValue={props.defaultValue as any}
              onUpdate:modelValue={(v: any) => {
                setValueWithAlias({
                  target: value_,
                  origin: v,
                  scope: valueKeyScope.value,
                  alias: valueKeyAlias.value,
                })
              }}
              onLoading:address={() => {
                confirmDisabled.value = true
                emit('geocoding')
              }}
              onLoaded:address={() => {
                confirmDisabled.value = false
                emit('geocoded')
              }}
              onInit={initHandler}
              style={props.mapStyle}
              valueKeyScope={valueKeyScope.value}
              valueKeyAlias={valueKeyAlias.value}
              onChange={changeHandler}
              onStatus-change={(s: any) => emit('status-change', s)}
            />
          ) : (
            ''
          )}
        </Dialog>
      </>
    )
  },
})
