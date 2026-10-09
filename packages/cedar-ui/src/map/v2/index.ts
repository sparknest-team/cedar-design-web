/**
 * Map v2 模块公共出口。
 * 按需引入，tree-shakeable。
 */

// 协议（类型与注入键）
export * from './protocol'

// Provider
export { default as CMapProvider, initCedarMap, getGlobalMapConfig } from './provider'

// 图层子组件（P3）
export { default as CMapMarker } from './marker'
export { default as CMapPolyline } from './polyline'
export type { LineStyle } from './polyline'
export { default as CMapPolygon } from './polygon'
export { default as CMapInfoWindow } from './info-window'

// Camera diff
export { diffCamera, isControlled } from './camera'
export type { CameraProps, ActualCamera } from './camera'

// Composables
export { useMap, useMapStatus, useMapEventBridge, useMapContext } from './composables'

// 类型桥接
export type { IMap, ILngLat, IBounds, EventSubscription, SdkStatus, SdkState, MapContext } from './map-core-types'
export { MapEventBridge, createEventBridge, getSdkState, onSdkStatusChange } from './map-core-types'
