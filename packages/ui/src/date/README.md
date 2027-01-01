---
title: Date 日期
description: "表单日期字段。通过 type 切换年/月/周/日/季度；面板请使用 DatePicker。"
permalink: /components/date/
---

# Date 日期字段

选择一个日期。用 `format` 设置输入框文字，用 `value-format` 设置提交值的格式。

## 基础示例

### 日期

用方向键浏览日期，按 Escape 关闭弹层。

展开时，原生 combobox 通过 `aria-controls` 关联当前实例的命名弹层；关闭后同步更新状态并移除关联。`aria-label`、`aria-describedby` 可传递给原生控件。自定义 selected/触发插槽需自行保留可访问名称、键盘操作和状态关联。

<demo src="./__demos__/basic.vue"></demo>

### 日期时间

<demo src="./__demos__/show-time.vue"></demo>

### 使用格式化的值

同一个日期可以保存为字符串、Date 对象或时间戳。切换格式后查看绑定值。

<demo src="./__demos__/value-formats.vue"></demo>

### 月份

<demo src="./__demos__/month.vue"></demo>

### 年份

<demo src="./__demos__/year.vue"></demo>

### 季度

<demo src="./__demos__/quarter.vue"></demo>

### 周

<demo src="./__demos__/week.vue"></demo>

## 外观与日期展示

### 外观配置对比

#### 外观组合

<demo src="./__demos__/appearance-lab.vue"></demo>

### 表单控件尺寸对照

<demo src="../field-decorator/__demos__/control-sizes.vue"></demo>

### 选择类型总览

<demo src="./__demos__/type.vue"></demo>

### 日期语言的实例隔离

显示文字随界面语言变化。带月份名称的 `value-format` 仍按英文读写，切换语言不会改动已保存的值。

<demo src="./picker/__demos__/locale-isolation.vue"></demo>

## 值模型与输入

### 字符串模型：年月日、年月与月日范围

显示月日但需要区分年份时，把年份保留在 `value-format` 中。

<demo src="./__demos__/string-values.vue"></demo>

### 周与季度手输

<demo src="./picker/__demos__/period-text.vue"></demo>

### 手输与面板选择

<demo src="./picker/__demos__/text-entry.vue"></demo>

## 交互与字段配置

### 交互状态对比

#### 交互状态切换

<demo src="./__demos__/state-lab.vue"></demo>

### 受控关闭被拒绝

<demo src="./__demos__/rejected-close.vue"></demo>

### 字段视口与快捷项事件

<demo src="./picker/__demos__/field-panel-tools.vue"></demo>

### 统一字段与提交

<demo src="./__demos__/field-protocol.vue"></demo>

### 字段与嵌入式面板

面板中的选择先写入草稿。需要确认时，取消会保留原值。

<demo src="./picker/__demos__/entry-boundary.vue"></demo>

### 透传配置边界与优先级

<demo src="./__demos__/passthrough-options.vue"></demo>

### 复制与编辑

设为 `icon` 后可在输入框中选取和复制文字，点图标或使用键盘打开面板。

<demo src="./__demos__/open-trigger-target.vue"></demo>

## DatePicker

### 基础示例

#### 基本用法

<demo src="./picker/__demos__/basic.vue"></demo>

### 日期视图与展示

#### 选择类型

<demo src="./picker/__demos__/mode.vue"></demo>

#### 月份标签

<demo src="./picker/__demos__/month-labels.vue"></demo>

#### 窄屏与组合面板

<demo src="./picker/__demos__/responsive-panels.vue"></demo>

### 时间与选择规则

#### 带时间

<demo src="./picker/__demos__/show-time.vue"></demo>

#### 禁用部分日期

<demo src="./picker/__demos__/disabled-parts.vue"></demo>

#### 当前日期与范围策略

<demo src="./picker/__demos__/current-range.vue"></demo>

#### 内嵌时间与滚轮展示

<demo src="./picker/__demos__/time-presentation.vue"></demo>

### 快捷工具与定制

#### 预设快捷选择

<demo src="./picker/__demos__/short-cuts.vue"></demo>

#### 额外页脚

<demo src="./picker/__demos__/footer.vue"></demo>

#### 快捷选项与日历视口

翻月改变可见日期，选择快捷项才会改变选择。

<demo src="./picker/__demos__/panel-tools.vue"></demo>

## API

