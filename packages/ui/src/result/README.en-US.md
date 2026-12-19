---
lang: en-US
permalink: /en/components/result/
---

# Result

Present the outcome of an operation and any available next action.

## Basic examples

### Basic usage

- `status`: Selects the semantic state.

<demo src="./__demos__/basic.vue"></demo>

## Content and presentation

### Success, warning and failure

Compare how semantic states affect the icon, title and actions. HTTP statuses and custom artwork remain separate.

<demo src="./__demos__/status-comparison.en-US.vue"></demo>

### HTTP result states

Compare permission, missing-resource and server-error content, with recovery actions appropriate to each case.

<demo src="./__demos__/http-status-comparison.en-US.vue"></demo>

### All

- `status`: Selects the semantic state.

<demo src="./__demos__/all.vue"></demo>

## Customization and slots

### Custom

Preview configuration: `title="This is title content"`, `subtitle="This is subtitle content"`.

<demo src="./__demos__/custom.vue"></demo>

## API

### Result Props

| Parameter  | Description                                 | Type                                                                                               | Default  |
| ---------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------- | :------: |
| status     | Result-page status                          | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` |
| title      | Title content                               | `string`                                                                                           |   `-`    |
| subtitle   | Subtitle content                            | `string`                                                                                           |   `-`    |
| image-size | Status graphic size; numbers are px         | `string \| number`                                                                                 |   `-`    |
| animation  | Whether status-graphic animation is enabled | `boolean`                                                                                          |  `true`  |

### Result Slots

| Slot     |      Description      | Prop                | Version |
| -------- | :-------------------: | ------------------- | :------ |
| icon     | Custom status graphic | `{ size?: string }` |         |
| title    |         Title         | -                   |         |
| subtitle |       Subtitle        | -                   |         |
| extra    |        Actions        | -                   | 2.8.0   |
| default  |     Default slot      | -                   | 2.8.0   |

## Types

```ts
import { Result, type ResultInstance, type ResultProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                           | Default / condition                                                         | Affected styles             |
| ---------------------------------- | --------------------------------------------------------------------------- | --------------------------- |
| `--c-result-background-color`      | `var(--c-sys-color-surface-default)`                                        | `background-color`          |
| `--c-result-border-radius`         | `var(--c-sys-radius-md)`                                                    | `border-radius`             |
| `--c-result-content-margin`        | `var(--c-sys-space-7) 0 0`                                                  | `margin`                    |
| `--c-result-danger-border-color`   | `color-mix(in srgb, var(--c-sys-color-status-danger) 30%, transparent)`     | `border-color`              |
| `--c-result-danger-color`          | `var(--c-sys-color-content-danger)`                                         | `fill`                      |
| `--c-result-empty-border-color`    | `color-mix(in srgb, var(--c-sys-color-content-tertiary) 24%, transparent)`  | `border-color`              |
| `--c-result-empty-color`           | `var(--c-sys-color-content-tertiary)`                                       | `fill`                      |
| `--c-result-extra-margin`          | `var(--c-sys-space-7) 0 0`                                                  | `margin`                    |
| `--c-result-image-size`            | `80px`                                                                      | `border`, `height`, `width` |
| `--c-result-info-border-color`     | `color-mix(in srgb, var(--c-sys-color-status-info) 30%, transparent)`       | `border-color`              |
| `--c-result-info-color`            | `var(--c-sys-color-content-info)`                                           | `fill`                      |
| `--c-result-padding`               | `var(--c-spacing-10)`                                                       | `padding`                   |
| `--c-result-question-border-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) 24%, transparent)` | `border-color`              |
| `--c-result-question-color`        | `var(--c-sys-color-content-secondary)`                                      | `fill`                      |
| `--c-result-subtitle-color`        | `var(--c-sys-color-content-secondary)`                                      | `color`                     |
| `--c-result-subtitle-font-size`    | `var(--c-sys-font-size-md)`                                                 | `font-size`                 |
| `--c-result-subtitle-line-height`  | `1.5715`                                                                    | `line-height`               |
| `--c-result-subtitle-margin`       | `var(--c-sys-space-4) 0 0`                                                  | `margin`                    |
| `--c-result-success-border-color`  | `color-mix(in srgb, var(--c-sys-color-status-success) 30%, transparent)`    | `border-color`              |
| `--c-result-success-color`         | `var(--c-sys-color-content-success)`                                        | `fill`                      |
| `--c-result-title-color`           | `var(--c-sys-color-content-primary)`                                        | `color`                     |
| `--c-result-title-font-size`       | `var(--c-font-size-title-1)`                                                | `font-size`                 |
| `--c-result-title-font-weight`     | `var(--c-sys-font-weight-medium)`                                           | `font-weight`               |
| `--c-result-title-margin`          | `var(--c-sys-space-6) 0 0`                                                  | `margin`                    |
| `--c-result-warning-border-color`  | `color-mix(in srgb, var(--c-sys-color-status-warning) 30%, transparent)`    | `border-color`              |
| `--c-result-warning-color`         | `var(--c-sys-color-content-warning)`                                        | `fill`                      |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-result-background-color: var(--c-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
