---
lang: en-US
permalink: /en/components/resize-box/
---

# Resize Box

Resize a container by moving its edge handles.

## Basic examples

### Basic usage

- `directions`: Can be stretched side, there are up, down, left and right can be used

<demo src="./__demos__/basic.vue"></demo>

## Layout and arrangement

### Layout

Preview configuration: `:resize-directions="['right']"`.

<demo src="./__demos__/layout.vue"></demo>

## Interaction and control

### Controlled

Bound dimensions follow CSS box-sizing. Border-box includes borders and padding, while content-box measures only the content.

- `directions`: Can be stretched side, there are up, down, left and right can be used
- `width`: Width
- `height`: Height

<demo src="./__demos__/controlled.vue"></demo>

### Custom Triggers

Focusable handles expose a spinbutton for finite nonnegative pixel dimensions without a fixed upper bound. aria-valuemin is 0; no fictitious aria-valuemax is supplied. Names and pixel value text follow Locale/ConfigProvider. Mouse and touch pointers retain physical-edge resizing.

Focus the handle and press Up or Down for 10px steps, Shift or Page Up/Down for 50px, or Home to shrink to zero. Left and right handles also accept the horizontal arrows.

- `directions`: Can be stretched side, there are up, down, left and right can be used

<demo src="./__demos__/custom-triggers.vue"></demo>

## API

### ResizeBox Props

| Prop                 | Description                                                                                                            | Type                                                                                   | Default     |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------- |
| width **(v-model)**  | CSS width under the current box model; finite nonnegative pixels                                                       | `number`                                                                               | `undefined` |
| height **(v-model)** | CSS height under the current box model; finite nonnegative pixels                                                      | `number`                                                                               | `undefined` |
| component            | Root HTML tag; supply a valid tag name                                                                                 | `string`                                                                               | `'div'`     |
| directions           | Physical edges on which to show handles. Left and right keep their positions in RTL. An empty array hides all handles. | `ResizeBoxDirection[]`<br>`ResizeBoxDirection: 'left' \| 'right' \| 'bottom' \| 'top'` | `['right']` |

### ResizeBox Events

| Event         | Description                                                                                                       | Arguments                                                      |
| ------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| update:width  | Width update request; controlled mode waits for parent writeback                                                  | width: `number`                                                |
| update:height | Height update request; controlled mode waits for parent writeback                                                 | height: `number`                                               |
| moving-start  | Emitted when dragging starts                                                                                      | ev: `MouseEvent`                                               |
| moving        | Emitted during dragging                                                                                           | size: `{ width: number; height: number; }`<br>ev: `MouseEvent` |
| moving-end    | Fires once when a drag ends or is cancelled, retaining the new size. Keyboard adjustments only emit size updates. | ev: `MouseEvent`                                               |

### ResizeBox Slots

| Slot                |          Description           | Prop                                                |
| ------------------- | :----------------------------: | --------------------------------------------------- |
| default             | Unscoped resizable-box content | -                                                   |
| resize-trigger      |     Resize-handle content      | direction: `'left' \| 'right' \| 'top' \| 'bottom'` |
| resize-trigger-icon |       Resize-handle icon       | direction: `'left' \| 'right' \| 'top' \| 'bottom'` |

## Types

```ts
import { ResizeBox, type ResizeBoxInstance, type ResizeBoxProps } from '@cedar-design/ui-vue'
```

```ts
import type { ResizeBoxDirection, ResizeBoxProps } from '@cedar-design/ui-vue'

const edge: ResizeBoxDirection = 'right'
const props: ResizeBoxProps = { width: 200, directions: [edge], 'onUpdate:width': (width) => console.log(width) }
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                  | Default / condition                  | Affected styles       |
| ----------------------------------------- | ------------------------------------ | --------------------- |
| `--c-resize-box-trigger-background-color` | `var(--c-color-neutral-3)`           | `background-color`    |
| `--c-resize-box-trigger-icon-font-size`   | `12px`                               | `font-size`, `margin` |
| `--c-resize-box-trigger-icon-color`       | `var(--c-sys-color-content-primary)` | `color`               |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-resize-box-trigger-background-color: var(--c-color-neutral-3);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