### Date Props

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `before-commit` | 显式字段保存守卫，使用 payload、done、context | `FormBeforeFieldCommit` | `undefined` |
| `clearable` | 允许清除；不会绕过禁用、只读或等待状态 | `boolean` | `true` |
| `date-picker-props` | 日期面板展示选项，根拥有模型、规则和类型 | `DatePickerOptions` | `{}` |
| `default-open` | 非受控初始开关，仅创建时读取 | `boolean` | `false` |
| `default-value` | 非受控初始值，仅创建时读取 | `Date \| string \| number` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `false` |
| `disabled` | 禁用交互；字段未设时继承 FormItem/Form | `boolean` | 继承，最终 false |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `edit-mode` | 字段编辑模式；未设时继承 FormItem/Form | `FormFieldEditMode`<br>`'direct' \| 'click' \| 'dblclick'` | 继承，最终 direct |
| `empty-text` | 纯阅读模式的空内容文字 | `string` | 继承，最终 '-' |
| `empty-value` | 清空后写入的值，也可用函数返回。省略时写入 `undefined` | `Date \| string \| number \| null \| (() => Date \| string \| number \| null \| undefined)` | `undefined` |
| `empty-values` | 空值识别列表，覆盖而不合并 | `readonly unknown[]` | 继承/组件族默认 |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus` | `undefined` |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `hint` | 浮动占位提示；存在 Form 外置标签时不浮动 | `boolean` | `false` |
| `input-editable` | 允许手输；不影响面板选择入口 | `boolean` | `true` |
| `loading` | 手动加载反馈，不从事件返回值推导 | `boolean` | `false` |
| `loading-mode` | 字段加载展示模式 | `default \| line` | default |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `Date \| string \| number` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `Date \| string \| number` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `Date \| string \| number \| null` | `undefined` |
| `open` | 受控编辑层开关 | `boolean` | `undefined` |
| `open-trigger-target` | 点击整个字段或仅图标打开；不限制键盘打开 | `field \| icon` | field |
| `placeholder` | 字段占位文字，未设跟随 Locale | `string` | `undefined` |
| `popup-container` | 编辑层挂载容器，false 保持原位 | `PopupContainer` | 共享容器缺省 |
| `popup-props` | Trigger 展示配置；运行时过滤根状态、模型、规则和控制监听器 | `Record<string, unknown>` | `{}` |
| `read-pretty` | 纯阅读展示，不渲染编辑器；独立于 readonly | `boolean` | 继承，最终 false |
| `readonly` | 只读；字段可聚焦复制，不改值或展开编辑 | `boolean` | 继承，最终 false |
| `separator` | 内容拼接或起止显示的分隔文字，允许空串 | `string` | `, ` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `size` | 五档尺寸；字段遵循表单继承 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | 继承，最终 md |
| `time-picker-props` | Cedar 日期内时间面板展示配置，不接管日期模型/规则 | `DateTimePickerOptions` | `{}` |
| `time-zone` | 可传 IANA 时区名（如 `Asia/Shanghai`）。字符串按目标时区的当地时间解析，Date 对象和时间戳表示实际时刻。夏令时跳过的时间无法提交，重复的时间取第一次。 | `string` | 系统本地时区 |
| `type` | 选择日期的粒度 | `date \| month \| year \| week \| quarter` | `date` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |
| `variant` | 字段外观 | `filled \| outline \| standard` | `outline` |

### Date Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 提交值时请求同步 v-model。 | `value: Date \| string \| number \| null \| undefined` |
| `change` | 提交值发生变化。 | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `select` | 用户选择候选值，更新草稿。 | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `update:pickerValue` | 导航时请求更新可见日期。 | `value: Date \| string \| number` |
| `picker-value-change` | 日历视口发生变化。 | `value: Date \| string \| number, dates: Date \| undefined, texts: string` |
| `select-shortcut` | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DateProps['shortcuts']>[number]` |
| `clear` | 用户执行清空操作。 | 无参数 |
| `click` | 用户点击字段触发区。 | `event: Event` |
| `focus` | 焦点进入字段。 | 无参数 |
| `blur` | 焦点离开字段。 | 无参数 |
| `update:open` | 请求同步打开状态，供 v-model:open 使用。 | `open: boolean` |
| `open-change` | 请求展开或收起。 | `open: boolean` |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。

### Date Slots

