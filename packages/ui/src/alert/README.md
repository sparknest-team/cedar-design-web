---
permalink: /components/alert/
---

# Alert 警告提示

五种变体分别是 `default`（实色）、`standard`（浅底加细描边）、`text`（文字）、`outline`（描边）和 `tonal`（浅底无描边）。

向用户显示警告的信息时，通过警告提示，展现需要关注的信息。

## 基础示例

### 基础用法

展现需要关注的信息，适用于简短的警告提示。

<demo src="./__demos__/basic.vue"></demo>

## 外观与状态

### 外观配置对比

standard、tonal 和 outline 的标题和正文分别使用主、次文本色。实色变体使用浅色文字，text 变体使用状态色文字。状态图标和 outline 描边使用强调色。standard 与 tonal 沿用 Section 的浅底色。CSS 变量表列出 :root 默认值，不含主题覆盖值。

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

需要中性状态时，使用 `status="default"`。

适用于提示信息的强调程度。调整变体、状态，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

#### 提示类型

警告提示有 `info`、`success`、`warning`、`danger`、`default` 五种类型。五种状态均默认展示图标。

</details>

<demo src="./__demos__/appearance-lab.vue"></demo>

## 内容与展示

### 标题、对齐与通栏

比较标题层级、内容居中与通栏布局。通栏用于页面级提示；操作和关闭能力另见后续示例。

<details>
<summary>配置说明与使用限制</summary>

#### 提示标题

通过设置 `title` 可以给警告提示添加标题。

#### 居中

通过设置 `center`，内容居中显示。

#### 顶部公告

通过设置 `banner`，可将警告提示作为顶部公告使用（去除边框和圆角）。

</details>

<demo src="./__demos__/content-comparison.vue"></demo>

### 隐藏图标

用 `#icon` 替换内置图标，或用 `:show-icon="false"` 隐藏图标。

通过设置 `:show-icon="false"` 来隐藏图标。

<demo src="./__demos__/show-icon.vue"></demo>

### 操作项

通过 `#action` 插槽自定义操作按钮。

<demo src="./__demos__/action.vue"></demo>

## 自定义与插槽

### 自定义图标

通过 `#icon` 插槽自定义前置图标。

<demo src="./__demos__/custom-icon.vue"></demo>

## 交互与控制

### 关闭入口与自定义图标

分别操作默认与自定义关闭入口，比较相同关闭能力的呈现方式。

<details>
<summary>配置说明与使用限制</summary>

#### 可关闭

关闭按钮支持点击、Space 与 Enter。close 表示开始关闭，closed 在退出动画结束后触发；若业务在 close 中直接卸载组件，就不能继续观察该实例的动画结束。每个 Alert 独立关闭；需要重开时由业务以新实例重建，不代表旧实例的内部可见状态自动恢复。

通过设置 `closable`，可开启关闭按钮。

#### 自定义关闭图标

关闭按钮支持键盘操作；close 只触发一次，closed 在离场动画完成后触发。

指定 `close-icon` slot，自定义关闭元素。

</details>

关闭入口的可访问名称使用通用语言词条 `common.close`，随当前语言作用域响应式更新；`close-icon` 仅替换图形。Cedar 通过 ConfigProvider 的 `locale.common.close` 定制，Maple 通过 LocaleProvider 语言包的 `'common.close'` 词条定制。

`elevation` 只接受布尔值或数字；数字层级请使用 `:elevation="4"`，字符串 `elevation="4"` 不属于公开类型。键盘关闭与点击统一发出 MouseEvent，`closed` 仍在退出动画结束后通知。

<demo src="./__demos__/dismiss-comparison.vue"></demo>

## API

### Alert Props

| 属性      | 说明                                                                  | 类型                                                | 默认值       |
| --------- | --------------------------------------------------------------------- | --------------------------------------------------- | ------------ |
| status | 警告提示的类型                                                        | `'info' \| 'success' \| 'warning' \| 'danger' \| 'default'` | `'info'`     |
| variant   | 视觉变体                                                              | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'`               | `'standard'` |
| color     | 自定义背景色（覆盖 type 派生背景）                                    | `string`                                            | -            |
| title     | 警告提示的标题                                                        | `string`                                            | -            |
| message   | 内容文本（亦可使用默认插槽）                                          | `string`                                            | -            |
| show-icon | 是否展示图标                                                          | `boolean`                                           | `true`       |
| closable  | 是否展示关闭按钮                                                      | `boolean`                                           | `false`      |
| banner    | 是否作为顶部公告使用（去除边框和圆角）                                | `boolean`                                           | `false`      |
| center    | 内容是否居中显示                                                      | `boolean`                                           | `false`      |
| elevation | 阴影层级，可选 `true` / `false` 或 `0-24`                             | `boolean \| number`                       | `false`      |

### Alert Events

| 事件名      | 说明               | 参数                          |
| ----------- | ------------------ | ----------------------------- |
| close       | 点击关闭按钮时触发 | `(event: MouseEvent) => void` |
| closed | 关闭动画结束后触发 | -                             |

