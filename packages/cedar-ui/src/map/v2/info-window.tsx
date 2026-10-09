/**
 * CMapInfoWindow：信息浮窗（教科书受控模式，vue3-google-map InfoWindow 模式）。
 *
 * v-model:open 双向绑定；用户点 x 关闭时自动同步 emit false。
 *
 * 用法：
 * ```vue
 * <CMapInfoWindow v-model:open="visible" :lng-lat="[116.4, 39.9]" @closeclick="onClose">
 *   <div>自定义内容</div>
 * </CMapInfoWindow>
 * ```
 */
import {
  defineComponent,
  onUnmounted,
  ref,
  watch,
  type PropType,
} from 'vue'
import { createNamespace } from '../../_utils/global-config'
import { useMap, useMapContext } from './composables'

const { name } = createNamespace('map-info-window')

export default defineComponent({
  name,

  props: {
    /** v-model:open 受控开关 */
    modelValue: {
      type: Boolean,
      default: false,
    },
    /** 浮窗位置 [lng, lat] */
    lngLat: {
      type: Array as unknown as PropType<[number, number]>,
      required: true,
    },
    /** 浮窗内容偏移 */
    offset: {
      type: Array as unknown as PropType<[number, number]>,
      default: undefined,
    },
  },

  emits: ['update:modelValue', 'open', 'close', 'closeclick'],

  setup(props, { emit, slots }) {
    const mapRef = useMap()
    const ctxRef = useMapContext()
    const infoWindow = ref<any>()

    // 受控防回环（vue3-google-map 教科书模式）：
    // internalVal 刻意非响应式，仅在外部值与内部不一致时执行动作
    let internalVal = props.modelValue

    const updateVModel = (val: boolean) => {
      internalVal = val
      emit('update:modelValue', val)
    }

    // 创建 + 绑定关闭事件
    watch(
      [mapRef, ctxRef],
      ([map, ctx]) => {
        if (!map || !ctx || infoWindow.value) return
        const adapter: any = {
          position: new ctx.LngLat(props.lngLat[0], props.lngLat[1]),
          content: '',
        }
        if (props.offset) {
          adapter.offset = props.offset
        }
        infoWindow.value = new ctx.InfoWindow(adapter)
        infoWindow.value.on?.(
          'closeclick',
          () => {
            updateVModel(false)
            emit('closeclick')
          },
          null,
        )
        // 初始受控状态
        if (props.modelValue) {
          infoWindow.value.open?.(map)
          emit('open')
        }
      },
      { immediate: true },
    )

    // 外部 → 内部：仅当与内部值不一致时执行（防 open→emit→watch→open 回环）
    watch(
      () => props.modelValue,
      (val) => {
        if (val !== internalVal) {
          internalVal = val
          const map = mapRef.value
          if (val) {
            infoWindow.value?.open?.(map)
            emit('open')
          } else {
            infoWindow.value?.close?.()
            emit('close')
          }
        }
      },
    )

    // 响应式 prop 同步：位置变化
    watch(
      () => props.lngLat,
      ([lng, lat]) => {
        const ctx = ctxRef.value
        if (infoWindow.value && ctx) {
          infoWindow.value.setPosition?.(new ctx.LngLat(lng, lat))
        }
      },
    )

    // 清理
    onUnmounted(() => {
      infoWindow.value?.close?.()
      infoWindow.value?.setMap?.(null)
      infoWindow.value = undefined
    })

    return () => slots.default?.()
  },
})
