---
lang: en-US
permalink: /en/components/image/
---

# Image

Display an image with loading, error and preview states.

## Basic examples

### Basic usage

- `width`: Sets the configured width.

<demo src="./__demos__/basic.vue"></demo>

## Image presentation and states

### Fit Mode

- `width`: Sets the configured width.
- `height`: Constrains the component height.

<demo src="./__demos__/fit-mode.vue"></demo>

### Captions and additional content

Compare caption and extra-slot placement independently of previews, loading and failures.

<demo src="./__demos__/content-comparison.en-US.vue"></demo>

### Error

- `width`: Sets the configured width.
- `height`: Constrains the component height.

<demo src="./__demos__/error.en-US.vue"></demo>

### Loader

- `width`: Sets the configured width.
- `height`: Constrains the component height.

<demo src="./__demos__/loader.en-US.vue"></demo>

### Lazy

- `width`: Sets the configured width.
- `height`: Constrains the component height.

<demo src="./__demos__/lazy.vue"></demo>

## Preview entries and groups

### Disable Preview

- `width`: Sets the configured width.

<demo src="./__demos__/disable-preview.vue"></demo>

### Preview Entry

- `width`: Sets the configured width.
- `height`: Constrains the component height.

<demo src="./__demos__/preview-entry.en-US.vue"></demo>

### Component Preview

Preview configuration: `v-model:open="open"`, `src="/cat.jpg"`.

<demo src="./__demos__/component-preview.en-US.vue"></demo>

### Imperative Preview

<demo src="./__demos__/imperative-preview.en-US.vue"></demo>

### Preview Group

- `width`: Sets the configured width.
- `height`: Constrains the component height.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Previous/next preview navigation, horizontal keys and swipes follow reading direction without reversing the value array. Direction changes cancel unfinished gestures while preserving the current image, zoom and rotation. Images and zoomed drag coordinates are not mirrored automatically. Image indices retain LTR numeric display.

<demo src="./__demos__/preview-group.vue"></demo>

### Component Preview Group

Preview configuration: `v-model:open="open"`, `:images="images"`, `:loop="false"`.

<demo src="./__demos__/component-preview-group.en-US.vue"></demo>

## Preview customization and interaction

### Ripple

- `width`: Sets the configured width.
- `height`: Constrains the component height.

<demo src="./__demos__/ripple.vue"></demo>

### Overlay Closable

- `width`: Sets the configured width.
- `height`: Constrains the component height.

<demo src="./__demos__/overlay-closable.vue"></demo>

### Hide Footer Never

- `width`: Sets the configured width.

<demo src="./__demos__/hide-footer-never.en-US.vue"></demo>

### Preview Features

Preview configuration: `v-model:open="open"`, `:images="images"`, `:loop="false"`, `name="切换"`.

<demo src="./__demos__/preview-features.en-US.vue"></demo>

### Presentation

- `width`: Sets the configured width.
- `height`: Constrains the component height.

<demo src="./__demos__/presentation.vue"></demo>

### Preview Popup Container

- `width`: Sets the configured width.

<demo src="./__demos__/preview-popup-container.vue"></demo>

## Lifecycle

### Track Lifecycle

Preview configuration: `v-model:open="open"`, `:images="images"`, `:loop="loop"`, `name="Replace images / 换图"`.

<demo src="./__demos__/track-lifecycle.en-US.vue"></demo>

### Controller Lifecycle

Preview configuration: `v-model:open="open"`, `:src="source"`, `interaction="touch"`, `:keyboard="true"`.

<demo src="./__demos__/controller-lifecycle.en-US.vue"></demo>

## API

ImagePreviewGroup binds a zero-based image index through ordinary `v-model`; `defaultValue` initializes the uncontrolled index. Panel opening uses `v-model:open` and `defaultOpen` independently. Programmatic preview options also use modelValue/`defaultValue` and onUpdate:modelValue.

### Image Props

