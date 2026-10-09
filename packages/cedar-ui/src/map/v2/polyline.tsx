/**
 * CMapPolyline：折线覆盖物（路线/轨迹）。
 *
 * 用法：
 * ```vue
 * <CMapPolyline :path="[[116.3, 39.9], [116.4, 39.95]]" :line-style="{ color: '#165DFF', weight: 4 }" />
 * ```
 */
import { defineComponent, onUnmounted, ref, watch, type PropType } from 'vue'
import { createNamespace } from '../../_utils/global-config'
import { useMap, useMapContext } from './composables'

const { name } = createNamespace('map-polyline')

export interface LineStyle {
  color?: string
  weight?: number
  opacity?: number
}

export default defineComponent({
  name,

  props: {
    /** 折线坐标序列 [lng, lat][] */
    path: {
      type: Array as PropType<Array<[number, number]>>,
      required: true,
    },
    /** 线样式 */
    lineStyle: {
      type: Object as PropType<LineStyle>,
      default: undefined,
    },
  },

  emits: ['click'],

  setup(props, { emit, slots }) {
    const mapRef = useMap()
    const ctxRef = useMapContext()
    const polyline = ref<any>()

    const buildPath = (ctx: any, path: Array<[number, number]>) =>
      path.map(([lng, lat]) => new ctx.LngLat(lng, lat))

    // 创建
    watch(
      [mapRef, ctxRef],
      ([map, ctx]) => {
        if (!map || !ctx || polyline.value) return
        const style = props.lineStyle ?? {}
        polyline.value = new ctx.Polyline({
          path: buildPath(ctx, props.path),
          strokeColor: style.color,
          strokeWeight: style.weight,
          strokeOpacity: style.opacity,
        })
        polyline.value.setMap(map)
        polyline.value.on?.('click', () => emit('click'), null)
      },
      { immediate: true },
    )

    // 响应式 prop 同步：路径变化 → setPath
    watch(
      () => props.path,
      (path) => {
        const ctx = ctxRef.value
        if (polyline.value && ctx) {
          polyline.value.setPath?.(buildPath(ctx, path))
        }
      },
      { deep: true },
    )

    // 响应式 prop 同步：样式变化 → setOptions 类 setter
    watch(
      () => props.lineStyle,
      (style) => {
        if (polyline.value && style) {
          polyline.value.setStrokeColor?.(style.color)
          polyline.value.setStrokeWeight?.(style.weight)
          polyline.value.setStrokeOpacity?.(style.opacity)
        }
      },
    )

    // 清理
    onUnmounted(() => {
      polyline.value?.setMap?.(null)
      polyline.value = undefined
    })

    return () => slots.default?.()
  },
})