| 插槽 | 用途 | 参数 |
| --- | --- | --- |
| `default` | 替换触发区，保留控件名称及键盘入口 | — |
| `selected` | 自定义选中值的显示 | — |
| `prefix / suffix` | 在值之前或之后添加内容 | — |
| `suffix-icon` | 自定义展开图标 | `{ focus, popupOpen }` |
| `clear-icon` | 自定义清空按钮 | `{ clear }` |
| `read` | 自定义纯阅读内容 | `{ value, text }` |
| `cell` | 自定义日历单元格 | `{ date }` |
| `extra` | 在面板底部添加内容 | — |
| `actions` | 替换确认和“此刻”按钮，按对应的禁用状态绑定按钮 | `{ confirm, disabled, selectNow, nowDisabled }` |

### Date Methods

| 方法 | 用途 |
| --- | --- |
| `focus()` | 聚焦日期输入框 |
| `blur()` | 让输入框失焦 |

### DatePicker Props

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `abbreviation` | 月份网格使用缩写，false 使用完整月份名 | `boolean` | `true` |
| `day-start-of-week` | 每周第一天，仅日历展示，整数 0～6 | `DateWeekStart` | `0` |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-value` | 非受控初始值，仅创建时读取 | `Date \| string \| number` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `true` |
| `disabled` | 禁用面板选择和提交 | `boolean` | `false` |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `empty-value` | 清空后写入的值，也可用函数返回。省略时写入 `undefined` | `Date \| string \| number \| null \| (() => Date \| string \| number \| null \| undefined)` | `undefined` |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `Date \| string \| number` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `Date \| string \| number` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `Date \| string \| number \| null` | `undefined` |
| `picker-value` | 受控日历视口，不是选中值；范围视口含两个日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `preview-shortcut` | 悬停/聚焦快捷项时预览，不提交 | `boolean` | `true` |
| `readonly` | 只读面板，不改变候选或提交 | `boolean` | `false` |
| `shortcuts` | 快捷项；值或按需执行的同步值工厂，可含 format/disabled | `DateProps['shortcuts']` | `[]` |
| `shortcuts-position` | 快捷项位置 | `left \| bottom \| right` | `bottom` |
| `show-current` | 仅高亮当前日期，不改变选择或模型 | `boolean` | `true` |
| `show-now-button` | 显示“此刻”按钮，多选模式下隐藏 | `boolean` | `true` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `time-picker-props` | Cedar 日期内时间面板展示配置，不接管日期模型/规则 | `DateTimePickerOptions` | `{}` |
| `time-zone` | 可传 IANA 时区名（如 `Asia/Shanghai`）。字符串按目标时区的当地时间解析，Date 对象和时间戳表示实际时刻。夏令时跳过的时间无法提交，重复的时间取第一次。 | `string` | 系统本地时区 |
| `type` | 选择日期的粒度 | `date \| month \| year \| week \| quarter` | `date` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |

### DatePicker Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 提交值时请求同步 v-model。 | `value: Date \| string \| number \| null \| undefined` |
| `change` | 提交值发生变化。 | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `select` | 用户选择候选值，更新草稿。 | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `confirm` | 用户确认有效选择。 | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `update:pickerValue` | 导航时请求更新可见日期。 | `value: Date \| string \| number` |
| `picker-value-change` | 日历视口发生变化。 | `value: Date \| string \| number, dates: Date \| undefined, texts: string` |
| `select-shortcut` | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DatePickerProps['shortcuts']>[number]` |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。

### DatePicker Slots

| 插槽 | 用途 | 参数 |
| --- | --- | --- |
| `cell` | 自定义日历单元格 | `{ date }` |
| `extra` | 在面板底部添加内容 | — |
| `actions` | 替换确认和“此刻”按钮，按对应的禁用状态绑定按钮 | `{ confirm, disabled, selectNow, nowDisabled }` |

## Types

