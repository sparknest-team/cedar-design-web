---
permalink: /components/form/
---

# Form 表单

具有数据收集、校验和提交功能的表单，搭配 `FormItem` 使用。标签由 `FormItem` 的 `label`（或 `#label` 插槽）负责渲染，控件本身只提供占位文案；输入与选择字段默认使用 `outline` 外观。

## 基础示例

### 基础用法

<demo src="./__demos__/basic.vue"></demo>

## 表单外观与布局

### 全局禁用

通过 disabled 属性可以禁用整个表单。

<demo src="./__demos__/disabled.vue"></demo>

### 表单布局

`edit-mode` 表示编辑模式：`direct` 始终显示控件；`click` / `dblclick` 保留当前在字段附近展开编辑浮层的行为。`readPretty` 是独立布尔属性。FormItem 和字段未设置时继承上层。

表单支持三种布局方式： horizontal - 水平排列（默认，标签在左、控件在右）， vertical - 垂直排列（标签在上、控件在下）， inline - 行内排列。横向表单项默认不使用 Row 的栅格 gutter，保留默认 16px 字段间距，可通过 `row-props.gutter` 显式覆盖。

阅读方向与对齐：`content-align` 支持 `start`、`center`、`end`（默认 `start`），`label-align` 支持 `start`、`end`（默认 `end`）；LTR 下保持默认布局，RTL 按阅读方向排列，字段覆盖与逐实例标签列样式优先，切换方向不重置业务值、校验结果或只读/禁用状态。

组合切换 `layout`、`content-align` 与 `direct / click / dblclick` 编辑方式及独立的 `readPretty` 阅读开关，观察标签、字段值和长文字换行的对齐效果。备注项可单独覆盖布局，已有输入数据在切换时保留。`click` 单击进入弹层，`dblclick` 双击进入弹层，`readPretty` 只展示已保存的文字。

<demo src="./__demos__/layout.vue"></demo>

### 标签与内容装饰

<demo src="./__demos__/decoration.vue"></demo>

### 额外信息和帮助信息

可以使用 extra 添加额外信息。
如果需要在外部自定义校验信息，可以使用`help`属性或插槽。danger 状态下校验信息优先；无错误展示时显示 help。

<demo src="./__demos__/extra.vue"></demo>

### 局部表单分区

仅将现场处置 SOP、安全须知和处置要点放入分区，页面使用 Divider 分隔后续字段。切换标题线、仅标题、描边分区三种风格或切换标题标记时，已填内容会保留。CSection 自动适配父 Form 的布局。组内字段直接从父 Form 获取标签宽度、禁用状态和校验规则；布局通过 Form / FormItem 的既有属性设置。请提供 title 或 title 插槽。当前不提供折叠与分区级布局覆盖。

<demo src="./__demos__/section.vue"></demo>

### 分区标题操作

通过 extra 插槽在标题右侧放置操作。“引用模板”填充现场处置字段，“清空”只清空当前分区。可先修改分区外的技能等级，再点击操作，观察该值保持不变。

<demo src="./__demos__/section-actions.vue"></demo>

### 标签宽度方案对比

先输入数据，再切换自动测量、响应式栅格和固定宽度，三种方案使用同一份表单数据。修改最长标签或隐藏联系方式，观察自动测量更新。响应式方案在 576px 以下上下排列；固定宽度默认 6rem，联系方式单项覆盖为 8rem。

<details>
<summary>配置说明与使用限制</summary>

#### 自动标签宽度

设置 `auto-label-width` 开启自动标签宽度。仅在 `layout="horizontal"` 布局下生效。

自动宽度随标签修改、字段增删更新，各个表单独立计算。

#### 标签栅格与局部覆盖

两端默认横向比例为标签 5/24、内容 19/24；Cedar 默认 horizontal，Maple 默认 vertical。仅 horizontal 消费栅格比例与自动宽度；vertical/inline 不套用 Col 百分比。响应式 xs/sm 等按视口宽度生效。

#### 固定标签宽度

FormItem 显式配置优先于 Form。Col 参数与 style 对象整项覆盖，不做深层合并。label-col-flex 优先于 auto-label-width；带单位字符串指定宽度，数字沿用 Col 的伸缩比例（并非 px），内容列自动填满剩余空间。隐藏标签时内容占满。

自动宽度只测量未指定 label-col-flex 的横向标签；标签文字变化、动态增删会重新对齐。多个 Form 各自计算，标签为空或移除全部字段时不会产生 Infinity/NaN。使用很长的标签时建议在窄屏切换 vertical 或设置固定宽度。

</details>

<demo src="./__demos__/label-width-comparison.vue"></demo>

## 字段与数据模型

### 嵌套数据

展示了多种表单项嵌套的方式。
表单控件通过 FormItem 注入的上下文继承状态和事件，无需绑定到第一子组件。
如果使用 Grid 组件进行布局，请设置 :content-flex="false" 关闭表单项内容的 flex 布局。

<demo src="./__demos__/nested-data.vue"></demo>

### 栅格布局

展示了使用栅格布局的方式。可以使用 `label-col-flex` 的带单位字符串指定标签宽度，数字表示 Col 伸缩比例。

### 文本与数值字段

<demo src="./__demos__/field-components.vue"></demo>

### 开关与勾选字段

<demo src="./__demos__/field-choice.vue"></demo>

### 下拉选择字段

<demo src="./__demos__/field-selection.vue"></demo>

### 层级选择字段

<demo src="./__demos__/field-tree.vue"></demo>

### 日期字段

<demo src="./__demos__/field-date.vue"></demo>

### 时间字段

<demo src="./__demos__/field-time.vue"></demo>

### 进度与评分字段

<demo src="./__demos__/field-rating.vue"></demo>

### 附件字段

<demo src="./__demos__/field-upload.vue"></demo>

### 专用字段

<demo src="./__demos__/field-specialized.vue"></demo>

## 校验与提交

### 验证表单

展示了表单校验的使用方法。

<demo src="./__demos__/validate.vue"></demo>

### 跨字段校验与原生提交

