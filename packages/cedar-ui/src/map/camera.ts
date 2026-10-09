/**
 * Camera diff 逻辑（visgl 模式）：受控模式下 props 期望值与「事件维护的真实相机 ref」
 * 做 diff，有差异才 moveCamera——不打架用户手势。
 */

export interface CameraProps {
  /** 受控 center [lng, lat] */
  center?: [number, number]
  /** 受控 zoom */
  zoom?: number
}

export interface ActualCamera {
  lng: number
  lat: number
  zoom: number
}

/**
 * diff props 期望值与真实相机状态。
 * 仅当差异超过阈值时返回 needsMove=true（浮点容差防死循环）。
 */
export function diffCamera(
  props: CameraProps,
  actual: ActualCamera,
  epsilon = 1e-6,
): { needsMove: boolean; center?: { lng: number; lat: number }; zoom?: number } {
  let needsMove = false
  const result: { needsMove: boolean; center?: { lng: number; lat: number }; zoom?: number } = {
    needsMove: false,
  }

  if (props.center) {
    const [lng, lat] = props.center
    if (Math.abs(lng - actual.lng) > epsilon || Math.abs(lat - actual.lat) > epsilon) {
      result.center = { lng, lat }
      needsMove = true
    }
  }

  if (typeof props.zoom === 'number' && Math.abs(props.zoom - actual.zoom) > 0.01) {
    result.zoom = props.zoom
    needsMove = true
  }

  result.needsMove = needsMove
  return result
}

/**
 * 非受控模式：props 的 defaultCenter/defaultZoom 仅在首次挂载时消费（react-leaflet 模式），
 * 后续变化被忽略，防止意外重建引擎实例。
 */
export function isControlled(props: CameraProps): boolean {
  return props.center !== undefined || props.zoom !== undefined
}
