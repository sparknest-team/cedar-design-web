---
permalink: /components/upload/
---

# Upload 上传

通过点击或拖拽选择文件，支持图片列表、预览和受控上传。示例默认使用本地文件与模拟请求。

## 基础示例

### 基础用法

选择一个或多个本地文件，列表会随添加和删除更新。未配置 `request` 时仅读取本地文件，不发起上传请求。

<demo src="./__demos__/read-only.vue"></demo>

### 列表展示方式

切换 text、picture 和 picture-card，对比同一份文件列表的三种布局。添加或删除文件后再切换，已选文件保持不变。

<demo src="./__demos__/list-type.vue"></demo>

### 上传入口位置

切换上传入口位于文件列表之前或之后，再对比三种列表类型。默认入口位于列表之后；切换入口位置时，已选文件和文件顺序保持不变。

<demo src="./__demos__/trigger-position.vue"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/appearance-lab.vue"></demo>

## 选择与校验

### 拖拽上传

点击区域选择图片，或将图片拖入区域；添加后点击缩略图预览。触屏设备可使用点击选择。

<demo src="./__demos__/draggable-picture.vue"></demo>

### 文件类型、数量与大小

仅接受图片，最多 3 张、每张不超过 2 MiB。拒绝时显示原因；满额后删除一张即可继续添加。

<demo src="./__demos__/picture-limits.vue"></demo>

### 单文件与替换

设置 max-files="1" 与 reupload，点击文件上的替换按钮更换图片。替换成功后仍只有一个文件。

<demo src="./__demos__/replacement.vue"></demo>

### 选择文件夹

通过 `trigger-position="before"` 或 `trigger-position="after"` 将内置上传入口放在文件列表之前或之后，默认 after。该配置同样适用于 `trigger` 插槽和拖拽入口；前后表示 DOM 顺序，不因 RTL 改写。完全外置的按钮仍可设置 `:show-upload-button="false"`，再调用实例方法 `chooseFile()`。

两端公共后缀一致，所有默认值见下表（前缀分别为 c/mp）。

选择文件夹后查看其中的文件；普通多选入口用于不支持文件夹选择的浏览器或移动设备。

选择照片时设置 `accept="image/*"`；不设置 `capture` 或设置 `:capture="false"` 可保留系统文件 / 相册入口。仅在需要直接拍照时使用 `capture`，具体可用入口由设备和浏览器决定。

<demo src="./__demos__/directory.vue"></demo>

## 预览与状态

### 图片与视频预览

预置图片可直接预览；选择本地视频后点击缩略图播放。关闭预览开关可禁止内置预览。

<demo src="./__demos__/preview.vue"></demo>

### 只读、禁用与纯阅读

在同一份数据上切换可编辑、只读、禁用和纯阅读。只读保留预览，禁用阻止交互；纯阅读展示文件值而不显示上传编辑器。

<demo src="./__demos__/states.vue"></demo>

### 自定义入口与预览

用 trigger 和 remove-button 插槽定制入口与删除操作，通过 preview 事件打开自定义预览 Dialog。

<demo src="./__demos__/custom-surface.vue"></demo>

## 上传流程

### 手动上传、进度与重试

选择文件或加入示例文件，再点击开始上传。上传中可取消；开启模拟失败后，首次失败可通过重试恢复。本例通过 Promise + `AbortSignal` 的 `request` 执行器使用本地定时器模拟请求。

`beforeUpload` 返回 `false` 或兑现为 `false` 属于业务否决：不发起请求，文件保持 `ready`，不触发 `error` 或 `rejected`。同步抛错或 Promise 拒绝属于准备异常：不发起请求，文件变为 `error`，通过已有 `error(item)` 事件报告一次，原始原因保存在 `item.error`。该事件覆盖准备和传输失败，并不代表已经发送 HTTP 请求。两种结果都允许后续以合法守卫结果重新提交；普通通知返回的 Promise 不延长准备任务，旧尝试或取消（`signal.aborted`）后的 `AbortError` 拒绝或迟到结果不得报告为新错误或恢复为成功。

<demo src="./__demos__/manual-upload.vue"></demo>

### 删除前确认

点击删除先打开确认框，取消会保留文件，确认后才从列表移除。

<demo src="./__demos__/remove-confirm.vue"></demo>

### 由业务管理上传状态

通过 read 事件接管进度和结果。加入示例文件、模拟完成，观察受控列表变化；本例不配置 `request` 执行器。