Pause cross-field validation holds the local confirmation rule until Resolve cross-field result. Completion compares its confirmation value with the current source. Native reset settles pending tasks, clears the model and submitted snapshot, retains the history count and prevents late submission. This is not remote cancellation or exhaustive dependency-race coverage.

“暂停跨字段校验”示例通过手动返回结果模拟异步校验。提交等待期间修改依赖字段、重置表单或卸载组件，会使该次提交失效；确认当前输入后可重新提交。

未暂停时确认规则立即比较当前源代码。先匹配通过，再修改源代码，主动只校验确认值或重新提交会显示依赖错误；改正确认值后可按 Enter 或提交按钮提交。原生重置清空模型、反馈和上次提交值，提交次数累计不清零。依赖由业务主动复验，单纯编辑不保证已有成功态仍有效；本地示例不等于任意异步提交竞争或外部持久化。

<demo src="./__demos__/cross-field.vue"></demo>

### 清空时校验

`validate-trigger="clear"` 只在用户点击控件的清空按钮时校验；普通输入不会触发。本例清空后显示必填错误；重新输入不会自动清除该错误，可主动校验或重置表单。

<demo src="./__demos__/clear-trigger.vue"></demo>

### 空值标记与必填校验

接口用 -1 表示未选择。点击“校验”会显示必填错误；选择部门后再次校验通过。点击清空返回 -1，再次校验失败。Form 统一提供识别列表，字段单独指定清空输出；自定义校验仍收到原值。

<demo src="./__demos__/empty-values-validation.vue"></demo>

### 自定义表单校验状态

开启 feedback 可以让部分输入组件展示当前状态信息

<demo src="./__demos__/feedback.vue"></demo>

## 字段呈现与交互

### 交互状态切换

适用于整张表单的状态继承。调整禁用、只读，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

<demo src="./__demos__/state-lab.vue"></demo>

### 字段展示与确认提交

Form、FormItem、Input 和 Select 支持 edit-mode 继承，优先级为字段 > FormItem > Form。默认 direct；Cedar 支持 click/dblclick。普通 v-model 不变，选择字段单选默认即选即提交，多选默认确认；其他字段保留各自确认方式。readPretty 不显示编辑器和搜索。direct 即时更新，确认模式在确认后更新；搜索框按展示位置自动排列。

<demo src="./__demos__/field-presentation.vue"></demo>

### 原位编辑的提交与切换

`click` / `dblclick` 共用事务逻辑：点击外部、Tab 离开或切换字段时先尝试保存，成功后关闭；校验失败或 `beforeCommit` 拒绝时保留草稿和错误，并阻止打开其他字段。同一文档同时只打开一个原位编辑器，包括不同 Form 和独立字段。字段自身传送到 body 的选项、日期和时间面板属于内部区域，选值不会触发外部保存。

内层面板打开时，Enter 优先选值，Esc 只关闭最上层面板并回到控件、保留字段草稿；面板关闭后，Enter 保存，Esc 取消并恢复原值。悬浮或键盘聚焦时显示编辑图标，并通过提示区分单击/双击；点击图标始终直接进入编辑。

多行文本保留 Enter 换行，Ctrl/Cmd+Enter 保存。输入法组词期间的 Enter 不提交。日期、时间面板内的单元格和列选项也只更新草稿，不误触外层保存。异步确认期间禁止重复确认、取消和切换；重置会终止保存及等待中的切换，迟到的结果不会写回。保存失败后可修改并重试。

### 阅读空文案与配置继承

初始为阅读模式，姓名继承 Form 的默认“-”，编号使用 FormItem 的“未分配”，昵称使用字段的“匿名”，数量 0 保持可见。切换空文案只影响继承的字段；切换阅读/编辑不改模型。优先级为字段 > FormItem > Form；自定义 read 插槽优先。

<demo src="./__demos__/empty-text.vue"></demo>

### 校验展示状态

显式 validate-status 优先于自动状态；danger 才显示错误信息，其他状态显示 help。它只控制展示，不改变 validate 的真实结果。自动校验经历 validating → success/danger（其中自动校验成功仅展示成功反馈图标，不改变字段边框色；显式 `validate-status="success"` 或 `setFields({ field: { status: 'success' } })` 会展示成功边框）；clearValidate 恢复未校验状态。setFields 仅传 message 会设为 danger；显式 status='' 和 message='' 可清空。

<demo src="./__demos__/presentation-status.vue"></demo>

### 桌面与移动的同场景展示

桌面字段在当前位置展开面板；选择后观察已提交模型。

<demo src="./__demos__/platform-presentation.vue"></demo>

### 独立面板操作区

<demo src="./__demos__/field-panel-actions.vue"></demo>

### 滚动到指定表单字段

展示了提交失败自动滚动到第一个错误字段和手动滚动对应字段的使用方法。

<demo src="./__demos__/scroll-assign.vue"></demo>

### 确认事件来源

<demo src="./__demos__/change-source.vue"></demo>

## 动态与异步字段

### 动态表单

通过数据动态控制表单内容。

<demo src="./__demos__/dynamic-form.vue"></demo>

### 表单异步校验

本地模拟异步校验，用户名输入 `admin` 后提交通过，其他值显示错误；不访问外部接口。原生提交/重置按钮使用 `html-type`。重置会取消本例的模拟校验并忽略旧提交结果，卸载或停用也会清理计时器。

外层标签通过 `for` 对应 Input 的 `id`；多个示例实例使用独立 ID，便于点击标签聚焦和辅助技术识别。

<demo src="./__demos__/async-validate-form.vue"></demo>

### 多字段异步聚合

State-command addendum: public `clearValidate()` and `setFields()` also invalidate a pending native submission, including field-scoped calls. Old completion cannot append submit events after a clear or explicit error; a fresh native submission still validates normally. Editing model values or changing rules while waiting also invalidates the pending submission. The Demo keeps old tasks available for manual settlement; this does not cancel real requests.

