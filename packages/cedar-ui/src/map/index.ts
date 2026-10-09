import { withInstall } from '../_utils/global-config'
import _Map from './map'
import _MapSelect from './map-select'
import _MapProvider from './v2/provider'
import _CMapMarker from './v2/marker'
import _CMapPolyline from './v2/polyline'
import _CMapPolygon from './v2/polygon'
import _CMapInfoWindow from './v2/info-window'
import _CMapSelectV2 from './v2/map-select-v2'
import { mapProps } from './props'

const Map = withInstall(
  _Map,
  Object.assign(_Map, {
    Select: _MapSelect,
    Provider: _MapProvider,
    Marker: _CMapMarker,
    Polyline: _CMapPolyline,
    Polygon: _CMapPolygon,
    InfoWindow: _CMapInfoWindow,
  }),
  { components: [_Map, _MapSelect, _MapProvider] },
)

export type MapInstance = InstanceType<typeof _Map>
export type MapSelectInstance = InstanceType<typeof _MapSelect>
export type MapProviderInstance = InstanceType<typeof _MapProvider>
export type MapMarkerInstance = InstanceType<typeof _CMapMarker>
export type MapPolylineInstance = InstanceType<typeof _CMapPolyline>
export type MapPolygonInstance = InstanceType<typeof _CMapPolygon>
export type MapInfoWindowInstance = InstanceType<typeof _CMapInfoWindow>
export type { MapProps, ModelValueType, PoiKeys } from './props'

export { mapProps }
export { Map }
export { _MapSelect as MapSelect }
export { _MapProvider as MapProvider }
export { _CMapMarker as CMapMarker }
export { _CMapPolyline as CMapPolyline }
export type { LineStyle } from './v2/polyline'
export { _CMapPolygon as CMapPolygon }
export { _CMapInfoWindow as CMapInfoWindow }
export { _CMapSelectV2 as CMapSelectV2 }
export type { MapSelectV2Props, MapVendor, MapSearchConfig, MapGeocoderConfig } from './props'
export { initCedarMap, getGlobalMapConfig } from './v2/provider'
export { useMap, useMapStatus, useMapEventBridge, useMapContext } from './v2/composables'
export { diffCamera, isControlled } from './v2/camera'
export type { CameraProps, ActualCamera } from './v2/camera'
export type { MapPhase, MapStatus, MapEventName, MapEventPayloads, MapProviderConfig } from './v2/protocol'
export { MAP_EVENTS } from './v2/protocol'

export const _MapComponent = Map
export const _MapSelectComponent = _MapSelect
export const _MapProviderComponent = _MapProvider
export const _CMapMarkerComponent = _CMapMarker
export const _CMapPolylineComponent = _CMapPolyline
export const _CMapPolygonComponent = _CMapPolygon
export const _CMapInfoWindowComponent = _CMapInfoWindow

export default Map
