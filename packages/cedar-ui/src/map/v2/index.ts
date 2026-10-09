/**
 * Map v2 模块公共出口。
 * 按需引入，tree-shakeable。
 */

// 协议（类型与注入键）
export * from './protocol'

// Provider
export { default as CMapProvider, initCedarMap, getGlobalMapConfig } from './provider'

// Camera diff
export { diffCamera, isControlled } from './camera'
export type { CameraProps, ActualCamera } from './camera'

// Composables
export { useMap, useMapStatus, useMapEventBridge } from './composables'

// 类型桥接
export type { IMap, ILngLat, IBounds, EventSubscription, SdkStatus, SdkState } from './map-core-types'
export { MapEventBridge, createEventBridge, getSdkState, onSdkStatusChange } from './map-core-types'
