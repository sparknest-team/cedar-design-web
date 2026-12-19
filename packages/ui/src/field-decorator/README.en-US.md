---
lang: en-US
permalink: /en/components/field-decorator/
---

# Field Decorator

Focused inputs do not draw an additional outer outline. Existing variant borders, underlines or backgrounds provide focus feedback. This applies to consumers including Input, Textarea, Date and Time.

Input, textarea and numeric-input carets use `currentColor`, matching the current input text. Error state does not override caret color separately.

`--c-field-caret-color` defaults to `currentColor` and controls Input, InputNumber and Textarea carets without changing text color.

## Basic examples

### Control Sizes

Preview configuration: `aria-label="Comparison size"`, `:value="item"`, `aria-label="Comparison variant"`, `:size="size"`.

<demo src="./__demos__/control-sizes.en-US.vue"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

## Loading and waiting

### Shared field loading

`loading` displays the shared field indicator. `loading-mode` is `default` (indicator) or `line` (an indeterminate bottom line); it defaults to `default`. Rendering belongs to FieldDecorator. Loading does not implicitly disable editing or change readonly. Set those states separately.

<demo src="./__demos__/loading.en-US.vue"></demo>

## API

### FieldDecorator Props

The floating hint leaves a gap in the outline, aligned with the content column. Adjust the space on either side through `hint-space`.

| Prop           | Type                                                      | Default / meaning                                                                        |
| -------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `loading`      | `boolean`                                                 | `false`; show loading without changing disabled or readonly                              |
| `loading-mode` | `'default' \| 'line'`                                     | `default`; indicator or bottom progress line                                             |
| `tag`          | `'div' \| 'span'`                                         | `div`; wrapper element                                                                   |
| `value`        | `unknown`                                                 | Checks only whether content is empty                                                     |
| `id`           | `string`                                                  | Native control id associated with the floating label                                     |
| `title`        | `string`                                                  | Native title tooltip                                                                     |
| `size`         | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `md`; implements all five sizes                                                          |
| `variant`      | `'outline' \| 'filled' \| 'standard'`                     | `outline`                                                                                |
| `placeholder`  | `string`                                                  | Floating label text                                                                      |
| `hint`         | `boolean`                                                 | `false`                                                                                  |
| `hint-center`  | `boolean`                                                 | `true`; use false for multiline controls                                                 |
| `focused`      | `boolean`                                                 | Consumer-supplied focus state                                                            |
| `composing`    | `boolean`                                                 | Keep the label floated during IME composition                                            |
| `disabled`     | `boolean`                                                 | Consumer-supplied disabled state after merging Form / Group state                        |
| `readonly`     | `boolean`                                                 | Consumer-supplied read-only state after merging Form / Group state                       |
| `status`       | `SemanticStatus`                                          | `undefined`. Semantic status color controlling border, underline, surface and focus ring |
| `clearable`    | `boolean`                                                 | `false`; whether clearing is allowed                                                     |
| `cursor`       | `string`                                                  | Custom caret                                                                             |

### FieldDecorator Slots

| Slot           | Description                                        | Arguments   |
| -------------- | -------------------------------------------------- | ----------- |
| `default`      | Input, tags or display content.                    | —           |
| `prefix`       | Field prefix.                                      | —           |
| `suffix`       | Field suffix.                                      | —           |
| `clear-icon`   | Call `clear(event?)` from the custom clear button. | `{ clear }` |
| `loading-icon` | Replace the indicator in default loading mode.     | —           |

### FieldDecorator Events

| Event       | Description                                 | Arguments |
| ----------- | ------------------------------------------- | --------- |
| `clear`     | Requests that the consumer clear the field. | `event`   |
| `mousedown` | Emitted on mouse down for focus management. | `event`   |

`loading-icon` replaces the indicator icon only when `loading=true` and `loading-mode=default`; `line` mode renders no icon. `fieldLoadingProps` contains `loading` and `loadingMode`; `fieldLoadingModes`, `FieldDecoratorLoadingMode`, and `FieldDecoratorLoadingProps` are exported from the component and root entry points.

Style semantics use `--c-field-*` / `--mp-field-*`, declared in each library's `style/token.less`. Implementations are not shared across libraries. Consumers must not draw a second border.

## Types