显式调用validate()或validateField()会使等待中的旧原生submit失效：命令校验有自己的结果，不应让旧submit在完成后把旧错误或成功与当前模型混发。此后新的原生submit仍正常等待自己的字段校验并通知一次。该规则仅逻辑失效、不取消真实请求，不清空历史提交计数。等待中修改模型或规则也会使本次提交失效，需重新提交校验。

Explicit validate() or validateField() invalidates a pending older native submit. The imperative result is independent: an older submit must not later combine stale errors or success with the current model. A fresh native submit still waits for its own fields and notifies once. This is logical invalidation, not request cancellation, and retains submission history. Method signatures are unchanged; stale mixed notifications are not retained for compatibility. Changing model values or validation rules while waiting also invalidates that submission; submit again to validate the new inputs.

“返回最新用户名结果 / 返回最新代码结果”优先结清对应字段最新任务，可让新submit先完成、旧结果最后返回。新成功后旧失败不追加提交或恢复错误；新失败后旧成功不追加提交或清除新错误。仍须等最新提交的两个字段都返回，单个字段返回不提交；默认“返回用户名/代码结果”继续返回最早任务。

原生submit采用最新提交生效：旧提交仍等待时再次提交，使旧提交的submit/submit-success/submit-failed续体失效。用guest/bad提交后改为admin/1234再提交；先返回旧两个结果，原生提交计数应仍0，新提交仍等自己的两个结果。反向旧成功/新失败同理，旧成功不能提前报通过。这个规则不取消真实请求；等待中修改模型或规则同样使旧提交失效。

原生submit等待中调用resetFields（含原生reset）会使该提交失效；旧Promise结清后不得再发submit、submit-success或submit-failed。停用/卸载同样使旧提交失效，后续新提交仍正常校验。此为逻辑失效，不是取消远端请求；并发submit和跨字段异步依赖不在这个重置协议内。

“原生异步提交”是表单内的原生submit按钮，也可聚焦后按Enter。独立“原生提交”计数须等两个本地异步字段都返回才增加：用户名失败先返回时暂不提交，代码返回后记录失败；修正为admin再提交，反序返回代码/用户名后记录成功并清错。下方“结果”仍只表示命令式校验，两个计数/结果互不冒充。完成后重置清空字段、保留历史提交计数。此顺序重试不代表并发submit或跨字段异步依赖已覆盖。

同一示例可连续点击两次“校验两个字段”：先输入旧值并发起，再改值发起新一轮。“返回用户名结果 / 返回代码结果”各返回该字段最早任务。旧整表先完成时，新一轮仍须等它自己的两个字段；旧成功或失败都不应覆盖最新字段反馈。结果文案由示例序号单独保护，不是 Form 自动取消旧请求，也不是原生提交并发协议。

两个字段分别返回独立本地 Promise。先返回任一字段可更新该字段反馈，但整表须等两个字段都完成。重置使旧反馈和示例结果失效，旧任务仍可手动返回以观察迟到结果。这里演示命令式 validate()，不是原生提交事件并发或跨字段依赖。

也可在用户名结果已返回、代码仍等待时重置，立即输入新值并再次校验。此时返回最早代码只会结清旧任务，不能恢复旧错误或提前完成新整表；必须返回新一轮自己的两个结果。分别用旧失败/新成功、旧成功/新失败核对字段反馈；结果文案仍由示例版本号单独保护，不等于取消真实请求。

<demo src="./__demos__/async-fields.vue"></demo>

### 禁用、只读与异步确认

<demo src="./__demos__/presentation-state.vue"></demo>

### 异步校验的返回顺序

主动调用 `validateField` 后可继续修改字段并发起新校验。示例关闭自动触发，只通过按钮发起，手动返回本地结果以比较新旧顺序。先校验 guest，再校验 admin，先返回最新结果再返回最早结果；旧错误不应覆盖最新字段状态。结果文案由示例的请求序号保护，“本次校验值”是校验快照，不是服务端提交。

清空校验或重置后，仍可返回等待中的旧结果，确认不会恢复旧错误；卸载和停用会结清本地等待。真实接口还应取消请求，并由业务保护提交快照和版本。

本例也可在等待中切换表单 disabled / readonly：它们限制控件交互，不自动取消已经发起的校验，也不清除已有错误。外部校验控制按钮不属于被禁用的 Form。需要使旧结果失效时主动清空校验或重置；解除限制后可再次输入并发起新校验。

关闭 Mount async field 会移除字段但保留业务模型和待返回任务。重新挂载后可发起新校验，再按新旧顺序返回结果，核对旧实例的错误不会污染新字段；这不是删除业务数据，也不是整表并发提交协议。

等待中可通过“写入服务端错误”调用 `setFields` 设置显式错误；之前的异步成功或失败不应覆盖它。示例仍保留旧任务供手动返回，结果文案单独做版本保护。清空校验可移除错误，重新发起校验后以新结果为准；不代表真实接口已取消。

“校验整表”调用 `validate()`，“校验字段”调用 `validateField('name')`。可交错发起并按不同顺序返回，分别观察字段反馈和示例最新结果；重置使旧结果失效，不等于取消真实服务。当前示例只有一个异步字段，不代表多字段聚合、跨字段依赖或原生 submit 事件并发均已覆盖。

<demo src="./__demos__/async-race.vue"></demo>

### 日期范围的跨页边界

比较日期、月份、年份范围：禁用 2027-01-01、2026-12、2100 年。禁用项不能作为端点，范围可以跨过它们；翻页后检查禁用项仍保持灰态。

<demo src="./__demos__/field-range-boundaries.vue"></demo>

### 异步提交的输入归属

原生提交只接受本次校验期间保持有效的响应式模型和规则。等待中修改任意模型字段（包括其他字段或改后恢复）、替换模型/规则、修改 FormItem 的规则/required/field，或增删已注册字段，会使本次提交失效。旧校验成功或失败都不再触发 submit、submit-success、submit-failed，也不触发自动错误滚动；需重新提交校验最新输入。这是逻辑失效，不取消请求、不自动重试，也不改变命令式 validate 的返回约定；已有提交历史保留。业务模型应使用响应式状态，让 Vue 能观察到输入变化。普通事件监听器返回的 Promise 不被收集。

