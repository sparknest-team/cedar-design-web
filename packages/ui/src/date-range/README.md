---
title: DateRange 日期范围
description: "表单日期范围字段。通过 type 切换类型；面板请使用 DateRangePicker。"
permalink: /components/date-range/
---

# DateRange 日期范围字段

选择开始和结束日期。范围按起止顺序保存；锁定一端时仍可修改另一端。

## 基础示例

### 日期范围

用方向键浏览日期，按 Escape 关闭弹层。

<demo src="./__demos__/basic.vue"></demo>

### 日期时间范围

<demo src="./__demos__/show-time.vue"></demo>

### 使用格式化的值

显示月日但需要区分年份时，把年份保留在 `value-format` 中。

<demo src="./__demos__/string-values.vue"></demo>

### 月份范围

<demo src="./__demos__/month-range.vue"></demo>

### 年份范围

<demo src="./__demos__/year-range.vue"></demo>

### 季度范围

<demo src="./__demos__/quarter-range.vue"></demo>

### 周范围

<demo src="./__demos__/week-range.vue"></demo>

## 范围分组与规则

### 范围分组

按起止端编辑时，可以单独调整一端。双日历反选时，`exchange-time` 决定两端的时刻是否一起交换。

<demo src="./__demos__/range-grouping.vue"></demo>

### 边界和端点禁用

禁用规则检查起点和终点。两个可选端点之间可以跨过禁用日期。

<demo src="./__demos__/boundaries.vue"></demo>

## 外观与日期展示

### 外观配置对比

#### 外观组合

<demo src="./__demos__/appearance-lab.vue"></demo>

### 选择类型总览

<demo src="./__demos__/mode.vue"></demo>

### 自定义分隔符与占位

<demo src="./__demos__/separator.vue"></demo>

## 值模型与输入

### 手输与面板选择

<demo src="../date/picker/__demos__/text-entry.vue"></demo>

## 交互与字段配置

### 交互状态对比

#### 交互状态切换

<demo src="./__demos__/state-lab.vue"></demo>

### 受控关闭被拒绝

<demo src="./__demos__/rejected-close.vue"></demo>

### 字段视口与快捷项事件

<demo src="./__demos__/field-panel-tools.vue"></demo>

### 字段与嵌入式面板

面板中的选择先写入草稿。需要确认时，取消会保留原值。

<demo src="./__demos__/entry-boundary.vue"></demo>

### 透传配置边界与优先级

<demo src="./__demos__/passthrough-options.vue"></demo>

### 复制与编辑

设为 `icon` 后可在输入框中选取和复制文字，点图标或使用键盘打开面板。

<demo src="./__demos__/open-trigger-target.vue"></demo>

## DateRangePicker

### 基础示例

#### 基本用法

<demo src="./__demos__/picker/basic.vue"></demo>

### 范围分组

按起止端编辑时，可以单独调整一端。双日历反选时，`exchange-time` 决定两端的时刻是否一起交换。

<demo src="./__demos__/picker/range-grouping.vue"></demo>

#### 季度范围

<demo src="./__demos__/picker/quarter-range.vue"></demo>

### 日期视图与展示

#### 选择类型

<demo src="./__demos__/picker/mode.vue"></demo>

#### 窄屏与组合面板

<demo src="../date/picker/__demos__/responsive-panels.vue"></demo>

### 时间与选择规则

#### 禁用部分日期

<demo src="./__demos__/picker/disabled-parts.vue"></demo>

#### 带时间

<demo src="./__demos__/picker/show-time.vue"></demo>

#### 端点锁定

锁定的一端保留原值。修改另一端导致起止倒置时，修正日期后才能确认。

<demo src="./__demos__/picker/endpoint-lock.vue"></demo>

## API

