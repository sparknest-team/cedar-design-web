---
permalink: /en/components/upload/
lang: en-US
---

# Upload

Select files by clicking or dragging, with image lists, previews and controlled uploads. Examples use local files and simulated requests.

## Basic examples

### Basic usage

Choose one or more local files and remove them from the list. Without `request`, files are read locally without starting upload requests.

<demo src="./__demos__/en-US/read-only.vue"></demo>

### List types

Switch between text, picture and picture-card using the same file list. Add or remove files, then switch layouts without losing the selection.

<demo src="./__demos__/en-US/list-type.vue"></demo>

### Upload trigger position

Switch the entry between before and after the file list, then compare the three list types. The default places the entry after the list. Switching position keeps the selected files and their order.

<demo src="./__demos__/en-US/trigger-position.vue"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

## Selection and validation

### Drag and drop

Click the drop zone or drag images into it, then click a thumbnail to preview. Touch devices can use the file picker.

<demo src="./__demos__/en-US/draggable-picture.vue"></demo>

### File validation

Accept images only, up to 3 files and 2 MiB per image. Rejections show a reason; remove an image to make room for another.

<demo src="./__demos__/en-US/picture-limits.vue"></demo>

### Single file and replacement

Use max-files="1" with reupload. Click the replacement action to choose a new image; the list keeps one file.

<demo src="./__demos__/en-US/replacement.vue"></demo>

### Select a directory

Use `trigger-position="before"` or `trigger-position="after"` to place the built-in entry before or after the file list; the default is after. This also applies to the `trigger` slot and drag-and-drop entry. Values describe DOM order and are not rewritten in RTL. For fully external buttons, set `:show-upload-button="false"` and call the instance method `chooseFile()`.

Public variable suffixes match across platforms; all defaults appear below with c/mp prefixes respectively.

Select a folder to list its files. Use ordinary multiple selection on browsers or devices without directory support.

For photos, use `accept="image/*"`. Leave `capture` unset or set `:capture="false"` to keep the system file/photo picker. Use `capture` only for direct camera capture; available choices depend on the browser and device.

<demo src="./__demos__/en-US/directory.vue"></demo>

## Preview and states

### Image and video preview

Preview the included image, or select a local video and click its thumbnail to play it. Turn preview off to disable the built-in viewer.

<demo src="./__demos__/en-US/preview.vue"></demo>

### Readonly, disabled and reading mode

Switch the same data between editable, readonly, disabled and reading modes. Readonly keeps preview; disabled blocks interaction; reading mode shows the value without the upload editor.

<demo src="./__demos__/en-US/states.vue"></demo>

### Custom trigger and preview

Customize the trigger and remove action with slots, and use the preview event to open a custom preview Dialog.

<demo src="./__demos__/en-US/custom-surface.vue"></demo>

## Upload workflow

### Manual upload, progress and retry

Choose files or add a sample, then start uploading. Cancel active uploads and retry a simulated first failure. A local timer inside the Promise + `AbortSignal` `request` executor simulates requests without sending files.

`beforeUpload` returning `false` or resolving to `false` is a business veto: no transport starts, the item stays `ready`, and neither `error` nor `rejected` is emitted. Throwing or rejecting is a preparation failure: no transport starts, the item becomes `error`, and the existing `error(item)` event reports the original cause as `item.error` exactly once. This event covers preparation and transport failures; it does not imply an HTTP request was sent. Both outcomes permit a later submission with a valid hook result. Notification return Promises do not hold the preparation task open. Obsolete or canceled (`signal.aborted`) attempts ignore subsequent `AbortError` rejections or late resolutions and cannot report a new `error` or restore `success`.

<demo src="./__demos__/en-US/manual-upload.vue"></demo>

### Confirm before removing

Removing a file opens a confirmation Dialog. Cancel keeps the file; confirm removes it.

<demo src="./__demos__/en-US/remove-confirm.vue"></demo>

### Externally managed upload state

Manage progress and results through the read event. Add a sample and complete it to see the controlled list update; no `request` executor is configured.

<demo src="./__demos__/en-US/external-state.vue"></demo>

## Composed examples