### Alert Slots

| 插槽名     | 说明     | 参数 |
| ---------- | -------- | ---- |
| default    | 内容     | -    |
| icon       | 图标     | -    |
| title      | 标题     | -    |
| action     | 操作项   | -    |
| close-icon | 关闭图标 | -    |

## Types

```ts
import { Alert, type AlertProps, type AlertInstance } from '@cedar-design/ui-vue'
```

## CSS Variables

参见 `style/token.less`，所有变量以 `--c-alert-` 为前缀。覆盖示例：

```css
:root {
  --c-alert-padding-vertical: 12px;
  --c-alert-padding-horizontal: 20px;
}
```

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-alert-action-margin-left` | `var(--c-sys-space-5)` | `margin-inline-start` |
| `--c-alert-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-alert-border-width` | `var(--c-sys-border-width)` | `border` |
| `--c-alert-box-shadow` | `none` | `box-shadow` |
| `--c-alert-close-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-alert-close-margin-left` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-alert-default-danger-background-color` | `var(--c-sys-color-status-danger)` | `background-color` |
| `--c-alert-default-default-background-color` | `var(--c-sys-color-status-default)` | `background-color` |
| `--c-alert-default-default-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-alert-default-info-background-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-alert-default-solid-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-alert-default-success-background-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-alert-default-warning-background-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-alert-font-size-content` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-alert-font-size-title` | `var(--c-sys-font-size-lg)` | `font-size`, `min-height` |
| `--c-alert-font-weight-title` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-alert-icon-margin-right` | `var(--c-sys-space-4)` | `margin-inline-end` |
| `--c-alert-icon-size` | `16px` | `font-size` |
| `--c-alert-line-height` | `1.5715` | `line-height` |
| `--c-alert-line-height-title` | `1.5` | `line-height`, `min-height` |
| `--c-alert-outline-danger-border` | `var(--c-sys-color-status-danger)` | `border-color` |
| `--c-alert-outline-danger-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-danger-icon` | `var(--c-sys-color-status-danger)` | `color` |
| `--c-alert-outline-danger-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-outline-default-border` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-alert-outline-default-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-default-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-default-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-outline-info-border` | `var(--c-sys-color-status-info)` | `border-color` |
| `--c-alert-outline-info-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-info-icon` | `var(--c-sys-color-status-info)` | `color` |
| `--c-alert-outline-info-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-outline-success-border` | `var(--c-sys-color-status-success)` | `border-color` |
| `--c-alert-outline-success-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-success-icon` | `var(--c-sys-color-status-success)` | `color` |
| `--c-alert-outline-success-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-outline-warning-border` | `var(--c-sys-color-status-warning)` | `border-color` |
| `--c-alert-outline-warning-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-warning-icon` | `var(--c-sys-color-status-warning)` | `color` |
| `--c-alert-outline-warning-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-alert-padding-horizontal-with-title` | `var(--c-sys-space-6)` | `padding` |
| `--c-alert-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-alert-padding-vertical-with-title` | `var(--c-sys-space-6)` | `padding` |
| `--c-alert-standard-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-danger-border` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color` |
| `--c-alert-standard-danger-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-danger-icon` | `var(--c-sys-color-status-danger)` | `color` |
| `--c-alert-standard-danger-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-standard-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) 5%, var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-default-border` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-alert-standard-default-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-default-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-default-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-standard-info-background-color` | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-info-border` | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color` |
| `--c-alert-standard-info-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-info-icon` | `var(--c-sys-color-status-info)` | `color` |
| `--c-alert-standard-info-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-standard-success-background-color` | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-success-border` | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color` |
| `--c-alert-standard-success-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-success-icon` | `var(--c-sys-color-status-success)` | `color` |
| `--c-alert-standard-success-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-standard-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-warning-border` | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color` |
| `--c-alert-standard-warning-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-warning-icon` | `var(--c-sys-color-status-warning)` | `color` |
| `--c-alert-standard-warning-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-title-margin-bottom` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-alert-tonal-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-alert-tonal-danger-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-danger-icon` | `var(--c-sys-color-status-danger)` | `color` |
| `--c-alert-tonal-danger-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-tonal-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) var(--c-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--c-alert-tonal-default-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-default-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-default-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-tonal-info-background-color` | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-alert-tonal-info-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-info-icon` | `var(--c-sys-color-status-info)` | `color` |
| `--c-alert-tonal-info-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-tonal-success-background-color` | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-alert-tonal-success-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-success-icon` | `var(--c-sys-color-status-success)` | `color` |
| `--c-alert-tonal-success-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-tonal-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-alert-tonal-warning-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-warning-icon` | `var(--c-sys-color-status-warning)` | `color` |
| `--c-alert-tonal-warning-title` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-alert-border-radius: var(--c-sys-radius-md);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 `prefers-reduced-motion: reduce`；减少动效不会阻止加载状态或关闭事件更新。