```ts
import {
  Date as DateField,
  DatePicker,
  type DateProps,
  type DateInstance,
  type DatePickerProps,
  type DatePickerInstance,
} from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-date-picker-actions-padding` | `8px 12px` | `padding` |
| `--c-date-picker-body-padding-horizontal` | `var(--c-spacing-7)` | `padding` |
| `--c-date-picker-body-padding-vertical` | `14px` | `padding` |
| `--c-date-picker-box-shadow` | `var(--c-shadow1-down)` | `box-shadow` |
| `--c-date-picker-button-confirm-margin-vertical` | `5px` | `margin` |
| `--c-date-picker-cell-background-color-disabled` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-date-picker-cell-background-color-hover-in-range` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-date-picker-cell-background-color-in-range` | `var(--c-color-primary-light-1)` | `background-color` |
| `--c-date-picker-cell-font-size` | `var(--c-font-size-body-3)` | `font-size` |
| `--c-date-picker-cell-font-weight-in-view` | `var(--c-font-weight-500)` | `font-weight` |
| `--c-date-picker-cell-hover-range-boundary-background-color` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-date-picker-cell-range-boundary-background-color` | `var(--c-primary-6)` | `background-color` |
| `--c-date-picker-cell-range-boundary-text-color` | `var(--c-color-white)` | `color` |
| `--c-date-picker-cell-text-color-in-view` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-date-picker-cell-text-color-not-in-view` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-date-picker-container-border-radius` | `var(--c-border-radius-md)` | `border-radius` |
| `--c-date-picker-container-min-height` | `var(--c-size-15)` | `min-height` |
| `--c-date-picker-datetime-popover-width` | `calc(var(--c-date-picker-panel-date-width) + var(--c-date-picker-time-panel-min-width) + 2px)` | `flex`, `width` |
| `--c-date-picker-footer-button-wrapper-padding-horizontal` | `var(--c-spacing-4)` | `padding` |
| `--c-date-picker-footer-button-wrapper-padding-vertical` | `3px` | `padding` |
| `--c-date-picker-footer-extra-font-size` | `var(--c-font-size-body-1)` | `font-size` |
| `--c-date-picker-footer-extra-padding-horizontal` | `var(--c-spacing-9)` | `padding` |
| `--c-date-picker-footer-extra-padding-vertical` | `var(--c-spacing-4)` | `padding` |
| `--c-date-picker-footer-now-height` | `var(--c-size-9)` | `height`, `line-height` |
| `--c-date-picker-header-label-border-radius` | `var(--c-border-radius-sm)` | `border-radius` |
| `--c-date-picker-header-label-padding` | `var(--c-spacing-1)` | `padding` |
| `--c-date-picker-header-padding-horizontal` | `var(--c-spacing-7)` | `padding` |
| `--c-date-picker-header-padding-vertical` | `var(--c-spacing-4)` | `padding` |
| `--c-date-picker-header-title-font-size` | `var(--c-font-size-body-3)` | `font-size` |
| `--c-date-picker-header-title-line-height` | `var(--c-size-6)` | `line-height` |
| `--c-date-picker-panel-background-color` | `var(--c-sys-color-surface-overlay)` | `background` |
| `--c-date-picker-panel-border` | `var(--c-sys-color-border-default)` | `border`, `border-block-start` |
| `--c-date-picker-panel-border-color` | `var(--c-color-neutral-3)` | `border`, `border-bottom`, `border-image`, `border-inline-start`, `border-left`, `border-right`, `border-top` |
| `--c-date-picker-panel-cell-background-color-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-date-picker-panel-cell-background-color-selected` | `var(--c-primary-6)` | `background-color` |
| `--c-date-picker-panel-cell-border-radius` | `var(--c-date-picker-panel-cell-circle-height)` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--c-date-picker-panel-cell-boundary-border-radius` | `var(--c-date-picker-panel-cell-circle-height)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--c-date-picker-panel-cell-circle-height` | `var(--c-size-6)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `height`, `line-height`, `min-width`, `width` |
| `--c-date-picker-panel-cell-padding-vertical` | `var(--c-spacing-2)` | `padding`, `padding-inline-end`, `padding-inline-start` |
| `--c-date-picker-panel-cell-selected-border-radius` | `var(--c-border-radius-circle)` | `border-radius` |
| `--c-date-picker-panel-cell-text-color-hover` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-date-picker-panel-cell-text-color-selected` | `var(--c-color-white)` | `color` |
| `--c-date-picker-panel-current-time-dot-color` | `var(--c-primary-6)` | `background-color` |
| `--c-date-picker-panel-date-width` | `265px` | `flex`, `width` |
| `--c-date-picker-panel-label-background-color-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-date-picker-panel-month-width` | `265px` | `width` |
| `--c-date-picker-panel-preferred-width` | `var(--c-date-picker-popover-width)` | `flex`, `width` |
| `--c-date-picker-panel-quarter-width` | `265px` | `width` |
| `--c-date-picker-panel-border-radius` | `8px` | `border-radius` |
| `--c-date-picker-panel-time-cell-spacing-horizontal` | `var(--c-spacing-2)` | `padding` |
| `--c-date-picker-panel-time-cell-width` | `var(--c-size-9)` | `width` |
| `--c-date-picker-panel-time-padding` | `var(--c-spacing-3)` | `padding` |
| `--c-date-picker-panel-time-padding-horizontal` | `var(--c-spacing-5)` | `padding-inline-start` |
| `--c-date-picker-panel-week-width` | `298px` | `flex`, `width` |
| `--c-date-picker-panel-year-width` | `265px` | `width` |
| `--c-date-picker-popover-gap` | `32px` | `max-height`, `max-width` |
| `--c-date-picker-popover-max-height` | `calc(100dvh - var(--c-date-picker-popover-gap))` | `max-height` |
| `--c-date-picker-popover-width` | `calc(var(--c-date-picker-panel-date-width) + 2px)` | `flex`, `width` |
| `--c-date-picker-preview-outline` | `1px dashed var(--c-sys-color-action-primary)` | `outline` |
| `--c-date-picker-quick-time-width` | `76px` | `flex`, `grid-template-columns`, `width` |
| `--c-date-picker-range-panel-min-width` | `224px` | `min-width` |
| `--c-date-picker-range-popover-width` | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)` | `flex`, `width` |
| `--c-date-picker-row-padding-vertical` | `var(--c-spacing-1)` | `padding` |
| `--c-date-picker-shortcuts-text-color-active` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-date-picker-shortcuts-column-width` | `128px` | `flex`, `width` |
| `--c-date-picker-shortcuts-inline-item-margin-right` | `var(--c-spacing-5)` | `margin-inline` |
| `--c-date-picker-shortcuts-inline-item-margin-vertical` | `5px` | `margin-block` |
| `--c-date-picker-shortcuts-item-padding-horizontal` | `var(--c-spacing-7)` | `padding` |
| `--c-date-picker-shortcuts-item-padding-vertical` | `var(--c-spacing-3)` | `padding` |
| `--c-date-picker-shortcuts-margin-top` | `var(--c-spacing-5)` | `margin` |
| `--c-date-picker-shortcuts-max-height` | `300px` | `max-height` |
| `--c-date-picker-shortcuts-placement-item-margin-vertical` | `5px` | `margin` |
| `--c-date-picker-shortcuts-placement-padding-horizontal` | `var(--c-spacing-4)` | `padding` |
| `--c-date-picker-shortcuts-placement-padding-vertical` | `5px` | `padding` |
| `--c-date-picker-shortcuts-width` | `106px` | `width` |
| `--c-date-picker-switch-icon-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-date-picker-switch-icon-background-color-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-date-picker-switch-icon-border-radius` | `var(--c-border-radius-circle)` | `border-radius` |
| `--c-date-picker-switch-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-date-picker-switch-icon-font-size` | `var(--c-font-size-body-1)` | `font-size` |
| `--c-date-picker-switch-icon-margin` | `var(--c-spacing-1)` | `margin-left`, `margin-right` |
| `--c-date-picker-switch-icon-size` | `var(--c-size-6)` | `height`, `width` |
| `--c-date-picker-time-panel-min-width` | `160px` | `flex`, `min-width`, `width` |
| `--c-date-picker-timepicker-height` | `276px` | `height` |
| `--c-date-picker-timepicker-title-font-size` | `var(--c-font-size-body-3)` | `font-size` |
| `--c-date-picker-timepicker-title-height` | `var(--c-size-10)` | `height`, `line-height` |
| `--c-date-picker-today-dot-offset` | `var(--c-spacing-1)` | `bottom`, `margin-left` |
| `--c-date-picker-today-dot-size` | `var(--c-spacing-2)` | `height`, `width` |
| `--c-date-picker-transition-duration-1` | `var(--c-transition-duration-1)` | `transition` |
| `--c-date-picker-transition-timing-function-linear` | `var(--c-transition-timing-function-linear)` | `transition` |
| `--c-date-picker-week-list-item-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-date-picker-week-list-item-height` | `var(--c-size-8)` | `height`, `line-height` |
| `--c-date-picker-week-popover-width` | `calc(var(--c-date-picker-panel-week-width) + 2px)` | `flex`, `width` |
| `--c-date-picker-week-range-popover-width` | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)` | `flex`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-date-picker-actions-padding: 8px 12px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
