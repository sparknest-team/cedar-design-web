/**
 * Map 组件 v2 协议层：注入 Symbol、事件类型表、状态协议。
 * 本文件不含任何运行时逻辑，只定义跨组件通信的「宪法」。
 */
import type { InjectionKey, Ref } from 'vue'
import type { MapEventBridge, EventSubscription, IMap, ILngLat, MapContext } from '@nexivo/map-core'

// ---- 状态协议 ----

export type MapPhase = 'loading' | 'ready' | 'error'

export interface MapStatus {
  phase: MapPhase
  error?: Error
  /** 引擎加载耗时（ms），ready 后填充 */
  duration?: number
}

// ---- 注入 Symbol（类型化，vue3-google-map 模式）----

/** 地图引擎实例（Ref，未就绪时 undefined） */
export const mapKey: InjectionKey<Ref<IMap | undefined>> = Symbol('c-map-instance')

/** MapContext（工厂全家桶：LngLat/Marker/Polyline/InfoWindow 等，Ref） */
export const mapContextKey: InjectionKey<Ref<MapContext | undefined>> = Symbol('c-map-context')

/** 地图状态（Ref<MapStatus>，响应式跟随加载过程） */
export const mapStatusKey: InjectionKey<Ref<MapStatus>> = Symbol('c-map-status')

/** 事件桥（Ref，引擎就绪后可用） */
export const mapEventBridgeKey: InjectionKey<Ref<MapEventBridge | undefined>> = Symbol(
  'c-map-event-bridge',
)

/** Provider 级配置（key/securityJsCode 等合并结果） */
export interface MapProviderConfig {
  key?: string
  securityJsCode?: string
  vendor?: string
  plugins?: string[]
}

export const mapConfigKey: InjectionKey<MapProviderConfig> = Symbol('c-map-config')

// ---- 事件类型表（as const 单一事实源，vue3-google-map 模式）----

/** 引擎事件 → 组件 emit 事件名的映射（引擎事件名 → Vue emit 事件名） */
export const MAP_EVENTS = [
  'click',
  'moveend',
  'zoomend',
  'tilesloaded',
] as const

export type MapEventName = (typeof MAP_EVENTS)[number]

/** 事件载荷归一化后的形状 */
export interface MapEventPayloads {
  click: { lng: number; lat: number }
  moveend: { lng: number; lat: number }
  zoomend: { zoom: number }
  tilesloaded: void
}

// ---- Camera 协议（受控/非受控）----

export interface CameraState {
  lng: number
  lat: number
  zoom: number
}

/** 受控模式下的 diff 结果 */
export interface CameraDiff {
  needsMove: boolean
  center?: { lng: number; lat: number }
  zoom?: number
}

// ---- 坐标构造工厂（引擎就绪后由容器注入）----

export type LngLatFactory = (lng: number, lat: number) => ILngLat
export const lngLatFactoryKey: InjectionKey<LngLatFactory> = Symbol('c-map-lnglat-factory')
