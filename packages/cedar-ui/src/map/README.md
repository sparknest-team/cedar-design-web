---
permalink: /components/map/
---

# Map

## 特殊说明

<demo src="./__demos__/auth.vue"></demo>

## 案例

### 基础用法

基础用法。

<demo src="./__demos__/basic.vue"></demo>

### google地图

google地图

<demo src="./__demos__/google.vue"></demo>

[//]: # '### v-model'
[//]: # '使用v-model语法，会自动更新值，并且不会丢失类型'
[//]: # '<demo src="./__demos__/use-vmodel.vue"></demo>'

## API

### Map Props

| 属性                    | 说明                                         | 类型                                         | 默认值           |
| ----------------------- | -------------------------------------------- | -------------------------------------------- | ---------------- |
| model-value(**v-model**)(**必填**) | 地图的初始值，表示所选位置的信息。 | `Object`                                     | -                |
| default-value            | 用来设置默认地图中心点                       | `{ [key in valueKeyAlias[keys]]: any }`      | -                |
| driver（废弃）           | 已无消费方，将在后续版本移除                 | `Object`                                     | `-`              |
| fetch                   | 请求层（需提供 get/post）                    | `{ get: Function; post: Function }`          | `-`              |
| geocoder-url             | 逆地理代理端点（相对/绝对 URL）              | `string`                                     | `-`              |
| geocoder-handler         | 完全接管逆地理解析                           | `(longitude: number, latitude: number) => Promise` | -          |
| base-path                | 地图的基础路径，配置获取地图数据的基础 URL。 | `String`                                     | `'/pe/powerpro'` |
| is-international         | 强制使用 google 地图（与 map-type 二选一，优先级更高） | `Boolean`                          | -                |
| show-name                | 是否展示悬浮框名称                           | `boolean`                                    | `false`          |
| show-locate-me-button      | 是否展示定位到当前位置按钮                 | `boolean`                                    | `false`          |
| show-edit-address-button   | 是否展示修改地点悬浮按钮                   | `boolean`                                    | `false`          |
| show-map-tips             | 是否展示地图上方tips                         | `boolean`                                    | `true`           |
| map-type                 | 要显示的地图类型。                           | `'amaps'\|'google'\|'qqmaps'`                | `'qqmaps'`       |
| map-key                  | 厂商 JSAPI key（推荐注入；缺省回退历史内置值，后续版本移除） | `string` | -                |
| security-js-code         | 高德安全密钥（2021-12 后申请的 key 必传）    | `string`                                     | -                |
| enable-gis-search         | 是否启用gis搜索(**开启时`fetch`为必传**)     | `boolean`                                    | `false`          |
| value-key-scope           | 一个字符串数组，表示要在地图上显示的值列表。 | `Array`                                      | `valueKeyScope`  |
| value-key-alias           | 一个对象，表示地图键到值的映射关系。         | `Object`                                     | `valueKeyAlias`  |

### MapSelect Props

| 属性         | 说明                                       | 类型      | 默认值               |
| ------------ | ------------------------------------------ | --------- | -------------------- |
| disabled     | 是否禁用                                   | `boolean` | `false`              |
| clearable    | 是否可清空                                 | `boolean` | `false`              |
| map-style    | 直接设置到地图上面的style，可以设置地图的高度。 | `object` | `{ height: '300px'}` |

MapSelect 同时支持上述全部 Map Props（透传给内部地图）。

### MapSelect Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| change | 地址变化时触发 | `(value: ModelValueType, innerValue)` |
| init   | 内部地图初始化完成时触发 | `(value, fixedValue)` |
| clear  | 点击清空按钮时触发 | `-` |

### Map Events

| 事件名          | 说明                       | 参数                      |
| --------------- | -------------------------- | ------------------------- |
| change          | 当地址发生变化时触发       | `(value: ModelValueType, innerValue)` |
| init            | 初始化地图完成时触发       | `(value: ModelValueType, fixedValue)` |
| loading:address | 选择地点，地址解析中触发   | `-`                       |
| loaded:address  | 选择地点，地址解析完成触发 | `-`                       |

## 类型定义

### valueKeyAlias

```ts
{
  longitude: 'longitude',
  latitude: 'latitude',
  address: 'address',
  name: 'name',
  adcode: 'adcode',
  city: 'city',
  countryCode: 'countryCode',
  country: 'country',
}
```

### valueKeyScope

```ts
;['longitude', 'latitude', 'address', 'name', 'adcode', 'city', 'country', 'countryCode']
```

### ModelValueType

ModelValueType里面的key取决于valueKeyAlias

```ts
interface ModelValueType {
  adcode?: string
  city?: string
  country?: string
  countryCode?: string
  address?: string
  latitude?: number
  longitude?: number
  name?: string
}
```

组件导出以下类型定义

```ts
import type { MapProps } from '@cedarjs/ui'
```
