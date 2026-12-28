---
title: DateRangePicker 日期范围面板
description: '日期范围选择面板（默认无触发器）。字段请使用 DateRange。'
permalink: /components/date-range-picker/
---

# DateRangePicker

在页面中直接选择起止日期。

## 基础示例

### 基本用法

<demo src="./__demos__/picker/basic.vue"></demo>

### 范围分组

按起止端编辑时，可以单独调整一端。双日历反选时，`exchange-time` 决定两端的时刻是否一起交换。

<demo src="./__demos__/picker/range-grouping.vue"></demo>

### 季度范围

<demo src="./__demos__/picker/quarter-range.vue"></demo>

## 日期视图与展示

### 选择类型

<demo src="./__demos__/picker/mode.vue"></demo>

### 窄屏与组合面板

<demo src="../date/picker/__demos__/responsive-panels.vue"></demo>

## 时间与选择规则

### 禁用部分日期

<demo src="./__demos__/picker/disabled-parts.vue"></demo>

### 带时间

<demo src="./__demos__/picker/show-time.vue"></demo>

### 端点锁定

锁定的一端保留原值。修改另一端导致起止倒置时，修正日期后才能确认。

<demo src="./__demos__/picker/endpoint-lock.vue"></demo>

## 快捷工具与定制

### 字段与嵌入式面板

面板中的选择先写入草稿。需要确认时，取消会保留原值。

<demo src="./__demos__/entry-boundary.vue"></demo>

## API

### DateRangePicker Props

| 参数                   | 说明                                                                                                                                                                                                   | 类型                                                                                                                          | 缺省说明        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `range-grouping`       | `endpoint` 用单日历编辑当前端点。`part` 在两个日历间依次选择起止日期。带时间时，`endpoint` 日历右侧提供半小时快捷时刻。点底部时钟可精细调整时间。默认使用 `part`。只有 `endpoint` 显示顶部起止切换栏。 | `endpoint \| part`                                                                                                            | `part`          |
| `abbreviation`         | 月份网格使用缩写，false 使用完整月份名                                                                                                                                                                 | `boolean`                                                                                                                     | `true`          |
| `day-start-of-week`    | 每周第一天，仅日历展示，整数 0～6                                                                                                                                                                      | `DateWeekStart`                                                                                                               | `0`             |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期                                                                                                                                                   | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                          | `undefined`     |
| `default-value`        | 非受控初始值，仅创建时读取                                                                                                                                                                             | `(Date \| string \| number \| undefined)[]`                                                                                   | `undefined`     |
| `disable-confirm`      | 选择后立即提交；false 保留草稿待确认                                                                                                                                                                   | `boolean`                                                                                                                     | `true`          |
| `disabled`             | 禁用整体或分别锁定起止；字段未设时继承 FormItem/Form                                                                                                                                                   | `boolean \| boolean[]`                                                                                                        | `false`         |
| `disabled-date`        | 返回 true 禁用当前日期，side 为 start/end                                                                                                                                                              | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'`                                                     | `undefined`     |
| `disabled-time`        | 按日期与端点返回禁用小时、分钟、秒列表                                                                                                                                                                 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'`                                            | `undefined`     |
| `empty-value`          | 清空后写入的值，也可用函数返回。省略时写入 `[]`                                                                                                                                                        | `(Date \| string \| number \| undefined)[] \| null \| (() => (Date \| string \| number \| undefined)[] \| null \| undefined)` | `undefined`     |
| `exchange-time`        | 交互候选反序时是否连同日期交换时间；不重排模型/手输/快捷值                                                                                                                                             | `boolean`                                                                                                                     | `true`          |
| `format`               | 显示与手输格式；函数只展示，无反向手输解析                                                                                                                                                             | `string \| ((date: Date) => string)`                                                                                          | 按精度/时间配置 |
| `max`                  | 包含上界，非法的已提供边界不会被静默忽略                                                                                                                                                               | `Date \| string \| number`                                                                                                    | `undefined`     |
| `min`                  | 包含下界，非法的已提供边界不会被静默忽略                                                                                                                                                               | `Date \| string \| number`                                                                                                    | `undefined`     |
| `model-value`          | 外部日期值；undefined 为非受控，null 为显式空值                                                                                                                                                        | `(Date \| string \| number \| undefined)[] \| null`                                                                           | `undefined`     |
| `picker-value`         | 受控日历视口，不是选中值；范围视口含两个日期                                                                                                                                                           | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                          | `undefined`     |
| `preview-shortcut`     | 悬停/聚焦快捷项时预览，不提交                                                                                                                                                                          | `boolean`                                                                                                                     | `true`          |
| `readonly`             | 只读面板，不改变候选或提交                                                                                                                                                                             | `boolean`                                                                                                                     | `false`         |
| `shortcuts`            | 快捷项；值或按需执行的同步值工厂，可含 format/disabled                                                                                                                                                 | `DateRangeProps['shortcuts']`                                                                                                 | `[]`            |
| `shortcuts-position`   | 快捷项位置                                                                                                                                                                                             | `left \| bottom \| right`                                                                                                     | `bottom`        |
| `show-now-button`      | 显示“此刻”，将当前日期或时间暂存到正在编辑的一端                                                                                                                                                       | `boolean`                                                                                                                     | `true`          |
| `show-current`         | 仅高亮当前日期，不改变选择或模型                                                                                                                                                                       | `boolean`                                                                                                                     | `true`          |
| `show-time`            | 启用时刻精度和时间选择，可见精度由格式决定                                                                                                                                                             | `boolean`                                                                                                                     | `false`         |
| `time-picker-props`    | Cedar 日期内时间面板展示配置，不接管日期模型/规则                                                                                                                                                      | `DateTimePickerOptions`                                                                                                       | `{}`            |
| `time-zone`            | 可传 IANA 时区名（如 `Asia/Shanghai`）。字符串按目标时区的当地时间解析，Date 对象和时间戳表示实际时刻。夏令时跳过的时间无法提交，重复的时间取第一次。                                                  | `string`                                                                                                                      | 系统本地时区    |
| `type`                 | 选择日期的粒度                                                                                                                                                                                         | `date \| month \| year \| week \| quarter`                                                                                    | `date`          |
| `value-format`         | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format                                                                                                                                       | `string`                                                                                                                      | 按精度/时间配置 |

