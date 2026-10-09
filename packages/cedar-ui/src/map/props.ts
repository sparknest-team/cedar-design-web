import { popupContainerProp } from '../_utils/popup-container'
import type { ExtractPropTypes, PropType } from 'vue'

/** 9 个标准 POI 字段（v2 新增 province） */
export type PoiKeys =
  | 'longitude'
  | 'latitude'
  | 'address'
  | 'name'
  | 'province'
  | 'city'
  | 'adcode'
  | 'countryCode'
  | 'country'

export const DEFAULT_POI_SCOPE: PoiKeys[] = [
  'longitude',
  'latitude',
  'address',
  'name',
  'province',
  'city',
  'adcode',
  'countryCode',
  'country',
]

export const DEFAULT_POI_ALIAS: Record<PoiKeys, string> = {
  longitude: 'longitude',
  latitude: 'latitude',
  address: 'address',
  name: 'name',
  province: 'province',
  adcode: 'adcode',
  countryCode: 'countryCode',
  city: 'city',
  country: 'country',
}

// ---- v2 对象化配置类型 ----

export type MapVendor = 'amap' | 'qqmap' | 'google' | 'bmapgl'

export interface MapSearchConfig {
  /** vendor（引擎内置搜索） | endpoint（代理端点） | handler（完全接管） */
  mode: 'vendor' | 'endpoint' | 'handler'
  endpoint?: string
  handler?: (keywords: string) => Promise<unknown[]>
  debounceMs?: number
}

export interface MapGeocoderConfig {
  handler?: (lng: number, lat: number) => Promise<unknown>
  endpoint?: string
  vendorDirect?: { key: string; url?: string }
}

// ---- v2 props（新增，与旧 props 并存过渡） ----

export const mapSelectV2Props = {
  /** v-model：纯 emit，标准受控 */
  modelValue: {
    type: Object,
    default: undefined,
  },
  /** 厂商（收敛 mapType + isInternational 为单一枚举） */
  vendor: {
    type: String as PropType<MapVendor>,
    default: 'amap',
  },
  /** 厂商 JSAPI key */
  mapKey: {
    type: String,
    default: undefined,
  },
  /** 高德安全密钥 */
  securityJsCode: {
    type: String,
    default: undefined,
  },
  /** 搜索配置（对象化，替代 enableGisSearch + fetch + geocoderHandler 的搜索部分） */
  search: {
    type: Object as PropType<MapSearchConfig>,
    default: undefined,
  },
  /** 逆地理配置（对象化，替代 geocoderHandler + geocoderUrl） */
  geocoder: {
    type: Object as PropType<MapGeocoderConfig>,
    default: undefined,
  },
  /** 值字段映射 */
  valueKeyAlias: {
    type: Object as PropType<Partial<Record<PoiKeys, string>>>,
    default: undefined,
  },
  /** 参与同步的字段子集 */
  valueKeyScope: {
    type: Array as PropType<PoiKeys[]>,
    default: () => [...DEFAULT_POI_SCOPE],
  },
  /** 默认中心点（非受控初值） */
  defaultValue: {
    type: Object as PropType<Partial<Record<PoiKeys, string | number>>>,
    default: undefined,
  },
  /** 表单态 */
  disabled: {
    type: Boolean,
    default: false,
  },
  clearable: {
    type: Boolean,
    default: false,
  },
  /** 弹窗内地图高度等样式 */
  mapStyle: {
    type: Object,
    default: () => ({ height: '300px' }),
  },
  /** 弹窗挂载容器 */
  popupContainer: popupContainerProp,
  /** UI 开关 */
  showName: {
    type: Boolean,
    default: false,
  },
  showLocateMeButton: {
    type: Boolean,
    default: false,
  },
  showEditAddressButton: {
    type: Boolean,
    default: false,
  },
  showMapTips: {
    type: Boolean,
    default: true,
  },
}

// ---- 旧 props（过渡期保留） ----

export const mapProps = {
  geocoderUrl: String,
  geocoderHandler: Function,
  isInternational: Boolean,
  driver: Object,
  fetch: Object as PropType<{ get: any; post: any }>,
  popupContainer: popupContainerProp,
  mapKey: {
    type: String,
    default: undefined,
  },
  securityJsCode: {
    type: String,
    default: undefined,
  },
  showName: {
    type: Boolean,
    default: false,
  },
  showLocateMeButton: {
    type: Boolean,
    default: false,
  },
  showEditAddressButton: {
    type: Boolean,
    default: false,
  },
  showMapTips: {
    type: Boolean,
    default: true,
  },
  modelValue: {
    type: Object,
    required: true as const,
  },
  mapType: {
    type: String as PropType<'amaps' | 'google' | 'qqmaps'>,
    default: 'qqmaps',
  },
  /** v2：厂商单枚举（优先于 mapType + isInternational） */
  vendor: {
    type: String as PropType<MapVendor>,
    default: undefined,
  },
  defaultValue: {
    type: Object as PropType<{
      [key in PoiKeys]?: string
    }>,
  },
  enableGisSearch: {
    type: Boolean,
    default: false,
  },
  basePath: {
    type: String,
    default: '/pe/powerpro',
  },
  valueKeyScope: {
    type: Array as PropType<PoiKeys[]>,
    default: () => [...DEFAULT_POI_SCOPE],
  },
  valueKeyAlias: {
    type: Object as PropType<{
      [key in PoiKeys]?: string
    }>,
    default: () => ({ ...DEFAULT_POI_ALIAS }),
  },
}

export type MapProps = import("vue").ExtractPublicPropTypes<typeof mapProps>
export type MapSelectV2Props = import("vue").ExtractPublicPropTypes<typeof mapSelectV2Props>

export interface ModelValueType {
  adcode?: string
  city?: string
  country?: string
  countryCode?: string
  address?: string
  latitude?: number
  longitude?: number
  name?: string
  province?: string
}
