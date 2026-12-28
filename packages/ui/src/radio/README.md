---
permalink: /components/radio/
---

# Radio 单选框

在一组相关且互斥数据中，用户仅能选择一个选项。

分组示例覆盖父级接受/拒绝更新、只读和异步选项回显；移除选项不会清空业务值。示例外层 Space 的纵向布局使用 `direction="column"`，与选择组自身的 `orientation="vertical"` 分开理解。

## 基础示例

### 基本使用

单选框的基本用法。

<demo src="./__demos__/basic.vue"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/appearance-lab.vue"></demo>

## 分组与布局

### 单选组声明方式

比较子项与 options 声明，选择不同项观察组值；自定义字段与异步数据仍单独展示。

<details>
<summary>配置说明与使用限制</summary>

#### 单选框组

通过`RadioGroup`组件展示单选框组

#### 单选框组选项

`RadioGroup`通过`options`属性设置子元素

</details>

<demo src="./__demos__/group-declaration-comparison.vue"></demo>

### 单选框组方向

单选组继承来源 dir。RTL 的左右方向键按可见方向移动，跳过禁用项；上下键、Home/End 保持逻辑顺序。普通与按钮式单选组均保留单一 Tab 入口，方向切换不修改已选业务值。

通过设置`orientation="vertical"`可以展示竖直的单选框组。

<demo src="./__demos__/group-direction.vue"></demo>

### 分段类型的单选框组

通过指定 `variant="enclosed"`（矩形围合分段）、`variant="capsule"`（胶囊圆角分段）或 `variant="outline"`（紧贴线框按钮），可以显示分段或按钮式单选框组。

<demo src="./__demos__/button-type.vue"></demo>

### 布局

使用`RadioGroup`传入`Radio`配合`Grid`组件实现灵活布局。

<demo src="./__demos__/grid-layout.vue"></demo>

### 分组状态与只读

`model-value !== undefined` 表示受控，父级不回写时保留原值；`default-value` 只初始化非受控值。分组内只由 Group 发出 `update:modelValue → change(value, event?)`，并通知 FormItem 一次，子项不重复发值变化事件。
原生输入的选中值、ARIA 状态和选中样式与模型保持一致。受控分组拒绝选择时，同时恢复原选中项和被点击项；标签、Enter 和空格激活各只提出一次更新。
Group 的 `disabled`、`readonly`、`status` 未设置时继承表单，显式值可以覆盖表单；子项不能绕过 Group 的禁用或只读限制。

<demo src="./__demos__/group-state.vue"></demo>

### 分段尺寸

两端均支持 `variant="capsule"`、`variant="enclosed"` 与 `variant="outline"`。RadioGroup 的 `size` 支持 `xs / sm / md / lg / xl`，联动调整分段高度、字号、内边距与最小宽度比例；普通圆形 Radio 不随 size 缩放。未设置时继承表单/全局尺寸，最终默认为 md。Group 的 variant 优先于子项。

<demo src="./__demos__/button-sizes.vue"></demo>

## 选项与值模型

### 独立值模型与方法

Radio 的值为 string / number / boolean 或 null，null 表示未选中；重复点击已选项不会取消，父级可写 null 清空。
两端统一使用 `default-value` 初始化非受控值；受控提议被拒绝时保持原值。用户选择按 `update:modelValue → change(value, event?)` 通知，命令式调用的 event 为 undefined。
提供 `select()`、`focus(options?)`、`blur()`。禁用禁止选择和聚焦，只读允许聚焦、禁止改值。Enter 按下与空格释放激活当前控件，长按不重复激活，失焦/停用会取消待处理的空格操作。

<demo src="./__demos__/control-value.vue"></demo>

### 选项数据与标签

两端均支持原始值或对象选项。`field-names` 映射 `label/value/disabled/readonly/indeterminate`；只读选项允许聚焦但不能改值，Checkbox 的半选仅用于展示。
`label` 插槽接收 `{ data, checked }`，优先于标签渲染函数 `(data, checked) => VNodeChild`。data 为保留业务字段的归一化副本，不修改输入对象；未提供标签时显示值的文字。
显式传入 `options` 时替代默认插槽，包括 `[]`；不传时使用默认插槽。选项值限字符串、有限数字或布尔值；缺失/非法值及同类型重复值被忽略（保留第一项）。`false`、`0`、`''` 和 `'0'` 是不同选项。异步选项变更不反向修改模型。
RadioGroup 默认 `null`，表示未选中；外部写入 `null` 清空。`''` 是有效选项，不再作为空状态标记。

<demo src="./__demos__/option-data.vue"></demo>

