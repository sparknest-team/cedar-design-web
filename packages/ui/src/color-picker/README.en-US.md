---
lang: en-US
permalink: /en/components/color-picker/
---

# Color Picker

FormItem errors describe the inline panel or built-in trigger while preserving any existing `aria-describedby`. A custom trigger can bind the default slot’s `describedBy` value to its interactive element’s `aria-describedby`. Put the label’s `for` target ID on the interactive element itself. In custom-trigger mode, a ColorPicker `id` belongs to the popup; if supplied, use a different value to avoid duplicate IDs when it opens.

```vue
<ColorPicker :hide-trigger="false">
  <template #default="{ describedBy }">
    <button type="button" :aria-describedby="describedBy">Choose color</button>
  </template>
</ColorPicker>
```

During server rendering, the custom trigger slot does not yet support `v-for` and `v-memo` on the same node. Remove that node’s `v-memo` when SSR is required.

When a FormItem label has no explicit `for`, the inline panel is named as a group by that label, while the built-in trigger combines it with its localized action. A supplied `id` belongs to the built-in button; its name also combines the label and action when the label’s `for` matches that ID. Explicit `aria-label` or `aria-labelledby` takes precedence. Give each field an explicit name when a FormItem contains multiple fields.

## Basic examples

### Basic usage

- `default-value`: Default value (uncontrolled state)

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

### Disabled

- `default-value`: Default value (uncontrolled state)
- `disabled`: disabled
- `hide-trigger`: There is no trigger element, only the color panel is displayed
- `show-text`: Show color value

<demo src="./__demos__/disabled.vue"></demo>

## Content and presentation

### Colors

- `default-value`: Default value (uncontrolled state)
- `history-colors`: Color array of historical colors
- `show-history`: Show history colors

History and presets accept HEX, HEX with alpha, RGB and RGBA. Selecting one updates both color and opacity; invalid entries leave the current color unchanged. Percentage RGB channels are converted and clamped to their valid ranges.

Use parenthesized RGB / RGBA functions with comma- or space-separated channels. Incomplete input and extra text are invalid. An invalid initial model falls back to opaque red.

`default-value` initializes the picker once. The parent owns a controlled `model-value`: selection proposes an update, and a rejected proposal restores the controlled color. External model synchronization does not emit `change`.

- `show-preset`: Show preset colors

<demo src="./__demos__/colors.vue"></demo>

## Data and options

### Format

- `default-value`: Default value (uncontrolled state)
- `format`: Color value format
- `show-text`: Show color value
- `hide-trigger`: There is no trigger element, only the color panel is displayed

<demo src="./__demos__/format.vue"></demo>

When disabled, the palette and sliders leave the Tab order, and the inputs and format selector cannot be operated. Hue and opacity sliders support arrow keys and Home / End; color channels have localized accessible names.

`format` controls the output color format and initializes the panel's input mode. The panel selector changes the input mode independently. Later `format` changes affect output without resetting that mode or emitting change by themselves.

## API

### ColorPicker Props

