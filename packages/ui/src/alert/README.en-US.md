---
lang: en-US
permalink: /en/components/alert/
---

# Alert

The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border).

## Basic examples

### Basic usage

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Appearance configuration comparison

Use `status="default"` for a neutral alert.

Standard, tonal and outline alerts use primary text for the title and secondary text for the body. Filled alerts use light text, and text alerts use the status color. Status icons and outline borders use accent colors. Standard and tonal alerts use the same tinted backgrounds as Section. The CSS variables table lists the :root defaults before theme overrides.

Choose an axis to compare its available values with the same content and model. Other settings remain unchanged while comparing.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

## Content and presentation

### Title, alignment and banners

Compare title hierarchy, centered content and page-wide banners. Actions and dismiss behavior have separate examples.

<demo src="./__demos__/content-comparison.en-US.vue"></demo>

### Show Icon

Every status shows an icon by default. Use `#icon` to replace it or `:show-icon="false"` to hide it.

- `status`: Selects the semantic state.

<demo src="./__demos__/show-icon.vue"></demo>

### Action

<demo src="./__demos__/action.vue"></demo>

## Customization and slots

### Custom Icon

- `status`: Selects the semantic state.

<demo src="./__demos__/custom-icon.vue"></demo>

## Interaction and control

### Dismiss controls and custom icons

Operate the default and custom dismiss controls to compare the same dismissal behavior.

The close control uses the shared `common.close` locale key and updates reactively with its language scope. The `close-icon` slot replaces only the graphic. Customize `locale.common.close` through Cedar ConfigProvider, or the `'common.close'` message through Maple LocaleProvider.

`elevation` accepts only booleans or numbers. Use `:elevation="4"` for a numeric level; the string `elevation="4"` is outside the public type. Keyboard activation and clicks emit a MouseEvent; `closed` still fires after the leave transition.

The close button supports keyboard activation. close fires once; closed fires after the leave transition finishes.

<demo src="./__demos__/dismiss-comparison.en-US.vue"></demo>

## API

### Alert Props