<demo src="./__demos__/external-state.vue"></demo>

## 业务组合

### 外置上传按钮

隐藏内置入口，由外部按钮调用 chooseFile()。切换按钮位于列表之前或之后，不改变文件列表。

<demo src="./__demos__/external-trigger.vue"></demo>

### Dialog 中上传

点击按钮打开 Dialog，在弹窗内选择或拖入图片并预览。关闭后保留已选文件，再次打开可以继续操作。

<demo src="./__demos__/dialog-upload.vue"></demo>

### 接入剪贴板图片

将图片粘贴到输入区域，通过 useUploader.addFiles 复用文件读取与校验；普通文本仍按原生输入处理。

<demo src="./__demos__/clipboard.vue"></demo>

## 编辑与确认

编辑方式依次取字段、FormItem、Form 的 `edit-mode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值。

需要校验保存操作时使用 `before-commit`。校验失败会保留编辑状态。

附件确认提交的是文件列表关系，无法撤销已经发生的远程上传或永久删除；需要延迟网络副作用时配置 `auto-upload="false"`，由业务在最终提交后执行上传。

## API

### Upload Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| model-value | `UploadFileItem[] \| null` | `undefined` | 受控文件列表，配合 `v-model` 管理 `ready -> uploading -> success / error`（含 `canceled`）完整队列生命周期 |
| default-value | `UploadFileItem[]` | `[]` | 非受控文件列表的初始值 |
| accept | `string` | `undefined` | 允许选择的文件类型，例如 image/* |
| capture | `boolean \| 'user' \| 'environment'` | `false` | false 或未设置时保留相册选择；true 启用采集，user / environment 指定前 / 后摄像头，具体支持由设备和浏览器决定 |
| multiple | `boolean` | `false` | 允许多选文件 |
| reupload | `boolean` | `false` | 允许替换已选择的文件 |
| directory | `boolean` | `false` | 选择文件夹；不支持的设备可使用 multiple 作为回退 |
| draggable | `boolean` | `false` | 启用拖拽上传 |
| disabled | `boolean` | `undefined` | 禁用交互；继承 Form，显式 false 优先 |
| status | `SemanticStatus` | undefined | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| readonly | `boolean` | `undefined` | 只读；继承 Form，显式 false 优先 |
| read-pretty | `boolean` | `undefined` | 纯阅读模式：隐藏上传编辑器并展示字段值；继承 FormItem / Form，显式 false 覆盖父级，未配置时最终为 false |
| before-choose | `(event: Event) => boolean \| void \| Promise<boolean \| void>` | `undefined` | 打开原生文件框前（含替换入口）的异步前置守卫；等待期间显示加载反馈并防重锁定，返回 `false` 或 reject 时阻止打开文件选择器 |
| request | `(file: UploadFileItem, context: { signal: AbortSignal; onProgress: (percent: number, event?: ProgressEvent) => void }) => Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } \| void>` | `undefined` | 托管异步上传执行器；内部自动管理 `AbortSignal`，Promise resolve 自动推进为 `success`（返回非空 `url` / `thumbnailUrl` 自动合并回文件项），reject / throw 自动推进为 `error` |
| auto-upload | `boolean` | `true` | 选取后自动上传；必须同时配置 `request` |
| max-files | `number` | `undefined` | 最多文件数量；大于 0 时生效 |
| max-file-size | `number` | `undefined` | 单个文件的大小上限，单位字节 |
| max-total-size | `number` | `undefined` | 文件总大小上限，单位字节 |
| resolve-type | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` | 文件读取方式；object-url 为文件生成 url，为图片生成 thumbnailUrl |
| create-thumbnail-url | `(context: { file: File; fileItem: UploadFileItem; resolveType: 'file' \| 'data-url' \| 'object-url' }) => string \| undefined \| Promise<string \| undefined>` | `undefined` | 自定义缩略图地址；URL 归调用方所有，组件不自动回收 |
| before-add | `(files: File[]) => File[] \| Promise<File[]>` | `undefined` | 批次筛选或替换待添加文件 |
| before-read | `(file: File) => boolean \| File \| Promise<boolean \| File>` | `undefined` | 读取前校验；false / reject 拒绝，替换后重新校验 |
| before-upload | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | `undefined` | 上传前校验；false 保留 ready，抛错 / reject 进入 error，替换后重新校验 |
| before-remove | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | `undefined` | 删除前校验；false / reject 阻止删除 |
| resolve-url | `(file: UploadFileItem, context: { action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | `undefined` | 按需获取或 403 单次刷新动态签名地址（区分 `thumbnail` / `preview` / `download`），不篡改文件模型 |
| before-preview | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | `undefined` | 预览前置异步守卫，接收解析后的 `{ url }`；返回 `false` 或 reject 时阻止内置预览与 `preview` 事件 |
| before-download | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | `undefined` | 下载前置异步守卫，接收解析后的 `{ url }`；等待期间按钮防重锁定，返回 `false` 或 reject 时阻止默认下载与 `download` 事件 |
| list-type | `'text' \| 'picture' \| 'picture-card'` | `'text'` | 文件列表展示方式；两端均支持 |
| initial-trigger-interactive | `boolean` | `false` | 自定义触发插槽在首屏提供交互控件。挂载后由 Upload 检查实际内容。 |
| trigger-position | `'before' \| 'after'` | `'after'` | 上传入口在文件列表之前或之后；适用于所有 list-type、自定义 trigger 插槽和拖拽入口；前后按 DOM 顺序解释，不因 RTL 改写 |
| image-fit | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | 缩略图填充方式；文件项 fit 优先 |
| is-image | `boolean \| ((file: UploadFileItem) => boolean)` | `-` | 组件级图片识别覆盖；低于 `file.isImage`，高于内置扩展名／MIME 推断 |
| preview | `boolean` | `true` | 启用内建图片 / 视频预览 |
| preview-props | `Partial<ImagePreviewGroupProps>` | `undefined` | 透传给内置图片预览服务的配置项 |
| show-file-list | `boolean` | `true` | 显示文件列表 |
| show-upload-button | `boolean` | `true` | 显示文件选择按钮 |
| show-remove-button | `boolean` | `true` | 显示删除按钮 |
| show-retry-button | `boolean` | `true` | 显示重试按钮 |
| show-cancel-button | `boolean` | `true` | 显示取消按钮 |
| show-preview-button | `boolean` | `true` | 显示预览按钮 |
| show-download-button | `boolean` | `false` | 显示下载按钮；禁用时不可操作 |
| elevation | `boolean \| number` | `false` | 上传入口的阴影层级 |
| ripple | `boolean` | `true` | 启用上传入口的涟漪效果 |
| `empty-values` | `readonly unknown[]` | 继承 | 判为空值的列表。字段优先于 FormItem 和 Form，显式列表整体替换继承值。内置必填校验使用此列表。 [空值规则](/guide/empty-values/) |
| `empty-text` | `string` | `'-'` | 纯阅读模式下空值的占位文字。字段优先于 FormItem 和 Form；自定义 read 插槽优先，空字符串有效。 |

### UploadFileItem Props

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| uid **(必填)** | `string` | `-` | 文件项唯一标识 |
| status **(必填)** | `UploadStatus` | `-` | `'ready' \| 'reading' \| 'uploading' \| 'success' \| 'error' \| 'canceled' \| 'removed'` |
| percent **(必填)** | `number` | `-` | 上传进度百分比（`0`–`100`） |
| name | `string` | `-` | 文件名 |
| size | `number` | `-` | 文件字节大小 |
| type | `string` | `-` | MIME 类型（如 `'image/png'`） |
| file | `File` | `-` | 原始本地文件对象 |
| url | `string` | `-` | 原图或原始附件地址 |
| thumbnailUrl | `string` | `-` | 列表缩略图地址 |
| isImage | `boolean` | `-` | 单项显式声明是否为图片，优先级高于组件 `is-image` 与内置推断 |
| fit | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `-` | 单项缩略图填充方式，覆盖组件 `image-fit` |
| duration | `number` | `-` | 视频时长（秒） |
| response / error | `unknown` | `-` | 上传响应或错误原因 |

### Upload Events

| 事件 | 触发时机 | 监听器参数 |
| --- | --- | --- |
| `update:modelValue` | 请求更新文件列表。 | `files: UploadFileItem[] \| null` |
| `change` | 文件队列或文件状态更新；有对应文件时通过第二个参数传入。 | `files: UploadFileItem[] \| null, file?: UploadFileItem` |
| `read` | 成功读取本地文件。 | `file: UploadFileItem` |
| `rejected` | 文件未通过筛选、读取或数量、大小限制。 | `files: UploadRejectedFile[]` |
| `exceed` | 选择的文件超过数量限制。 | `files: File[], fileList: UploadFileItem[]` |
| `progress` | 当前上传请求报告进度。 | `file: UploadFileItem, event?: ProgressEvent` |
| `success` | 当前上传请求成功。 | `file: UploadFileItem` |
| `error` | 当前上传请求失败。 | `file: UploadFileItem` |
| `replace` | 新文件替换已有文件。 | `file: UploadFileItem, previous: UploadFileItem` |
| `remove` | 删除守卫通过，组件请求移除文件。 | `file: UploadFileItem` |
| `preview` | 预览守卫通过后触发，`event.url` 携带解析后的预览地址；可调用 `event.preventDefault()` 取消内置预览。 | `file: UploadFileItem, event: UploadPreviewEvent` |
| `download` | 下载守卫通过并触发下载后的纯事后通知事件，供状态同步与无损埋点。 | `file: UploadFileItem, context: { url: string \| undefined }` |

### Upload Slots

| 插槽 | 说明 | 参数 |
| --- | --- | --- |
| `trigger` | 自定义选择入口。 | `{chooseFile, dragOver, disabled, describedBy}` |
| `item` | 自定义整项。 | `{file, index, remove, retry, abort, replace}` |
| `remove-button` | 自定义删除操作。 | `{file, index, remove, retry, abort, replace}` |
| `read` | 字段阅读内容；value 为文件模型或 null，text 为格式化文字，与读取完成的 read 事件不同。 | `{value, text}` |

如果 `trigger` 插槽在服务端首屏渲染可见按钮，请在 Upload 上设置 `initial-trigger-interactive`，由插槽内的按钮提供键盘入口。插槽为文字或纯展示内容时省略此属性，由外层提供入口。接管后，Upload 按实际渲染的控件及其可见性调整。视口尺寸、减少动态效果、明暗配色或强制颜色设置变化时，会重新检查触发控件。

纯展示内容由外层提供按钮角色和 Enter/Space 入口；包含按钮、链接等交互内容时，外层不再增加按钮角色或 Tab 停靠点。自定义按钮应绑定插槽的 disabled，并负责自己的键盘行为。需要将表单错误及 Upload 的 aria-describedby 关联到该按钮时，可将插槽的 describedBy 绑定到按钮的 aria-describedby；它随错误出现和清除更新。点击时直接调用 chooseFile 即可，无需 .stop；同次点击的冒泡不会再次选择，也不会额外调用 `before-choose`。依赖默认冒泡的自定义按钮仍会经过 `before-choose` 守卫。

```vue
<c-upload aria-describedby="upload-hint">
  <template #trigger="{ chooseFile, disabled, describedBy }">
    <button type="button" :disabled="disabled" :aria-describedby="describedBy" @click="chooseFile">选择文件</button>
  </template>
