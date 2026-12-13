---
permalink: /components/badge/
---

# Badge

## 基础示例

### 基础用法

<demo src="./__demos__/basic.vue"></demo>

## 外观与状态

### 状态和颜色

bg-color 兜底和 danger 填充均使用红色背景与白色文字：浅色主题为 danger 第 7 阶，暗色主题为第 4 阶。中性固定浅灰与 secondary/tertiary 灰阶是有意的组件配色；border-color 隔离环可按宿主表面覆盖。自定义 color/text-color 由调用方保证对比度。

<demo src="./__demos__/color.vue"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于通知数量和标记。调整变体、状态、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="./__demos__/appearance-lab.vue"></demo>

## 布局与排列

### 位置与偏移

<demo src="./__demos__/position.vue"></demo>

## 内容与展示

### 内联与独立展示

<demo src="./__demos__/inline.vue"></demo>

### 小圆点

<demo src="./__demos__/dot.vue"></demo>

### 最大值与零值

<demo src="./__demos__/max.vue"></demo>

### 显示与隐藏

<demo src="./__demos__/show.vue"></demo>

## 自定义与插槽

### 自定义内容

<demo src="./__demos__/content.vue"></demo>

## API

<!-- same-source-api:start -->

数字内容支持有限非负数；零仅在 `show-zero` 为真时显示，点状和 `content` 插槽也遵循此规则。字符串原样显示，包括字符串 `0`。负数和非有限数字不显示。`max=0` 表示不截断，无效上限回退为 99；偏移支持有限负数，无效偏移按 0 处理。浮动模式下正偏移从锚边向内，中点位置的正纵向偏移向下；内联模式忽略横向偏移，纵向偏移按 start/end 使用不同的块方向边距。默认插槽存在即视为有宿主，即使插槽内容为空；`content` 插槽优先于默认徽标，但仍受 `show` 和数字零值规则约束。

### Badge Props

| 参数名          | 描述                                                                               | 类型                                                           |   默认值    |
| --------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------- | :---------: |
| description     | 徽标的描述文本                                                                     | `string`                                                       |     `-`     |
| content         | 徽标内容。省略时显示圆点。 | `number \| string`                                             |     `-`     |
| max             | 徽标最大显示数值，如果content超过这个数值会显示为`${max}+`，content 为数字时有效。 | `number`                                                       |    `99`     |
| dot             | 显示为小红点                                                                       | `boolean`                                                      |   `false`   |
| offset-x        | 设置徽标位置的偏移X，mode为inline时无效。                                          | `number`                                                       |     `0`     |
| offset-y        | 设置徽标位置的偏移Y。                                                              | `number`                                                       |     `0`     |
| color           | 徽标的背景色，也可以设置自定义色值                                                 | `string`                                                       |     `-`     |
| text-color      | 徽标显示的内容颜色                                                                 | `string`                                                       |     `-`     |
| mode            | 徽标的类型 没有默认插槽且 description 为空时，自动使用行内展示。 | `'floating' \| 'inline'`                                       | `floating`  |
| position        | 浮动徽标在宿主盒子中的物理角落或左右中点，默认 top-right；只在 floating 模式生效，RTL 不反转 | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'left' \| 'right'` | `top-right` |
| inline-position | 内联徽标位于宿主内容的逻辑 start 或 end，默认 end；仅 inline 模式生效 | `'start' \| 'end'`                                             |    `end`    |
| size            | 徽标的尺寸                                                                         | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                         |    `md`     |
| status          | 徽标的状态                                                                         | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` |  `danger`   |
| show            | 是否显示徽标                                                                       | `boolean`                                                      |   `true`    |
| show-zero       | 徽标为0时是否显示                                                                  | `boolean`                                                      |   `false`   |
| variant         | 徽标的变体                                                                         | `'default' \| 'outline' \| 'tonal'`                            |  `default`  |

### Badge Events

无组件自定义事件。

### Badge Slots

