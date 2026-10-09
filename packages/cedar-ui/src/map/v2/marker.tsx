/**
 * CMapMarker：地图标记点（薄壳组件，react-leaflet 模式）。
 *
 * 用法：
 * ```vue
 * <CMap :default-center="[116.4, 39.9]" :default-zoom="13">
 *   <CMapMarker :lng-lat="[116.4, 39.9]" label="仓库" @click="onPick" />
 * </CMap>
 * ```
 */
import { defineComponent, onUnmounted, ref, watch, type PropType } from 'vue'
import { createNamespace } from '../../_utils/global-config'
import { useMap, useMapContext } from './composables'

const { name } = createNamespace('map-marker')

export default defineComponent({
  name,

  props: {
    /** 标记位置 [lng, lat] */
    lngLat: {
      type: Array as unknown as PropType<[number, number]>,
      required: true,
    },
    /** 文字标签 */
    label: {
      type: String,
      default: undefined,
    },
    /** 偏移（像素） */
    offset: {
      type: Array as unknown as PropType<[number, number]>,
      default: undefined,
    },
  },

  emits: ['click'],

  setup(props, { emit, slots }) {
    const mapRef = useMap()
    const ctxRef = useMapContext()
    const marker = ref<any>()

    // 创建：引擎就绪时挂载标记
    watch(
      [mapRef, ctxRef],
      ([map, ctx]) => {
        if (!map || !ctx || marker.value) return
        const adapter: any = {
          position: new ctx.LngLat(props.lngLat[0], props.lngLat[1]),
          content: props.label,
        }
        if (props.offset) {
          adapter.offset = props.offset
        }
        marker.value = new ctx.Marker(adapter)
        marker.value.setMap(map)
        marker.value.on?.('click', () => emit('click', { lngLat: props.lngLat }), null)
      },
      { immediate: true },
    )

    // 响应式 prop 同步：位置变化 → setPosition
    watch(
      () => props.lngLat,
      ([lng, lat]) => {
        const ctx = ctxRef.value
        if (marker.value && ctx) {
          marker.value.setPosition?.(new ctx.LngLat(lng, lat))
        }
      },
    )

    // 响应式 prop 同步：标签变化 → setContent
    watch(
      () => props.label,
      (label) => {
        marker.value?.setContent?.(label)
      },
    )

    // 清理
    onUnmounted(() => {
      marker.value?.setMap?.(null)
      marker.value = undefined
    })

    return () => slots.default?.()
  },
})