| Prop                | Type                                                                                                                                 | Default | Description                                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------- |
| src                 | string                                                                                                                               | -       | Thumbnail source                                                                                                        |
| preview-src         | string                                                                                                                               | -       | Preview URL, falling back to src                                                                                        |
| fallback-src        | string                                                                                                                               | -       | One fallback after a source error                                                                                       |
| width               | string \| number                                                                                                                     | -       | Root width; numbers are px                                                                                              |
| height              | string \| number                                                                                                                     | -       | Root height; numbers are px                                                                                             |
| object-fit          | 'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'                                                                             | fill    | Image fitting mode                                                                                                      |
| object-position     | string                                                                                                                               | 50% 50% | Native object position                                                                                                  |
| radius              | string \| number                                                                                                                     | 0       | Root border radius                                                                                                      |
| alt                 | string                                                                                                                               | -       | Image alternative text; empty is preserved                                                                              |
| title               | string                                                                                                                               | -       | Image title and footer title                                                                                            |
| description         | string                                                                                                                               | -       | Footer text and alt fallback                                                                                            |
| load-description    | string                                                                                                                               | -       | Last alt fallback                                                                                                       |
| hide-footer         | boolean \| 'never'                                                                                                                   | false   | Hide footer, or show it in every load state                                                                             |
| footer-position     | 'inner' \| 'outer'                                                                                                                   | inner   | Footer position                                                                                                         |
| footer-class        | string \| array \| object                                                                                                            | -       | Footer classes                                                                                                          |
| lazy                | boolean                                                                                                                              | false   | Use native image lazy loading                                                                                           |
| img-props           | ImgHTMLAttributes                                                                                                                    | -       | Thumbnail element attributes                                                                                            |
| previewed-img-props | ImgHTMLAttributes                                                                                                                    | -       | Single preview image attributes                                                                                         |
| show-loader         | boolean                                                                                                                              | false   | Show default loader while loading                                                                                       |
| ripple              | boolean                                                                                                                              | false   | Enable ripple                                                                                                           |
| block               | boolean                                                                                                                              | true    | Render block layout                                                                                                     |
| preview-disabled    | boolean                                                                                                                              | false   | Disable image preview                                                                                                   |
| open                | boolean                                                                                                                              | `-`     | Controlled standalone preview state Supports `v-model:open`.                                                            |
| default-open        | boolean                                                                                                                              | false   | Initial uncontrolled preview state                                                                                      |
| preview-props       | `Partial<ImagePreviewProps>`                                                                                                         | -       | Standalone preview options                                                                                              |
| popup-container     | string \| HTMLElement \| false                                                                                                       | body    | Preview mount target                                                                                                    |
| resolve-url         | `(context: { src?: string; action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | -       | Resolve or refresh image URLs on demand (`thumbnail` / `preview` / `download`), including single 403 retry              |
| before-download     | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>`                                             | -       | Async pre-download guard for standalone preview; returning `false` or rejecting cancels default download and `download` |

### Image Events

| Event       | Description                                                   | Arguments                             |
| ----------- | ------------------------------------------------------------- | ------------------------------------- |
| update:open | Preview state request                                         | open: boolean                         |
| open-change | Preview state request                                         | open: boolean                         |
| click       | Image activation                                              | event: Event                          |
| load        | Image resource loaded                                         | event: Event                          |
| error       | Image resource failed                                         | event: Event                          |
| download    | Post-download notification for state sync and clean analytics | context: { url: string \| undefined } |

### Image Slots

| Slot            | Description                                       | Scope |
| --------------- | ------------------------------------------------- | ----- |
| extra           | Footer content                                    | -     |
| placeholder     | Loading placeholder; takes precedence over loader | -     |
| loader          | Custom loading indicator                          | -     |
| error           | Error content                                     | -     |
| error-icon      | Default error icon replacement                    | -     |
| preview-actions | Standalone preview toolbar extra actions          | -     |

### ImagePreview Props