### DateRangePicker Events

| 事件                  | 触发时机                         | 监听器参数                                                                                                                                            |
| --------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue`   | 提交值时请求同步 v-model。       | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                                                                       |
| `change`              | 提交值发生变化。                 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select`              | 用户选择候选值，更新草稿。       | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `confirm`             | 用户确认有效选择。               | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue`  | 导航时请求更新可见日期。         | `value: (Date \| string \| number)[]`                                                                                                                 |
| `picker-value-change` | 日历视口发生变化。               | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]`                                                                  |
| `select-shortcut`     | 快捷项被成功选用，传入原配置项。 | `shortcut: NonNullable<DateRangePickerProps['shortcuts']>[number]`                                                                                    |

监听器按顺序接收独立参数。`value` 由 `value-format` 决定，`dates` 是解析后的日期，`texts` 是按 `format` 得到的显示文本。范围数组按起点、终点排列。

### DateRangePicker Slots

| 插槽      | 用途                                           | 参数                                            |
| --------- | ---------------------------------------------- | ----------------------------------------------- |
| `cell`    | 自定义日历单元格                               | `{ date, type }`                                |
| `extra`   | 在面板底部添加内容                             | —                                               |
| `actions` | 替换确认和“此刻”按钮，按对应的禁用状态绑定按钮 | `{ confirm, disabled, selectNow, nowDisabled }` |

## Types

```ts
import { DateRangePicker, type DateRangePickerProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量                                                         | 默认值／条件                                            | 影响的样式         |
| ------------------------------------------------------------ | ------------------------------------------------------- | ------------------ |
| `--c-date-picker-cell-background-color-hover-in-range`       | `var(--c-sys-color-fill-subtle)`                        | `background-color` |
| `--c-date-picker-cell-background-color-in-range`             | `var(--c-color-primary-light-1)`                        | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-background-color` | `var(--c-sys-color-fill-subtle)`                        | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-text-color`       | `var(--c-sys-color-content-primary)`                    | `color`            |
| `--c-date-picker-cell-range-boundary-background-color`       | `var(--c-primary-6)`                                    | `background-color` |
| `--c-date-picker-cell-range-boundary-text-color`             | `var(--c-color-white)`                                  | `color`            |
| `--c-date-picker-range-panel-min-width`                      | `224px`                                                 | `min-width`        |
| `--c-date-picker-range-popover-width`                        | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)` | `flex`, `width`    |
| `--c-date-picker-week-range-popover-width`                   | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)` | `flex`, `width`    |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-date-picker-cell-hover-range-boundary-text-color: var(--c-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