### External upload button

Hide the built-in trigger and call chooseFile() from an external button. Place the button before or after the list without changing the files.

<demo src="./__demos__/en-US/external-trigger.vue"></demo>

### Upload in a Dialog

Open a Dialog to select or drop images and preview them. Closing keeps the selection so you can continue next time.

<demo src="./__demos__/en-US/dialog-upload.vue"></demo>

### Paste clipboard images

Paste images into the input area and use useUploader.addFiles to reuse reading and validation. Ordinary text keeps its native input behavior.

<demo src="./__demos__/en-US/clipboard.vue"></demo>

## Editing and confirmation

Set `edit-mode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

Use `before-commit` to validate a save. A failed check keeps the editor open.

Attachment confirmation commits file-list relationships; it cannot undo completed remote uploads or permanent deletion. To defer network side effects, set `auto-upload="false"` and upload after the final business submission.

## API

### Upload Props

| Prop                        | Type                                                                                                                                                                                                         | Default        | Description                                                                                                                                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| model-value                 | `UploadFileItem[] \| null`                                                                                                                                                                                   | `undefined`    | Controlled file list; use with `v-model` to manage the full `ready -> uploading -> success / error` (and `canceled`) queue lifecycle                                                                     |
| default-value               | `UploadFileItem[]`                                                                                                                                                                                           | `[]`           | Initial uncontrolled file list                                                                                                                                                                           |
| accept                      | `string`                                                                                                                                                                                                     | `undefined`    | Accepted file types, e.g. image/*                                                                                                                                                                        |
| capture                     | `boolean \| 'user' \| 'environment'`                                                                                                                                                                         | `false`        | False or omitted preserves photo selection; true requests capture, user / environment requests the front / rear camera; device and browser support varies                                                |
| multiple                    | `boolean`                                                                                                                                                                                                    | `false`        | Allow multiple files                                                                                                                                                                                     |
| reupload                    | `boolean`                                                                                                                                                                                                    | `false`        | Allow replacing a selected file                                                                                                                                                                          |
| directory                   | `boolean`                                                                                                                                                                                                    | `false`        | Select a directory; multiple provides an alternative on unsupported devices                                                                                                                              |
| draggable                   | `boolean`                                                                                                                                                                                                    | `false`        | Enable drag and drop                                                                                                                                                                                     |
| disabled                    | `boolean`                                                                                                                                                                                                    | `undefined`    | Disable interaction; inherits Form, explicit false overrides                                                                                                                                             |
| status                      | `SemanticStatus`                                                                                                                                                                                             | undefined      | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance                                                                                                            |
| readonly                    | `boolean`                                                                                                                                                                                                    | `undefined`    | Read-only; inherits Form, explicit false overrides                                                                                                                                                       |
| read-pretty                 | `boolean`                                                                                                                                                                                                    | `undefined`    | Pure reading mode: hides the editor and shows the field value. Inherits from FormItem / Form; explicit false overrides inheritance. Resolves to false when unset.                                        |
| before-choose               | `(event: Event) => boolean \| void \| Promise<boolean \| void>`                                                                                                                                              | `undefined`    | Async pre-choose guard before opening the native file picker (including replacement); shows pending feedback and locks re-entry while pending, and cancels choosing on `false` or rejection              |
| request                     | `(file: UploadFileItem, context: { signal: AbortSignal; onProgress: (percent: number, event?: ProgressEvent) => void }) => Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } \| void>` | `undefined`    | Managed async upload executor; manages `AbortSignal` automatically, advances to `success` on resolve (merging non-empty `url` / `thumbnailUrl` onto the item), and advances to `error` on reject / throw |
| auto-upload                 | `boolean`                                                                                                                                                                                                    | `true`         | Upload automatically after selection; requires `request`                                                                                                                                                 |
| max-files                   | `number`                                                                                                                                                                                                     | `undefined`    | Maximum file count; applies when greater than 0                                                                                                                                                          |
| max-file-size               | `number`                                                                                                                                                                                                     | `undefined`    | Maximum size per file in bytes                                                                                                                                                                           |
| max-total-size              | `number`                                                                                                                                                                                                     | `undefined`    | Maximum total file size in bytes                                                                                                                                                                         |
| resolve-type                | `'file' \| 'data-url' \| 'object-url'`                                                                                                                                                                       | `'object-url'` | File reading mode; object-url generates url for files and thumbnailUrl for images                                                                                                                        |
| create-thumbnail-url        | `(context: { file: File; fileItem: UploadFileItem; resolveType: 'file' \| 'data-url' \| 'object-url' }) => string \| undefined \| Promise<string \| undefined>`                                              | `undefined`    | Custom thumbnail URL; caller owns the URL and its cleanup                                                                                                                                                |
| before-add                  | `(files: File[]) => File[] \| Promise<File[]>`                                                                                                                                                               | `undefined`    | Filter or replace a batch of incoming files                                                                                                                                                              |
| before-read                 | `(file: File) => boolean \| File \| Promise<boolean \| File>`                                                                                                                                                | `undefined`    | Validate before reading; false / rejection rejects, replacements are revalidated                                                                                                                         |
| before-upload               | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>`                                                                                                                      | `undefined`    | Validate before upload; false keeps ready, throw / rejection reports error, replacements are revalidated                                                                                                 |
| before-remove               | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>`                                                                                                                          | `undefined`    | Validate before removal; false / rejection prevents removal                                                                                                                                              |
| resolve-url                 | `(file: UploadFileItem, context: { action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>`                                                                 | `undefined`    | Resolve or single-retry presigned URLs on demand (`thumbnail` / `preview` / `download`) without mutating file items                                                                                      |
| before-preview              | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>`                                                                                               | `undefined`    | Async pre-preview guard receiving `{ url }`; returning `false` or rejecting cancels built-in preview and `preview`                                                                                       |
| before-download             | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>`                                                                                               | `undefined`    | Async pre-download guard receiving `{ url }`; locks button while pending, and cancels default download & `download` on `false`                                                                           |
| list-type                   | `'text' \| 'picture' \| 'picture-card'`                                                                                                                                                                      | `'text'`       | File list appearance; supported on both platforms                                                                                                                                                        |
| initial-trigger-interactive | `boolean`                                                                                                                                                                                                    | `false`        | The custom trigger slot provides its own interactive control on first render. After mount, Upload checks the rendered content.                                                                           |
| trigger-position            | `'before' \| 'after'`                                                                                                                                                                                        | `'after'`      | Place the upload entry before or after the file list; applies to every list-type, custom trigger slots and drag-and-drop entries. Values describe DOM order and are not rewritten in RTL.                |
| image-fit                   | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'`                                                                                                                                                   | `'cover'`      | Thumbnail fit; item.fit overrides                                                                                                                                                                        |
| is-image                    | `boolean \| ((file: UploadFileItem) => boolean)`                                                                                                                                                             | `-`            | Component-level image classification override; lower priority than `file.isImage`, higher than built-in extension/MIME inference                                                                         |
| preview                     | `boolean`                                                                                                                                                                                                    | `true`         | Enable built-in image / video preview                                                                                                                                                                    |
| preview-props               | `Partial<ImagePreviewGroupProps>`                                                                                                                                                                            | `undefined`    | Options forwarded to the built-in image preview service                                                                                                                                                  |
| show-file-list              | `boolean`                                                                                                                                                                                                    | `true`         | Show the file list                                                                                                                                                                                       |
| show-upload-button          | `boolean`                                                                                                                                                                                                    | `true`         | Show the file selection button                                                                                                                                                                           |
| show-remove-button          | `boolean`                                                                                                                                                                                                    | `true`         | Show the remove button                                                                                                                                                                                   |
| show-retry-button           | `boolean`                                                                                                                                                                                                    | `true`         | Show the retry button                                                                                                                                                                                    |
| show-cancel-button          | `boolean`                                                                                                                                                                                                    | `true`         | Show the cancel button                                                                                                                                                                                   |
| show-preview-button         | `boolean`                                                                                                                                                                                                    | `true`         | Show the preview button                                                                                                                                                                                  |
| show-download-button        | `boolean`                                                                                                                                                                                                    | `false`        | Show the download button; disabled prevents interaction                                                                                                                                                  |
| elevation                   | `boolean \| number`                                                                                                                                                                                          | `false`        | Elevation of the upload trigger                                                                                                                                                                          |
| ripple                      | `boolean`                                                                                                                                                                                                    | `true`         | Enable the upload trigger ripple                                                                                                                                                                         |
| `empty-values`              | `readonly unknown[]`                                                                                                                                                                                         | Inherited      | Values treated as empty. The field overrides FormItem and Form with the entire list. Built-in required validation uses this list. [Empty-value rules](/en/guide/empty-values/)                           |
| `empty-text`                | `string`                                                                                                                                                                                                     | `'-'`          | Placeholder for empty values in read-pretty mode. Field settings override FormItem and Form. The read slot takes precedence. An empty string is valid.                                                   |

### UploadFileItem Props

| Property               | Type                                                       | Default | Description                                                                              |
| ---------------------- | ---------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
| uid **(required)**     | `string`                                                   | `-`     | Unique file item identifier                                                              |
| status **(required)**  | `UploadStatus`                                             | `-`     | `'ready' \| 'reading' \| 'uploading' \| 'success' \| 'error' \| 'canceled' \| 'removed'` |
| percent **(required)** | `number`                                                   | `-`     | Upload progress percentage (`0`–`100`)                                                   |
| name                   | `string`                                                   | `-`     | File name                                                                                |
| size                   | `number`                                                   | `-`     | File size in bytes                                                                       |
| type                   | `string`                                                   | `-`     | MIME type (e.g. `'image/png'`)                                                           |
| file                   | `File`                                                     | `-`     | Raw local `File` object                                                                  |
| url                    | `string`                                                   | `-`     | Original file or full-resolution image URL                                               |
| thumbnailUrl           | `string`                                                   | `-`     | List thumbnail URL                                                                       |
| isImage                | `boolean`                                                  | `-`     | Explicit per-item image flag; overrides component `is-image` and built-in inference      |
| fit                    | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `-`     | Per-item thumbnail fit; overrides component `image-fit`                                  |
| duration               | `number`                                                   | `-`     | Video duration in seconds                                                                |
| response / error       | `unknown`                                                  | `-`     | Upload response payload or failure cause                                                 |

### Upload Events

| Event               | When it fires                                                                                                                       | Listener arguments                                            |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `update:modelValue` | Requests an updated file list.                                                                                                      | `files: UploadFileItem[] \| null`                             |
| `change`            | The queue or file state changes. The second argument identifies the affected file when available.                                   | `files: UploadFileItem[] \| null, file?: UploadFileItem`      |
| `read`              | A local file has been read.                                                                                                         | `file: UploadFileItem`                                        |
| `rejected`          | Files fail filtering, reading, count or size checks.                                                                                | `files: UploadRejectedFile[]`                                 |
| `exceed`            | The selection exceeds the file count limit.                                                                                         | `files: File[], fileList: UploadFileItem[]`                   |
| `progress`          | The active upload request reports progress.                                                                                         | `file: UploadFileItem, event?: ProgressEvent`                 |
| `success`           | The active upload request succeeds.                                                                                                 | `file: UploadFileItem`                                        |
| `error`             | The active upload request fails.                                                                                                    | `file: UploadFileItem`                                        |
| `replace`           | A new file replaces an existing file.                                                                                               | `file: UploadFileItem, previous: UploadFileItem`              |
| `remove`            | Removal is requested after the removal guard accepts the file.                                                                      | `file: UploadFileItem`                                        |
| `preview`           | Fires after the preview guard passes; `event.url` holds the resolved URL. Call `event.preventDefault()` to cancel built-in preview. | `file: UploadFileItem, event: UploadPreviewEvent`             |
| `download`          | Pure post-download notification after the download guard passes, dedicated to state sync and clean analytics.                       | `file: UploadFileItem, context: { url: string \| undefined }` |

### Upload Slots

| Slot            | Description                                                                                                                              | Arguments                                       |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `trigger`       | custom selection entry.                                                                                                                  | `{chooseFile, dragOver, disabled, describedBy}` |
| `item`          | customize a whole file item.                                                                                                             | `{file, index, remove, retry, abort, replace}`  |
| `remove-button` | customize removal actions.                                                                                                               | `{file, index, remove, retry, abort, replace}`  |
| `read`          | field reading content; value is the nullable file model and text is formatted content. This differs from the file-read completion event. | `{value, text}`                                 |

If your `trigger` slot renders a visible button on the server, set `initial-trigger-interactive` on Upload. The button then supplies the initial keyboard entry. Omit the prop for text or decorative content so the wrapper supplies that entry. After hydration, Upload uses the rendered controls and their visibility. The control is checked again when the viewport resizes or the reduced-motion, color-scheme, or forced-colors preference changes.

Display-only content uses the wrapper button role and Enter/Space entry. Interactive custom content owns its keyboard behavior; the wrapper adds no button role or Tab stop. Bind the slot disabled value to your button. To associate the button itself with form errors and Upload's aria-describedby, bind the slot's describedBy to the button's aria-describedby; it updates as errors appear and clear. Calling chooseFile directly needs no .stop: bubbling does not choose again or also invoke `before-choose`. Custom buttons relying on bubbling still pass through the `before-choose` guard.

```vue
<c-upload aria-describedby="upload-hint">
  <template #trigger="{ chooseFile, disabled, describedBy }">
    <button type="button" :disabled="disabled" :aria-describedby="describedBy" @click="chooseFile">Choose files</button>
  </template>
</c-upload>
<p id="upload-hint">Choose files</p>
```

Use `before-choose` for asynchronous pre-selection guards (showing pending feedback and locking re-entry while awaited, vetoing picker activation on `false` or rejection, and expiring automatically on unmount or KeepAlive deactivation), or synchronously call `event.preventDefault()` before awaiting and invoking `chooseFile` yourself. Click listener Promises are not collected.

### Upload Methods

Provides chooseFile(), replace(file,replacement?), submit(file?), abort(file?), retry(file), remove(file), reset(), clearSuccess(), clearError(), getFiles(status?), preview(file) and closePreview(). useUploader(options) provides headless upload logic, addFiles(files), and input/drag handlers.

chooseFile, replace, submit, retry and remove return `Promise<void>`. submit/retry await preparation hooks and the `request` Promise lifecycle (settling early if aborted), while `success` / `error` events also report terminal outcomes. chooseFile completion does not mean the user has selected a file, and remove completion does not mean a controlled parent accepted its proposal. Item/remove-button remove, retry and replace, and trigger chooseFile retain the same Promise types.

All public methods are callable before the editor first mounts. When it is unmounted, closed or deactivated, getFiles(status?) returns shallow snapshots of the accepted model filtered by status; asynchronous mutations settle as no-ops and synchronous mutations are no-ops. To perform an operation, first open and mount the editor through field interaction or controlled open, or use editMode="direct". Stored method references forward to the current instance after closing/reopening; cancelling an editor preserves the accepted model.

### Controlled state and lifecycle

Controlled `v-model` (`modelValue` + `@update:modelValue`) manages the full `ready -> uploading -> success / error` (and `canceled`) queue lifecycle: every transition proposes an immutable updated list via `update:modelValue` and `change`, and when `request` resolves with non-empty `url` / `thumbnailUrl` strings they are merged onto the `success` item while automatically revoking any superseded component-owned `blob:` URL once accepted (external URLs are never revoked). If a controlled parent rejects an addition, only read/list proposals emit; automatic upload waits until that uid is accepted, then runs once. Same-tick proposals merge transactionally; across ticks, the actual parent list is authoritative. Rejected entries do not count toward total size. Parents own consistency of late list replacements. Explicit removal of rejected items, reset or unmount releases generated URLs. Built-in preview retains its own URL ownership until closing and does not close another component's later preview.

Cancellation (`abort`, replacement, removal, `reset`, KeepAlive deactivation and unmount) covers `before-upload` preparation and aborts the active `AbortController` (`context.signal.aborted === true`), ignoring any subsequent `AbortError` rejection or late resolution so canceled items are never overwritten with `error` or `success`. Retrying or replacing a `File` under the same uid invalidates old attempts. `before-read` / `before-upload` replacements recheck limits. `max-total-size` counts accepted entries and the current valid prepared batch/request only. Disabled/readonly block selection, removal, submission and other mutations; readonly allows preview/download. KeepAlive deactivation cancels preparation/requests; reactivation allows new operations.

## Types

```ts
import {
  Upload,
  type UploadFileItem,
  type UploadInstance,
  type UploadPreviewEvent,
  type UploadProps,
  type UploadStatus,
} from '@cedar-design/ui-vue'
```

## Cover attachments and video duration

`reupload` (default false) enables a per-item replacement action, including when maxFiles has been reached. `replace(file, replacement?: File): Promise<void>` opens a single-file chooser or validates the supplied File. It respects readonly/disabled and the `before-choose` guard. Validation and beforeRemove run before an atomic in-place replacement proposal with a new UID; count and total size exclude the old item. Cancellation, rejection, guard veto and stale targets preserve the old item. A controlled parent decides acceptance. The `replace(next, previous)` event is a model proposal, not remote success or removal; remove is not emitted. Once accepted, obsolete transport attempts are aborted; new upload failures can be retried. The item slot also exposes replace().

`UploadFileItem.duration?: number` uses seconds, displayed as mm:ss / h:mm:ss; unknown/invalid durations are hidden. Metadata reads local File objects only, waits at most 5 seconds and cleans temporary resources. Business code supplies remote durations. Video previews use popupContainer.

Duration-badge variables: `--c-upload-duration-background-color: var(--c-sys-color-surface-tooltip)`, `--c-upload-duration-color: var(--c-sys-color-content-on-dark)`, `--c-upload-duration-border-radius: var(--c-sys-radius-sm)`, `--c-upload-duration-padding: var(--c-sys-space-1) var(--c-sys-space-2)`, `--c-upload-duration-font-size: var(--c-sys-font-size-sm)`.

### Async operation feedback

Awaited `before-*` hooks (including `before-choose`, `before-add`, `before-read`, `before-upload`, `before-remove`, `before-preview`, and `before-download`) show loading feedback and `aria-busy`. Rejection/failure restores interaction, and repeated input does not restart the same operation. Ordinary event return Promises do not participate. Files remain concurrent; feedback aggregates all current guard tasks without treating change/progress notifications as tasks.

`useUploader()` exposes readonly `guardPending`, aggregating currently awaited before hooks. It does not represent upload progress.

Calling `reset()` while disabled or readonly is a no-op and does not clear the pending state of an unfinished hook. A late `beforeAdd` error from work cancelled by reset, deactivation, or unmount does not emit a rejection; an error settling while disabled or readonly also does not emit one. If a `rejected` or `exceed` callback synchronously resets the uploader, prepared files from that batch are not committed. If a list update, change, or read callback resets synchronously, superseded notifications from that operation are stopped.

In field confirmation mode, confirmation waits for file preparation and before hooks; closing the editor still cancels the current edit.

### Dynamic presigned URLs and preview/download loop

1. **Image Detection Priority**: `file.isImage` > component `is-image` > built-in inference (`thumbnailUrl`, `type: 'image/*'`, or image extensions > explicit non-image MIME/extensions like `.pdf` > extensionless ID-only items in `picture` / `picture-card` mode probe as images by default and fall back to file placeholders on load failure).
2. **On-Demand Resolution & Caching**: `url` / `thumbnailUrl` stay pure strings and controlled items are never mutated. Images without initial URLs resolve `thumbnail` on mount in non-`text` lists and reuse resolved `preview` URLs across modal close/reopen (refreshing once on 403 `error`); non-image files make 0 mount requests and resolve only when previewed or downloaded.
3. **Preview Routing**: Return `false` in `before-preview` (or call `event.preventDefault()` in `@preview`) for custom takeover; built-in preview routes images to `ImagePreviewGroup` (preferring original `url` over `thumbnailUrl`), videos to the video modal, and other files (such as PDFs) to a new browser tab (`window.open`).
4. **Cross-Origin Download**: Browsers ignore `<a download>` on cross-origin URLs without `Content-Disposition: attachment`; use `before-download` (`fetch` / `axios` -> `Blob` -> `return false`) to save cross-origin OSS or stream files locally while suppressing false post-action `download` analytics.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                  | Default / condition                         | Affected styles                 |
| ----------------------------------------- | ------------------------------------------- | ------------------------------- |
| `--c-upload-action-size`                  | `var(--c-sys-control-touch-target)`         | `height`, `width`               |
| `--c-upload-color-active`                 | `var(--c-sys-color-action-primary)`         | `accent-color`, `border-color`  |
| `--c-upload-background-color`             | `var(--c-sys-color-surface-default)`        | `background`                    |
| `--c-upload-border-color`                 | `var(--c-sys-color-border-default)`         | `border`                        |
| `--c-upload-border-radius`                | `var(--c-sys-radius-md)`                    | `border-radius`                 |
| `--c-upload-card-size`                    | `calc(var(--c-sys-control-height-md) * 2)`  | `height`, `min-height`, `width` |
| `--c-upload-disabled-opacity`             | `0.56`                                      | `opacity`                       |
| `--c-upload-duration-background-color`    | `var(--c-sys-color-surface-tooltip)`        | `background`                    |
| `--c-upload-duration-color`               | `var(--c-sys-color-content-on-dark)`        | `color`                         |
| `--c-upload-duration-font-size`           | `var(--c-sys-font-size-sm)`                 | `font-size`                     |
| `--c-upload-duration-padding`             | `var(--c-sys-space-1) var(--c-sys-space-2)` | `padding`                       |
| `--c-upload-duration-border-radius`       | `var(--c-sys-radius-sm)`                    | `border-radius`                 |
| `--c-upload-error-color`                  | `var(--c-sys-color-content-danger)`         | `color`                         |
| `--c-upload-font-size`                    | `var(--c-sys-font-size-md)`                 | `font-size`                     |
| `--c-upload-gap`                          | `var(--c-sys-space-4)`                      | `gap`                           |
| `--c-upload-background-color-hover`       | `var(--c-sys-color-state-hover)`            | `background`                    |
| `--c-upload-item-min-height`              | `var(--c-sys-control-height-md)`            | `min-height`                    |
| `--c-upload-item-padding`                 | `var(--c-sys-space-4)`                      | `padding`                       |
| `--c-upload-progress-height`              | `var(--c-sys-space-2)`                      | `height`                        |
| `--c-upload-secondary-text-color`         | `var(--c-sys-color-content-secondary)`      | `color`                         |
| `--c-upload-status-danger-color`          | `var(--c-sys-color-status-danger)`          | `background`, `border-color`    |
| `--c-upload-status-info-color`            | `var(--c-sys-color-status-info)`            | `background`, `border-color`    |
| `--c-upload-status-primary-color`         | `var(--c-sys-color-action-primary)`         | `background`, `border-color`    |
| `--c-upload-status-secondary-color`       | `var(--c-sys-color-content-secondary)`      | `background`, `border-color`    |
| `--c-upload-status-success-color`         | `var(--c-sys-color-status-success)`         | `background`, `border-color`    |
| `--c-upload-status-tertiary-color`        | `var(--c-sys-color-content-tertiary)`       | `background`, `border-color`    |
| `--c-upload-status-warning-color`         | `var(--c-sys-color-status-warning)`         | `background`, `border-color`    |
| `--c-upload-text-color`                   | `var(--c-sys-color-content-primary)`        | `color`                         |
| `--c-upload-thumb-size`                   | `var(--c-sys-control-height-lg)`            | `height`, `width`               |
| `--c-upload-trigger-draggable-min-height` | `calc(var(--c-sys-control-height-md) * 2)`  | `min-height`                    |
| `--c-upload-trigger-min-height`           | `var(--c-sys-control-height-md)`            | `min-height`                    |
| `--c-upload-trigger-padding-horizontal`   | `var(--c-sys-space-6)`                      | `padding-inline`                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-upload-action-size: var(--c-sys-control-touch-target);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
