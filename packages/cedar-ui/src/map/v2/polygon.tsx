/**
 * CMapPolygon：多边形覆盖物（围栏/区域）。
 *
 * 用法：
 * ```vue
 * <CMapPolygon :path="fencePath" fill-color="#00B42A" fill-opacity="0.2" />
 * ```
 */
import { defineComponent, onUnmounted, ref, watch, type PropType } from 'vue'
import { createNamespace } from '../../_utils/global-config'
import { useMap, useMapContext } from './composables'

const { name } = createNamespace('map-polygon')

export default defineComponent({
  name,

  props: {
    /** 多边形顶点 [lng, lat][]（首尾自动闭合） */
    path: {
      type: Array as PropType<Array<[number, number]>>,
      required: true,
    },
    /** 边框颜色 */
    strokeColor: {
      type: String,
      default: undefined,
    },
    /** 边框宽度 */
    strokeWeight: {
      type: Number,
      default: undefined,
    },
    /** 填充颜色 */
    fillColor: {
      type: String,
      default: undefined,
    },
    /** 填充透明度 0-1 */
    fillOpacity: {
      type: Number,
      default: undefined,
    },
  },

  emits: ['click'],

  setup(props, { emit, slots }) {
    const mapRef = useMap()
    const ctxRef = useMapContext()
    const polygon = ref<any>()

    const buildPath = (ctx: any, path: Array<[number, number]>) =>
      path.map(([lng, lat]) => new ctx.LngLat(lng, lat))

    // 创建
    watch(
      [mapRef, ctxRef],
      ([map, ctx]) => {
        if (!map || !ctx || polygon.value) return
        polygon.value = new (ctx.Polygon ?? ctx.Polyline)({
          path: buildPath(ctx, props.path),
          strokeColor: props.strokeColor,
          strokeWeight: props.strokeWeight,
          fillColor: props.fillColor,
          fillOpacity: props.fillOpacity,
        })
        polygon.value.setMap(map)
        polygon.value.on?.('click', () => emit('click'), null)
      },
      { immediate: true },
    )

    // 响应式 prop 同步
    watch(
      () => props.path,
      (path) => {
        const ctx = ctxRef.value
        if (polygon.value && ctx) {
          polygon.value.setPath?.(buildPath(ctx, path))
        }
      },
      { deep: true },
    )

    watch(
      () => [props.strokeColor, props.fillColor, props.fillOpacity],
      () => {
        if (polygon.value) {
          polygon.value.setStrokeColor?.(props.strokeColor)
          polygon.value.setFillColor?.(props.fillColor)
          polygon.value.setFillOpacity?.(props.fillOpacity)
        }
      },
    )

    // 清理
    onUnmounted(() => {
      polygon.value?.setMap?.(null)
      polygon.value = undefined
    })

    return () => slots.default?.()
  },
})