### DateRange Props

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `range-grouping` | `endpoint` 用单日历编辑当前端点。`part` 在两个日历间依次选择起止日期。带时间时，`endpoint` 日历右侧提供半小时快捷时刻。点底部时钟可精细调整时间。默认使用 `part`。只有 `endpoint` 显示顶部起止切换栏。 | `endpoint \| part` | `part` |
| `before-commit` | 显式字段保存守卫，使用 payload、done、context | `FormBeforeFieldCommit` | `undefined` |
| `clearable` | 允许清除；不会绕过禁用、只读或等待状态 | `boolean` | `true` |
| `shortcuts` | 快捷项；值或按需执行的同步值工厂，可含 format/disabled | `DateRangeProps['shortcuts']` | `[]` |
| `shortcuts-position` | 快捷项位置 | `left \| bottom \| right` | `bottom` |
| `preview-shortcut` | 悬停/聚焦快捷项时预览，不提交 | `boolean` | `true` |
| `picker-value` | 受控日历视口，不是选中值；范围视口含两个日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `day-start-of-week` | 每周第一天，仅日历展示，整数 0～6 | `DateWeekStart` | `0` |
| `abbreviation` | 月份网格使用缩写，false 使用完整月份名 | `boolean` | `true` |
| `show-now-button` | 显示“此刻”，将当前日期或时间暂存到正在编辑的一端 | `boolean` | `true` |
| `show-current` | 仅高亮当前日期，不改变选择或模型 | `boolean` | `true` |
| `default-open` | 非受控初始开关，仅创建时读取 | `boolean` | `false` |
| `default-value` | 非受控初始值，仅创建时读取 | `(Date \| string \| number \| undefined)[]` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `false` |
| `disabled` | 禁用整体或分别锁定起止；字段未设时继承 FormItem/Form | `boolean \| boolean[]` | 继承，最终 false |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `edit-mode` | 字段编辑模式；未设时继承 FormItem/Form | `FormFieldEditMode`<br>`'direct' \| 'click' \| 'dblclick'` | 继承，最终 direct |
| `empty-text` | 纯阅读模式的空内容文字 | `string` | 继承，最终 '-' |
| `empty-value` | 清空后写入的值，也可用函数返回。省略时写入 `[]` | `(Date \| string \| number \| undefined)[] \| null \| (() => (Date \| string \| number \| undefined)[] \| null \| undefined)` | `undefined` |
| `empty-values` | 空值识别列表，覆盖而不合并 | `readonly unknown[]` | 继承/组件族默认 |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus` | `undefined` |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `hint` | 浮动占位提示；存在 Form 外置标签时不浮动 | `boolean` | `false` |
| `input-editable` | 允许手输；不影响面板选择入口 | `boolean` | `true` |
| `loading` | 手动加载反馈，不从事件返回值推导 | `boolean` | `false` |
| `loading-mode` | 字段加载展示模式 | `default \| line` | default |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `Date \| string \| number` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `Date \| string \| number` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `(Date \| string \| number \| undefined)[] \| null` | `undefined` |
| `open` | 受控编辑层开关 | `boolean` | `undefined` |
| `open-trigger-target` | 点击整个字段或仅图标打开；不限制键盘打开 | `field \| icon` | field |
| `placeholder` | 范围字符串重复用于两端，数组分别指定；未设跟随 Locale | `string \| string[]` | `undefined` |
| `popup-container` | 编辑层挂载容器，false 保持原位 | `PopupContainer` | 共享容器缺省 |
| `popup-props` | Trigger 展示配置；运行时过滤根状态、模型、规则和控制监听器 | `Record<string, unknown>` | `{}` |
| `read-pretty` | 纯阅读展示，不渲染编辑器；独立于 readonly | `boolean` | 继承，最终 false |
| `readonly` | 只读；字段可聚焦复制，不改值或展开编辑 | `boolean` | 继承，最终 false |
| `separator` | 内容拼接或起止显示的分隔文字，允许空串 | `string` | ` ~ ` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `size` | 五档尺寸；字段遵循表单继承 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | 继承，最终 md |
| `time-picker-props` | Cedar 日期内时间面板展示配置，不接管日期模型/规则 | `DateTimePickerOptions` | `{}` |
| `time-zone` | 可传 IANA 时区名（如 `Asia/Shanghai`）。字符串按目标时区的当地时间解析，Date 对象和时间戳表示实际时刻。夏令时跳过的时间无法提交，重复的时间取第一次。 | `string` | 系统本地时区 |
| `type` | 选择日期的粒度 | `date \| month \| year \| week \| quarter` | `date` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |
| `variant` | 字段外观 | `filled \| outline \| standard` | `outline` |

### DateRange Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 提交值时请求同步 v-model。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | 提交值发生变化。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select` | 用户选择候选值，更新草稿。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue` | 导航时请求更新可见日期。 | `value: (Date \| string \| number)[]` |
| `picker-value-change` | 日历视口发生变化。 | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]` |
| `select-shortcut` | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DateRangeProps['shortcuts']>[number]` |
| `clear` | 用户执行清空操作。 | 无参数 |
| `click` | 用户点击字段触发区。 | `event: Event` |
| `focus` | 焦点进入字段。 | 无参数 |
| `blur` | 焦点离开字段。 | 无参数 |
| `update:open` | 请求同步打开状态，供 v-model:open 使用。 | `open: boolean` |
| `open-change` | 请求展开或收起。 | `open: boolean` |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。范围数组按起点、终点排列。清空为 `[]` 时触发 `change([], [], [])`，清空为 `null` 时触发 `change(null, undefined, '')`。

监听 `change(value, dates, texts)` 可取得提交值、解析后的日期和显示文字。清空为 `[]` 时三者都是空数组；显式清空为 `null` 时参数为 `(null, undefined, '')`。

### DateRange Slots

| 插槽 | 用途 | 参数 |
| --- | --- | --- |
| `default` | 替换触发区，保留控件名称及键盘入口 | — |
| `selected` | 自定义选中值的显示 | — |
| `prefix / suffix` | 在值之前或之后添加内容 | — |
| `suffix-icon` | 自定义展开图标 | `{ focus, popupOpen }` |
| `clear-icon` | 自定义清空按钮 | `{ clear }` |
| `read` | 自定义纯阅读内容 | `{ value, text }` |
| `separator` | 替换起止日期分隔符 | — |
| `cell` | 自定义日历单元格 | `{ date, type }` |
| `extra` | 在面板底部添加内容 | — |
| `actions` | 替换确认和“此刻”按钮，按对应的禁用状态绑定按钮 | `{ confirm, disabled, selectNow, nowDisabled }` |

### DateRange Methods

| 方法 | 用途 |
| --- | --- |
| `focus(index?)` | 聚焦开始（0）或结束（1）输入框，默认开始。 |
| `blur()` | 让输入框失焦 |

### DateRangePicker Props

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `range-grouping` | `endpoint` 用单日历编辑当前端点。`part` 在两个日历间依次选择起止日期。带时间时，`endpoint` 日历右侧提供半小时快捷时刻。点底部时钟可精细调整时间。默认使用 `part`。只有 `endpoint` 显示顶部起止切换栏。 | `endpoint \| part` | `part` |
| `abbreviation` | 月份网格使用缩写，false 使用完整月份名 | `boolean` | `true` |
| `day-start-of-week` | 每周第一天，仅日历展示，整数 0～6 | `DateWeekStart` | `0` |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-value` | 非受控初始值，仅创建时读取 | `(Date \| string \| number \| undefined)[]` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `true` |
| `disabled` | 禁用整体或分别锁定起止；字段未设时继承 FormItem/Form | `boolean \| boolean[]` | `false` |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `empty-value` | 清空后写入的值，也可用函数返回。省略时写入 `[]` | `(Date \| string \| number \| undefined)[] \| null \| (() => (Date \| string \| number \| undefined)[] \| null \| undefined)` | `undefined` |
| `exchange-time` | 交互候选反序时是否连同日期交换时间；不重排模型/手输/快捷值 | `boolean` | `true` |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `Date \| string \| number` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `Date \| string \| number` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `(Date \| string \| number \| undefined)[] \| null` | `undefined` |
| `picker-value` | 受控日历视口，不是选中值；范围视口含两个日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `preview-shortcut` | 悬停/聚焦快捷项时预览，不提交 | `boolean` | `true` |
| `readonly` | 只读面板，不改变候选或提交 | `boolean` | `false` |
| `shortcuts` | 快捷项；值或按需执行的同步值工厂，可含 format/disabled | `DateRangeProps['shortcuts']` | `[]` |
| `shortcuts-position` | 快捷项位置 | `left \| bottom \| right` | `bottom` |
| `show-now-button` | 显示“此刻”，将当前日期或时间暂存到正在编辑的一端 | `boolean` | `true` |
| `show-current` | 仅高亮当前日期，不改变选择或模型 | `boolean` | `true` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `time-picker-props` | Cedar 日期内时间面板展示配置，不接管日期模型/规则 | `DateTimePickerOptions` | `{}` |
| `time-zone` | 可传 IANA 时区名（如 `Asia/Shanghai`）。字符串按目标时区的当地时间解析，Date 对象和时间戳表示实际时刻。夏令时跳过的时间无法提交，重复的时间取第一次。 | `string` | 系统本地时区 |
| `type` | 选择日期的粒度 | `date \| month \| year \| week \| quarter` | `date` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |

