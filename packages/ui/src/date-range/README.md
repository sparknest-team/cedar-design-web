---
title: DateRange 日期范围
description: "表单日期范围字段。通过 type 切换类型；面板请使用 DateRangePicker。"
permalink: /components/date-range/
---

# DateRange

表单日期范围字段（带触发器）。内部使用 `DateRangePicker`。

纯面板请使用 [`DateRangePicker`](#daterangepicker)（默认无触发器）。

`DateRange` 直接接收面板属性；单值 `Date` 字段通过 `date-picker-props` 配置面板。

`abbreviation`（boolean，默认 `true`）控制日历月份网格的缩写；`false` 使用当前 Locale 的完整月份名。运行时修改立即生效，不改变值，也不触发选择事件。此开关不影响星期标签、标题、滚轮列或值格式。范围日历以顶层选项为准，嵌套日历参数不能覆盖。

选中的范围包含开始和结束两个值。使用格式字符串时，每个值是字符串；`value-format="Date"` 时是日期对象；`value-format="timestamp"` 时是数字时间戳。清空时返回配置的空值。

## 基础示例

### 基本用法

<demo src="./__demos__/basic.vue"></demo>

### 季度范围

`endpoint` 显示一个年份，`part` 并排显示两个年份。设置 `range-grouping="part"` 可跨年依次选起止季度。设置 `range-grouping="endpoint"` 可只改选中的一端。

<demo src="./__demos__/quarter-range.vue"></demo>

### 范围分组

`endpoint` 用单日历编辑当前端点。`part` 在两个日历间依次选择起止日期。带时间时，`endpoint` 日历右侧提供半小时快捷时刻。点底部时钟可精细调整时间。默认使用 `part`。只有 `endpoint` 显示顶部起止切换栏。

起止相隔较远，或经常只改一端时，适合用 `endpoint`。例如给年度合同续期，点「结束」即可修改到期日，保留原生效日。选择周末这样的短区间，用默认的 `part` 依次点两天即可。

<demo src="./__demos__/range-grouping.vue"></demo>

## 外观与日期展示

### 外观配置对比

<!-- demo-config-notes:start -->

#### 本组配置对照

| 配置           | 作用                                                    | 相关示例                     |
| -------------- | ------------------------------------------------------- | ---------------------------- |
| `clearable`    | 可清除                                                  | 选择类型、自定义分隔符与占位 |
| `value-format` | 模型与事件的格式，可为自定义日期格式、Date 或 timestamp | 外观配置对比                 |
| `type`         | 选择类型                                                | 选择类型                     |
| `separator`    | 分隔符                                                  | 自定义分隔符与占位           |
| `placeholder`  | 占位                                                    | 自定义分隔符与占位           |

<!-- demo-config-notes:end -->

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于预订或查询的起止日期。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="./__demos__/appearance-lab.vue"></demo>

### 选择类型

通过 `type` 切换日 / 周 / 月 / 年 / 季度范围。

<demo src="./__demos__/mode.vue"></demo>

### 自定义分隔符与占位

<demo src="./__demos__/separator.vue"></demo>

## 时间与范围规则

### 带时间

<!-- demo-config-notes:start -->

#### 本组配置对照

| 配置            | 作用                                                    | 相关示例               |
| --------------- | ------------------------------------------------------- | ---------------------- |
| `format`        | 展示格式                                                | 带时间、边界和端点禁用 |
| `show-time`     | 选择时间                                                | 带时间                 |
| `range-grouping` | 切换按起止编辑或在同一时间面板编辑两端 | 带时间 |
| `clearable`     | 可清除                                                  | 带时间                 |
| `value-format`  | 模型与事件的格式，可为自定义日期格式、Date 或 timestamp | 边界和端点禁用         |
| `disabled-date` | 禁用日期                                                | 边界和端点禁用         |

<!-- demo-config-notes:end -->

<demo src="./__demos__/show-time.vue"></demo>

### 边界和端点禁用

桌面日历需要选齐起点和终点后才能确认；点击结束输入可先选终点、再选起点。Escape 关闭时丢弃未确认的范围。

<demo src="./__demos__/boundaries.vue"></demo>

### 语言与嵌套日历参数

日期标签、标题和操作按钮的语言由全局 Locale 和 Provider 配置。切换语言不会选择或提交日期。

### 内嵌时间与滚轮展示

日期范围的内嵌时间选择也属于外层草稿：修改起点或终点时间不会提前写回，显式确认后才提交；取消保留原模型。日期时间手输的反序范围不会自动交换端点。

Embedded time edits update the outer range draft, not the committed model. Confirm explicitly to submit; cancel preserves the previous value. Reversed date-time text input is rejected rather than reordered.

`time-picker-props` 使用 `DateTimePickerOptions`：`use12Hours`、`step`、`hideDisabledOptions`、`class`、`style`。仅配置时间展示；日期值、格式/秒精度、约束和确认仍由日期所有者管理。`step` 负责展示采样，不静默修正外部值。未知参数及监听函数不转发。

### 真实端侧能力

Cedar 字段使用桌面日历，范围字段直接接收面板属性。Maple 保留这些真实扩展，使用 DateWheelOptions 与 DateRangeCalendarOptions。单值字段通过 `Date.datePickerProps` 配置面板，范围字段直接接收面板属性，`timePickerProps` 配置内嵌时间展示。初始日期时间放在顶层 `defaultValue`，不要放在 `timePickerProps.defaultValue` 中。

### 日期语言的实例隔离

日期组件使用当前库的 Locale/Provider 配置，周起始日由各实例的 `day-start-of-week` 控制，不会修改应用中 Dayjs 的默认语言或基础语言配置。

`value-format` 是稳定英文日期协议（包括月份名称 token），`format` 的显示及手输文本使用界面语言。切换语言不会改写模型，也不会令英文月份名称模型失效。默认数字协议、Date 对象、时间戳不变。中文核心语言与 Maple 内置语言数据已接入；其他日期格式优先使用已注册 Dayjs 语言数据，未加载的语言安全回退英文。

周号和周比较使用各实例的周起始设置，跨年同周号不能被误判成同一周。两个不同周起始实例的挂载、更新和卸载互不影响。

### 周与季度手输

默认周展示 `gggg-wo` 按当前界面语言与实例周起始解析为该周的第一天，模型仍为 `YYYY-MM-DD`。中文周一起始的 `2020-53周` 提交 `2020-12-28`；不存在的周、错误序数后缀不提交。默认季度 `YYYY-[Q]Q`（如 `2025-Q2`）严格解析为首月，模型 `YYYY-MM`（`2025-04`）。手输继续遵守禁用、边界和范围顺序，不自动交换端点。

自定义周/季度展示可以使用 Dayjs 支持的普通日期 token；任意自定义周序数格式没有逆解析协议。`format` 为函数时请设置 `input-editable=false`，通过面板选择。

`input-editable` 默认 true；当 `format` 为函数时无法反向解析，输入保持只读。Maple 多选模式通过面板选择，不支持手动编辑拼接文本。

## 值模型与输入

### 字符串模型：年月日、年月与月日范围

<!-- demo-config-notes:start -->

#### 本组配置对照

| 配置           | 作用                                                    | 相关示例                                           |
| -------------- | ------------------------------------------------------- | -------------------------------------------------- |
| `format`       | 展示格式                                                | 字符串模型：年月日、年月与月日范围、手输与面板选择 |
| `value-format` | 模型与事件的格式，可为自定义日期格式、Date 或 timestamp | 字符串模型：年月日、年月与月日范围                 |
| `disabled`     | 禁用                                                    | 手输与面板选择                                     |

<!-- demo-config-notes:end -->

`format` 决定显示，`value-format` 决定提交值。下面直接得到 `"2026-09-10"`、`"2026-09"` 或 `["09-10", "10-10"]`，无需将 Date 再转换。日期范围使用数组。`MM-DD` 没有年份，解析时使用当前年，不能表示跨年先后或某个明确年份的 2 月 29 日；有跨年、时区或闰年要求时保留 `YYYY-MM-DD`，在业务提交时单独映射月日。默认仍是 page，未指定 timeZone 使用浏览器本地时区。

<demo src="./__demos__/string-values.vue"></demo>

### 手输与面板选择

<demo src="../date/picker/__demos__/text-entry.vue"></demo>

## 交互与字段配置

### 交互状态对比

<!-- demo-config-notes:start -->

#### 本组配置对照

| 配置                      | 作用                                                    | 相关示例                             |
| ------------------------- | ------------------------------------------------------- | ------------------------------------ |
| `open`                    | 弹层显隐                                                | 受控关闭被拒绝、透传配置边界与优先级 |
| `shortcuts` | 预设范围列表                                            | 字段视口与快捷项事件、字段与面板边界 |
| `value-format`            | 模型与事件的格式，可为自定义日期格式、Date 或 timestamp | 交互状态对比                         |
| `readonly`                | 只读                                                    | 交互状态对比                         |
| `format`                  | 展示格式                                                | 字段视口与快捷项事件                 |
| `popup-props`             | Trigger 展示配置；不允许覆盖展开状态及规则              | 透传配置边界与优先级                 |

<!-- demo-config-notes:end -->

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于预订或查询的起止日期。调整只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

<demo src="./__demos__/state-lab.vue"></demo>

### 受控关闭被拒绝

父级拒绝关闭时，范围面板会保留展开；同一选择的重复确认不会再次提交或请求关闭，修改起止日期后则可以开启新的确认事务。

<demo src="./__demos__/rejected-close.vue"></demo>

### 字段视口与快捷项事件

字段和独立 Picker 使用相同写法。例如 `:shortcuts="shortcuts" shortcuts-position="left"` 会把预设列表显示在左侧。

在字段上监听 `update:picker-value` 并回写 `picker-value`，即可控制日历显示的月份。翻页只更新视口。

| 事件                  | 说明                             | 参数                              |
| --------------------- | -------------------------------- | --------------------------------- |
| `update:picker-value` | 请求日历视口更新，不改变选择模型 | value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined              |
| `picker-value-change` | 已请求的视口及展示通知           | value, date(s), formatted text(s) |
| `select-shortcut`     | 接受的快捷项，仍遵守字段确认策略 | shortcut: DateShortcut            |

翻月时更新显示月份，保留已选日期；快捷项选择先进入字段草稿，默认确认后提交。滚轮/时钟没有日历月份导航能力。

点击日历箭头即可翻月。选择快捷项后，点击确定提交。

<demo src="./__demos__/field-panel-tools.vue"></demo>

### 展示模式的所有权

Cedar 只实现桌面日历，不公开移动 `edit-mode`。Maple 在字段/纯面板根选择真实展示模式；DateRange 字段直接接收周起始、视口和快捷项属性。

### 周起始日的响应式展示

`dayStartOfWeek` 更新时，日历表头与日期列位置同步更新，不改变选中值或提交草稿。日期范围字段和面板均直接使用 `day-start-of-week`，单值字段使用 `datePickerProps`；滚轮视图不使用星期列。

### 动态日期限制

更新或移除 `min` / `max` 会重新计算可选日期，不自动修改已有模型或草稿。面板导航与候选日期校验是不同职责，已有值超出新限制时也不会被静默重写；用户重新选择或确认时按当前限制校验。

### 编辑与确认

通过 `edit-mode` 配置编辑方式；未指定时依次继承 FormItem、Form，默认 `direct`。支持值：`direct / click / dblclick`。非 direct 编辑模式通过字段值入口打开编辑面板，并维护单份草稿；确认后才更新 v-model，取消、重置或启用 readPretty 时丢弃草稿。

Cedar 使用 edit-mode="click" / "dblclick" 在字段附近打开编辑浮层，Enter/F2 也可进入；取消/Escape 丢弃草稿，确认后提交。readPretty 为独立阅读属性，与 readonly、disabled 分开。

`before-commit(payload, done, context)` 可拦截弹层保存；FormItem 先校验候选值，失败保持编辑。`open / default-open / update:open` 控制编辑层。`#read="{ value, text }"` 可自定义阅读内容。集中示例见 Form 的“各类字段统一展示”。

日期／时间字段在 inline 下沿用原确认策略；在 click/dblclick 编辑展示中，内部纯面板隐藏确认工具栏，由编辑层提供唯一一组确认／取消。独立 DatePicker、DateRangePicker、TimePicker、TimeRangePicker 保留原有面板 API 和确认行为，不继承 Form 的字段展示。

### 范围日历的视口与选择

默认双日历从起始日期所在月开始显示连续两个月；两侧外部箭头联动翻月，跨年连续。月份／年份标题选择同步调整相邻面板，视口导航只发 picker-value 事件，不修改选中范围。显式 picker-value / default-picker-value 可以指定独立视口；同月或逆序视口只在显示层纠正，不回写受控值。

已有范围时重新点选第一个日期会进入未完成草稿，确认暂时禁用；第二个端点合法后才可确认。反向点选按日期排序，取消恢复先前已提交值。禁用端点和日期／时间限制仍在选择及确认时校验。

独立 DatePicker / DateRangePicker 与 inline 共用日历基准宽度（每个 265px）。单日期带时间时，宽屏下日历与时间列左右排列；范围在宽屏保留两个并排日历。面板会按窄容器换行，侧边快捷项另占一列，不压缩日历；确认与 actions 插槽保持由面板自身管理。

`read-pretty` 为独立布尔属性，与 `readonly`、`disabled` 同级；字段 > FormItem > Form 继承，显式 `false` 覆盖父级。默认 `false`。纯阅读不显示编辑器。

### 日期值格式

年/月/日模型格式为 `YYYY` / `YYYY-MM` / `YYYY-MM-DD`，日期时间默认含秒；`format="YYYY-MM-DD HH:mm"` 与 `value-format="YYYY-MM-DD HH:mm"` 使用分钟字符串。`format` 控制显示，`value-format` 控制模型和事件，支持自定义格式、`Date` 与 `timestamp`。Cedar 提供周/季度面板；Maple 提供移动端滚轮和时钟展示。

起止输入使用同一字段焦点：Tab 在两端间切换时保留草稿，不触发 blur 校验或提交；Enter 或离开整个字段才提交，Escape 丢弃草稿。点击结束输入会让范围面板从结束端开始选择。

字段使用 PickerField → FieldDecorator；面板只负责选择，不注入表单。有效文本在回车或失焦时提交，Escape 或外部关闭丢弃未确认草稿，清除立即提交空值。四类字段的统一示例见 [Date](/components/date/#统一字段与提交)。

### 字段与嵌入式面板

<!-- demo-config-notes:start -->

#### 本组配置对照

| 配置                | 作用                            | 相关示例         |
| ------------------- | ------------------------------- | ---------------- |
| `day-start-of-week` | 每周第一天（仅日历），整数 0～6 | 字段与嵌入式面板 |
| `disable-confirm`   | 选择后立即提交                  | 字段与嵌入式面板 |
| `disabled-date`     | 禁用日期                        | 字段与嵌入式面板 |

<!-- demo-config-notes:end -->

字段管理输入与浮层，纯面板直接嵌入页面。日历周起点统一为 day-start-of-week（数字 0～6，0 为周日），动态修改立即生效。

本例通过 `actions` 插槽调用 `confirm`，并把 `disabled` 绑定到提交按钮。选择草稿不更新“已提交”，确认后才写回；动态收紧边界不会清除已有模型，但不合法草稿不能提交。双日历两侧的月份可能不同，请依据各自标题选择日期。仅占位而无导航回调的箭头禁用，并退出 Tab 顺序及无障碍树。

<demo src="./__demos__/entry-boundary.vue"></demo>

“禁用20日结束”动态改变 `disabled-date` 回调：先选10~20草稿，再启用禁用，提交不可用且已提交值不变；解除禁用只恢复确认资格，不自动提交。禁用只作用于结束端，不应误禁起点20日。

The “disable day 20 as the end” switch changes `disabled-date` dynamically. A pending 10–20 range cannot commit while blocked; the committed model stays unchanged. Unblocking only restores confirmation eligibility, without committing. Day 20 remains valid as the start.

### 透传配置边界与优先级

建议使用 `DateRangePopupOptions` 声明 popup-props，边界与 DatePopupOptions 一致。仅用于 inline 锚定弹层；范围值、规则、open/defaultOpen、禁用及通知归 DateRange 管理。popup-container 顶层优先、嵌套回退，popupClass 合并内部类；trigger、closeOnClickReference、preventFocus、popupOffset 由展示层固定，Maple 还固定 unmountOnClose=true。新类型不开放这些固定项，附加平移使用 popupTranslate。已有运行时字段/监听过滤和旧配置可用能力保持。

建议使用本页列出的专用配置类型；展开状态、模型和事件由组件管理，不能通过嵌套配置接管。

```ts
import type { DateRangePopupOptions } from "@cedar-design/ui-vue";
```

<demo src="./__demos__/passthrough-options.vue"></demo>

### 复制与编辑

open-trigger-target="icon" 时，输入区可以编辑或复制，只有右侧选择按钮响应点击打开。关闭手输或搜索后，已有文本仍可复制。

<demo src="./__demos__/open-trigger-target.vue"></demo>

### 共享字段加载

`loading` 控制共享字段加载状态；`loading-mode` 为 `default`（指示器）或 `line`（底部不定进度线），默认 `default`。渲染统一由 FieldDecorator 负责，不隐式改变 disabled/readonly；需要禁止编辑时单独设置。

## DateRangePicker

### 基础示例

#### 基本用法

<demo src="./__demos__/picker/basic.vue"></demo>

### 范围分组

`endpoint` 用单日历编辑当前端点。`part` 在两个日历间依次选择起止日期。带时间时，`endpoint` 日历右侧提供半小时快捷时刻。点底部时钟可精细调整时间。默认使用 `part`。只有 `endpoint` 显示顶部起止切换栏。

起止相隔较远，或经常只改一端时，适合用 `endpoint`。例如给年度合同续期，点「结束」即可修改到期日，保留原生效日。选择周末这样的短区间，用默认的 `part` 依次点两天即可。

<demo src="./__demos__/picker/range-grouping.vue"></demo>

#### 季度范围

`endpoint` 显示一个年份，`part` 并排显示两个年份。设置 `range-grouping="part"` 可跨年依次选起止季度。设置 `range-grouping="endpoint"` 可只改选中的一端。

<demo src="./__demos__/picker/quarter-range.vue"></demo>

### 日期视图与展示

#### 选择类型

<!-- demo-config-notes:start -->

##### 本组配置对照

| 配置              | 作用           | 相关示例                 |
| ----------------- | -------------- | ------------------------ |
| `type`            | 面板类型       | 选择类型、窄屏与组合面板 |
| `disable-confirm` | 选择后立即提交 | 窄屏与组合面板           |
| `show-time`       | 选择时间       | 窄屏与组合面板           |

<!-- demo-config-notes:end -->

通过 `type` 切换日 / 周 / 月 / 年 / 季度范围。

<demo src="./__demos__/picker/mode.vue"></demo>

#### 窄屏与组合面板

独立面板随容器宽度收缩；范围日历在空间不足时上下排列。可切换快捷项位置，检查时间、导航与确认操作。

<demo src="../date/picker/__demos__/responsive-panels.vue"></demo>

### 时间与选择规则

#### 禁用部分日期

<!-- demo-config-notes:start -->

##### 本组配置对照

| 配置              | 作用                       | 相关示例     |
| ----------------- | -------------------------- | ------------ |
| `disabled-date`   | 禁用日期                   | 禁用部分日期 |
| `show-time`       | 选择时间                   | 带时间       |
| `default-value`   | 非受控初始值，仅初始化读取 | 带时间       |
| `disable-confirm` | 选择后立即提交             | 端点锁定     |
| `disabled`        | 禁用                       | 端点锁定     |

<!-- demo-config-notes:end -->

<demo src="./__demos__/picker/disabled-parts.vue"></demo>

#### 带时间

<demo src="./__demos__/picker/show-time.vue"></demo>

#### 端点锁定

双锁不拦截父级主动更新模型，但日期与确认保持禁用；外部更新后解锁起点，只恢复起点编辑，不自动提交。此时选择16并确认保留新终点22，不恢复旧终点15。

点击“外部改为18~~22”直接更新父模型：未确认的旧草稿随之同步，锁定端以新模型为基准；外部更新不增加选择或确认次数。之后选择24并确认，只提交18~~24，不恢复旧起点。

先编辑草稿再锁定该端，不代表授权草稿覆盖已提交端点：只要锁定端草稿与模型不同，确认保持不可用。解除锁定保留草稿并恢复确认，但本身不提交，仍需显式确认。

逆序候选如果会交换锁定端，必须在写入内部日历草稿前拒绝；已提交范围与当前展示草稿均不改变，之后的合法选择仍可确认。范围排序不能静默移动锁定端。

本例显式设置 disable-confirm=false。仅一端锁定时，单次日期选择只编辑未锁端，不重新开始两次点击选范围；双锁时日期候选同步禁用语义，确认不可用。解除锁定恢复编辑，本身不提交。

`disabled=[起点锁定, 终点锁定]` 保留已提交端点，只修改另一端的草稿；确认后才回写模型。切换锁定本身不提交；两端都锁定时不能选择。此处是独立面板，不提供弹层取消链。

<demo src="./__demos__/picker/endpoint-lock.vue"></demo>

## 阅读方向

范围值始终保持 `[开始, 结束]`，切换阅读方向不会交换端点或提交草稿。日历范围连接线与边界圆角跟随阅读方向；分页网格的左右键按视觉方向移动焦点，上下键保持日期行序。Maple 的端点编辑和连续范围高亮是不同展示路径。显式 `shortcuts-position="left|right"` 保持物理侧；弹层继承字段来源方向。

## API

### 空值识别与阅读空文案

`empty-values` 用于空值识别，`empty-value` 保留原清空输出；`empty-text` 仅在 `read-pretty` 空内容下展示，默认 `'-'`，字段 > FormItem > Form，自定义 read 插槽优先。显式配置 empty-values 后，内置 required 接入该策略，自定义校验仍收到原值。详见[统一说明](/guide/empty-values/)。

| 参数         | 类型               | 缺省与范围                                            |
| ------------ | ------------------ | ----------------------------------------------------- |
| empty-values | readonly unknown[] | 字段 > FormItem > Form > 组件族默认；完整覆盖，不合并 |
| empty-text   | string             | 字段 > FormItem > Form > '-'；显式 '' 有效            |

以上是字段展示层 API；纯面板不因此新增阅读模式。Form 与 FormItem 提供继承配置。empty-value 的现有类型与默认输出仍按该组件原 API 执行。

### DateRange Props

使用 `:placeholder="['开始', '结束']"` 分别设置两端的占位文本。

当 FormItem 的 `for` 明确指向其中一个输入时，未单独命名的起止输入会使用表单标签和本地化的起止名称；字段上的显式无障碍名称优先。旧自定义语言包可提供 `fieldPresentation.rangeStart` 和 `fieldPresentation.rangeEnd`；缺少时回退原日期或时间起止文案。

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `range-grouping` | `endpoint` 用单日历编辑当前端点。`part` 在两个日历间依次选择起止日期。带时间时，`endpoint` 日历右侧提供半小时快捷时刻。点底部时钟可精细调整时间。默认使用 `part`。只有 `endpoint` 显示顶部起止切换栏。 | `endpoint \| part` | `part` |
| `before-commit` | 显式字段保存守卫，使用 payload、done、context | `BeforeFieldCommit` | `undefined` |
| `blur-color` | 失焦时的颜色 | `string` | 主题缺省 |
| `clearable` | 允许清除；不会绕过禁用、只读或等待状态 | `boolean` | `true` |
| `shortcuts` | 快捷项；值或按需执行的同步值工厂，可含 format/disabled | `DateShortcut[]` | `[]` |
| `shortcuts-position` | 快捷项位置 | `left \| bottom \| right` | `bottom` |
| `preview-shortcut` | 悬停/聚焦快捷项时预览，不提交 | `boolean` | `true` |
| `picker-value` | 受控日历视口，不是选中值；范围视口含两个日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `day-start-of-week` | 每周第一天，仅日历展示，整数 0～6 | `DateWeekStart` | `0` |
| `abbreviation` | 月份网格使用缩写，false 使用完整月份名 | `boolean` | `true` |
| `show-now-button` | 显示“此刻”，将当前日期或时间暂存到正在编辑的一端 | `boolean` | `true` |
| `show-current` | 仅高亮当前日期，不改变选择或模型 | `boolean` | `true` |
| `default-open` | 非受控初始开关，仅创建时读取 | `boolean` | `false` |
| `default-value` | 非受控初始值，仅创建时读取 | `(DateValue \| undefined)[]` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `false` |
| `disabled` | 禁用整体或分别锁定起止；字段未设时继承 FormItem/Form | `boolean \| boolean[]` | 继承，最终 false |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `edit-mode` | 字段编辑模式；未设时继承 FormItem/Form | `FieldEditMode`<br>`'direct' \| 'click' \| 'dblclick'` | 继承，最终 direct |
| `empty-text` | 纯阅读模式的空内容文字 | `string` | 继承，最终 '-' |
| `empty-value` | 清空输出或同步工厂，不改变 emptyValues 识别 | `(DateValue \| undefined)[] \| null \| (() => (DateValue \| undefined)[] \| null \| undefined)` | `undefined` |
| `empty-values` | 空值识别列表，覆盖而不合并 | `readonly unknown[]` | 继承/组件族默认 |
| `error` | 字段错误展示；未设时继承 | `boolean` | 继承，最终 false |
| `focus-color` | 聚焦时的颜色 | `string` | 主题缺省 |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `hint` | 浮动占位提示；存在 Form 外置标签时不浮动 | `boolean` | `false` |
| `input-editable` | 允许手输；不影响面板选择入口 | `boolean` | `true` |

| `line` | 显示外壳边框或底线 | `boolean` | `true` |
| `loading` | 手动加载反馈，不从事件返回值推导 | `boolean` | `false` |
| `loading-mode` | 字段加载展示模式 | `default \| line` | default |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `(DateValue \| undefined)[] \| null` | `undefined` |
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
| `text-color` | 内容文字颜色 | `string` | 主题缺省 |
| `time-picker-props` | Cedar 日期内时间面板展示配置，不接管日期模型/规则 | `DateTimePickerOptions` | `{}` |
| `time-zone` | IANA 时区；无效时区不会回退成有效可选值 | `string` | 系统本地时区 |
| `type` | 日期精度；Cedar 支持周/季度，Maple 支持日期/月/年 | `date \| month \| year \| week \| quarter` | `date` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |
| `variant` | 字段外观 | `filled \| outline \| standard` | `outline` |

### 日期族统一契约

| 参数              | 说明                                                    | 类型                                               | 默认值  |
| ----------------- | ------------------------------------------------------- | -------------------------------------------------- | ------- |
| `default-value`   | 非受控初始值，仅初始化读取                              | DateValue / DateValue[]                            | —       |
| `value-format`    | 模型与事件的格式，可为自定义日期格式、Date 或 timestamp | string                                             | 随 type |
| `min` | 最小日期，包含端点；字符串按 value-format 解析 | DateValue | — |
| `max` | 最大日期，包含端点；字符串按 value-format 解析 | DateValue | — |
| `disabled-time`   | 当前日期、端点的时间禁用列表                            | (date: Date, side: DateSide) => DateDisabledTime<br>`DateSide: 'end' \| 'start'` | —       |
| `disable-confirm` | 选择后立即提交                                          | boolean                                            | false   |
| `default-open`    | 非受控初始展开                                          | boolean                                            | false   |
| `popup-props`     | Trigger 展示配置；不允许覆盖展开状态及规则              | object                                             | {}      |
| `popup-container` | 挂载目标；顶层优先，支持 false 原地渲染                 | string / HTMLElement / (() => HTMLElement) / false | —       |

`DateValue = Date | string | number`。单值清除为 undefined，范围清除为 []。
`disabledDate(date, side)` 和 `disabledTime(date, side)` 的 date 始终为 Date，side 为 start/end。

`disabled-date` 限制起止端点，范围可以跨过中间的禁用项；不会逐项扫描或自动截断范围。日期、月份、年份均采用此规则。中间禁用项保持灰色，翻页保留已选起点并清除悬浮预览；反向点选按时间先后排序。
时间回调返回 `disabledHours()`、`disabledMinutes(hour)`、`disabledSeconds(hour, minute)` 数字列表。
非法日期、不完整或逆序范围不能提交；确认时重新验证动态禁用规则。范围锁定端点不能被清除或改动。
嵌套面板 props 只配置展示，不得覆盖顶层 model-value、格式、边界、禁用规则或控制事件。

### DateRange Events

字段与面板的完整事件分别见本页对应完整列表。

桌面支持键盘编辑。默认面板先编辑草稿再确认；设置 disable-confirm 可直接提交。Escape 或关闭会丢弃草稿。focus(index = 0) 定位起止输入，blur() 关闭浮层。

### DateRangePicker Props

| 参数 | 说明 | 类型 | 缺省说明 |
| --- | --- | --- | --- |
| `range-grouping` | `endpoint` 用单日历编辑当前端点。`part` 在两个日历间依次选择起止日期。带时间时，`endpoint` 日历右侧提供半小时快捷时刻。点底部时钟可精细调整时间。默认使用 `part`。只有 `endpoint` 显示顶部起止切换栏。 | `endpoint \| part` | `part` |
| `abbreviation` | 月份网格使用缩写，false 使用完整月份名 | `boolean` | `true` |
| `day-start-of-week` | 每周第一天，仅日历展示，整数 0～6 | `DateWeekStart` | `0` |
| `default-picker-value` | 初始日历视口，仅初始化读取；优先已选值，再用当前日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `default-value` | 非受控初始值，仅创建时读取 | `(DateValue \| undefined)[]` | `undefined` |
| `disable-confirm` | 选择后立即提交；false 保留草稿待确认 | `boolean` | `true` |
| `disabled` | 禁用整体或分别锁定起止；字段未设时继承 FormItem/Form | `boolean \| boolean[]` | `false` |
| `disabled-date` | 返回 true 禁用当前日期，side 为 start/end | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `disabled-time` | 按日期与端点返回禁用小时、分钟、秒列表 | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'` | `undefined` |
| `empty-value` | 清空输出或同步工厂，不改变 emptyValues 识别 | `(DateValue \| undefined)[] \| null \| (() => (DateValue \| undefined)[] \| null \| undefined)` | `undefined` |
| `exchange-time` | 交互候选反序时是否连同日期交换时间；不重排模型/手输/快捷值 | `boolean` | `true` |
| `format` | 显示与手输格式；函数只展示，无反向手输解析 | `string \| ((date: Date) => string)` | 按精度/时间配置 |
| `max` | 包含上界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `min` | 包含下界，非法的已提供边界不会被静默忽略 | `DateValue` | `undefined` |
| `model-value` | 外部日期值；undefined 为非受控，null 为显式空值 | `(DateValue \| undefined)[] \| null` | `undefined` |
| `picker-value` | 受控日历视口，不是选中值；范围视口含两个日期 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined` |
| `preview-shortcut` | 悬停/聚焦快捷项时预览，不提交 | `boolean` | `true` |
| `readonly` | 只读面板，不改变候选或提交 | `boolean` | `false` |
| `shortcuts` | 快捷项；值或按需执行的同步值工厂，可含 format/disabled | `DateShortcut[]` | `[]` |
| `shortcuts-position` | 快捷项位置 | `left \| bottom \| right` | `bottom` |
| `show-now-button` | 显示“此刻”，将当前日期或时间暂存到正在编辑的一端 | `boolean` | `true` |
| `show-current` | 仅高亮当前日期，不改变选择或模型 | `boolean` | `true` |
| `show-time` | 启用时刻精度和时间选择，可见精度由格式决定 | `boolean` | `false` |
| `time-picker-props` | Cedar 日期内时间面板展示配置，不接管日期模型/规则 | `DateTimePickerOptions` | `{}` |
| `time-zone` | IANA 时区；无效时区不会回退成有效可选值 | `string` | 系统本地时区 |
| `type` | 日期精度；Cedar 支持周/季度，Maple 支持日期/月/年 | `date \| month \| year \| week \| quarter` | `date` |
| `value-format` | 序列化模型格式，支持 Date、timestamp 或格式字符串；独立于 format | `string` | 按精度/时间配置 |

## 配置清空后的值

`empty-value` 指定当前组件已有清空动作的输出；省略时采用该组件默认返回。具体类型以组件 API 为准。它不改变 empty-values 的识别规则，也不改变 Form reset 的初始值。

`empty-value` 可显式设为 `null`（或 `() => null`），清空时原样提交 null；省略时保留组件原默认值。界面把 null 显示为空，不会把普通输入的空字符串自动转成 null。支持弹出编辑的字段中，清空先修改草稿，确认后提交，取消则保留原值。

### 延迟编辑中的清空

延迟编辑时，清空只改变草稿；确认后先执行表单校验和 `beforeCommit`，通过才发布配置的 `emptyValue`，取消恢复已提交范围。初始空范围和只选一个端点的范围仍需补全端点；从非空范围主动清空得到的空草稿可以确认。禁用、只读以及任一端点锁定时不能整体清空；受控打开未被接受时也不会直接清空模型。

公共 focus/blur 从首次挂载即可调用。focus 会打开可编辑的延迟编辑器，等待其就绪后定位；禁用、只读或纯阅读时不因此打开。blur 只失焦当前目标，不重新打开。保存的方法不会绑定旧编辑器，关闭、切换模式、停用或卸载会取消排队调用。

原生范围输入入口将字符串 placeholder（包括空字符串）应用到两端，数组则按端点保留文案；是否在输入框显示仍遵循 hint。只读原生输入保持可聚焦和复制，但不允许修改、展开或清空。disabled 的全局或单端禁用优先于只读；不改变各编辑模式省略 placeholder 时已有的默认文案。

原生日期范围引用区的 focus/blur 均无参数：首次进入输入组通知 focus，组内两端切换不重复，离开输入组通知 blur，并由 Form 按既有规则处理一次对应通知。只读 click 仍通知原始事件，但不展开或修改；disabled 点击不通知，也不提前消耗 click.once。普通事件监听器返回 Promise 不会产生 busy 或阻止展开，异步提交仍使用显式 before-commit。

<!-- date-contract:start -->

### 值与格式

DateValue 为 string、number 或原生 Date。数值按时间戳处理，0 不按空值处理；modelValue=null 是显式空值。范围使用宽数组并允许不完整端点，不把现有协议强制改成二元组；提交仍校验完整性与合法性。Maple 通用 DatePicker/Date 的多选能力不扩展到 Cedar 单值 Props。

属性表列出实际公开集合；继承及按精度说明表示有效缺省，原始 Props 可为 undefined。format 控制显示与手输，valueFormat 控制模型协议。week/quarter 的显示标签与模型格式不同；函数 format 无反向解析，不能据此开启手输。

min/max 包含端点；非法的已提供边界阻止确认，不静默当作未设置。动态收紧规则不清空已有业务模型。disabledDate/disabledTime 是明确校验回调，不是异步事件任务，时间禁用回调返回 DateDisabledTime 的禁用列表。

### 字段事件参数类型

| 事件 | 参数 |
| --- | --- |
| `update:modelValue` | `DateRangeEmits['update:modelValue']` |
| `change` | `DateRangeEmits['change']` |
| `select` | `DateRangeEmits['select']` |
| `clear` | `DateRangeEmits['clear']` |
| `click` | `DateRangeEmits['click']` |
| `focus` | `DateRangeEmits['focus']` |
| `blur` | `DateRangeEmits['blur']` |
| `update:open` | `DateRangeEmits['update:open']` |
| `open-change` | `DateRangeEmits['open-change']` |
| `update:pickerValue` | `DateRangeEmits['update:pickerValue']` |
| `picker-value-change` | `DateRangeEmits['picker-value-change']` |
| `select-shortcut` | `DateRangeEmits['select-shortcut']` |

字段值及视口通知参数使用对应公开 Emits 元组；DateChangeArgs 包含 value、date(s)、text(s)。普通监听器 Promise 不被等待，不驱动 loading。beforeCommit 使用 payload、done、context，payload 含 value/previousValue，context 含 signal/可选 event；返回 undefined 等待 done。

### 面板事件参数类型

独立面板只有下表七类事件，没有旧 preview 事件；导航使用 picker-value-change 和 update:pickerValue。导航、悬停/聚焦快捷预览不等于选中或提交。确认只有通过校验时才通知，选中草稿 select 与正式 change 分开。

| 事件 | 参数 |
| --- | --- |
| `update:modelValue` | `DateRangePickerEmits['update:modelValue']` |
| `change` | `DateRangePickerEmits['change']` |
| `select` | `DateRangePickerEmits['select']` |
| `confirm` | `DateRangePickerEmits['confirm']` |
| `update:pickerValue` | `DateRangePickerEmits['update:pickerValue']` |
| `picker-value-change` | `DateRangePickerEmits['picker-value-change']` |
| `select-shortcut` | `DateRangePickerEmits['select-shortcut']` |

### DateRangePicker Slots / Methods

字段 default 可替换触发区；prefix/selected/suffix 替换相应内容，范围还支持 separator。替换原生控件时保留名称、起止区别及键盘入口。read 接收 { value, text }，suffix-icon 接收 { focus, popupOpen }，clear-icon 接收受保护的 clear(event?)；不直接绕过 emptyValue 或禁用/只读守卫。

actions 的参数为 { confirm, disabled, selectNow, nowDisabled }，两个动作返回 void；没有时间面板的 canConfirm/value 参数。disabled=true 时不能确认。独立面板可以替换整块操作区；托管编辑的最终保存由外层编辑壳负责，面板只贡献辅助操作，不把其 confirm 当作外层保存方法。

范围面板默认显示“此刻”。点击后将当前值写入草稿。在双日历模式下，若两端均可编辑且顺序颠倒，按 `exchange-time` 规则重排，点击确定后提交。

Cedar cell 定制日历格，参数含 date，范围另含 type=start/end；extra 是附加内容。Maple Date/DatePicker 在 page 日历摘要中支持 year({year})、month({year,month})、date({week,year,month,date})、range({choose})、multiple({choose})；后两者按实际模式使用。Maple DateRange/DateRangePicker 不转发这些单值摘要槽，scroll/line 视口也不承诺摘要槽。

loading-icon 尚未接通到日期字段或纯面板，不因底层装饰器支持而列为可用槽。字段 focus(index?)、blur() 委托真实控件；Cedar/直接字段 blur 会关闭字段浮层，Maple 范围持久 reference 的 blur 只清其焦点，不冒充外层 Drawer 关闭。纯面板没有公开 focus/blur 方法。

### 展示配置与日期范围

Date.datePickerProps 只配置展示，不能覆盖根模型、规则、类型或控制事件；Maple 范围内部 datePickerProps 另用日历白名单。popupProps 保留宽字典入口，推荐公开 DatePopupOptions/DateRangePopupOptions，运行时仍过滤所有者字段。Cedar timePickerProps 只配置内嵌时间展示；Maple 使用 pickerProps 配置滚轮。

范围 placeholder 字符串重复用于两端，数组分别指定起止且缺项为空；readonly 与 disabled 分开，未设置字段值时继承表单。Cedar 范围面板 exchangeTime 只处理交互候选反序：true 连时间交换，false 保留端点时间；不会重排外部模型、手输或快捷值。Maple 未公开该属性。

### 类型导入

```ts
import { DateRange, DateRangePicker, type DateRangeProps, type DateRangePickerProps,
  type DateRangeEmits, type DateRangePickerEmits, type DateValue,
  type DateChangeArgs, type DateRules, type DateShortcut
} from '@cedar-design/ui-vue'
```

<!-- date-contract:end -->

## CSS Variables

共用日历样式见 [Date 的 CSS 变量](/components/date/#css-variables)。

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。 组合控件的外观复用 `date` 的公共变量；共享变量可能同时影响同一 DOM 子树中的其他控件。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