| Prop      | Description                                                         | Type                                                        | Default      |
| --------- | ------------------------------------------------------------------- | ----------------------------------------------------------- | ------------ |
| status    | Alert status                                                        | `'info' \| 'success' \| 'warning' \| 'danger' \| 'default'` | `'info'`     |
| variant   | Visual variant                                                      | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'standard'` |
| color     | Custom background color; overrides the background derived from type | `string`                                                    | -            |
| title     | Alert title                                                         | `string`                                                    | -            |
| message   | Content text; the default slot can also supply it                   | `string`                                                    | -            |
| show-icon | Whether to show an icon                                             | `boolean`                                                   | `true`       |
| closable  | Whether to show the close button                                    | `boolean`                                                   | `false`      |
| banner    | Whether to display a top banner without borders or rounded corners  | `boolean`                                                   | `false`      |
| center    | Whether to center the content                                       | `boolean`                                                   | `false`      |
| elevation | Elevation: `true`, `false`, or a level from `0-24`                  | `boolean \| number`                                         | `false`      |

### Alert Events

| Event  | Description                                                                                        | Arguments                     |
| ------ | -------------------------------------------------------------------------------------------------- | ----------------------------- |
| close  | Triggered when the Close button is clicked and can only be used when the Close button is displayed | `(event: MouseEvent) => void` |
| closed | Emitted after close transition                                                                     | -                             |

### Alert Slots

| Slot       | Description             | Prop |
| ---------- | ----------------------- | ---- |
| default    | Content                 | -    |
| icon       | Icon                    | -    |
| title      | Title                   | -    |
| action     | Actions                 | -    |
| close-icon | The close icon of alert | -    |

## Types

```ts
import { Alert, type AlertInstance, type AlertProps } from '@cedar-design/ui-vue'
```

## CSS Variables

See `style/token.less`; all variables use the `--c-alert-` prefix. Example override:

```css
:root {
  --c-alert-padding-vertical: 12px;
  --c-alert-padding-horizontal: 20px;
}
```

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                  | Default / condition                                                                                                                                                                 | Affected styles             |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `--c-alert-action-margin-left`            | `var(--c-sys-space-5)`                                                                                                                                                              | `margin-inline-start`       |
| `--c-alert-border-radius`                 | `var(--c-sys-radius-md)`                                                                                                                                                            | `border-radius`             |
| `--c-alert-border-width`                  | `1px`                                                                                                                                                                               | `border`                    |
| `--c-alert-close-duration`                | `var(--c-sys-motion-duration-slow)`                                                                                                                                                 | `transition`                |
| `--c-alert-close-margin-left`             | `var(--c-sys-space-4)`                                                                                                                                                              | `margin-inline-start`       |
| `--c-alert-default-danger-bg`             | `var(--c-sys-color-status-danger)`                                                                                                                                                  | `background-color`          |
| `--c-alert-default-default-bg`            | `var(--c-color-black)`<br>`rgb(var(--c-gray-9))` (`:root[cedar-theme="dark"]`)                                                                                                      | `background-color`          |
| `--c-alert-default-default-color`         | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme="dark"]`)                                                                        | `color`                     |
| `--c-alert-default-info-bg`               | `var(--c-sys-color-status-info)`                                                                                                                                                    | `background-color`          |
| `--c-alert-default-solid-color`           | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                     |
| `--c-alert-default-success-bg`            | `var(--c-sys-color-status-success)`                                                                                                                                                 | `background-color`          |
| `--c-alert-default-warning-bg`            | `var(--c-sys-color-status-warning)`                                                                                                                                                 | `background-color`          |
| `--c-alert-font-size-content`             | `var(--c-sys-font-size-md)`                                                                                                                                                         | `font-size`                 |
| `--c-alert-font-size-title`               | `var(--c-sys-font-size-lg)`                                                                                                                                                         | `font-size`, `min-height`   |
| `--c-alert-font-weight-title`             | `var(--c-sys-font-weight-medium)`                                                                                                                                                   | `font-weight`               |
| `--c-alert-icon-margin-right`             | `var(--c-sys-space-4)`                                                                                                                                                              | `margin-inline-end`         |
| `--c-alert-icon-size`                     | `16px`                                                                                                                                                                              | `font-size`                 |
| `--c-alert-line-height`                   | `1.5715`                                                                                                                                                                            | `line-height`               |
| `--c-alert-line-height-title`             | `1.5`                                                                                                                                                                               | `line-height`, `min-height` |
| `--c-alert-outline-danger-border`         | `var(--c-sys-color-status-danger)`                                                                                                                                                  | `border-color`              |
| `--c-alert-outline-danger-content`        | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-outline-danger-icon`           | `var(--c-sys-color-status-danger)`                                                                                                                                                  | `color`                     |
| `--c-alert-outline-danger-title`          | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-outline-default-border`        | `var(--c-sys-color-border-default)`                                                                                                                                                 | `border-color`              |
| `--c-alert-outline-default-content`       | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-outline-default-icon`          | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-outline-default-title`         | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-outline-info-border`           | `var(--c-sys-color-status-info)`                                                                                                                                                    | `border-color`              |
| `--c-alert-outline-info-content`          | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-outline-info-icon`             | `var(--c-sys-color-status-info)`                                                                                                                                                    | `color`                     |
| `--c-alert-outline-info-title`            | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-outline-success-border`        | `var(--c-sys-color-status-success)`                                                                                                                                                 | `border-color`              |
| `--c-alert-outline-success-content`       | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-outline-success-icon`          | `var(--c-sys-color-status-success)`                                                                                                                                                 | `color`                     |
| `--c-alert-outline-success-title`         | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-outline-warning-border`        | `var(--c-sys-color-status-warning)`                                                                                                                                                 | `border-color`              |
| `--c-alert-outline-warning-content`       | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-outline-warning-icon`          | `var(--c-sys-color-status-warning)`                                                                                                                                                 | `color`                     |
| `--c-alert-outline-warning-title`         | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-padding-horizontal`            | `var(--c-sys-space-6)`                                                                                                                                                              | `padding`                   |
| `--c-alert-padding-horizontal-with-title` | `var(--c-sys-space-6)`                                                                                                                                                              | `padding`                   |
| `--c-alert-padding-vertical`              | `var(--c-sys-space-4)`                                                                                                                                                              | `padding`                   |
| `--c-alert-padding-vertical-with-title`   | `var(--c-sys-space-6)`                                                                                                                                                              | `padding`                   |
| `--c-alert-standard-danger-bg`            | `color-mix(in srgb, rgb(var(--c-danger-1)) 45%, var(--c-sys-color-surface-default))`                                                                                                | `background-color`          |
| `--c-alert-standard-danger-border`        | `rgb(var(--c-danger-3))`                                                                                                                                                            | `border-color`              |
| `--c-alert-standard-danger-content`       | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-standard-danger-icon`          | `var(--c-sys-color-status-danger)`                                                                                                                                                  | `color`                     |
| `--c-alert-standard-danger-title`         | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-standard-default-bg`           | `color-mix(in srgb, rgb(var(--c-gray-2)) 60%, var(--c-sys-color-surface-default))`                                                                                                  | `background-color`          |
| `--c-alert-standard-default-border`       | `var(--c-sys-color-border-default)`                                                                                                                                                 | `border-color`              |
| `--c-alert-standard-default-content`      | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-standard-default-icon`         | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-standard-default-title`        | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-standard-info-bg`              | `color-mix(in srgb, rgb(var(--c-info-1)) 45%, var(--c-sys-color-surface-default))`                                                                                                  | `background-color`          |
| `--c-alert-standard-info-border`          | `rgb(var(--c-info-3))`                                                                                                                                                              | `border-color`              |
| `--c-alert-standard-info-content`         | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-standard-info-icon`            | `var(--c-sys-color-status-info)`                                                                                                                                                    | `color`                     |
| `--c-alert-standard-info-title`           | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-standard-success-bg`           | `color-mix(in srgb, rgb(var(--c-success-1)) 45%, var(--c-sys-color-surface-default))`                                                                                               | `background-color`          |
| `--c-alert-standard-success-border`       | `rgb(var(--c-success-3))`                                                                                                                                                           | `border-color`              |
| `--c-alert-standard-success-content`      | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-standard-success-icon`         | `var(--c-sys-color-status-success)`                                                                                                                                                 | `color`                     |
| `--c-alert-standard-success-title`        | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-standard-warning-bg`           | `color-mix(in srgb, rgb(var(--c-warning-1)) 45%, var(--c-sys-color-surface-default))`                                                                                               | `background-color`          |
| `--c-alert-standard-warning-border`       | `rgb(var(--c-warning-3))`                                                                                                                                                           | `border-color`              |
| `--c-alert-standard-warning-content`      | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-standard-warning-icon`         | `var(--c-sys-color-status-warning)`                                                                                                                                                 | `color`                     |
| `--c-alert-standard-warning-title`        | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-title-margin-bottom`           | `var(--c-sys-space-2)`                                                                                                                                                              | `margin-top`                |
| `--c-alert-tonal-danger-bg`               | `color-mix(in srgb, var(--c-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-danger) 18%, transparent)` (`:root[cedar-theme="dark"]`)    | `background-color`          |
| `--c-alert-tonal-danger-content`          | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-tonal-danger-icon`             | `var(--c-sys-color-status-danger)`                                                                                                                                                  | `color`                     |
| `--c-alert-tonal-danger-title`            | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-tonal-default-bg`              | `color-mix(in srgb, var(--c-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 12%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color`          |
| `--c-alert-tonal-default-content`         | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-tonal-default-icon`            | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-tonal-default-title`           | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-tonal-info-bg`                 | `color-mix(in srgb, var(--c-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-info) 18%, transparent)` (`:root[cedar-theme="dark"]`)        | `background-color`          |
| `--c-alert-tonal-info-content`            | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-tonal-info-icon`               | `var(--c-sys-color-status-info)`                                                                                                                                                    | `color`                     |
| `--c-alert-tonal-info-title`              | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-tonal-success-bg`              | `color-mix(in srgb, var(--c-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-success) 18%, transparent)` (`:root[cedar-theme="dark"]`)  | `background-color`          |
| `--c-alert-tonal-success-content`         | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-tonal-success-icon`            | `var(--c-sys-color-status-success)`                                                                                                                                                 | `color`                     |
| `--c-alert-tonal-success-title`           | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |
| `--c-alert-tonal-warning-bg`              | `color-mix(in srgb, var(--c-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-warning) 18%, transparent)` (`:root[cedar-theme="dark"]`)  | `background-color`          |
| `--c-alert-tonal-warning-content`         | `var(--c-sys-color-content-secondary)`                                                                                                                                              | `color`                     |
| `--c-alert-tonal-warning-icon`            | `var(--c-sys-color-status-warning)`                                                                                                                                                 | `color`                     |
| `--c-alert-tonal-warning-title`           | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-alert-border-radius: var(--c-sys-radius-md);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.