</c-upload>
<p id="upload-hint">请选择文件</p>
```

异步选择前置校验请使用 `before-choose`（等待期间自动显示加载反馈并防重锁定，返回 `false` 或 reject 时阻止打开文件选择器；卸载或 KeepAlive 停用后的过期操作不会在恢复后误开文件框），或先同步 `event.preventDefault()` 取消默认选择，再自行等待并调用 `chooseFile`；普通点击事件的 Promise 不会被收集。

### Upload Methods

提供 chooseFile()、replace(file,replacement?)、submit(file?)、abort(file?)、retry(file)、remove(file)、reset()、clearSuccess()、clearError()、getFiles(status?)、preview(file)、closePreview()。useUploader(options) 提供不含界面的上传逻辑，以及 addFiles(files) 和输入、拖放处理接口。

chooseFile、replace、submit、retry、remove 返回 `Promise<void>`：submit/retry 等待准备钩子与 `request` Promise 完成（若中途被 `abort` 取消则提前结束），结果同步由 `success` / `error` 事件报告。chooseFile 的完成不表示用户已选完文件；remove 完成也不表示受控父级已接受删除提议。item/remove-button 的 remove、retry、replace 以及 trigger 的 chooseFile 保留相同 Promise 类型。

所有公开方法在编辑器首次挂载前即保持可调用。未挂载、已关闭或停用时，getFiles(status?) 返回已接受模型的浅拷贝快照并按状态筛选；异步修改命令以空操作完成，同步修改命令为空操作。需要执行时，先通过字段交互或受控 open 打开编辑器并等待挂载，或使用 editMode="direct"。保存的方法引用在关闭/重开后转发到当前实例，编辑器取消会保留已接受模型。

### 受控与生命周期

受控 `v-model`（`modelValue` + `@update:modelValue`）承载完整的 `ready -> uploading -> success / error`（及 `canceled`）队列生命周期：每个阶段都会通过 `update:modelValue` 与 `change` 提出不可变列表快照；`request` resolve 返回非空 `url` / `thumbnailUrl` 时自动合并到 `success` 文件项中，且父级接纳新地址后组件会自动释放被替换的本地 `blob:` URL（任意外部 URL 绝不会被回收）。受控父级拒绝新增时只发读取与列表提议，不自动上传；后续父级接受该 uid 才会自动上传一次。同 tick 提议事务合并，跨 tick 仍以实际父级列表为真源，拒绝项目不占总大小；父级负责迟到列表替换的一致性。显式 remove 未接受项、reset 或卸载会释放其生成 URL。内建预览保留自己的 URL 使用权至关闭，不关闭其他组件后来打开的预览。

取消（`abort`、替换、移除、`reset`、KeepAlive 停用与卸载）覆盖 `before-upload` 准备阶段并自动触发当前尝试 `AbortController.abort()`（使 `request` 收到的 `context.signal.aborted` 变为 `true`），随后来自 `fetch` / `axios` 等传输层的 `AbortError` 拒绝或迟到兑现都会被静默忽略，绝不会将 `canceled` 覆盖为 `error` 或 `success`。重试和外部同 uid 换 `File` 令旧尝试失效。`before-read` 和 `before-upload` 的替换会复查限制，`max-total-size` 只累计已接受项及当前正在准备的合法批次/请求。禁用/只读禁止选择、移除、提交等更改；只读允许预览/下载。KeepAlive 停用取消当前准备/请求，恢复后允许新操作。

## Types

```ts
import {
  Upload,
  type UploadProps,
  type UploadInstance,
  type UploadFileItem,
  type UploadStatus,
  type UploadPreviewEvent,
} from '@cedar-design/ui-vue'
```

## 覆盖附件和视频时长

`reupload` 默认 false，开启逐项替换。`replace(file, replacement?: File): Promise<void>` 打开单文件选择器或校验传入 File。替换入口同样遵循只读/禁用与 `before-choose` 守卫。替换先校验读取和限制，再调用 beforeRemove；数量/总大小扣除旧项。取消、校验失败、守卫拒绝与目标过期均保留旧项。通过后以新 UID 在原位提出模型更新，发出 `replace(next, previous)`、change，不发出 remove，不删除服务端文件。受控父级接纳后旧请求自动 `abort` 失效，新请求失败可重试。item 插槽暴露 replace()。

`UploadFileItem.duration?: number` 为秒，显示 mm:ss / h:mm:ss；未知或无效时隐藏。元数据仅尝试读取本地 File，最多等待 5 秒，并清理临时资源。远端回显由业务提供 duration。视频预览使用 popupContainer。

时长角标公开变量：`--c-upload-duration-background-color: var(--c-sys-color-surface-tooltip)`、`--c-upload-duration-color: var(--c-sys-color-content-on-dark)`、`--c-upload-duration-border-radius: var(--c-sys-radius-sm)`、`--c-upload-duration-padding: var(--c-sys-space-1) var(--c-sys-space-2)`、`--c-upload-duration-font-size: var(--c-sys-font-size-sm)`。

### 异步操作反馈

`before-*`（含 `before-choose`、`before-add`、`before-read`、`before-upload`、`before-remove`、`before-preview`、`before-download`）等待期间显示加载反馈并标记 `aria-busy`；拒绝或失败后恢复，重复提交不再启动同一操作。普通事件返回的 Promise 不参与加载。不同文件保持并发，加载反馈汇总所有当前守卫任务，不把普通 change/progress 事件当成任务。

`useUploader()` 提供只读 `guardPending`，汇总当前 before 钩子的等待状态；它不代表文件上传进度。

禁用或只读状态下调用 `reset()` 不执行重置，也不会清除仍未完成的钩子等待状态。已被 reset、停用或卸载取消的 `beforeAdd` 迟到异常不会再发出拒绝通知；若异常在禁用或只读期间返回，也不会发出拒绝通知。若 `rejected` 或 `exceed` 回调同步重置，当前批次不再继续提交已准备的文件。若列表更新、change 或 read 回调同步重置，已失效操作的后续通知将停止。

使用字段确认模式时，文件准备或 before 钩子尚未完成期间不能确认；关闭编辑器仍可取消当前编辑。

### 动态签名地址与预览／下载闭环

1. **图片识别优先级**：`file.isImage` > 组件 `is-image` > 内置智能推断（`thumbnailUrl`、`type: 'image/*'` 或图片扩展名 > 明确的非图片 MIME／扩展名如 `.pdf` > `picture` / `picture-card` 模式下无扩展名的纯 ID／流式项默认按图片探测渲染，加载失败时自动回退为文件占位符）。
2. **按需解析与缓存**：`url` / `thumbnailUrl` 保持纯字符串且组件绝不篡改受控模型。无初始地址的图片项在非 `text` 列表挂载时解析 `thumbnail`，`preview` 地址在弹窗反复开关期间自动复用（403 加载报错时自动单次重调刷新）；非图片附件首屏零请求，仅在预览或下载时按需解析。
3. **预览分流**：`before-preview` 返回 `false`（或 `@preview` 调用 `event.preventDefault()`）可自定义接管；内置预览默认将图片路由至 `ImagePreviewGroup`（优先原图 `url` 回退 `thumbnailUrl`）、视频路由至视频弹层、其余文件（如 PDF）通过 `window.open` 在新标签页打开。
4. **跨域下载**：受浏览器安全限制，跨域 URL 未返回 `Content-Disposition: attachment` 时原生 `<a download>` 会被忽略；跨域 OSS 或鉴权流式文件请在 `before-download` 中通过 `fetch` / `axios` 拉取 `Blob` 保存并返回 `false`（同时抑制事后 `download` 埋点误报）。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-upload-action-size` | `var(--c-sys-control-touch-target)` | `height`, `width` |
| `--c-upload-color-active` | `var(--c-sys-color-action-primary)` | `accent-color`, `border-color` |
| `--c-upload-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-upload-border-color` | `var(--c-sys-color-border-default)` | `border` |
| `--c-upload-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-upload-card-size` | `calc(var(--c-sys-control-height-md) * 2)` | `height`, `min-height`, `width` |
| `--c-upload-disabled-opacity` | `0.56` | `opacity` |
| `--c-upload-duration-background-color` | `var(--c-sys-color-surface-tooltip)` | `background` |
| `--c-upload-duration-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-upload-duration-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-upload-duration-padding` | `var(--c-sys-space-1) var(--c-sys-space-2)` | `padding` |
| `--c-upload-duration-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-upload-error-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-upload-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-upload-gap` | `var(--c-sys-space-4)` | `gap` |
| `--c-upload-background-color-hover` | `var(--c-sys-color-state-hover)` | `background` |
| `--c-upload-item-min-height` | `var(--c-sys-control-height-md)` | `min-height` |
| `--c-upload-item-padding` | `var(--c-sys-space-4)` | `padding` |
| `--c-upload-progress-height` | `var(--c-sys-space-2)` | `height` |
| `--c-upload-secondary-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-upload-status-danger-color` | `var(--c-sys-color-status-danger)` | `background`, `border-color` |
| `--c-upload-status-info-color` | `var(--c-sys-color-status-info)` | `background`, `border-color` |
| `--c-upload-status-primary-color` | `var(--c-sys-color-action-primary)` | `background`, `border-color` |
| `--c-upload-status-secondary-color` | `var(--c-sys-color-content-secondary)` | `background`, `border-color` |
| `--c-upload-status-success-color` | `var(--c-sys-color-status-success)` | `background`, `border-color` |
| `--c-upload-status-tertiary-color` | `var(--c-sys-color-content-tertiary)` | `background`, `border-color` |
| `--c-upload-status-warning-color` | `var(--c-sys-color-status-warning)` | `background`, `border-color` |
| `--c-upload-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-upload-thumb-size` | `var(--c-sys-control-height-lg)` | `height`, `width` |
| `--c-upload-trigger-draggable-min-height` | `calc(var(--c-sys-control-height-md) * 2)` | `min-height` |
| `--c-upload-trigger-min-height` | `var(--c-sys-control-height-md)` | `min-height` |
| `--c-upload-trigger-padding-horizontal` | `var(--c-sys-space-6)` | `padding-inline` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-upload-action-size: var(--c-sys-control-touch-target);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