### 受控

通过`v-model`(`model-value`)属性控制是否选中

<demo src="./__demos__/controlled.vue"></demo>

## 交互与键盘

### 交互状态切换

适用于互斥选项。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

通过 `edit-mode` 配置编辑方式；未指定时依次继承 FormItem、Form，默认 `direct`。支持值：`direct / click / dblclick`。非 direct 编辑模式通过字段值入口打开编辑面板，并维护单份草稿；确认后才更新 v-model，取消、重置或启用 readPretty 时丢弃草稿。

Cedar 使用 edit-mode="click" / "dblclick" 在字段附近打开编辑浮层，Enter/F2 也可进入；取消/Escape 丢弃草稿，确认后提交。readPretty 为独立阅读属性，与 readonly、disabled 分开。

`before-commit(payload, done, context)` 可拦截弹层保存；FormItem 先校验候选值，失败保持编辑。`open / default-open / update:open` 控制编辑层。`#read="{ value, text }"` 可自定义阅读内容。集中示例见 Form 的“各类字段统一展示”。

`read-pretty` 为独立布尔属性，与 `readonly`、`disabled` 同级；字段 > FormItem > Form 继承，显式 `false` 覆盖父级。默认 `false`。纯阅读不显示编辑器。

`empty-value` 可显式设为 `null`（或 `() => null`），清空时原样提交 null；省略时保留组件原默认值。界面把 null 显示为空，不会把普通输入的空字符串自动转成 null。支持弹出编辑的字段中，清空先修改草稿，确认后提交，取消则保留原值。

候选属性 `options` 支持数组或 `(query, { signal }) => 数组/Promise`。加载、取消、过期结果隔离由组件内部处理，失败触发 load-error。单选/多选分组初始化以空字符串查询，搜索型字段在查询变化时调用；树形字段根数据与原有 load-more 子节点懒加载独立。

公共 focus/blur 从首次挂载即可调用。focus 会打开可编辑的延迟编辑器，等待其就绪后定位；禁用、只读或纯阅读时不因此打开。blur 只失焦当前目标，不重新打开。保存的方法不会绑定旧编辑器，关闭、切换模式、停用或卸载会取消排队调用。

<demo src="./__demos__/state-lab.vue"></demo>

### 键盘导航

Tab 进入已选项（没有已选项时进入第一个可用项）；方向键循环，Home / End 跳到首尾，跳过禁用项。只读项可聚焦但不改变值。导航仅作用于当前分组，不拦截面板内其他按钮的键盘事件。

<demo src="./__demos__/keyboard-navigation.vue"></demo>

## 控件与内容定制

### 原生控件与自定义图标

两端均使用原生 radio input。Group 的 name 供原生表单提交，子项可覆盖。aria-label 等原生属性 作用于 input；组件管理的 type、checked、disabled、tabindex 不允许覆盖。图标插槽仅替换图标；#radio 替换全部可见内容，使用时须提供可访问名称。

<demo src="./__demos__/native-control.vue"></demo>

### 自定义单选框

使用 #radio 插槽自定义单选框的展示。

<demo src="./__demos__/custom-radio.vue"></demo>

## 异步选项

### 异步选项

开启“手动返回”后使用真实本地Promise，不走默认定时器。连续加载两次，分别按新旧或旧新顺序返回：只有当前请求版本可替换选项、结束加载。移除选项使在途版本失效但保留业务选值；旧任务仍可手动返回。Applied/Ignored/Pending显示应用、忽略及等待数，加载/返回不增加用户变更次数。版本保护和等待清理由示例业务加载器负责，不代表Radio自动解决网络竞争，也不访问外部服务。

选项载入、移除和外部值更新均不会反向触发值变化；未载入的已选值不会自动清理。重复选择当前值不再触发 change，false、0、空字符串按实际值比较。

示例以 800ms 本地延迟模拟加载。等待期间可设为设备 A 或清空选择，选项到达后按最新模型反显；这些外部操作不会增加用户变更次数。加载中移除选项会取消待完成任务，避免旧选项重新显示。

等待期间仍可用方向键选择已加载的选项；同值选项重新加载后保留当前焦点。加载提示保持稳定节点，避免提示显隐导致分组重新挂载；重复激活当前值不会增加 change 次数。

<demo src="./__demos__/async-options.vue"></demo>

## 原生输入属性与键盘拦截

`id`、`form`、`required`、其他原生约束、`aria-*`、`data-*` 和键盘监听器传给实际 input；`class` / `style` 和其他外壳属性保留在 label。未提供 id 时生成稳定且唯一的原生 id；外部 label[for] 可以关联显式 id。HTML required 参与浏览器原生表单验证，与 Form 的业务校验规则分开。

