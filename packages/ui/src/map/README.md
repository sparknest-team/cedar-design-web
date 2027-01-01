---
permalink: /components/map/
---

# Map 地图

基于 `@sparknest/map-core` 多厂商适配内核构建的地图选点组件，统一支持 AMap（高德）、QQMap（腾讯 2D）、QQMap GL（腾讯 WebGL `TMap`）、Google Maps 与 Baidu MapGL。组件内零内置密钥、零硬编码网关地址；厂商密钥、搜索与逆地理服务全部由应用通过 `setPropsDefaults` 或实例属性显式注入。

## 全局默认属性与局部覆盖

```ts
import {
  Map,
  MapSelect,
  createAdcodeResolver,
  type MapProps,
  type MapInstance,
  type MapExpose,
  type MapEmits,
  type MapSelectProps,
  type MapSelectInstance,
  type MapSelectExpose,
  type MapSelectEmits,
  type MapSelectSlots,
  type MapSelectReadSlotProps,
  type MapSelectPopupProps,
  type MapPoiKey,
  type MapFieldNames,
  type MapValue,
  type MapSuggestion,
  type MapStatus,
  type MapPhase,
  type MapLoadErrorSource,
} from '@cedar-design/ui-vue'

// 单属性回调与枚举类型请通过属性索引访问（如 MapProps['vendor'] / MapProps['geocoder'] / MapProps['search']）
// 底层引擎类型（MapProvider / ControlsPluginOptions / LocateResult / MapError 等）请直接从 @sparknest/map-core（或 /controls）导入

type MapPoiKey =
  | 'longitude'
  | 'latitude'
  | 'address'
  | 'name'
  | 'province'
  | 'city'
  | 'adcode'
  | 'countryCode'
  | 'country'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-map-border-radius` | `var(--c-sys-radius-lg)` | `border-radius` |
| `--c-map-canvas-background-color` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-map-glass-backdrop-filter` | `saturate(180%) blur(14px)` | `backdrop-filter` |
| `--c-map-glass-background-color` | `color-mix(in srgb, var(--c-sys-color-surface-overlay) 88%, transparent)` | `background-color` |
| `--c-map-glass-border-color` | `color-mix(in srgb, var(--c-sys-color-border-default) 80%, transparent)` | `border-color` |
| `--c-map-glass-shadow` | `var(--c-sys-shadow-md)` | `box-shadow` |
| `--c-map-min-height` | `280px` | `min-height` |
| `--c-map-poi-address-color` | `color-mix(in srgb, var(--c-sys-color-content-on-dark) 66%, transparent)` | `color` |
| `--c-map-poi-address-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-map-poi-background-color` | `var(--c-sys-color-surface-tooltip)` | `background-color` |
| `--c-map-poi-border-radius` | `var(--c-sys-radius-pill)` | `border-radius` |
| `--c-map-poi-edit-color` | `color-mix(in srgb, var(--c-sys-color-content-on-dark) 68%, transparent)` | `color` |
| `--c-map-poi-max-width` | `380px` | `max-width` |
| `--c-map-poi-name-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-map-poi-name-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-map-poi-name-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-map-poi-padding-horizontal` | `var(--c-sys-space-7)` | `padding` |
| `--c-map-poi-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-map-poi-shadow` | `var(--c-sys-shadow-lg)` | `box-shadow` |
| `--c-map-poi-translate-y` | `-12px` | `transform` |
| `--c-map-position-dot-color` | `var(--c-sys-color-surface-tooltip)` | `color` |
| `--c-map-position-dot-size` | `10px` | `width`, `height` |
| `--c-map-search-border-radius` | `var(--c-sys-radius-lg)` | `border-radius` |
| `--c-map-search-box-padding-horizontal` | `var(--c-sys-space-2)` | `padding` |
| `--c-map-search-box-padding-vertical` | `var(--c-sys-space-2)` | `padding` |
| `--c-map-search-empty-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-map-search-empty-padding` | `var(--c-sys-space-6)` | `padding` |
| `--c-map-search-item-address-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-map-search-item-address-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-map-search-item-background-color-hover` | `var(--c-sys-option-background-color-hover)` | `background-color` |
| `--c-map-search-item-background-color-selected` | `var(--c-sys-option-background-color-selected)` | `background-color` |
| `--c-map-search-item-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-map-search-item-name-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-map-search-item-name-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-map-search-item-padding-horizontal` | `var(--c-sys-space-4)` | `padding` |
| `--c-map-search-item-padding-vertical` | `var(--c-sys-space-3)` | `padding` |
| `--c-map-search-margin` | `var(--c-sys-space-5)` | `margin` |
| `--c-map-search-width` | `300px` | `width` |
| `--c-map-sheet-border-radius` | `var(--c-sys-radius-lg)` | `border-radius` |
| `--c-map-sheet-header-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-map-sheet-header-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-map-tips-background-color` | `color-mix(in srgb, var(--c-sys-color-surface-overlay) 82%, transparent)` | `background-color` |
| `--c-map-tips-border-radius` | `var(--c-sys-radius-pill)` | `border-radius` |
| `--c-map-tips-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-map-tips-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-map-tips-padding-horizontal` | `var(--c-sys-space-5)` | `padding` |
| `--c-map-tips-padding-vertical` | `var(--c-sys-space-2)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-map-search-width: 320px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。控件插件通过中立变量 `--sparknest-map-control-*` 在 `&__viewport` 内桥接至 `--c-sys-*`，需要单独定制控件外观时可覆盖对应 `--sparknest-map-control-*` 变量。内部变量不属于公共 API。

<!-- component-css-variables:end -->