| Prop                  | Type                                                                                                                  | Default                     | Description                                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| src                   | string                                                                                                                | -                           | Preview image URL                                                                                                     |
| open                  | boolean                                                                                                               | `-`                         | Controlled preview state Supports `v-model:open`.                                                                     |
| default-open          | boolean                                                                                                               | false                       | Initial uncontrolled state                                                                                            |
| interaction           | 'auto' \| 'desktop' \| 'touch'                                                                                        | auto                        | Interaction mode                                                                                                      |
| popup-container       | string \| HTMLElement \| false                                                                                        | body                        | Preview mount target                                                                                                  |
| lock-scroll           | boolean                                                                                                               | true                        | Lock background scrolling                                                                                             |
| closable              | boolean                                                                                                               | true                        | Show separate close button                                                                                            |
| overlay-closable      | boolean                                                                                                               | true                        | Allow backdrop to close                                                                                               |
| esc-to-close          | boolean                                                                                                               | true                        | Allow Escape to close                                                                                                 |
| image-prevent-default | boolean                                                                                                               | false                       | Prevent image context menu                                                                                            |
| default-scale         | number                                                                                                                | 1                           | Initial and reset scale                                                                                               |
| min-scale             | number                                                                                                                | 0.5                         | Lower scale bound                                                                                                     |
| max-scale             | number                                                                                                                | 8                           | Upper scale bound                                                                                                     |
| scale-step            | number                                                                                                                | 0.5                         | Zoom increment                                                                                                        |
| wheel-zoom            | boolean                                                                                                               | desktop                     | Enable wheel zoom; automatic when omitted                                                                             |
| keyboard              | boolean                                                                                                               | desktop                     | Enable preview keyboard shortcuts                                                                                     |
| draggable             | boolean                                                                                                               | true                        | Enable pointer gestures                                                                                               |
| keep-drag-offset      | boolean                                                                                                               | false                       | Keep offset when scale returns to 1 or less                                                                           |
| show-toolbar          | boolean                                                                                                               | true                        | Show toolbar and its actions slot                                                                                     |
| actions-layout        | ImagePreviewActionName[]                                                                                              | desktop defaults / touch [] | Ordered toolbar actions                                                                                               |
| previewed-img-props   | ImgHTMLAttributes                                                                                                     | -                           | Preview image element attributes                                                                                      |
| resolve-url           | `(context: { src?: string; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | -                           | Dynamically resolve or refresh presigned URLs on preview open, single 403 retry, or download (`preview` / `download`) |
| before-download       | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>`                              | -                           | Async pre-download guard; locks download button while pending, and cancels default download & `download` on `false`   |

### ImagePreview Methods

Replacing an imperative preview disposes the previous instance and invokes its `onClosed` once, just like normal closure. Use this callback to release owned resources such as Object URLs. Old handles never close newer previews. If `onClosed` synchronously opens a new preview, that newer call wins and the interrupted outer call returns `undefined`.

| Method                       | Description                                                                  |
| ---------------------------- | ---------------------------------------------------------------------------- |
| open()                       | Request open                                                                 |
| close()                      | Request close                                                                |
| reset()                      | Reset scale, rotation and offset                                             |
| zoomTo(scale)                | Set finite scale within bounds                                               |
| zoomIn() / zoomOut()         | Change scale by scale-step                                                   |
| rotateLeft() / rotateRight() | Rotate by 90 degrees                                                         |
| toggleFullscreen()           | Toggle fullscreen; returns the browser Promise or undefined when unsupported |

### ImagePreview Events

| Event          | Description                                                   | Arguments                             |
| -------------- | ------------------------------------------------------------- | ------------------------------------- |
| update:open    | Preview state request                                         | open: boolean                         |
| open-change    | Preview state request                                         | open: boolean                         |
| open / opened  | Open transition start / end                                   | -                                     |
| close / closed | Close transition start / end                                  | -                                     |
| key-escape     | Escape notification                                           | -                                     |
| long-press     | Long press notification                                       | -                                     |
| prev / next    | Navigation requests                                           | -                                     |
| download       | Post-download notification for state sync and clean analytics | context: { url: string \| undefined } |