### DateRangePicker Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 提交值时请求同步 v-model。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `change` | 提交值发生变化。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select` | 用户选择候选值，更新草稿。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `confirm` | 用户确认有效选择。 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue` | 导航时请求更新可见日期。 | `value: (Date \| string \| number)[]` |
| `picker-value-change` | 日历视口发生变化。 | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]` |
| `select-shortcut` | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DateRangePickerProps['shortcuts']>[number]` |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。范围数组按起点、终点排列。

### DateRangePicker Slots

| 插槽 | 用途 | 参数 |
| --- | --- | --- |
| `cell` | 自定义日历单元格 | `{ date, type }` |
| `extra` | 在面板底部添加内容 | — |
| `actions` | 替换确认和“此刻”按钮，按对应的禁用状态绑定按钮 | `{ confirm, disabled, selectNow, nowDisabled }` |

## Types

```ts
import { DateRange, DateRangePicker, type DateRangeProps, type DateRangePickerProps } from '@cedar-design/ui-vue'
```

## CSS Variables

下表列出范围专用变量。通用日历单元格和今天标记的变量见 [Date 的 CSS 变量](/components/date/#css-variables)。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-date-picker-cell-background-color-hover-in-range` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-date-picker-cell-background-color-in-range` | `var(--c-color-primary-light-1)` | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-background-color` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-date-picker-cell-range-boundary-background-color` | `var(--c-primary-6)` | `background-color` |
| `--c-date-picker-cell-range-boundary-text-color` | `var(--c-color-white)` | `color` |
| `--c-date-picker-range-panel-min-width` | `224px` | `min-width` |
| `--c-date-picker-range-popover-width` | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)` | `flex`, `width` |
| `--c-date-picker-week-range-popover-width` | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)` | `flex`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-date-picker-cell-hover-range-boundary-text-color: var(--c-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
