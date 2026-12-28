---
lang: en-US
permalink: /en/components/timeline/
---

# Timeline

Present events in chronological order.

## Basic examples

### Basic usage

- `reverse`: Whether reverse order

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Type

Preview configuration: `label="2017-03-10"`, `lineType="dashed"`, `type="secondary"`, `label="2018-05-12"`.

<demo src="./__demos__/type.vue"></demo>

## Layout and arrangement

### Timeline direction and labels

Compare orientation, sequence and label placement independently of pending states and custom nodes.

<demo src="./__demos__/layout-comparison.en-US.vue"></demo>

## Content and presentation

### Pending

Preview configuration: `align="center"`, `orientation="horizontal"`, `:checked="!!pendingProps.reverse"`, `:checked="!!pendingProps.pending"`.

<demo src="./__demos__/pending.vue"></demo>

### Mode

- `mode`: The display mode of Timeline

<demo src="./__demos__/mode.vue"></demo>

## Customization and slots

### Icon

Preview configuration: `label="2017-03-10"`, `dotColor="#00B42A"`, `label="2018-05-22"`, `label="2020-06-22"`.

<demo src="./__demos__/icon.vue"></demo>

### Dot

Preview configuration: `label="2020-04-12"`, `dotColor="#00B42A"`, `label="2020-05-17"`, `label="2020-06-22"`.

<demo src="./__demos__/dot.vue"></demo>

### Custom

<demo src="./__demos__/custom.vue"></demo>

## API

### Timeline Props

