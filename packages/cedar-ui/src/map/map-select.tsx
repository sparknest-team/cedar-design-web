import { ref, defineComponent, useAttrs, useSlots, onMounted, h, watch, getCurrentInstance, computed, toRaw } from 'vue'
import { setValueWithAlias, dataToScope, realTransformAlias } from '../utils/useSetValueWithAlias'
import { mapProps, type PoiKeys } from './props'
import { IconLocation, IconLoading } from '@cedarjs/icons-vue'
import Input from '../input'
import Dialog from '../dialog'
import Map from './map'
import { useI18n } from '../locale'
import { useFetchGeocoder } from './utils'
import { useFetch } from '../_utils/use-fetch'
import { createNamespace } from '../_utils/global-config'


const { name } = createNamespace('map-select')

export default defineComponent({
  name,

  props: {
    ...mapProps,
    disabled: {
      type: Boolean,
      default: false,
    },
    clearable: {
      type: Boolean,
      default: false,
    },
    mapStyle: {
      type: Object,
      default: () => ({
        height: '300px',
      }),
    },
  },

  emits: ['change', 'init', 'clear', 'update:modelValue'],

  setup(props, { emit }) {
    const { t } = useI18n()
    const attrs = useAttrs()
    const slots = useSlots()
    const { fetch } = useFetch(props.fetch)
    const searchVal = ref('')
    const show = ref(false)
    const value = ref<any>(props.modelValue)
    const value_ = ref<any>({})
    const instance = getCurrentInstance()
    const isUsingVModel = computed(() => {
      // 判断是否传入了 `modelValue` prop 并且有 `update:modelValue` 事件监听器
      return Boolean(instance?.vnode.props && instance.vnode.props['onUpdate:modelValue'])
    })
    const valueKeyAlias = ((): {
      [key in PoiKeys]: string
    } => {
      const defaultValueMap = {
        longitude: 'longitude',
        latitude: 'latitude',
        address: 'address',
        name: 'name',
        adcode: 'adcode',
        countryCode: 'countryCode',
        city: 'city',
        country: 'country',
      province: 'province',
      }
      return { ...defaultValueMap, ...props.valueKeyAlias }
    })()
    const valueKeyScope = (() => {
      // 尊重使用方配置的 scope（与 Map 组件保持一致），不再硬编码 8 键全集
      return [...props.valueKeyScope] as PoiKeys[]
    })()
    const confirmButtonDisabled = ref(false)
    const address = ref('')
    const isLoading = ref(false)
    // fallback 竞态守卫：慢的旧响应不得覆盖新地址
    let fallbackSeq = 0

    function updateModelValue() {
      const data = dataToScope({
        origin: value_.value,
        scope: valueKeyScope,
        alias: valueKeyAlias,
      })
      if (isUsingVModel.value) {
        // 使用了VModel,但是为undefined的情况，不能通过对象引用去改值，需要触发emit
        if (typeof props.modelValue === 'undefined') {
          emit('update:modelValue', data)
        } else {
          // 保持既有「直接改写外部对象引用」策略以保留外部类型；
          // 外部对象引用可能已被父组件替换，改写前先同步到最新引用
          if (value.value !== props.modelValue) {
            value.value = props.modelValue
          }
          setValueWithAlias({
            target: value,
            origin: value_.value,
            scope: valueKeyScope,
            alias: valueKeyAlias,
          })
        }
      }
      emit('change', data, toRaw(value_.value))
    }

    const { fetchGeocoder } = useFetchGeocoder({
      mapType: props.mapType,
      basePath: props.basePath,
      fetch,
      geocoderHandler: props.geocoderHandler,
    })
    const fallback = async () => {
      // 没有经纬度，不需要fallback，直接return
      if (typeof value.value?.[valueKeyAlias.longitude] !== 'number' || typeof value.value?.[valueKeyAlias.latitude] !== 'number') {
        return
      }
      // 如果外面传了地址，并且有经纬度，则优先展示外面传的地址
      if (value.value?.[valueKeyAlias.address]) {
        address.value = value.value[valueKeyAlias.address]
        return
      }
      // 如果没有地址，但是有经纬度，则调用地图接口获取地址，并且将数据同步到value_。如果使用了v-model，则同步到外部。
      const seq = ++fallbackSeq
      isLoading.value = true
      try {
        const parsedData = await fetchGeocoder(value.value[valueKeyAlias.latitude], value.value[valueKeyAlias.longitude])
        if (seq !== fallbackSeq) {
          return
        }
        // 将PoiInfo 转换成别名
        const parsedAliasData = realTransformAlias(parsedData, valueKeyAlias)
        // 更新内部值
        setValueWithAlias({
          target: value_,
          origin: parsedAliasData,
          scope: valueKeyScope,
          alias: valueKeyAlias,
        })
        address.value = parsedAliasData[valueKeyAlias.address]
        updateModelValue()
      } catch (error) {
        console.warn('[cedar-map] fallback geocode failed:', error)
      } finally {
        if (seq === fallbackSeq) {
          isLoading.value = false
        }
      }
    }

    const handleConfirm = () => {
      show.value = false
      updateModelValue()
      return true
    }

    function initHandler(v: any, fixedV: any) {
      setValueWithAlias({
        target: value_,
        origin: fixedV,
        scope: valueKeyScope,
        alias: valueKeyAlias,
      })
      emit('init', v, fixedV)
    }

    function init() {
      value_.value = {}
      if (value.value) {
        Object.keys(value.value).forEach((key) => {
          value_.value[key] = value.value?.[key]
        })
      }
      fallback()
    }

    init()

    onMounted(() => {
      watch(
        () => props.modelValue,
        (v) => {
          value.value = v
          init()
        },
        { deep: true },
      )
    })

    const changeHandler = (v) => {
      setValueWithAlias({
        target: value_,
        origin: v,
        scope: valueKeyScope,
        alias: valueKeyAlias,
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
          v-slots={{
            suffix: () => h(isLoading.value ? IconLoading : IconLocation),
          }}
          {...({
            onClick: () => {
            if (value.value) {
              setValueWithAlias({
                target: value_,
                origin: value.value,
                scope: valueKeyScope,
                alias: valueKeyAlias,
              })
            }
            if (!isLoading.value) {
              show.value = true
            }
          },
          } as any)}
          onClear={(e: Event) => {
            e.stopPropagation()
            const data = {}
            valueKeyScope.forEach((key) => {
              data[valueKeyAlias[key]] = undefined
            })
            value_.value = data
            address.value = ''
            updateModelValue()
            emit('clear')
          }}
        ></Input>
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
          confirmButtonDisabled={confirmButtonDisabled.value}
        >
          {show.value ? (
            <Map
              // 显式透传 Map 支持的 props（不再 {...props} 整体扩散，
              // 避免 disabled/clearable/mapStyle 等落入 Map 根元素的 attrs）
              modelValue={value_.value}
              mapType={props.mapType}
              isInternational={props.isInternational}
              mapKey={props.mapKey}
              securityJsCode={props.securityJsCode}
              geocoderUrl={props.geocoderUrl}
              geocoderHandler={props.geocoderHandler}
              basePath={props.basePath}
              defaultValue={props.defaultValue}
              showName={props.showName}
              showLocateMeButton={props.showLocateMeButton}
              showEditAddressButton={props.showEditAddressButton}
              showMapTips={props.showMapTips}
              onUpdate:modelValue={(v: any) => {
                setValueWithAlias({
                  target: value_,
                  origin: v,
                  scope: valueKeyScope,
                  alias: valueKeyAlias,
                })
              }}
              onLoading:address={() => {
                // 解析期间禁用确认（防止提交半新不旧的地址）；
                // 用禁用而非 loading，避免 loading 图标插入导致按钮文字错位抖动
                confirmButtonDisabled.value = true
              }}
              onLoaded:address={() => (confirmButtonDisabled.value = false)}
              onInit={initHandler}
              style={props.mapStyle}
              valueKeyScope={valueKeyScope}
              valueKeyAlias={valueKeyAlias}
              enableGisSearch={props.enableGisSearch}
              fetch={fetch}
              onChange={changeHandler}
            ></Map>
          ) : (
            ''
          )}
        </Dialog>
      </>
    )
  },
})