原生监听的 Once / Capture / Passive 修饰符保留在 input，不会因插槽中嵌套按钮而错误触发。原生键盘监听 preventDefault() 可以阻止 Enter / Space 的组件激活及 RadioGroup 方向键导航；被取消的 Space 不留下延迟释放动作。组件仍管理 checked、disabled、输入类型及分组的 Tab 焦点规则。

原生表单属性直接写在 Radio 上。Radio 的选中状态由原生 `checked` 属性管理，传入的 `aria-checked` 不覆盖组件状态；tabindex 继续由组件管理，组内仍遵守单一 Tab 入口。

## API

### Radio Props

`string | number | boolean = string | number | boolean`；`boolean | (string | number | boolean)[] | null = boolean | (string | number | boolean)[] | null`；`string | number | boolean | null = string | number | boolean | null`。

| 属性                  | 说明                            | 类型                      | 默认值    |
| --------------------- | ------------------------------- | ------------------------- | --------- |
| model-value (v-model) | 受控值 | string \| number \| boolean \| null | undefined |
| default-value         | 非受控初始值                    | string \| number \| boolean \| null       | null      |
| value                 | 选项的`value`                   | `string\|number\|boolean` | `true`    |
| variant               | 单选外观变体                  | `'default'\|'capsule'\|'enclosed'\|'outline'` | `'default'` |
| size | 分段控件尺寸；未设置时继承分组或表单 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | undefined |
| status | 语义色彩状态；未设置时继承分组，省略保持默认外观 | `SemanticStatus` | undefined |
| disabled              | 是否禁用；未设置时继承表单/分组 | boolean                   | undefined |
| readonly              | 是否只读；未设置时继承表单/分组 | boolean                   | undefined |
| edit-mode | 编辑模式，继承 FormItem 和 Form | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| read-pretty | 独立阅读状态，显式 false 覆盖父级 | `boolean` | `false` |
| clearable | 延迟编辑层清空操作，不改变原生取消选择 | `boolean` | `false` |
| empty-value | 展示层显式清空输出，不控制原生取消勾选 | `string \| number \| boolean \| null \| (() => string \| number \| boolean \| null)` | `null` |
| empty-values | 判为空值的列表。字段优先于 FormItem 和 Form，显式列表整体替换继承值。内置必填校验使用此列表。 [空值规则](/guide/empty-values/) | `readonly unknown[]` | `-` |
| empty-text | 纯阅读模式下空值的占位文字。字段优先于 FormItem 和 Form；自定义 read 插槽优先，空字符串有效。 | `string` | `'-'` |
| before-commit | 延迟编辑保存前守卫；返回布尔值、Promise 或通过 done 完成 | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| open | 受控编辑层开关，不是内部原生输入焦点 | `boolean` | `-` |
| default-open | 非受控编辑层初始开关 | `boolean` | `false` |
| popup-container | 编辑层挂载容器 | `string \| HTMLElement \| false` | `-` |
| checked-color | 实例选中颜色；错误和禁用优先 | string | undefined |
| unchecked-color | 实例未选中颜色 | string | undefined |
| icon-size | 正长度；非法值诊断并回退主题 数值按 px，可用正小数。 | number \| string | undefined |
| ripple | 是否启用波纹 | boolean | true |
| name | 原生字段名，未设置时继承 Group | string | undefined |
| aria-label | 无可见标签时的无障碍名称 | string | undefined |
| uninject-group-context | 挂载时决定是否脱离分组，仍参与 Form 此设置在挂载时生效；运行中切换需重新挂载。 | boolean | false |

| 组件               | 属性                            | 说明                                       | 类型                | 默认值    |
| ------------------ | ------------------------------- | ------------------------------------------ | ------------------- | --------- |
| Radio / RadioGroup | name                            | 原生字段名，子项覆盖分组                   | string              | undefined |
| Radio              | aria-label                      | 原生控件的无障碍名称                       | string              | undefined |
| Radio | checked-color | 实例选中色；错误 / 禁用状态优先 | string | undefined |
| Radio | unchecked-color | 实例未选中色；错误 / 禁用状态优先 | string | undefined |
| Radio              | icon-size                       | 图标长度，number 为 px；string 为 CSS 长度 | number \| string    | undefined |
| Radio              | ripple                          | 触控水波纹                                 | boolean             | true      |

### Radio Events

