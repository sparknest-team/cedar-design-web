/**
 * Map 组件 v2 类型导出（桥接 @nexivo/map-core 的公共类型，避免直接依赖内部路径）
 */
export type { IMap, ILngLat, IBounds, MapContext } from '@nexivo/map-core'
export { MapEventBridge, createEventBridge, getSdkState, onSdkStatusChange } from '@nexivo/map-core'
export type { EventSubscription, SdkStatus, SdkState } from '@nexivo/map-core'