<demo src="./__demos__/submit-inputs.vue"></demo>

### 动态字段与重置初值

复用同一个 FormItem 时，field 变化会自动释放旧字段注册，并注册新的非空字段；清空 field 会取消注册。每个字段路径在该实例内保留首次可用初值，重访字段不会用当前编辑值覆盖初值。reset 按字段克隆初值，0、false、null 和缺失的 undefined 都保留。切换身份会取消旧编辑器、清理旧反馈，并使旧字段集合的校验回调失效；已经启动的命令式校验 Promise 仍独立结算，调用方管理自己的结果文案。

已有模型对象中的缺失属性会记录为 undefined；替换模型或规则不重新建立已缓存初值。异步数据若应作为初值，可在数据就绪后绑定 field 或渲染 FormItem；重新创建实例会建立新的初值基线。

<demo src="./__demos__/field-identity.vue"></demo>

### 五档密度与项目间距

xs/sm/md/lg/xl 均通过 size 类选择对应几何；所有尺寸的项目下间距默认均为 16px，控件高度和标签字号仍随 size 变化。项目下间距和验证文案预留高度共同使用 size-*-item-margin-bottom；inline 使用独立 inline-item-margin-bottom，error/help 不重复添加项目下间距。

| 变量                                  | 默认值                      |
| ------------------------------------- | --------------------------- |
| `--c-form-size-xl-height`             | `var(--c-size-xl)`          |
| `--c-form-size-xl-label-font-size`    | `var(--c-sys-font-size-lg)` |
| `--c-form-size-xl-item-margin-bottom` | `var(--c-spacing-7)`        |

### edit-mode 继承规则

Form 支持 `direct / click / dblclick`；未设置时保留字段各自的默认值，FormItem 和字段继承上层显式设置的值，字段显式值优先。readPretty 是阅读属性，与 readonly/disabled 分开。确认编辑未结束时整表提交会失败并保留草稿；reset 取消编辑。原有默认插槽与 v-model 保持不变，不需要 editor 插槽。

`read-pretty` 为独立布尔属性，与 `readonly`、`disabled` 同级；字段 > FormItem > Form 继承，显式 `false` 覆盖父级。默认 `false`。纯阅读不显示编辑器。

## 业务流程

### 巡检任务完整流程

填写、校验、确认、模拟失败与重试；返回修改不会覆盖已提交记录。

<demo src="./__demos__/task-workflow.vue"></demo>

## 无障碍与进阶说明

<details>
<summary>展开查看无障碍标签、动态布局与特殊环境说明</summary>

**标签与无障碍关联**

- 单控件默认关联：客户端挂载后，默认标签会关联内容区中唯一的文本输入框、文本域或下拉框，点击标签即可聚焦；只读展示会清除该目标。
- 显式 `for` 与 `id`：在 SSR 首屏、流式渲染（在父组件确定稳定 ID 并传给实际输入元素，列表行使用各自 ID）或复合字段指定目标时，显式设置 `for` 与控件 `id`；显式 `aria-label` 或 `aria-labelledby` 按原生规则优先，选择/日期/时间控件不会用 `placeholder` 覆盖已关联标签。
- 错误与帮助描述：显式 `validate-status="danger"` 且无自动校验错误时，通过 `aria-describedby` 关联可见 `help` 文案或插槽并保留已有描述；自动错误出现时优先关联自动错误。
- 多控件与分组命名：同一 `FormItem` 内存在多个独立控件（含范围字段与独立输入并列、或混合使用 Transfer/ColorPicker）时，可见标签作为整组名称，请为各控件分别提供独立名称，或拆分为单独的 `FormItem`。日期/时间范围字段会自动将表单标签关联到范围分组并提供本地化起止名称；单值/范围 Slider 在 `for` 匹配组件 `id` 时分别关联滑块或整个分组（范围 Slider 请使用 `aria-label` 数组命名两端），`tooltip` 按钮可单独聚焦且不并入字段标签。单个延迟编辑 Input 关闭时标签关联触发按钮，打开后关联原生输入框。

```vue
<script setup>
import { useId } from 'vue'

const contactLabelId = useId()
</script>

<template>
  <c-form-item label-component="span">
    <template #label><span :id="contactLabelId">联系方式</span></template>
    <div role="group" :aria-labelledby="contactLabelId">
      <c-input aria-label="邮箱" />
      <input aria-label="电话" />
    </div>
  </c-form-item>
</template>
```

**动态切换 `no-style`**

- `no-style` 在组件生命周期内保持稳定时可正常编辑与校验；动态切换会重新挂载后代字段，可能丢失焦点、未提交草稿与校验状态并改变重置基准。
- 单字段只需保留重置初值时，可将 `field` 与 `:no-style` 放在同一 `FormItem` 上；使用 `v-model` 可在重挂载后保留已写入模型的值（切换仍可能触发 `change`/`blur`）。
- 若需保留焦点和选区，请保持内层 `no-style` 字段稳定挂载，在外部 `FormItem` 上切换 `layout` 与 `hide-label`（隐藏外层标签时需为输入框提供可访问名称）：

```vue
<script setup>
import { reactive, ref } from 'vue'
import { Form as CForm, FormItem as CFormItem, Input as CInput } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const compact = ref(false)
const model = reactive({ account: '' })
</script>

<template>
  <label><input v-model="compact" type="checkbox" /> 紧凑布局</label>
  <CForm :model="model" edit-mode="direct">
    <CFormItem
      label="账户"
      :layout="compact ? 'vertical' : 'horizontal'"
      :hide-label="compact"
    >
      <CFormItem field="account" no-style>
        <CInput v-model="model.account" aria-label="账户" />
      </CFormItem>
    </CFormItem>
  </CForm>
</template>
```

**特殊环境与状态同步**