| Parameter                 | Description                                                                                   | Type                                   | Default     |
| ------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------- | ----------- |
| model-value **(v-model)** | Bound value                                                                                   | `string`                               | `-`         |
| default-value             | Default                                                                                       | `string`                               | `-`         |
| format                    | Color value format                                                                            | `'hex' \| 'rgb'`                       | `-`         |
| size                      | Size; inherits FormItem / Form when omitted                                                   | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'`      |
| variant                   | Trigger visual variant; inherits InputGroup when omitted                                      | `'filled' \| 'outline' \| 'standard'`  | `'outline'` |
| show-text                 | Show color value                                                                              | `boolean`                              | `false`     |
| show-history              | Show history colors                                                                           | `boolean`                              | `false`     |
| show-preset               | Show preset colors                                                                            | `boolean`                              | `false`     |
| disabled                  | Disable interaction                                                                           | `boolean`                              | `false`     |
| status                    | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`                       | undefined   |
| disabled-alpha            | Disable alpha                                                                                 | `boolean`                              | `false`     |
| hide-trigger              | Panel only, without a trigger                                                                 | `boolean`                              | `true`      |
| history-colors            | History colors                                                                                | `string[]`                             | `-`         |
| preset-colors             | Preset colors                                                                                 | `string[]`                             | `-`         |

### Forwarded configuration precedence

Nested triggerProps fields such as disabled can override the corresponding popup settings supplied by ColorPicker. To disable the entire component, check both top-level props and nested configuration.

Drag listeners belong to the control's own view. KeepAlive deactivation or unmount ends the current gesture and releases listeners. Reactivation requires a new gesture; callbacks from the old gesture cannot change values.

## Types

```ts
import { ColorPicker, type ColorPickerInstance, type ColorPickerProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                              | Default / condition                                                                                      | Affected styles                                                    |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `--c-color-picker-control-bar-alpha-margin-top`       | `var(--c-sys-space-8)`                                                                                   | `margin-top`                                                       |
| `--c-color-picker-control-bar-border-radius`          | `10px`                                                                                                   | `border-radius`                                                    |
| `--c-color-picker-control-bar-handle-inner-offset`    | `var(--c-sys-space-4)`                                                                                   | `height`, `width`                                                  |
| `--c-color-picker-control-bar-handle-size`            | `var(--c-size-4)`                                                                                        | `height`, `width`                                                  |
| `--c-color-picker-control-bar-height`                 | `14px`                                                                                                   | `height`                                                           |
| `--c-color-picker-control-bar-width`                  | `182px`                                                                                                  | `width`                                                            |
| `--c-color-picker-error-color`                        | `var(--c-sys-color-status-danger)`                                                                       | Component styling                                                  |
| `--c-color-picker-input-background-color`             | `var(--c-sys-color-fill-subtle)`                                                                         | `background-color`                                                 |
| `--c-color-picker-input-border-radius`                | `var(--c-sys-radius-sm)`                                                                                 | `border-radius`                                                    |
| `--c-color-picker-input-size-lg-padding`              | `calc((var(--c-field-size-lg-height) - var(--c-color-picker-preview-size-lg)) / 2) var(--c-sys-space-3)` | `padding`                                                          |
| `--c-color-picker-input-size-md-padding`              | `calc((var(--c-field-size-md-height) - var(--c-color-picker-preview-size-md)) / 2) var(--c-sys-space-2)` | `padding`                                                          |
| `--c-color-picker-input-size-sm-padding`              | `calc((var(--c-field-size-sm-height) - var(--c-color-picker-preview-size-sm)) / 2) var(--c-sys-space-2)` | `padding`                                                          |
| `--c-color-picker-input-size-xl-padding`              | `calc((var(--c-field-size-xl-height) - var(--c-color-picker-preview-size-xl)) / 2) var(--c-sys-space-3)` | `padding`                                                          |
| `--c-color-picker-input-size-xs-padding`              | `calc((var(--c-field-size-xs-height) - var(--c-color-picker-preview-size-xs)) / 2) var(--c-sys-space-2)` | `padding`                                                          |
| `--c-color-picker-palette-handle-border-size`         | `var(--c-border-width-2)`                                                                                | `border`                                                           |
| `--c-color-picker-palette-handle-size`                | `var(--c-size-4)`                                                                                        | `height`, `width`                                                  |
| `--c-color-picker-palette-height`                     | `178px`                                                                                                  | `height`                                                           |
| `--c-color-picker-panel-affix-font-size`              | `var(--c-sys-font-size-xs)`                                                                              | `font-size`                                                        |
| `--c-color-picker-panel-alpha-input-width`            | `52px`                                                                                                   | `width`                                                            |
| `--c-color-picker-panel-background-color`             | `var(--c-sys-color-surface-page)`                                                                        | `background-color`                                                 |
| `--c-color-picker-panel-block-border-radius`          | `var(--c-sys-radius-sm)`                                                                                 | `border-radius`                                                    |
| `--c-color-picker-panel-block-margin`                 | `var(--c-sys-space-5)`                                                                                   | `margin`                                                           |
| `--c-color-picker-panel-block-size`                   | `var(--c-size-4)`                                                                                        | `height`, `width`                                                  |
| `--c-color-picker-panel-border-color`                 | `var(--c-sys-color-border-default)`                                                                      | `border`, `border-inline-end`, `border-inline-start`, `border-top` |
| `--c-color-picker-panel-border-radius`                | `var(--c-sys-radius-sm)`                                                                                 | `border-radius`                                                    |
| `--c-color-picker-panel-box-shadow`                   | `var(--c-sys-shadow-md)`                                                                                 | `box-shadow`                                                       |
| `--c-color-picker-panel-checker-size`                 | `var(--c-sys-space-4)`                                                                                   | `background-size`                                                  |
| `--c-color-picker-panel-colors-empty-margin-vertical` | `var(--c-sys-space-8)`                                                                                   | `margin`                                                           |
| `--c-color-picker-panel-colors-list-margin`           | `calc(-1 * var(--c-sys-space-4)) calc(-1 * var(--c-sys-space-2)) 0`                                      | `margin`                                                           |
| `--c-color-picker-panel-colors-section-margin-top`    | `var(--c-sys-space-8)`                                                                                   | `margin-top`                                                       |
| `--c-color-picker-panel-colors-wrapper-margin-top`    | `var(--c-sys-space-6)`                                                                                   | `margin-top`                                                       |
| `--c-color-picker-panel-empty-font-size`              | `var(--c-sys-font-size-md)`                                                                              | `font-size`                                                        |
| `--c-color-picker-panel-format-padding-left`          | `var(--c-sys-space-4)`                                                                                   | `padding-inline-start`                                             |
| `--c-color-picker-panel-format-select-width`          | `58px`                                                                                                   | `width`                                                            |
| `--c-color-picker-panel-input-group-margin-left`      | `var(--c-sys-space-8)`                                                                                   | `margin-inline-start`                                              |
| `--c-color-picker-panel-input-margin-top`             | `var(--c-sys-space-8)`                                                                                   | `margin-top`                                                       |
| `--c-color-picker-panel-input-padding-horizontal`     | `var(--c-sys-space-5)`                                                                                   | `padding`                                                          |
| `--c-color-picker-panel-padding`                      | `var(--c-sys-space-8)`                                                                                   | `padding`                                                          |
| `--c-color-picker-panel-preview-size`                 | `var(--c-size-10)`                                                                                       | `font-size`, `height`, `width`                                     |
| `--c-color-picker-panel-section-title-font-size`      | `var(--c-sys-font-size-xs)`                                                                              | `font-size`                                                        |
| `--c-color-picker-panel-section-title-font-weight`    | `var(--c-sys-font-weight-regular)`                                                                       | `font-weight`                                                      |
| `--c-color-picker-panel-width`                        | `260px`                                                                                                  | `width`                                                            |
| `--c-color-picker-preview-border-color`               | `var(--c-sys-color-border-default)`                                                                      | `border`                                                           |
| `--c-color-picker-preview-border-size`                | `var(--c-sys-border-width)`                                                                              | `border`                                                           |
| `--c-color-picker-preview-size-lg`                    | `26px`                                                                                                   | `height`, `padding`, `width`                                       |
| `--c-color-picker-preview-size-md`                    | `var(--c-size-6)`                                                                                        | `height`, `padding`, `width`                                       |
| `--c-color-picker-preview-size-sm`                    | `22px`                                                                                                   | `height`, `padding`, `width`                                       |
| `--c-color-picker-preview-size-xl`                    | `32px`                                                                                                   | `height`, `padding`, `width`                                       |
| `--c-color-picker-preview-size-xs`                    | `var(--c-size-4)`                                                                                        | `height`, `padding`, `width`                                       |
| `--c-color-picker-status-danger-color`                | `var(--c-sys-color-status-danger)`                                                                       | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-info-color`                  | `var(--c-sys-color-status-info)`                                                                         | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-primary-color`               | `var(--c-sys-color-action-primary)`                                                                      | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-secondary-color`             | `var(--c-sys-color-content-secondary)`                                                                   | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-success-color`               | `var(--c-sys-color-status-success)`                                                                      | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-tertiary-color`              | `var(--c-sys-color-content-tertiary)`                                                                    | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-status-warning-color`               | `var(--c-sys-color-status-warning)`                                                                      | `background-color`, `border-bottom`, `border-color`, `box-shadow`  |
| `--c-color-picker-value-font-color`                   | `var(--c-sys-color-content-primary)`                                                                     | `color`                                                            |
| `--c-color-picker-value-font-color-disabled`          | `var(--c-sys-color-content-decorative)`                                                                  | `color`                                                            |
| `--c-color-picker-value-font-size`                    | `var(--c-field-size-md-font-size)`                                                                       | `font-size`                                                        |
| `--c-color-picker-value-margin-left`                  | `var(--c-sys-space-2)`                                                                                   | `margin-inline-start`                                              |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-color-picker-control-bar-alpha-margin-top: var(--c-sys-space-8);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
