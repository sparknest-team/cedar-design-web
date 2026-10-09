import { withInstall } from '../_utils/global-config'
import _Map from './map'
import _MapSelect from './map-select'
import _MapProvider from './provider'
import _MapMarker from './marker'
import _MapPolyline from './polyline'
import _MapPolygon from './polygon'
import _MapInfoWindow from './info-window'

const Map = withInstall(
  _Map,
  Object.assign(_Map, {
    Select: _MapSelect,
    Provider: _MapProvider,
    Marker: _MapMarker,
    Polyline: _MapPolyline,
    Polygon: _MapPolygon,
    InfoWindow: _MapInfoWindow,
  }),
  { components: [_Map, _MapSelect, _MapProvider] },
)

// ---- 类型 ----
export type MapInstance = InstanceType<typeof _Map>
export type MapSelectInstance = InstanceType<typeof _MapSelect>
export type MapProviderInstance = InstanceType<typeof _MapProvider>
export type MapMarkerInstance = InstanceType<typeof _MapMarker>
export type MapPolylineInstance = InstanceType<typeof _MapPolyline>
export type MapPolygonInstance = InstanceType<typeof _MapPolygon>
export type MapInfoWindowInstance = InstanceType<typeof _MapInfoWindow>
export type { MapProps, MapSelectProps, ModelValueType, PoiKeys, MapVendor, MapSearchConfig, MapGeocoderConfig } from './props'

// ---- 组件 ----
export { Map }
export { _MapSelect as MapSelect }
export { _MapProvider as MapProvider }
export { _MapMarker as MapMarker }
export { _MapPolyline as MapPolyline }
export type { LineStyle } from './polyline'
export { _MapPolygon as MapPolygon }
export { _MapInfoWindow as MapInfoWindow }

// ---- 全局配置与 composables ----
export { initCedarMap, getGlobalMapConfig } from './provider'
export { useMap, useMapStatus, useMapEventBridge, useMapContext } from './composables'
export { diffCamera, isControlled } from './camera'
export type { CameraProps, ActualCamera } from './camera'
export type { MapPhase, MapStatus, MapEventName, MapEventPayloads, MapProviderConfig } from './protocol'
export { MAP_EVENTS } from './protocol'

// ---- 内部导出（构建系统用） ----
export const _MapComponent = Map
export const _MapSelectComponent = _MapSelect
export const _MapProviderComponent = _MapProvider
export const _MapMarkerComponent = _MapMarker
export const _MapPolylineComponent = _MapPolyline
export const _MapPolygonComponent = _MapPolygon
export const _MapInfoWindowComponent = _MapInfoWindow

export default Map
