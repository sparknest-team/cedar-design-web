---
permalink: /components/map/
---

# Map

多厂商地图组件：弹窗选点、内联地图、图层组合（Marker / Polyline / Polygon / InfoWindow）。

## 快速开始

```ts
// main.ts 全局初始化（推荐）
import { initCedarMap } from '@cedarjs/ui'
initCedarMap({ vendor: 'amap', key: AMAP_KEY, securityJsCode: SEC })
```

## 特殊说明

<demo src="./__demos__/auth.vue"></demo>

## 案例

### 基础用法（弹窗选点）

<demo src="./__demos__/basic.vue"></demo>

### 字段别名映射

`value-key-alias` 把 POI 字段映射为业务字段名，`value-key-scope` 指定参与同步的子集。

<demo src="./__demos__/alias.vue"></demo>

### 图层组合

Marker / Polyline / Polygon / InfoWindow 子组件直接嵌套在 `c-map` 内。

<demo src="./__demos__/overlays.vue"></demo>

### 默认中心点

<demo src="./__demos__/default-center.vue"></demo>

### 事件监听

<demo src="./__demos__/events.vue"></demo>

### 表单状态

<demo src="./__demos__/form-state.vue"></demo>

### Google 地图

<demo src="./__demos__/google.vue"></demo>

## API

### MapSelect Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model | 所选位置信息（纯 emit，标准受控） | `Object` | - |
| vendor | 地图厂商 | `'amap'\|'qqmap'\|'google'\|'bmapgl'` | `'amap'` |
| map-key | 厂商 JSAPI key | `string` | - |
| security-js-code | 高德安全密钥 | `string` | - |
| search | 搜索配置 | `{ mode, endpoint?, handler?, debounceMs? }` | - |
| geocoder | 逆地理配置 | `{ handler?, endpoint?, vendorDirect? }` | - |
| value-key-alias | 字段别名映射 | `Object` | - |
| value-key-scope | 参与同步的字段子集 | `PoiKeys[]` | 全部 9 字段 |
| default-value | 默认中心点 | `Object` | - |
| disabled | 禁用 | `boolean` | `false` |
| clearable | 可清空 | `boolean` | `false` |
| map-style | 弹窗内地图样式 | `object` | `{ height: '300px' }` |
| show-name | 展示 POI 名称 | `boolean` | `false` |
| show-locate-me-button | 展示定位按钮 | `boolean` | `false` |
| show-edit-address-button | 展示编辑地址按钮 | `boolean` | `false` |
| show-map-tips | 展示顶部提示 | `boolean` | `true` |

### MapSelect Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| change | 地址变化时触发 | `(value, innerValue)` |
| init | 地图初始化完成 | `(value, fixedValue)` |
| geocoding | 逆地理解析中 | - |
| geocoded | 逆地理解析完成 | - |
| clear | 点击清空 | - |
| status-change | 引擎状态变化 | `(MapStatus)` |

### Map Props（内联使用）

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model | 位置信息 | `Object` | - |
| vendor | 厂商 | `string` | - |
| map-key | JSAPI key | `string` | - |
| default-center | 非受控初始中心 `[lng, lat]` | `Array` | - |
| default-zoom | 非受控初始缩放 | `number` | - |

### Map Events

| 事件名 | 说明 |
| --- | --- |
| click | 地图点击 |
| moveend | 拖动结束 |
| zoomend | 缩放结束 |
| status-change | loading/ready/error |

### Composables

```ts
import { useMap, useMapStatus, useMapEventBridge } from '@cedarjs/ui'

const map = useMap()           // 地图引擎实例
const status = useMapStatus()  // { phase: 'loading'|'ready'|'error' }
const bridge = useMapEventBridge() // subscribe / once→Promise
```

### 全局配置

```ts
import { initCedarMap } from '@cedarjs/ui'

initCedarMap({
  vendor: 'amap',
  key: 'YOUR_KEY',
  securityJsCode: 'YOUR_SEC',
  plugins: ['Geocoder', 'AutoComplete', 'PlaceSearch'],
})
```

## 类型定义

### PoiKeys（9 个标准字段）

```ts
type PoiKeys =
  | 'longitude' | 'latitude' | 'address' | 'name'
  | 'province' | 'city' | 'adcode' | 'countryCode' | 'country'
```

### MapSearchConfig

```ts
interface MapSearchConfig {
  mode: 'vendor' | 'endpoint' | 'handler'
  endpoint?: string
  handler?: (keywords: string) => Promise<unknown[]>
  debounceMs?: number
}
```

### MapGeocoderConfig

```ts
interface MapGeocoderConfig {
  handler?: (lng: number, lat: number) => Promise<unknown>
  endpoint?: string
  vendorDirect?: { key: string; url?: string }
}
```