| Parameter      | Description                                                                                  | Type                                                    |   Default    |
| -------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------- | :----------: |
| reverse        | Whether reverse order                                                                        | `boolean`                                               |   `false`    |
| orientation    | Horizontal/vertical axis of the timeline line, default vertical; constrains valid item sides | `'horizontal' \| 'vertical'`                            | `'vertical'` |
| mode           | The display mode of Timeline                                                                 | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` |   `'left'`   |
| pending        | Append a pending item; true has no text, and a string is displayed as its content.           | `boolean\|string`                                       |     `-`      |
| label-position | Position of label text                                                                       | `'relative' \| 'same'`                                  |   `'same'`   |

### Timeline Slots

| Slot    |                                              Description                                               | Prop |
| ------- | :----------------------------------------------------------------------------------------------------: | ---- |
| default |                                             Timeline items                                             | -    |
| dot     |                                           Pending item icon                                            | -    |
| pending | Pending item content; adding this slot appends an item and takes precedence over the pending prop text | -    |

### TimelineItem Props

| Parameter         | Description                                                                                                                                                  | Type                                                                       |  Default  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- | :-------: |
| dot-color         | Node color                                                                                                                                                   | `string`                                                                   |    `-`    |
| dot-type          | Node type: outlined/filled circle                                                                                                                            | `'hollow' \| 'solid'`                                                      | `'solid'` |
| line-type         | Timeline line style: solid/dashed/dotted                                                                                                                     | `'solid' \| 'dashed' \| 'dotted'`                                          | `'solid'` |
| line-color        | Timeline color                                                                                                                                               | `string`                                                                   |    `-`    |
| label             | Label text                                                                                                                                                   | `string`                                                                   |    `-`    |
| content-placement | Current per-item side relative to the timeline in alternate mode: left/right for vertical and top/bottom for horizontal. Constrained by mode and orientation | `TimelineItemContentPlacement`<br>`'left' \| 'right' \| 'bottom' \| 'top'` |    `-`    |

Use `content-placement` for the physical side of the content: top/bottom in horizontal layouts and left/right in vertical layouts. `mode` controls the arrangement.

### TimelineItem Slots

| Slot    | Description  | Prop | Version |
| ------- | :----------: | ---- | :------ |
| default | Item content | -    |         |
| dot     | Custom node  | -    |         |
| label   | Custom label | -    | 2.50.0  |

## Types

```ts
import {
  Timeline,
  TimelineItem,
  type TimelineInstance,
  type TimelineItemInstance,
  type TimelineItemProps,
  type TimelineProps,
} from '@cedar-design/ui-vue'
```

## Reading direction and keyboard interaction

Timeline inherits its container's reading direction. Horizontal nodes and connectors follow LTR/RTL. `reverse` independently controls visual reversal; direction changes do not mutate node data or automatically change `reverse`.

Explicit vertical `mode="left"` / `mode="right"` and item physical sides retain their meaning; `alternate` continues alternating. Labels and custom content inherit text direction normally.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                         | Default / condition                   | Affected styles                                                                                                                                                 |
| ------------------------------------------------ | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-timeline-alternate-horizontal-min-height`   | `var(--c-size-50)`                    | `min-height`                                                                                                                                                    |
| `--c-timeline-content-text-color`                | `var(--c-sys-color-content-primary)`  | `color`                                                                                                                                                         |
| `--c-timeline-dot-background-color`              | `var(--c-primary-6)`                  | `background-color`, `border`, `color`                                                                                                                           |
| `--c-timeline-dot-background-color-hollow`       | `var(--c-sys-color-surface-default)`  | `background-color`                                                                                                                                              |
| `--c-timeline-dot-border-radius`                 | `50%`                                 | `border-radius`                                                                                                                                                 |
| `--c-timeline-dot-border-width-hollow`           | `var(--c-border-width-2)`             | `border`                                                                                                                                                        |
| `--c-timeline-dot-width`                         | `var(--c-sys-space-3)`                | `bottom`, `height`, `inset-inline-start`, `left`, `margin-left`, `margin-top`, `padding-bottom`, `padding-left`, `padding-right`, `padding-top`, `top`, `width` |
| `--c-timeline-content-font-size`                 | `var(--c-sys-font-size-md)`           | `bottom`, `font-size`, `height`, `line-height`, `top`                                                                                                           |
| `--c-timeline-label-font-size`                   | `var(--c-sys-font-size-xs)`           | `font-size`                                                                                                                                                     |
| `--c-timeline-horizontal-dot-content-height`     | `var(--c-sys-space-3)`                | `height`, `line-height`                                                                                                                                         |
| `--c-timeline-horizontal-margin-content-spacing` | `var(--c-sys-space-6)`                | `margin-bottom`, `margin-top`, `padding-bottom`, `padding-top`                                                                                                  |
| `--c-timeline-horizontal-margin-line-left`       | `var(--c-sys-space-3)`                | `inset-inline-start`                                                                                                                                            |
| `--c-timeline-horizontal-margin-line-right`      | `var(--c-sys-space-2)`                | `inset-inline-end`                                                                                                                                              |
| `--c-timeline-item-min-height`                   | `78px`                                | `min-height`                                                                                                                                                    |
| `--c-timeline-label-relative-horizontal-margin`  | `var(--c-size-13)`                    | `margin-bottom`, `margin-top`                                                                                                                                   |
| `--c-timeline-label-relative-margin`             | `var(--c-size-25)`                    | `margin-left`, `margin-right`                                                                                                                                   |
| `--c-timeline-label-relative-max-width`          | `var(--c-size-25)`                    | `max-width`                                                                                                                                                     |
| `--c-timeline-label-text-color`                  | `var(--c-sys-color-content-tertiary)` | `color`                                                                                                                                                         |
| `--c-timeline-line-background-color`             | `var(--c-color-neutral-3)`            | `border-color`                                                                                                                                                  |
| `--c-timeline-size-line-width`                   | `var(--c-sys-border-width)`           | `border-left-width`, `border-top-width`, `height`, `width`                                                                                                      |
| `--c-timeline-vertical-margin-content-bottom`    | `var(--c-sys-space-2)`                | `margin-bottom`                                                                                                                                                 |
| `--c-timeline-vertical-margin-content-left`      | `var(--c-sys-space-6)`                | `margin-left`, `margin-right`, `padding-left`, `padding-right`                                                                                                  |
| `--c-timeline-vertical-margin-line-bottom`       | `var(--c-sys-space-2)`                | `bottom`                                                                                                                                                        |
| `--c-timeline-vertical-margin-line-top`          | `var(--c-sys-space-2)`                | `top`                                                                                                                                                           |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-timeline-content-text-color: var(--c-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
