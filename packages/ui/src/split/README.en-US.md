---
lang: en-US
permalink: /en/components/split/
---

# Split

Divide an area into two resizable panels.

## Basic examples

### Basic usage

Drag the handle to resize the navigation panel. It starts at half the width, with an 80px minimum. In horizontal RTL layouts it sits on the right. Tab to the handle and use the arrow keys for 10px steps, Shift for 50px steps, or Home and End to reach either limit.

<demo src="./__demos__/basic.en-US.vue"></demo>

## Layout and arrangement

### Nested

- `orientation`: Direction of division

<demo src="./__demos__/nested.en-US.vue"></demo>

## API

### Split Props

| Parameter          | Description                                                                                                                                                    | Type                         |    Default     |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | :------------: |
| aria-label         | Accessible handle name, for example “Resize navigation panel”. Blank values use the current locale.                                                            | `string`                     | Current locale |
| component          | The html tag of the split box                                                                                                                                  | `string`                     |    `'div'`     |
| orientation        | Arrangement axis of the two panels: horizontal by default means left/right panels, whose divider handle is vertical                                            | `'horizontal' \| 'vertical'` | `'horizontal'` |
| size **(v-model)** | First panel size. Unitless values from 0 to 1 are fractions (0.5 equals 50%); larger values are pixels. Explicit px and % strings are accepted, including 1px. | `number\|string`             |      `-`       |
| default-size       | Initial first-panel size, in the same units as size.                                                                                                           | `number\|string`             |     `0.5`      |
| min                | Minimum first-panel size, in the same units as size. Takes precedence over max within the container.                                                           | `number\|string`             |      `-`       |
| max                | Maximum first-panel size, in the same units as size.                                                                                                           | `number\|string`             |      `-`       |
| disabled           | Hide the handle and retain both panels and their contents.                                                                                                     | `boolean`                    |    `false`     |

### Split Events

| Event       | Description                                                                            | Arguments              |
| ----------- | -------------------------------------------------------------------------------------- | ---------------------- |
| update:size | Drag, keyboard or legal-bound normalization request for v-model:size                   | `size: number\|string` |
| move-start  | Start notification for an accepted drag; not emitted without measurable container size | `event: MouseEvent`    |
| moving      | Notification of an active drag movement                                                | `event: MouseEvent`    |
| move-end    | Fires once on release or cancellation. The adjusted size is retained.                  | `event: MouseEvent`    |

Pointer drags may supply a PointerEvent, which extends MouseEvent. Without a native terminal event, the end payload is the press event. Keyboard input emits only update:size. Ordinary events do not collect or await listener Promises.

### Split Slots

| Slot                |                                       Description                                        | Prop |
| ------------------- | :--------------------------------------------------------------------------------------: | ---- |
| first               |                                   First panel content                                    | -    |
| resize-trigger      | Custom handle content retains the separator role, accessible name and keyboard controls. | -    |
| resize-trigger-icon |                                    Resize-handle icon                                    | -    |
| second              |                                   Second panel content                                   | -    |

## Types

```ts
import { Split, type SplitInstance, type SplitProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                              | Default / condition                  | Affected styles       |
| ------------------------------------- | ------------------------------------ | --------------------- |
| `--c-split-trigger-background-color`  | `var(--c-color-neutral-3)`           | `background-color`    |
| `--c-split-trigger-icon-font-size`    | `12px`                               | `font-size`, `margin` |
| `--c-split-trigger-icon-color`        | `var(--c-sys-color-content-primary)` | `color`               |
| `--c-split-trigger-icon-wrapper-size` | `6px`                                | `height`, `width`     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-split-trigger-icon-font-size: 12px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