- **SSR 异步顺序（Vue 3.2.47 vs 3.5.45）**：在 Vue 3.2.47 的 SSR 场景中，若多个异步表单项在服务端与客户端完成顺序相反，后续单独更新某项时自动错误描述可能重复 ID 或指向其他字段（仅设稳定 Input `id` 不能避免）；Vue 3.5.45 同场景对照正常。
- **Shadow DOM 延迟编辑 Slider**：即使弹层传送到 `body`，滑块和数字输入也能关联当前表单校验错误或显式错误状态下的纯文本 `help`；若使用 `#help` 插槽或原 ShadowRoot 内的提示，可设置 `:popup-container="false"` 或传入同一根内的容器元素。
- **嵌套 `no-style` 与 `read-pretty` / `KeepAlive`**：嵌套 `no-style` 字段进入 `read-pretty` 后会隐藏校验反馈，用 `setFields` 更新其错误时父项仅保留其他可编辑字段的错误；被 `KeepAlive` 停用期间父项会撤下其错误说明，重新激活后恢复当前错误（含停用期间通过 `setFields` 更新的消息）。

</details>

## API

通过 edit-mode 设置编辑方式，通过 read-pretty 设置阅读状态。内部描述符名称 fieldEditModeProp 不是 Form 或 FormItem 的公开属性。


### Form Props