| 事件名             | 说明     | 参数                              |
| ------------------ | -------- | --------------------------------- |
| update:modelValue | 提议新值 | value: string \| number \| boolean \| null |
| change | 值变化提案 | value: string \| number \| boolean \| null, event?: Event |
| focus              | 聚焦     | event: FocusEvent                 |
| blur               | 失焦     | event: FocusEvent                 |
| update:open | 编辑层受控开关更新 | open: boolean |
| open-change | 编辑层实际开关变化 | open: boolean |
| click | 点击；禁用不触发 | event: MouseEvent |

### Radio Methods

| 方法   | 参数                   | 返回值 |
| ------ | ---------------------- | ------ |
| select | -                      | void   |
| focus  | options?: FocusOptions | void   |
| blur   | -                      | void   |

### Radio Slots

| 插槽名 | 说明         | 参数                                     |
| ------ | ------------ | ---------------------------------------- |
| radio  | 自定义单选框 替换圆形图标，保留原生输入框。按钮外观使用 default 插槽。 | `checked:boolean`<br/>`disabled:boolean` |
| read | 自定义阅读内容，优先于 empty-text | value: string \| number \| boolean \| null, text: string |
| default | button 标签或默认圆形标签 | checked: boolean, disabled: boolean |
| checked-icon | 默认圆形选中图标 | - |
| unchecked-icon | 默认圆形未选中图标 | - |

checked-icon、unchecked-icon 在两端都可用。default 接收 { checked, disabled }；radio 接收 { checked, disabled }。click 只发出一次原始 MouseEvent；disabled 不发 click，只读可发 click，但不改变值。

### RadioGroup Props

显式 options 加载期间，两端分组通过 aria-busy 通知等待，失败发一次 load-error；不增加 loading 属性或额外图形，也不因加载或失败提议新模型。

