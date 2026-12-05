---
lang: en-US
permalink: /en/components/space/
---

# Space

Add spacing between adjacent items in a row or column.

## Basic examples

### Basic usage

<demo src="./__demos__/basic.en-US.vue"></demo>

## Appearance and states

### Size

The default row × column gaps in pixels are xs 4×4, sm 8×6, md 12×8, lg 16×12 and xl 24×16.

Use `:size="12"` for equal spacing, or `:size="[8, 24]"` for an 8px row gap and a 24px column gap. Switching direction keeps those gaps on the same axes.

<demo src="./__demos__/size.en-US.vue"></demo>

## Layout and arrangement

### Vertical

- `direction`: Controls the content direction.

<demo src="./__demos__/vertical.en-US.vue"></demo>

### Align

- `direction`: Controls the content direction.
- `align`: Controls alignment on the cross axis.

<demo src="./__demos__/align.en-US.vue"></demo>

### Wrap

<demo src="./__demos__/wrap.en-US.vue"></demo>

### Split

- `size`: Controls the component size.

<demo src="./__demos__/split.en-US.vue"></demo>

### Layout Lab

Inherits the nearest native `dir`. `direction="row"` follows reading order; `column` remains top to bottom. justify/align flex-start and flex-end follow their respective flex axes. `size=[rowGap,columnGap]` always describes row and `column` gaps without swapping in RTL. Wrapping and split slots follow content order. Direction changes do not reverse data or recreate children with stable keys.

- `direction`: Controls the content direction.
- `size`: Controls the component size.

<demo src="./__demos__/layout-lab.en-US.vue"></demo>

## Interaction and control

### Interactive Layout

- `size`: Controls the component size.
- `direction`: Controls the content direction.

<demo src="./__demos__/interactive-layout.en-US.vue"></demo>

## Separators and wrapping

### Split wrapping and content state

Change wrapping, direction and order after typing a draft. A separator stays with its preceding item and may appear at a line end.

<demo src="./__demos__/split-wrapping.en-US.vue"></demo>

## API

### Space Props

| Prop      | Description                                                                                                                                                        | Type                                                       | Default      |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- | ------------ |
| direction | Lay items out in a row or column                                                                                                                                   | _string_                                                   | `row`        |
| justify   | Main axis arrangement, Can be set to `flex-start` `flex-end` `center` `space-around` `space-between` `space-evenly`                                                | _string_                                                   | `flex-start` |
| align     | Cross-axis alignment: `flex-start`, `flex-end`, `center`, `stretch` or `baseline`. When omitted, inferred from `direction`: `row` → `center`, `column` → `stretch` | _string_                                                   | `-`          |
| size      | Preset, length or `[rowGap, columnGap]`. Numbers are pixels. Each array entry is a length.                                                                         | _string \| number \| [string \| number, string \| number]_ | `md`         |
| wrap      | Wrap items when space runs out                                                                                                                                     | _boolean_                                                  | `false`      |
| block     | Fill the available width. Set to false for inline layout.                                                                                                          | _boolean_                                                  | `true`       |

### Space Slots

| Slot      | Description      | Prop |
| --------- | ---------------- | ---- |
| `default` | Content of space | `-`  |
| `split`   | Range separator  | `-`  |

## Types

```ts
import { Space, type SpaceInstance, type SpaceProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                       | Default / condition    | Affected styles   |
| ------------------------------ | ---------------------- | ----------------- |
| `--c-space-size-lg-column-gap` | `var(--c-sys-space-5)` | Component styling |
| `--c-space-size-lg-row-gap`    | `var(--c-sys-space-6)` | Component styling |
| `--c-space-size-md-column-gap` | `var(--c-sys-space-4)` | Component styling |
| `--c-space-size-md-row-gap`    | `var(--c-sys-space-5)` | Component styling |
| `--c-space-size-sm-column-gap` | `var(--c-sys-space-3)` | Component styling |
| `--c-space-size-sm-row-gap`    | `var(--c-sys-space-4)` | Component styling |
| `--c-space-size-xl-column-gap` | `var(--c-sys-space-6)` | Component styling |
| `--c-space-size-xl-row-gap`    | `var(--c-sys-space-8)` | Component styling |
| `--c-space-size-xs-column-gap` | `var(--c-sys-space-2)` | Component styling |
| `--c-space-size-xs-row-gap`    | `var(--c-sys-space-2)` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-space-size-lg-column-gap: var(--c-sys-space-5);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