| 参数名            | 描述                                                                                                    | 类型                                       |        默认值         |
| ----------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------ | :-------------------: |
| model             | 表单数据对象                                                                                            | `object`                                   |         `{}`          |
| layout            | 表单的布局方式，包括水平、垂直、多列                                                                    | `'horizontal' \| 'vertical' \| 'inline'`   |    `'horizontal'`     |
| size              | 表单控件的尺寸                                                                                          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`     |        `'md'`         |
| label-col-flex    | 标签列 flex；数字为伸缩比例，带单位字符串为宽度                                                         | `number \| string`                         |          `-`          |
| label-col-style   | 标签列逐实例样式                                                                                        | `CSSProperties`                            |          `-`          |
| wrapper-col-style | 内容列逐实例样式                                                                                        | `CSSProperties`                            |          `-`          |
| label-col-props   | 标签元素布局选项。参数同 `<col>` 组件一致                                                               | `object`                                   | `span: 5, offset: 0`  |
| wrapper-col-props | 表单控件布局选项。参数同 `<col>` 组件一致                                                               | `object`                                   | `span: 19, offset: 0` |
| label-align       | 标签的对齐方向                                                                                          | `'start' \| 'end'`                        |       `'end'`       |
| `content-align`   | 内容对齐，统一控制 direct 字段、弹出入口及 readPretty；与 label-align 独立                              | `'start' \| 'center' \| 'end'`            |       `'start'`        |
| `read-pretty`     | 独立的阅读开关；为 true 时展示已保存的值，关闭后恢复当前 edit-mode 的编辑方式；FormItem 未传时继承 Form | `boolean`                                  |          `-`          |
| `item-divider` | 在同一组相邻的表单项之间显示分割线 | `boolean` | `false` |
| `edit-mode`       | 表单内字段的统一编辑模式；未设置时保留各字段默认值                                                      | `'direct' \| 'click' \| 'dblclick'`        |          `-`          |
| disabled          | 是否禁用表单                                                                                            | `boolean`                                  |          `-`          |
| readonly          | 是否将表单控件设为只读                                                                                  | `boolean`                                  |          `-`          |
| rules             | 表单项校验规则                                                                                          | `Record<string, FormFieldRule \| FormFieldRule[]>` |          `-`          |
| auto-label-width  | 是否开启自动标签宽度，仅在 `layout="horizontal"` 下生效。                                               | `boolean`                                  |        `false`        |
| id                | 表单控件`id`的前缀                                                                                      | `string`                                   |          `-`          |
| scroll-to-error   | 验证失败后滚动到页面顺序的第一个（start）或最后一个（end）错误字段；不是视口对齐方式                    | `'start' \| 'end'`                         |        不滚动         |
| `empty-values` | 后代字段用于展示和必填校验的空值列表，可由 FormItem 或字段覆盖。 [空值规则](/guide/empty-values/) | `readonly unknown[]` | 继承 |
| `empty-text` | 纯阅读模式下空值的占位文字。字段优先于 FormItem 和 Form；自定义 read 插槽优先，空字符串有效。 | `string` | `'-'` |

FormFieldRule 保留对象规则及 callback 错误通路：调用 callback(message) 表示业务不通过，异步规则必须返回 Promise，正常完成且没有错误回调才表示通过。仅稍后调用 callback 却不返回 Promise 不在等待合同内；返回 false 或错误字符串不会替代 callback。

意外 throw 或 Promise 拒绝会让公开 validate 拒绝，调用方用 try/catch 处理；最新任务释放 validating 并恢复之前的业务错误，不合成业务校验失败。旧任务异常不会清除新任务的等待状态。

```ts
import type { FormFieldRule } from '@cedar-design/ui-vue'
const nameRule: FormFieldRule<string> = {
  validator: async (value, callback, context) => {
    await Promise.resolve()
    if (!value) callback(`${context?.field} is required`)
  },
}
```

### Form Events

| 事件名         | 描述                                   | 参数                                                                                                      |
| -------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| submit         | 表单提交时触发                         | data: `{values: Record<string, any>; errors: Record<string, FormValidatedError> \| undefined}`<br>ev: `Event` |
| submit-success | 验证成功时触发                         | values: `Record<string, any>`<br>ev: `Event`                                                              |
| submit-failed  | 验证失败时触发                         | data: `{values: Record<string, any>; errors: Record<string, FormSubmitError>}`<br>ev: `Event`              |
| reset          | 原生重置时触发，并重置字段值与校验状态 | ev: `Event`                                                                                               |

### Form Methods

| 方法名        | 描述                 | 参数                                                                                                     | 返回值                                               |
| ------------- | -------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| validate      | 校验全部表单数据     | callback: `(errors: undefined \| Record<string, FormValidatedError>) => void`                                | Promise<undefined \| Record<string, FormValidatedError>> |
| validateField | 校验部分表单数据     | field: `string \| string[]`<br>callback: `(errors: undefined \| Record<string, FormValidatedError>) => void` | Promise<undefined \| Record<string, FormValidatedError>> |
| resetFields   | 重置表单数据         | field: `string \| string[]`                                                                              | -                                                    |
| clearValidate | 清除校验状态         | field: `string \| string[]`                                                                              | -                                                    |
| setFields     | 设置表单项的值和状态 | data: `Record<string, FormFieldData>`                                                                        | -                                                    |
| scrollToField | 滚动到指定表单项     | `field: string`                                                                                          | `-`                                                  |

Form 与 FormItem 的默认插槽没有作用域参数；FormItem 还提供 label、help、extra 插槽，均不通过参数操作模型。Form 使用 model 对象及字段路径管理状态，不以插槽参数替代业务模型。

`validate(callback?)` 和 `validateField(fields, callback?)` 等待对应规则，成功返回 undefined，业务失败返回按字段聚合的错误对象；回调只通知当前有效任务。错误记录包含 field、message、label、value、type、isRequiredError。value 保留原字段值，不先转换成显示文字。

submit-success 先于 submit 通知，业务校验失败时 submit-failed 先于 submit。编辑会话未完成的阻止分支只通知 submit-failed，其 errors.editing 只有 field="editing" 与 message，不伪造字段校验信息；公开类型 FormSubmitError 区分该提示与完整 FormValidatedError。

这些事件是通知，不等待监听器 Promise，也不自动执行请求或切换 loading。业务异步保存自行控制 loading。原生 reset 会阻止默认行为、执行 resetFields 后通知 reset；Form 的 resetFields 会写回 model，与 FilterForm 内部 Form 的职责不同。

`beforeCommit` 属于支持编辑事务的字段组件，签名为 `(payload, done, context) => void | boolean | Promise<void | boolean>`；payload 含 value、previousValue，context 含 signal 和可选 event。返回 undefined 表示等待 done；返回布尔或 Promise 按结果结算。它不是 Form 的 submit 事件或通用加载入口。

```ts
import type {
  FormProps, FormItemProps, FormInstance, FormItemInstance,
  FormValidatedError, FormValidateErrors, FormFieldData,
  FormEmits, FormSlots, FormItemSlots, FormSubmitError,
  FormBeforeFieldCommit,
} from '@cedar-design/ui-vue'
```
自定义表单控件可在 `setup` 中调用 `useFormErrorDescription()`，将返回的 `describe(existingIds)` 绑定到实际交互元素的 `aria-describedby`。它会保留已有描述，并在 FormItem 显示或清除错误时同步添加或移除错误 ID；控件不在 FormItem 内时仅保留已有描述。

分区的属性和插槽见 [Section 内容分区](/components/section/)。

### FormItem Props

未传布局、标签/内容栅格、样式、对齐和 flex 时继承 Form；显式值覆盖。

| 参数名            | 描述                                                                                                    | 类型                                                  |      默认值      |
| ----------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | :--------------: |
| field             | 表单元素在数据对象中的path（数据项必填）                                                                | `string`                                              |       `''`       |
| label             | 标签的文本                                                                                              | `string`                                              |       `-`        |
| tooltip           | 提示内容                                                                                                | `string`                                              |       `-`        |
| show-colon        | 是否显示冒号                                                                                            | `boolean`                                             |     `false`      |
| no-style          | 直接输出默认插槽，省略布局元素。切换此属性会重新挂载后代字段；编辑期间切换布局请使用 layout 和 hide-label。                                                                                            | `boolean`                                             |     `false`      |
| disabled          | 是否禁用                                                                                                | `boolean`                                             |       `-`        |
| readonly          | 是否只读；未传时继承 Form                                                                               | `boolean`                                             |       `-`        |
| help              | 帮助文案                                                                                                | `string`                                              |       `-`        |
| extra             | 额外显示的文案                                                                                          | `string`                                              |       `-`        |
| required          | 是否必须填写                                                                                            | `boolean`                                             |     `false`      |
| asterisk-position | 必填星号在字段标签中的逻辑 start/end 位置，默认 start；不是表单或浮层位置                               | `'start' \| 'end'`                                    |    `'start'`     |
| rules             | 表单项校验规则（优先级高于 form 的 rules）                                                              | `FormFieldRule \| FormFieldRule[]`                            |       `-`        |
| validate-status   | 校验状态                                                                                                | `'success' \| 'warning' \| 'danger' \| 'validating'`  |       `-`        |
| validate-trigger  | 触发校验的事件；`clear` 仅由控件清空动作触发，不等同于 `change`                                         | `'change' \| 'input' \| 'focus' \| 'blur' \| 'clear'` |    `'change'`    |
| size              | 控件尺寸，未传继承 Form；标签外观仍由 Form 布局控制                                                     | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                |       `-`        |
| layout            | 表单项布局；未传继承 Form                                                                               | `'horizontal' \| 'vertical' \| 'inline'`              |       `-`        |
| label-align       | 标签对齐；未传继承 Form                                                                                 | `'start' \| 'end'`                                   |       `-`        |
| `content-align`   | 内容对齐，统一控制 direct 字段、弹出入口及 readPretty；与 label-align 独立                              | `'start' \| 'center' \| 'end'`                       | `-`（继承 Form） |
| `read-pretty`     | 独立的阅读开关；为 true 时展示已保存的值，关闭后恢复当前 edit-mode 的编辑方式；FormItem 未传时继承 Form | `boolean`                                             |       `-`        |
| `edit-mode`       | 编辑模式；未设置时继承 Form，字段可单独覆盖                                                             | `'direct' \| 'click' \| 'dblclick'`                   |       `-`        |
| label-col-props   | 标签元素布局选项。参数同 `<col>` 组件一致                                                               | `object`                                              |       `-`        |
| wrapper-col-props | 表单控件布局选项。参数同 `<col>` 组件一致                                                               | `object`                                              |       `-`        |
| hide-label        | 是否隐藏标签                                                                                            | `boolean`                                             |     `false`      |
| hide-asterisk     | 是否隐藏星号                                                                                            | `boolean`                                             |     `false`      |
| label-col-style   | 标签元素布局组件的 style                                                                                | `object`                                              |       `-`        |
| wrapper-col-style | 表单控件布局组件的 style                                                                                | `object`                                              |       `-`        |
| row-props         | 表单项布局选项。参数同 `<row>` 组件一致                                                                 | `object`                                              |       `-`        |
| row-class         | 表单项布局组件的 class                                                                                  | `string\|array\|object`                               |       `-`        |
| content-class     | 表单控件包裹层的 class                                                                                  | `string\|array\|object`                               |       `-`        |
| content-flex      | 内容层是否开启 flex 布局                                                                                | `boolean`                                             |      `true`      |
| label-col-flex    | 设置标签 `Col` 组件的 flex 属性。设置时表单 `Col` 组件的 flex 属性会被设置为 `auto`。                   | `number\|string`                                      |       `-`        |
| feedback          | 是否显示表单控件的反馈图标                                                                              | `boolean`                                             |     `false`      |
| label-component   | 表单项标签渲染的元素                                                                                    | `string`                                              |    `'label'`     |
| for | 标签所关联控件的 ID | `string` | - |

### FormItem Slots

在服务端渲染默认插槽中的输入列表时，使用 `v-for` 并为每项提供稳定的 `:key`。同一节点叠加 `v-memo` 可能导致首屏 HTML 缺少这些输入框。两种 `no-style` 设置下都会出现这个问题。需要保留 `v-memo` 时，可将列表模板放到独立的 `FieldList.vue` 中，在插槽内使用 `<FieldList :rows="rows" />`。把 `v-for`、`:key` 和 `v-memo` 都写在子组件的列表项上。

| 插槽名 |   描述   | 参数 |
| ------ | :------: | ---- |
| label  |   标签   | -    |
| help   | 帮助信息 | -    |
| extra  | 额外内容 | -    |

## Types

```ts
import {
  Form,
  FormItem,
  type FormProps,
  type FormInstance,
  type FormItemProps,
  type FormItemInstance,
} from '@cedar-design/ui-vue'
```

### FormFieldRule

| 参数名    | 描述                              | 类型                                                                                                        | 默认值  |
| --------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------- | :-----: |
| type      | 校验的值的类型，默认为 `'string'` | `'string'    \| 'number'    \| 'boolean'    \| 'array'    \| 'object'    \| 'email'    \| 'url'    \| 'ip'` |   `-`   |
| required  | 是否必填                          | `boolean`                                                                                                   | `false` |
| message   | 校验失败时展示的信息              | `string`                                                                                                    |   `-`   |
| length    | 校验长度（string, array）         | `number`                                                                                                    |   `-`   |
| maxLength | 最大长度（string）                | `number`                                                                                                    |   `-`   |
| minLength | 最小长度（string）                | `number`                                                                                                    |   `-`   |
| match     | 匹配校验（string）                | `RegExp`                                                                                                    |   `-`   |
| uppercase | 大写（string）                    | `boolean`                                                                                                   | `false` |
| lowercase | 小写（string）                    | `boolean`                                                                                                   | `false` |
| min       | 最小值（number）                  | `number`                                                                                                    |   `-`   |
| max       | 最大值（number）                  | `number`                                                                                                    |   `-`   |
| equal     | 校验数值（number）                | `number`                                                                                                    |   `-`   |
| positive  | 正数（number）                    | `boolean`                                                                                                   | `false` |
| negative  | 负数（number）                    | `boolean`                                                                                                   | `false` |
| true      | 是否为 `true`（boolean）          | `boolean`                                                                                                   | `false` |
| false     | 是否为 `false`（boolean）         | `boolean`                                                                                                   | `false` |
| includes  | 数组中是否包含给定值（array）     | `any[]`                                                                                                     |   `-`   |
| deepEqual | 数组元素是否相等（array）         | `any`                                                                                                       |   `-`   |
| empty     | 是否为空（object）                | `boolean`                                                                                                   | `false` |
| hasKeys   | 对象是否包含给定属性（object）    | `string[]`                                                                                                  |   `-`   |
| validator | 自定义校验；context 含 model/field；异步必须返回 Promise | `(value, callback, context?) => void \| Promise<void>` | `-` |

### FormFieldData

| 参数名  | 描述           | 类型             | 默认值 |
| ------- | -------------- | ---------------- | :----: |
| value   | 字段的值       | `any`            |  `-`   |
| status  | 字段的状态     | `FormValidateStatus`<br>`'danger' \| 'success' \| 'warning' \| 'validating'` |  `-`   |
| message | 字段的错误信息 | `string`         |  `-`   |

### FormValidatedError

| 参数名          | 描述                   | 类型      | 默认值  |
| --------------- | ---------------------- | --------- | :-----: |
| label           | 标签的文本             | `string`  |   `-`   |
| field           | 字段名                 | `string`  |   `-`   |
| value           | 字段值                 | `any`     |   `-`   |
| type            | 字段类型               | `string`  |   `-`   |
| isRequiredError | 是否为 `required` 错误 | `boolean` | `false` |
| message         | 错误信息               | `string`  |   `-`   |

### FormItemEventHandler

| 参数名   | 描述     | 类型                   | 默认值 |
| -------- | -------- | ---------------------- | :----: |
| onChange | onChange | `(ev?: Event) => void` |  `-`   |
| onInput  | onInput  | `(ev?: Event) => void` |  `-`   |
| onFocus  | onFocus  | `(ev?: Event) => void` |  `-`   |
| onBlur   | onBlur   | `(ev?: Event) => void` |  `-`   |

### useFormItem

```ts
const useFormItem = (data: {
  size?: Ref<Size | undefined>;
  disabled?: Ref<boolean>;
  readonly?: Ref<boolean>;
  status?: Ref<SemanticStatus | undefined>;
}) => {
  mergedSize: Ref<Size>;
  mergedDisabled: Ref<boolean>;
  mergedReadonly: Ref<boolean>;
  mergedStatus: Ref<SemanticStatus | undefined>;
  feedback: Ref<string | undefined>;
  eventHandlers: Ref<FormItemEventHandler | undefined>;
};
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-form-error-text-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-form-extra-margin-bottom` | `var(--c-sys-space-2)` | `margin-bottom` |
| `--c-form-extra-margin-top` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-form-extra-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-form-extra-text-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-form-feedback-icon-font-size` | `14px` | `font-size` |
| `--c-form-feedback-icon-right` | `9px` | `inset-inline-end` |
| `--c-form-feedback-loading-font-size` | `12px` | `font-size` |
| `--c-form-has-feedback-control-padding-right` | `28px` | `padding-inline-end` |
| `--c-form-inline-item-margin-bottom` | `var(--c-sys-space-4)` | `margin-bottom` |
| `--c-form-inline-item-margin-right` | `var(--c-sys-space-8)` | `margin-inline-end` |
| `--c-form-label-margin-right` | `var(--c-sys-space-6)` | `padding-inline-end` |
| `--c-form-label-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-form-line-height` | `var(--c-line-height)` | `line-height`, `padding-top` |
| `--c-form-required-symbol-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-form-required-symbol-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-form-size-lg-height` | `var(--c-size-lg)` | `line-height`, `min-height` |
| `--c-form-size-lg-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-lg-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-form-size-md-height` | `var(--c-size-md)` | `line-height`, `min-height` |
| `--c-form-size-md-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-md-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-form-size-sm-height` | `var(--c-size-sm)` | `line-height`, `min-height` |
| `--c-form-size-sm-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-sm-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-form-size-xl-height` | `var(--c-size-xl)` | `line-height`, `min-height` |
| `--c-form-size-xl-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-xl-label-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-form-size-xs-height` | `var(--c-size-xs)` | `line-height`, `min-height` |
| `--c-form-size-xs-item-margin-bottom` | `var(--c-sys-space-6)` | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-xs-label-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-form-status-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | 组件样式 |
| `--c-form-status-danger-border-color` | `transparent` | 组件样式 |
| `--c-form-status-danger-background-color-focus` | `var(--c-sys-color-surface-default)` | 组件样式 |
| `--c-form-status-danger-border-color-focus` | `var(--c-sys-color-content-danger)` | 组件样式 |
| `--c-form-status-danger-focus-shadow-color` | `var(--c-color-danger-light-2)` | 组件样式 |
| `--c-form-status-danger-focus-shadow-size` | `var(--c-shadow-distance-none)` | 组件样式 |
| `--c-form-status-danger-background-color-hover` | `var(--c-color-danger-light-2)` | 组件样式 |
| `--c-form-status-danger-border-color-hover` | `transparent` | 组件样式 |
| `--c-form-status-danger-tip-icon-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-form-status-danger-tip-text-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-form-status-success-background-color` | `var(--c-sys-color-fill-subtle)` | 组件样式 |
| `--c-form-status-success-border-color` | `transparent` | 组件样式 |
| `--c-form-status-success-background-color-focus` | `var(--c-sys-color-surface-default)` | 组件样式 |
| `--c-form-status-success-border-color-focus` | `var(--c-sys-color-content-success)` | 组件样式 |
| `--c-form-status-success-focus-shadow-color` | `var(--c-color-success-light-2)` | 组件样式 |
| `--c-form-status-success-focus-shadow-size` | `var(--c-shadow-distance-none)` | 组件样式 |
| `--c-form-status-success-background-color-hover` | `var(--c-sys-color-fill-default)` | 组件样式 |
| `--c-form-status-success-border-color-hover` | `transparent` | 组件样式 |
| `--c-form-status-success-tip-icon-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-form-status-success-tip-text-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-form-status-validating-background-color` | `var(--c-sys-color-fill-subtle)` | 组件样式 |
| `--c-form-status-validating-border-color` | `transparent` | 组件样式 |
| `--c-form-status-validating-background-color-focus` | `var(--c-sys-color-surface-default)` | 组件样式 |
| `--c-form-status-validating-border-color-focus` | `var(--c-sys-color-action-primary)` | 组件样式 |
| `--c-form-status-validating-focus-shadow-color` | `var(--c-color-primary-light-2)` | 组件样式 |
| `--c-form-status-validating-focus-shadow-size` | `var(--c-shadow-distance-none)` | 组件样式 |
| `--c-form-status-validating-background-color-hover` | `var(--c-sys-color-fill-default)` | 组件样式 |
| `--c-form-status-validating-border-color-hover` | `transparent` | 组件样式 |
| `--c-form-status-validating-tip-icon-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-form-status-validating-tip-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-form-status-warning-background-color` | `var(--c-color-warning-light-1)` | 组件样式 |
| `--c-form-status-warning-border-color` | `transparent` | 组件样式 |
| `--c-form-status-warning-background-color-focus` | `var(--c-sys-color-surface-default)` | 组件样式 |
| `--c-form-status-warning-border-color-focus` | `var(--c-sys-color-content-warning)` | 组件样式 |
| `--c-form-status-warning-focus-shadow-color` | `var(--c-color-warning-light-2)` | 组件样式 |
| `--c-form-status-warning-focus-shadow-size` | `var(--c-shadow-distance-none)` | 组件样式 |
| `--c-form-status-warning-background-color-hover` | `var(--c-color-warning-light-2)` | 组件样式 |
| `--c-form-status-warning-border-color-hover` | `transparent` | 组件样式 |
| `--c-form-status-warning-tip-icon-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-form-status-warning-tip-text-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-form-tooltip-margin-left` | `var(--c-sys-space-2)` | `padding-inline-start` |
| `--c-form-tooltip-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-form-transition-duration-3` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-form-transition-duration-5` | `var(--c-transition-duration-5)` | `animation` |
| `--c-form-transition-timing-function-linear` | `var(--c-transition-timing-function-linear)` | `animation`, `transition` |
| `--c-form-vertical-label-margin-bottom` | `var(--c-sys-space-4)` | `margin-bottom`, `padding-top` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-form-error-text-font-size: var(--c-sys-font-size-xs);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
