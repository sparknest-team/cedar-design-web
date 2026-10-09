/**
 * Map composables：useMap / useMapStatus / useMapEventBridge。
 * 在 CMap 或 CMapProvider 的后代组件中使用。
 */
import { inject, ref, type Ref } from 'vue'
import type { MapEventBridge, IMap, MapContext } from '@nexivo/map-core'
import { mapKey, mapContextKey, mapStatusKey, mapEventBridgeKey, type MapStatus } from './protocol'

/**
 * 获取最近的地图引擎实例。
 * 必须在 CMap 的后代组件中调用。
 */
export function useMap(): Ref<IMap | undefined> {
  return inject(mapKey, ref(undefined))
}

/**
 * 获取 MapContext（工厂全家桶：LngLat/Marker/Polyline/InfoWindow 等）。
 * 引擎就绪后可用。
 */
export function useMapContext(): Ref<MapContext | undefined> {
  return inject(mapContextKey, ref(undefined))
}

/**
 * 获取地图加载状态（loading/ready/error）。
 * 可在 CMap 或 CMapProvider 的后代中调用。
 */
export function useMapStatus(): Ref<MapStatus> {
  return inject(
    mapStatusKey,
    ref<MapStatus>({ phase: 'loading' }),
  )
}

/**
 * 获取地图事件桥（subscribe/once）。
 * 引擎就绪后可用；未就绪时返回 undefined。
 */
export function useMapEventBridge(): Ref<MapEventBridge | undefined> {
  return inject(mapEventBridgeKey, ref(undefined))
}