```ts
import { FieldDecorator, type FieldDecoratorInstance, type FieldDecoratorProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                             | Default / condition                                                                                                      | Affected styles                                                                                                                                 |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-field-blur-color`                               | `var(--c-sys-color-content-tertiary)`                                                                                    | `border-bottom`, `color`                                                                                                                        |
| `--c-field-border-radius`                            | `var(--c-sys-control-radius)`                                                                                            | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`                     |
| `--c-field-border-width`                             | `var(--c-sys-control-border-width)`                                                                                      | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `outline`, `padding-inline-start`                                |
| `--c-field-box-shadow`                               | `none`                                                                                                                   | `box-shadow`                                                                                                                                    |
| `--c-field-caret-color`                              | `currentColor`                                                                                                           | `caret-color`                                                                                                                                   |
| `--c-field-clear-icon-color`                         | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                                                                                                         |
| `--c-field-clear-icon-size`                          | `12px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-clear-padding`                            | `2px`                                                                                                                    | `padding`                                                                                                                                       |
| `--c-field-clear-border-radius`                      | `50%`                                                                                                                    | `border-radius`                                                                                                                                 |
| `--c-field-clear-visibility`                         | `hidden`                                                                                                                 | `visibility`                                                                                                                                    |
| `--c-field-content-gap`                              | `8px`                                                                                                                    | `gap`, `padding-inline-end`, `padding-inline-start`                                                                                             |
| `--c-field-content-padding-vertical`                 | `5px`                                                                                                                    | `top`                                                                                                                                           |
| `--c-field-control-text-color`                       | `var(--c-sys-color-content-primary)`                                                                                     | `color`                                                                                                                                         |
| `--c-field-control-text-color-disabled`              | `var(--c-sys-color-content-disabled)`                                                                                    | `-webkit-text-fill-color`, `color`                                                                                                              |
| `--c-field-error-color`                              | `var(--c-sys-color-status-danger)`                                                                                       | Component styling                                                                                                                               |
| `--c-field-focus-color`                              | `var(--c-sys-color-accent)`                                                                                              | `border-bottom`, `border-bottom-color`, `color`, `outline`                                                                                      |
| `--c-field-hint-duration`                            | `0.2s`                                                                                                                   | `transition`                                                                                                                                    |
| `--c-field-hint-scale`                               | `0.75`                                                                                                                   | `font-size`, `top`, `transform`                                                                                                                 |
| `--c-field-hint-space`                               | `4px`                                                                                                                    | `padding`, `padding-inline-start`                                                                                                               |
| `--c-field-icon-size`                                | `14px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-line-height`                              | `1.5`                                                                                                                    | `line-height`, `top`                                                                                                                            |
| `--c-field-loading-color`                            | `var(--c-field-focus-color)`                                                                                             | `color`                                                                                                                                         |
| `--c-field-loading-duration`                         | `1s`                                                                                                                     | `animation`                                                                                                                                     |
| `--c-field-loading-line-size`                        | `2px`                                                                                                                    | `height`                                                                                                                                        |
| `--c-field-padding-horizontal`                       | `12px`                                                                                                                   | `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `max-width`, `padding`, `padding-inline-end`, `padding-inline-start`, `width` |
| `--c-field-placeholder-text-color`                   | `var(--c-sys-color-content-tertiary)`                                                                                    | `color`                                                                                                                                         |
| `--c-field-prefix-text-color`                        | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                                                                                                         |
| `--c-field-size-lg-font-size`                        | `14px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-lg-height`                           | `var(--c-sys-control-height-md)`                                                                                         | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-size-md-font-size`                        | `14px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-md-height`                           | `var(--c-sys-control-height-sm)`                                                                                         | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-size-sm-font-size`                        | `14px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-sm-height`                           | `var(--c-sys-control-height-xs)`                                                                                         | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-size-xl-font-size`                        | `16px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-xl-height`                           | `var(--c-sys-control-height-xl)`                                                                                         | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-size-xs-font-size`                        | `12px`                                                                                                                   | `font-size`                                                                                                                                     |
| `--c-field-size-xs-height`                           | `calc(var(--c-sys-control-height-xs) - 4px)`                                                                             | `flex`, `height`, `min-height`, `padding`                                                                                                       |
| `--c-field-status-danger-background-color`           | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | `background`                                                                                                                                    |
| `--c-field-status-danger-color`                      | `var(--c-sys-color-status-danger)`                                                                                       | `border-bottom-color`, `border-color`, `color`                                                                                                  |
| `--c-field-status-info-background-color`             | `color-mix(in srgb, var(--c-field-status-info-color) 12%, var(--c-field-variant-filled-background-color))`               | `background`                                                                                                                                    |
| `--c-field-status-info-color`                        | `var(--c-sys-color-status-info)`                                                                                         | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-primary-background-color`          | `color-mix(in srgb, var(--c-field-status-primary-color) 12%, var(--c-field-variant-filled-background-color))`            | `background`                                                                                                                                    |
| `--c-field-status-primary-color`                     | `var(--c-sys-color-action-primary)`                                                                                      | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-secondary-background-color`        | `color-mix(in srgb, var(--c-field-status-secondary-color) 10%, var(--c-field-variant-filled-background-color))`          | `background`                                                                                                                                    |
| `--c-field-status-secondary-color`                   | `var(--c-sys-color-content-secondary)`                                                                                   | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-success-background-color`          | `color-mix(in srgb, var(--c-field-status-success-color) 12%, var(--c-field-variant-filled-background-color))`            | `background`                                                                                                                                    |
| `--c-field-status-success-color`                     | `var(--c-sys-color-status-success)`                                                                                      | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-tertiary-background-color`         | `color-mix(in srgb, var(--c-field-status-tertiary-color) 10%, var(--c-field-variant-filled-background-color))`           | `background`                                                                                                                                    |
| `--c-field-status-tertiary-color`                    | `var(--c-sys-color-content-tertiary)`                                                                                    | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-status-warning-background-color`          | `color-mix(in srgb, var(--c-field-status-warning-color) 12%, var(--c-field-variant-filled-background-color))`            | `background`                                                                                                                                    |
| `--c-field-status-warning-color`                     | `var(--c-sys-color-status-warning)`                                                                                      | `background`, `border-bottom-color`, `border-color`, `color`                                                                                    |
| `--c-field-suffix-text-color`                        | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                                                                                                         |
| `--c-field-variant-filled-background-color`          | `var(--c-sys-color-surface-muted)`                                                                                       | `background`                                                                                                                                    |
| `--c-field-variant-filled-background-color-disabled` | `var(--c-color-fill-2)`                                                                                                  | `background`                                                                                                                                    |
| `--c-field-variant-filled-background-color-error`    | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | Component styling                                                                                                                               |
| `--c-field-variant-filled-background-color-focus`    | `var(--c-color-fill-3)`                                                                                                  | `background`, `background-color`                                                                                                                |
| `--c-field-variant-filled-background-color-hover`    | `var(--c-sys-color-state-hover)`                                                                                         | `background`                                                                                                                                    |
| `--c-field-variant-filled-line-color`                | `transparent`                                                                                                            | `border-bottom`                                                                                                                                 |
| `--c-field-variant-filled-line-size`                 | `1px`                                                                                                                    | `border-bottom`                                                                                                                                 |
| `--c-field-variant-outline-background-color`         | `transparent`                                                                                                            | `background`, `background-color`                                                                                                                |
| `--c-field-variant-outline-border-color`             | `var(--c-sys-color-border-default)`                                                                                      | `border`, `border-color`                                                                                                                        |
| `--c-field-variant-outline-border-color-disabled`    | `var(--c-sys-color-border-subtle)`                                                                                       | `border-color`                                                                                                                                  |
| `--c-field-variant-outline-border-color-error`       | `var(--c-sys-color-status-danger)`                                                                                       | Component styling                                                                                                                               |
| `--c-field-variant-outline-border-color-focus`       | `var(--c-sys-color-accent)`                                                                                              | `border-color`                                                                                                                                  |
| `--c-field-variant-outline-border-color-hover`       | `color-mix(in srgb, var(--c-field-variant-outline-border-color) 80%, var(--c-sys-color-border-strong))`                  | `border-color`                                                                                                                                  |
| `--c-field-variant-standard-line-color`              | `var(--c-field-blur-color)`                                                                                              | `border-bottom`                                                                                                                                 |
| `--c-field-variant-standard-line-color-disabled`     | `var(--c-sys-color-border-subtle)`                                                                                       | `border-bottom-color`                                                                                                                           |
| `--c-field-variant-standard-line-color-error`        | `var(--c-field-error-color)`                                                                                             | Component styling                                                                                                                               |
| `--c-field-variant-standard-line-color-focus`        | `var(--c-field-focus-color)`                                                                                             | `border-bottom`, `border-bottom-color`                                                                                                          |
| `--c-field-variant-standard-line-size`               | `1px`                                                                                                                    | `border-bottom`                                                                                                                                 |
| `--c-field-variant-standard-line-size-focus`         | `2px`                                                                                                                    | `border-bottom`, `border-bottom-width`                                                                                                          |
| `--c-search-icon-color`                              | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                                                                                                         |
| `--c-search-size-icon`                               | `14px`                                                                                                                   | `font-size`                                                                                                                                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-field-blur-color: var(--c-sys-color-content-tertiary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Custom styling

Prefix these suffixes with `--c-field-` / `--mp-field-`: `status-danger-color` and `status-danger-background` control danger (including validation failure) borders, underlines, filled backgrounds and icon/text colors; `variant-standard-line-color-disabled` controls standard disabled underlines and defaults to system border-subtle. Disabled overrides status colors, hover and focus, and all entries support local overrides.
