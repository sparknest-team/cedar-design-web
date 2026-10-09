import { withInstall } from '../_utils/global-config'
import _Map from './map'
import _MapSelect from './map-select'
import _MapProvider from './v2/provider'
import { mapProps } from './props'

const Map = withInstall(_Map, Object.assign(_Map, {
  Select: _MapSelect,
  Provider: _MapProvider,
}), { components: [_Map, _MapSelect, _MapProvider] })

export type MapInstance = InstanceType<typeof _Map>
export type MapSelectInstance = InstanceType<typeof _MapSelect>
export type MapProviderInstance = InstanceType<typeof _MapProvider>
export type { MapProps, ModelValueType, PoiKeys } from './props'

export { mapProps }
export { Map }
export { _MapSelect as MapSelect }
export { _MapProvider as MapProvider }
export { initCedarMap, getGlobalMapConfig } from './v2/provider'
export { useMap, useMapStatus, useMapEventBridge } from './v2/composables'
export { diffCamera, isControlled } from './v2/camera'
export type { CameraProps, ActualCamera } from './v2/camera'
export type { MapPhase, MapStatus, MapEventName, MapEventPayloads, MapProviderConfig } from './v2/protocol'
export { MAP_EVENTS } from './v2/protocol'

export const _MapComponent = Map
export const _MapSelectComponent = _MapSelect
export const _MapProviderComponent = _MapProvider

export default Map