### ImagePreview Slots

| Slot       | Description                | Scope                                                                     |
| ---------- | -------------------------- | ------------------------------------------------------------------------- |
| image      | Replace the preview image  | { src, scale, rotate, translateX, translateY, moving, previewedImgProps } |
| actions    | Additional toolbar actions | -                                                                         |
| close-icon | Separate close button icon | -                                                                         |
| overlay    | Preview overlay content    | -                                                                         |
| extra      | Extra preview content      | -                                                                         |

When `images` is omitted or `undefined`, the group collects previewable child Images in DOM order; updating a child URL preserves its identity and position. An explicitly supplied array is the source, and `[]` means no images. Set it back to `undefined` to resume child collection. In array mode use the group `open` / `to` methods to select an image; child Images do not map themselves to array indices.

Public indices start at 0. The displayed index is clamped when data shrinks, and child reordering preserves the selected image identity. A controlled `modelValue` receives an update request when adjustment is needed; its owner can accept or reject it. No preview content is shown when the list is empty; the open state remains, so content may reappear when images return.

A previewable image exposes a named button action supporting Tab, Enter and Space. When preview closes, focus is restored to its opener when possible if focus is still in the preview or has fallen to the document body. The action is absent when preview is disabled or the image has failed. Explicit `alt=""` stays empty; a previewable decorative image still has a separately named preview action. When `alt` is omitted, `imgProps.alt`, `description`, then `loadDescription` supply the fallback.

When keyboard shortcuts are enabled, only the topmost preview handles arrow keys and Space. Inputs, editable regions and other interactive controls retain their own key behavior.

### ImagePreviewGroup Props