| 属性                  | 说明                                                        | 类型                                                                                                    | 默认值         |
| --------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------- |
| model-value (v-model) | 受控值 | string \| number \| boolean \| null | undefined |
| default-value         | 非受控初始值                                                | string \| number \| boolean \| null                                                                                              | null           |
| variant               | 单选框组的外观变体                                          | `'default'\|'capsule'\|'enclosed'\|'outline'`                                                                      | `'default'`    |
| size                  | 单选框组的尺寸                                              | `'xs'\|'sm'\|'md'\|'lg'\|'xl'`                                                                          | `-`            |
| status | 组内选中项的语义色彩状态；省略保持默认外观 | `SemanticStatus` | undefined |
| options               | 选项；传入时替代默认插槽                                    | Array<string \| number \| boolean \| RadioOption \| Record<string, unknown>> / `(query, { signal }) => Array / Promise` | `undefined`    |
| orientation           | 单选组内选项的横纵排列，默认 horizontal；不表示文字阅读方向 | `'horizontal'\|'vertical'`                                                                              | `'horizontal'` |
| block                 | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布 | boolean | false |
| disabled              | 是否禁用；未设置时继承表单/分组                             | boolean                                                                                                 | undefined      |
| readonly              | 是否只读；未设置时继承表单/分组                             | boolean                                                                                                 | undefined      |
| field-names           | 选项字段映射                                                | ChoiceFieldNames                                                                                        | undefined      |
| aria-label            | 分组的无障碍名称                                            | string                                                                                                  | ''             |
| edit-mode | 编辑模式，继承 FormItem 和 Form | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| read-pretty | 独立阅读状态，显式 false 覆盖父级 | `boolean` | `false` |
| clearable | 延迟编辑层清空操作，不改变原生取消选择 | `boolean` | `false` |
| empty-value | 展示层显式清空输出，不控制原生取消勾选 | `string \| number \| boolean \| null \| (() => string \| number \| boolean \| null)` | `null` |
| empty-values | 空值识别策略，字段优先于 FormItem 和 Form | `readonly unknown[]` | `-` |
| empty-text | 阅读空文案，显式空字符串有效 | `string` | `'-'` |
| before-commit | 延迟编辑保存前守卫；返回布尔值、Promise 或通过 done 完成 | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-` |
| open | 受控编辑层开关，不是内部原生输入焦点 | `boolean` | `-` |
| default-open | 非受控编辑层初始开关 | `boolean` | `false` |
| popup-container | 编辑层挂载容器 | `string \| HTMLElement \| false` | `-` |
| name | 组内原生输入字段名 | string | undefined |

### RadioGroup Events

| 事件名             | 说明                        | 参数                                           |
| ------------------ | --------------------------- | ---------------------------------------------- |
| update:modelValue | 提议新值 | value: string \| number \| boolean \| null |
| change | 值变化提案 | value: string \| number \| boolean \| null, event?: Event |
| update:open | 编辑层受控开关更新 | open: boolean |
| open-change | 编辑层实际开关变化 | open: boolean |
| load-error | 显式选项加载失败，不改变模型 | error: unknown |

### RadioGroup Slots

| 插槽名 | 说明          | 参数                                     |
| ------ | ------------- | ---------------------------------------- |
| radio  | 自定义单选框  | `checked:boolean`<br/>`disabled:boolean` |
| label  | radio文案内容 | `data: RadioOption, checked: boolean`    |
| read | 自定义阅读内容，优先于 empty-text | value: string \| number \| boolean \| null, text: string |
| default | 未提供 options 时的原生子选项 | - |

## Types

```ts
import {
  Radio,
  RadioGroup,
  type RadioProps,
  type RadioInstance,
  type RadioGroupProps,
  type RadioGroupInstance,
} from '@cedar-design/ui-vue'
```

### RadioOption

| 字段     | 说明           | 类型                                                              |
| -------- | -------------- | ----------------------------------------------------------------- |
| value    | 选项标识       | string \| number \| boolean                                                       |
| label    | 标签或渲染函数 | VNodeChild \| (data: RadioOption, checked: boolean) => VNodeChild |
| disabled | 禁用           | boolean                                                           |
| readonly | 只读           | boolean                                                           |

组件导出以下类型定义

```ts
import type { RadioProps, RadioGroupProps, RadioEmits, RadioGroupEmits, RadioSlots, RadioGroupSlots } from "@cedar-design/ui-vue";
```

### ChoiceFieldNames

`{ label?: string; value?: string; disabled?: string; readonly?: string; indeterminate?: string }`

公开导出类型：`RadioOption`、`ChoiceFieldNames`。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-radio-action-padding` | `calc((var(--c-internal-radio-mask-height) / 2) - (var(--c-radio-control-size) / 2))` | `padding` |
| `--c-radio-animation-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-radio-control-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-radio-control-border-width` | `2px` | `border` |
| `--c-radio-control-color` | `var(--c-sys-color-border-default)` | `border-color`, `color` |
| `--c-radio-control-color-checked` | `var(--c-sys-color-accent)` | `background`, `border-color`, `color` |
| `--c-radio-control-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-radio-control-color-error` | `var(--c-sys-color-content-danger)` | 组件样式 |
| `--c-radio-control-size` | `14px` | `font-size`, `height`, `padding`, `width` |
| `--c-radio-group-gap` | `var(--c-sys-space-7)` | `gap` |
| `--c-radio-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-radio-label-gap` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-radio-label-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-radio-label-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-radio-outline-border-radius` | `var(--c-sys-control-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-radio-segment-border-radius` | `var(--c-sys-control-border-radius)` | `border-radius` |
| `--c-radio-status-danger-background-color` | `var(--c-radio-status-danger-color)` | `background` |
| `--c-radio-status-danger-color` | `var(--c-sys-color-status-danger)` | `background`, `border-color`, `box-shadow`, `color` |
| `--c-radio-status-danger-text-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-radio-status-default-background-color` | `var(--c-radio-status-default-color)` | `background` |
| `--c-radio-status-default-color` | `var(--c-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--c-radio-status-default-text-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-radio-status-info-background-color` | `var(--c-radio-status-info-color)` | `background` |
| `--c-radio-status-info-color` | `var(--c-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--c-radio-status-info-text-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-radio-status-primary-background-color` | `var(--c-radio-status-primary-color)` | `background` |
| `--c-radio-status-primary-color` | `var(--c-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--c-radio-status-primary-text-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-radio-status-secondary-background-color` | `var(--c-radio-status-secondary-color)` | `background` |
| `--c-radio-status-secondary-color` | `var(--c-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--c-radio-status-secondary-text-color` | `var(--c-sys-color-content-on-secondary)` | `color` |
| `--c-radio-status-success-background-color` | `var(--c-radio-status-success-color)` | `background` |
| `--c-radio-status-success-color` | `var(--c-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--c-radio-status-success-text-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-radio-status-tertiary-background-color` | `var(--c-radio-status-tertiary-color)` | `background` |
| `--c-radio-status-tertiary-color` | `var(--c-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--c-radio-status-tertiary-text-color` | `var(--c-sys-color-content-on-tertiary)` | `color` |
| `--c-radio-status-warning-background-color` | `var(--c-radio-status-warning-color)` | `background` |
| `--c-radio-status-warning-color` | `var(--c-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--c-radio-status-warning-text-color` | `var(--c-sys-color-content-on-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-radio-action-padding: calc((var(--c-internal-radio-mask-height) / 2) - (var(--c-radio-control-size) / 2));
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