| 插槽名  | 说明             | 参数 |
| ------- | ---------------- | ---- |
| default | 徽标的描述文本   | -    |
| content | 徽标中显示的内容 | -    |

### Badge Methods

无公开方法。

<!-- same-source-api:end -->

## Types

```ts
import { Badge, type BadgeProps, type BadgeInstance } from '@cedar-design/ui-vue'
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/themes/) 进行样式定制。

填充徽标的配色以 Button 为准：primary、info、success、warning、danger、secondary 使用 `content-on-dark`；default 在亮色为黑底白字、暗色为浅灰底深字；tertiary 在亮色使用 `content-on-dark`，暗色使用 `content-primary`。默认通知徽标使用红底白字。

彩色轮廓文字和描边与 Button 一致，使用对应的 `content-brand` / `content-info` / `content-success` / `content-warning` / `content-danger` 语义色；secondary 与 tertiary 轮廓均使用 `content-secondary` 保持可读性。`variant-outline-bg-color` 对所有状态均生效，默认透明。`color` 属性覆盖轮廓文字和描边，`text-color` 进一步覆盖文字；二者均保留背景变量的控制权。自定义前景或背景后须重新验证对比度。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-badge-bg-color` | `rgb(var(--c-danger-7))` | `background-color` |
| `--c-badge-border-color` | `var(--c-sys-color-surface-default)` | `background-color`, `box-shadow` |
| `--c-badge-description-size-lg-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-badge-description-size-md-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-badge-description-size-sm-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-description-size-xl-font-size` | `var(--c-sys-font-size-xl)` | `font-size` |
| `--c-badge-description-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-description-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-badge-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-badge-offset` | `2px` | `bottom`, `left`, `right`, `top` |
| `--c-badge-ring-width` | `2px` | `box-shadow`, `line-height` |
| `--c-badge-size-lg-border-radius` | `28px` | `border-radius` |
| `--c-badge-size-lg-dot-height` | `7px` | `height` |
| `--c-badge-size-lg-dot-width` | `7px` | `width` |
| `--c-badge-size-lg-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-badge-size-lg-height` | `28px` | `line-height`, `min-width` |
| `--c-badge-size-lg-padding` | `0 var(--c-sys-space-4)` | `padding` |
| `--c-badge-size-lg-scale` | `1` | `transform` |
| `--c-badge-size-lg-space` | `var(--c-sys-space-3)` | `margin-inline` |
| `--c-badge-size-md-border-radius` | `24px` | `border-radius` |
| `--c-badge-size-md-dot-height` | `6px` | `height` |
| `--c-badge-size-md-dot-width` | `6px` | `width` |
| `--c-badge-size-md-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-size-md-height` | `24px` | `line-height`, `min-width` |
| `--c-badge-size-md-padding` | `0 var(--c-sys-space-4)` | `padding` |
| `--c-badge-size-md-scale` | `1` | `transform` |
| `--c-badge-size-md-space` | `var(--c-sys-space-3)` | `margin-inline` |
| `--c-badge-size-sm-border-radius` | `20px` | `border-radius` |
| `--c-badge-size-sm-dot-height` | `5px` | `height` |
| `--c-badge-size-sm-dot-width` | `5px` | `width` |
| `--c-badge-size-sm-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-size-sm-height` | `20px` | `line-height`, `min-width` |
| `--c-badge-size-sm-padding` | `0 var(--c-sys-space-3)` | `padding` |
| `--c-badge-size-sm-scale` | `0.8333` | `transform` |
| `--c-badge-size-sm-space` | `var(--c-sys-space-1)` | `margin-inline` |
| `--c-badge-size-xl-border-radius` | `32px` | `border-radius` |
| `--c-badge-size-xl-dot-height` | `8px` | `height` |
| `--c-badge-size-xl-dot-width` | `8px` | `width` |
| `--c-badge-size-xl-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-badge-size-xl-height` | `32px` | `line-height`, `min-width` |
| `--c-badge-size-xl-padding` | `0 10px` | `padding` |
| `--c-badge-size-xl-scale` | `1` | `transform` |
| `--c-badge-size-xl-space` | `var(--c-sys-space-4)` | `margin-inline` |
| `--c-badge-size-xs-border-radius` | `20px` | `border-radius` |
| `--c-badge-size-xs-dot-height` | `4px` | `height` |
| `--c-badge-size-xs-dot-width` | `4px` | `width` |
| `--c-badge-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-size-xs-height` | `20px` | `line-height`, `min-width` |
| `--c-badge-size-xs-padding` | `0 var(--c-sys-space-3)` | `padding` |
| `--c-badge-size-xs-scale` | `0.6667` | `transform` |
| `--c-badge-size-xs-space` | `0px` | `margin-inline` |
| `--c-badge-status-danger-bg-color` | `rgb(var(--c-danger-7))`<br>`var(--c-sys-color-status-danger)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-status-danger-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-badge-status-default-bg-color` | `var(--c-color-black)`<br>`rgb(var(--c-gray-9))` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-status-default-text-color` | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme="dark"]`) | `color` |
| `--c-badge-status-info-bg-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-badge-status-info-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-badge-status-primary-bg-color` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-badge-status-primary-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-badge-status-secondary-bg-color` | `rgb(var(--c-gray-7))`<br>`rgb(var(--c-gray-4))` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-status-secondary-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-badge-status-success-bg-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-badge-status-success-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-badge-status-tertiary-bg-color` | `rgb(var(--c-gray-6))`<br>`rgb(var(--c-gray-2))` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-status-tertiary-text-color` | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-primary)` (`:root[cedar-theme="dark"]`) | `color` |
| `--c-badge-status-warning-bg-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-badge-status-warning-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-badge-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-badge-variant-outline-bg-color` | `transparent` | `background-color` |
| `--c-badge-variant-outline-status-danger-text-color` | `var(--c-sys-color-content-danger)` | `border`, `color` |
| `--c-badge-variant-outline-status-default-text-color` | `var(--c-sys-color-content-primary)` | `border`, `color` |
| `--c-badge-variant-outline-status-info-text-color` | `var(--c-sys-color-content-info)` | `border`, `color` |
| `--c-badge-variant-outline-status-primary-text-color` | `var(--c-sys-color-content-brand)` | `border`, `color` |
| `--c-badge-variant-outline-status-secondary-text-color` | `var(--c-sys-color-content-secondary)` | `border`, `color` |
| `--c-badge-variant-outline-status-success-text-color` | `var(--c-sys-color-content-success)` | `border`, `color` |
| `--c-badge-variant-outline-status-tertiary-text-color` | `var(--c-sys-color-content-tertiary)` | `border`, `color` |
| `--c-badge-variant-outline-status-warning-text-color` | `var(--c-sys-color-content-warning)` | `border`, `color` |
| `--c-badge-variant-outline-text-color` | `var(--c-sys-color-content-danger)` | `border`, `color` |
| `--c-badge-variant-tonal-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-danger) 18%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-danger-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-danger) 18%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-danger-text-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-badge-variant-tonal-status-default-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 12%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-default-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-badge-variant-tonal-status-info-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-info) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-info) 18%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-info-text-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-badge-variant-tonal-status-primary-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-brand) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-brand) 18%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-primary-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-badge-variant-tonal-status-secondary-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) 7%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 8%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-secondary-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-badge-variant-tonal-status-success-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-success) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-success) 18%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-success-text-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-badge-variant-tonal-status-tertiary-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-tertiary) 5%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 4%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-tertiary-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-badge-variant-tonal-status-warning-bg-color` | `color-mix(in srgb, var(--c-sys-color-content-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-warning) 18%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color` |
| `--c-badge-variant-tonal-status-warning-text-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-badge-variant-tonal-text-color` | `var(--c-sys-color-content-danger)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-badge-bg-color: rgb(var(--c-danger-7));
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