| Prop                  | Type                                                                                                                                 | Default                     | Description                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| open                  | boolean                                                                                                                              | `-`                         | Controlled preview state Supports `v-model:open`.                                                              |
| default-open          | boolean                                                                                                                              | false                       | Initial uncontrolled state                                                                                     |
| interaction           | 'auto' \| 'desktop' \| 'touch'                                                                                                       | auto                        | Interaction mode                                                                                               |
| popup-container       | string \| HTMLElement \| false                                                                                                       | body                        | Preview mount target                                                                                           |
| lock-scroll           | boolean                                                                                                                              | true                        | Lock background scrolling                                                                                      |
| closable              | boolean                                                                                                                              | true                        | Show separate close button                                                                                     |
| overlay-closable      | boolean                                                                                                                              | true                        | Allow backdrop to close                                                                                        |
| esc-to-close          | boolean                                                                                                                              | true                        | Allow Escape to close                                                                                          |
| image-prevent-default | boolean                                                                                                                              | false                       | Prevent image context menu                                                                                     |
| default-scale         | number                                                                                                                               | 1                           | Initial and reset scale                                                                                        |
| min-scale             | number                                                                                                                               | 0.5                         | Lower scale bound                                                                                              |
| max-scale             | number                                                                                                                               | 8                           | Upper scale bound                                                                                              |
| scale-step            | number                                                                                                                               | 0.5                         | Zoom increment                                                                                                 |
| wheel-zoom            | boolean                                                                                                                              | desktop                     | Enable wheel zoom; automatic when omitted                                                                      |
| keyboard              | boolean                                                                                                                              | desktop                     | Enable preview keyboard shortcuts                                                                              |
| draggable             | boolean                                                                                                                              | true                        | Enable pointer gestures                                                                                        |
| keep-drag-offset      | boolean                                                                                                                              | false                       | Keep offset when scale returns to 1 or less                                                                    |
| show-toolbar          | boolean                                                                                                                              | true                        | Show toolbar and its actions slot                                                                              |
| actions-layout        | ImagePreviewActionName[]                                                                                                             | desktop defaults / touch [] | Ordered toolbar actions                                                                                        |
| images                | string[]                                                                                                                             | -                           | Explicit images; undefined collects children, [] is empty                                                      |
| model-value           | number                                                                                                                               | `-`                         | Controlled image index, starting at 0 Supports `v-model`.                                                      |
| default-value         | number                                                                                                                               | 0                           | Initial image index, starting at 0                                                                             |
| loop                  | boolean                                                                                                                              | false                       | Wrap when navigating                                                                                           |
| resolve-url           | `(context: { src?: string; index: number; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | -                           | Resolve or single-retry presigned preview/download URLs by 0-based index; child `Image` handlers take priority |
| before-download       | `(context: { url: string \| undefined; index: number }) => boolean \| void \| Promise<boolean \| void>`                              | -                           | Async pre-download guard by 0-based index; child `Image` handlers take priority, `false`/reject cancels action |

### ImagePreviewGroup Events

| Event             | Description                                                   | Arguments                                            |
| ----------------- | ------------------------------------------------------------- | ---------------------------------------------------- |
| update:open       | Preview state request                                         | open: boolean                                        |
| open-change       | Preview state request                                         | open: boolean                                        |
| update:modelValue | Image index request                                           | index: number                                        |
| change            | Image index change request                                    | index: number, previousIndex: number                 |
| open / opened     | Open transition start / end                                   | -                                                    |
| close / closed    | Close transition start / end                                  | -                                                    |
| key-escape        | Escape notification                                           | -                                                    |
| long-press        | Long press notification                                       | index: number                                        |
| download          | Post-download notification for state sync and clean analytics | context: { url: string \| undefined; index: number } |

### ImagePreviewGroup Slots

| Slot       | Description                | Scope             |
| ---------- | -------------------------- | ----------------- |
| default    | Child images               | -                 |
| close-icon | Separate close button icon | -                 |
| indicator  | Image count display        | { index, length } |
| extra      | Extra preview content      | { url, index }    |
| actions    | Additional toolbar actions | { url, index }    |

### ImagePreviewAction Props (2.17.0)

| Parameter | Description      | Type      | Default |
| --------- | ---------------- | --------- | :-----: |
| name      | Name             | `string`  |   `-`   |
| disabled  | Whether disabled | `boolean` | `false` |

### ImagePreviewGroup Methods

| Method                       | Description                                                                  |
| ---------------------------- | ---------------------------------------------------------------------------- |
| open(index = 0)              | Request open at a 0-based image index                                        |
| close()                      | Request close                                                                |
| prev() / next()              | Navigate one image                                                           |
| to(index)                    | Navigate to a 0-based image index                                            |
| reset()                      | Reset current preview transforms                                             |
| zoomTo(scale)                | Set finite scale within bounds                                               |
| zoomIn() / zoomOut()         | Change scale by scale-step                                                   |
| rotateLeft() / rotateRight() | Rotate by 90 degrees                                                         |
| toggleFullscreen()           | Toggle fullscreen; returns the browser Promise or undefined when unsupported |

`Image.showPreview()` requests the current image preview. The `imagePreview`, `previewImage`, and `ImagePreviewFn` service accepts a URL, URL array, or options and returns `ImagePreviewExpose | undefined` (for example during SSR). Its handle offers the 12 Group operations; paging operations have no effect for a single image. The service also exposes `close()`, `setDefaultOptions()`, and `resetDefaultOptions()`. A call such as `imagePreview({ closable: true })` uses the images configured by `setDefaultOptions()`. A nonempty `images` list or a `src` URL on the call overrides those images. When both are supplied, the list takes precedence. Native `lazy` is browser-scheduled and does not promise automatic retries.

Scale parameters must be finite and positive; invalid min/max/default/step values fall back to 0.5/8/1/0.5. If max is below min it resolves to min. Initial and reset scales are clamped, changes to bounds clamp the current value, and `zoomTo` ignores nonfinite input. `close` in `actionsLayout` is a toolbar action, independent of the separate button controlled by `closable`.

### Image Methods

| Method        | Description                                      |
| ------------- | ------------------------------------------------ |
| showPreview() | Request the current image preview when available |

### ImagePreviewAction Slots

| Slot    | Description           | Scope |
| ------- | --------------------- | ----- |
| default | Action button content | -     |

## Types

```ts
import {
  Image,
  ImagePreview,
  ImagePreviewAction,
  ImagePreviewGroup,
  type ImageInstance,
  type ImagePreviewActionInstance,
  type ImagePreviewGroupInstance,
  type ImagePreviewGroupProps,
  type ImagePreviewInstance,
  type ImagePreviewOptions,
  type ImagePreviewProps,
  type ImageProps,
} from '@cedar-design/ui-vue'
```

```ts
import type { ImageInstance } from '@cedar-design/ui-vue'
import { imagePreview } from '@cedar-design/ui-vue'
```

## FAQ

### `image-preview` prop notes

1. Set `keyboard` to `true` to enable preview shortcuts independently of `actions-layout`. Escape is controlled by `esc-to-close`.

- `esc`: close the preview
- `left`: previous image
- `right`: next image
- `up`: zoom in
- `down`: zoom out
- `space`: restore original size

2. `defaultScale` sets the initial zoom ratio. For example, 1.5 initially displays the image at 1.5 times its original size.

3. `scaleStep` sets the zoom increment for wheel, double-click and toolbar actions.

### Image-preview group indexing

`modelValue/defaultValue` start at `0` (`0` is the first image). `open(index = 0)` and `to(index)` use the same index; invalid/noninteger values are ignored. `prev()/next()` retain this indexing at loop boundaries. Model events are `update:modelValue(index)`; navigation emits `change(index, previousIndex)`, while external assignments do not. Long press emits `long-press(index)`; the indicator slot receives `{ index, length }`, while the default indicator displays `index + 1 / length`.

Root `class` and `style` merge with the Image wrapper. Use `img-props.class/style` to `style` the inner image. Preview `open-change` is a Vue notification event: each state transition emits once, `.once` uses Vue event semantics, and returned Promises do not control loading. The typed `onOpenChange` listener uses this same event path.

### Dynamic presigned URLs and download guard loop

For private object storage (OSS / S3 / MinIO expiring presigned URLs) and custom authenticated downloads, `Image`, `ImagePreview`, `ImagePreviewGroup`, and `previewImage` share a closed-loop contract separating URL resolution, async action guards, and post-action analytics notifications:

1. **Pure string fields + on-demand `resolve-url`**: `src` and `preview-src` always remain pure strings (`string | undefined`). When `resolve-url` is supplied:
   - **With an initial short-lived URL**: the initial URL renders immediately with zero extra requests, and automatically runs a **single** `resolveUrl({ src, action: 'thumbnail' | 'preview' })` refresh only if loading fails (e.g. HTTP 403 expiration) before falling back to `fallback-src` or error state.
   - **Without an initial URL (key-only model)**: calls `resolveUrl({ src: undefined, action: 'thumbnail' })` on mount (or upon entering the viewport when `lazy` is enabled).
   - **Preview open, session reuse & download**: opening preview resolves `action: 'preview'` and automatically reuses the resolved URL across repeated close/reopen cycles while the source remains unchanged (hitting the browser image cache with zero redundant requests), retrying `resolveUrl` once only if the preview `<img>` later fails (e.g. 403 expiration); clicking the toolbar download button resolves `action: 'download'` in real time. In child-collection mode, `ImagePreviewGroup` prefers each child `Image`'s own `resolve-url` / `before-download` before falling back to group props; `previewImage` consistently passes a 0-based `index` (`0` for single-image calls).
2. **Async `before-download` guard vs. post-action `download` notification**:
   - `before-download` receives the resolved `{ url }` (`{ url, index }` on `ImagePreviewGroup` and `previewImage`) and may return `boolean | void | Promise<boolean | void>`. While a Promise is pending, the download action automatically locks against duplicate clicks; returning `false` or rejecting cancels the built-in `<a download>` and **suppresses** the `download` event (ideal for custom `fetch` Blob or JSBridge download takeovers).
   - `download` fires strictly after the guard allows the download as a pure notification event whose return value is ignored, dedicated to state sync and clean analytics.
   - **Cross-origin `<a download>` pitfall note**: Browsers ignore the `download` attribute on cross-origin URLs unless the image server responds with `Content-Disposition: attachment`, falling back to opening the URL in a new tab (built-in programmatic downloads set `target="_blank"` and `rel="noopener noreferrer"` so the current page is never navigated away). When the storage server omits `Content-Disposition: attachment`, fetch a `Blob` inside `before-download`, save via a temporary Object URL, and return `false`.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                             | Default / condition                                                     | Affected styles                          |
| ---------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------- |
| `--c-image-border-radius`                            | `var(--c-sys-radius-sm)`                                                | `border-radius`                          |
| `--c-image-description-footer-inner-text-color`      | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-description-footer-outer-text-color`      | `var(--c-color-neutral-6)`                                              | `color`                                  |
| `--c-image-error-background-color`                   | `var(--c-color-neutral-1)`                                              | `background-color`                       |
| `--c-image-error-text-color`                         | `var(--c-color-neutral-4)`                                              | `color`                                  |
| `--c-image-font-size-description`                    | `var(--c-sys-font-size-md)`                                             | `font-size`                              |
| `--c-image-font-size-error-icon`                     | `60px`                                                                  | `height`, `width`                        |
| `--c-image-font-size-error-text`                     | `var(--c-sys-font-size-xs)`                                             | `font-size`                              |
| `--c-image-font-size-loader-spin`                    | `32px`                                                                  | `font-size`                              |
| `--c-image-font-size-loader-spin-text`               | `var(--c-font-size-title-1)`                                            | `font-size`                              |
| `--c-image-font-size-title`                          | `var(--c-font-size-title-1)`                                            | `font-size`                              |
| `--c-image-font-weight-title`                        | `var(--c-sys-font-weight-medium)`                                       | `font-weight`                            |
| `--c-image-footer-inner-background-color`            | `linear-gradient(360deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 100%)` | `background`                             |
| `--c-image-footer-inner-text-color`                  | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-footer-outer-text-color`                  | `var(--c-color-neutral-8)`                                              | `color`                                  |
| `--c-image-line-height-error-text`                   | `1.6667`                                                                | `line-height`                            |
| `--c-image-loader-background-color`                  | `var(--c-color-neutral-1)`                                              | `background-color`                       |
| `--c-image-loader-spin-text-color`                   | `var(--c-sys-color-content-brand)`                                      | `color`                                  |
| `--c-image-loader-spin-text-text-color`              | `var(--c-color-neutral-6)`                                              | `color`                                  |
| `--c-image-padding-footer-inner-horizontal`          | `16px`                                                                  | `padding`                                |
| `--c-image-padding-footer-inner-vertical`            | `9px`                                                                   | `padding`                                |
| `--c-image-preview-arrow-background-color`           | `rgba(255, 255, 255, 0.3)`                                              | `background-color`                       |
| `--c-image-preview-arrow-background-color-disabled`  | `rgba(255, 255, 255, 0.2)`                                              | `background-color`                       |
| `--c-image-preview-arrow-background-color-hover`     | `rgba(255, 255, 255, 0.5)`                                              | `background-color`                       |
| `--c-image-preview-arrow-font-size`                  | `var(--c-size-4)`                                                       | `font-size`                              |
| `--c-image-preview-arrow-icon-color`                 | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-preview-arrow-icon-color-disabled`        | `rgba(255, 255, 255, 0.3)`                                              | `color`                                  |
| `--c-image-preview-arrow-position`                   | `var(--c-sys-space-7)`                                                  | `inset-inline-end`, `inset-inline-start` |
| `--c-image-preview-arrow-size`                       | `var(--c-size-8)`                                                       | `height`, `width`                        |
| `--c-image-preview-border-radius-action`             | `var(--c-sys-radius-sm)`                                                | `border-radius`                          |
| `--c-image-preview-border-radius-loading`            | `var(--c-sys-radius-md)`                                                | `border-radius`                          |
| `--c-image-preview-border-radius-toolbar`            | `var(--c-sys-radius-md)`                                                | `border-radius`                          |
| `--c-image-preview-action-background-color`          | `transparent`                                                           | `background-color`                       |
| `--c-image-preview-action-background-color-disabled` | `transparent`                                                           | `background-color`                       |
| `--c-image-preview-color-action-disabled-text`       | `var(--c-sys-color-content-decorative)`                                 | `color`                                  |
| `--c-image-preview-action-background-color-hover`    | `var(--c-color-neutral-2)`                                              | `background-color`                       |
| `--c-image-preview-color-action-hover-text`          | `var(--c-sys-color-content-brand)`                                      | `color`                                  |
| `--c-image-preview-color-action-text`                | `var(--c-color-neutral-8)`                                              | `color`                                  |
| `--c-image-preview-close-button-background-color`    | `rgba(0, 0, 0, 0.5)`                                                    | `background`                             |
| `--c-image-preview-close-button-text-color`          | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-preview-loading-background-color`         | `#232324`                                                               | `background-color`                       |
| `--c-image-preview-color-loading-text`               | `var(--c-sys-color-content-brand)`                                      | `color`                                  |
| `--c-image-preview-color-scale-value-text`           | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-preview-toolbar-background-color`         | `var(--c-sys-color-surface-default)`                                    | `background-color`                       |
| `--c-image-preview-font-size-action`                 | `14px`                                                                  | `font-size`                              |
| `--c-image-preview-font-size-loading`                | `18px`                                                                  | `font-size`                              |
| `--c-image-preview-margin-action-right`              | `var(--c-spacing-none)`                                                 | `margin-inline-end`                      |
| `--c-image-preview-overlay-background-color`         | `var(--c-color-overlay-bg)`                                             | `background-color`                       |
| `--c-image-preview-padding-action-content`           | `13px`                                                                  | `padding`                                |
| `--c-image-preview-close-button-right`               | `36px`                                                                  | `inset-inline-end`                       |
| `--c-image-preview-close-button-top`                 | `36px`                                                                  | `top`                                    |
| `--c-image-preview-position-toolbar-bottom`          | `46px`                                                                  | `bottom`                                 |
| `--c-image-preview-close-button-width`               | `32px`                                                                  | `height`, `line-height`, `width`         |
| `--c-image-preview-size-close-icon`                  | `14px`                                                                  | `font-size`                              |
| `--c-image-preview-size-loading-height`              | `48px`                                                                  | `height`                                 |
| `--c-image-preview-size-loading-width`               | `48px`                                                                  | `width`                                  |
| `--c-image-preview-spacing-loading-padding`          | `var(--c-spacing-5)`                                                    | `padding`                                |
| `--c-image-preview-spacing-toolbar-horizontal`       | `var(--c-sys-space-6)`                                                  | `padding`                                |
| `--c-image-preview-spacing-toolbar-vertical`         | `var(--c-sys-space-2)`                                                  | `padding`                                |
| `--c-image-spacing-actions-left`                     | `var(--c-sys-space-5)`                                                  | `padding-inline-start`                   |
| `--c-image-spacing-error-padding`                    | `var(--c-sys-space-6)`                                                  | `padding`                                |
| `--c-image-spacing-footer-top`                       | `var(--c-sys-space-2)`                                                  | `margin-top`                             |
| `--c-image-title-text-color-footer-inner`            | `var(--c-color-white)`                                                  | `color`                                  |
| `--c-image-title-text-color-footer-outer`            | `var(--c-sys-color-content-primary)`                                    | `color`                                  |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-image-border-radius: var(--c-sys-radius-sm);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Custom styling

`--c-image-preview-arrow-font-size` controls preview-group arrows. Use preview-color-action-* and preview-padding-action-content for the toolbar, and footer variables for the bottom bar. Error/loading layers fill the image without an extra 100px minimum height. Zoom/track transitions use system motion and stop under reduced motion.
