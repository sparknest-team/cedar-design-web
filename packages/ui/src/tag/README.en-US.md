---
lang: en-US
permalink: /en/components/tag/
---

# Tag

Label an item with a short piece of text.

## Basic examples

### Basic usage

- `color`: Overrides the color.

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Color

- `color`: Overrides the color.

Preset outline stays transparent; loading does not trigger preset fill hover. Dark backgrounds consume bg/bg-hover with instance overrides. Preset icon-color is separate from text-color. Unchecked presets remain neutral, while an explicit color still applies. Preset/custom colors do not guarantee contrast on arbitrary backgrounds.

<demo src="./__demos__/color.vue"></demo>

### Appearance configuration comparison

Choose an axis to compare its available values with the same content and model. Other settings remain unchanged while comparing.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

## Content and presentation

### Checkable

- `status`: Selects the semantic state.
- `variant`: Selects the visual variant.
- `color`: Overrides the color.

<demo src="./__demos__/checkable.en-US.vue"></demo>

### Icon

- `color`: Overrides the color.

<demo src="./__demos__/icon.vue"></demo>

## Interaction and control

### Closable

Preview configuration: `closable`.

The application updates controlled show / checked values. Hiding retains the fade-out effect; class / style apply to the actual tag. CSS variables customize mobile touch sizing.

<demo src="./__demos__/closable.vue"></demo>

### Dynamic Tag

Preview configuration: `:closable="index !== 0"`, `size="xs"`.

<demo src="./__demos__/dynamic-tag.vue"></demo>

### Loading

Preview configuration: `loading`.

<demo src="./__demos__/loading.vue"></demo>

## API

Loading preserves the checked state and exposes disabled and busy semantics on checkable tags. If loading starts while the close control has focus, focus moves to the tag. Independent interactive controls in the content do not toggle the tag.

The close button name defaults to the current locale’s close text and can be overridden with `close-button-aria-label`. The tag root remains single-line; `nowrap` mainly enables the inner truncation wrapper and does not control multiline wrapping.

### Tag Props

Use ordinary `v-model`. `modelValue` is a selectable tag's boolean checked state. `defaultValue` initializes uncontrolled state once; later changes do not reset it. Explicit binding takes precedence, without initialization `update:modelValue`.

| Prop                      | Description                                                                    | Type                                                                                                  | Default     |
| ------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | ----------- |
| color                     | Custom background (border color when outline)                                  | `string`                                                                                              | -           |
| text-color                | Custom text color                                                              | `string`                                                                                              | -           |
| status                    | Tag status `color`; mutually exclusive with `color`, which takes precedence    | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| variant                   | Tag variant, aligned with SurfaceVariant                                       | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'`                                           | `'tonal'`   |
| size                      | Tag size                                                                       | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                                | `'md'`      |
| show **(v-model)**        | Whether the tag is visible                                                     | `boolean`                                                                                             | -           |
| default-show              | Default tag visibility                                                         | `boolean`                                                                                             | `true`      |
| loading                   | Whether the tag is loading                                                     | `boolean`                                                                                             | `false`     |
| closable                  | Whether the tag can be closed                                                  | `boolean`                                                                                             | `false`     |
| `close-button-aria-label` | Accessible name of the close button; defaults to the current locale            | `string`                                                                                              | `—`         |
| checkable                 | Whether the tag is selectable                                                  | `boolean`                                                                                             | `false`     |
| model-value **(v-model)** | Whether a selectable tag is checked                                            | `boolean`                                                                                             | -           |
| default-value             | Default checked state of a selectable tag                                      | `boolean`                                                                                             | `true`      |
| nowrap                    | Whether to enable the content truncation wrapper; the root remains single-line | `boolean`                                                                                             | `false`     |
| shape                     | Geometric shape; follows theme `--c-tag-border-radius` by default              | `'default' \| 'rounded' \| 'pill'`                                                                    | `'default'` |

### Tag Events

| Event              | Description                                                                                        | Arguments                                     |
| ------------------ | -------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| close              | Triggered when the Close button is clicked and can only be used when the Close button is displayed | `(event: MouseEvent) => void`                 |
| check              | Emitted on user selection, only in selectable mode                                                 | `(check: boolean, event: MouseEvent) => void` |
| update:show        | Visibility changed                                                                                 | `(show: boolean) => void`                     |
| update:model-value | Checked-state change                                                                               | `(checked: boolean) => void`                  |

### Tag Slots

| Slot       | Description       | Prop |
| ---------- | ----------------- | ---- |
| default    | Tag content       | -    |
| icon       | Icon              | -    |
| close-icon | Close-button icon | -    |

## Types

```ts
import { Tag, type TagInstance, type TagProps, type TagShape } from '@cedar-design/ui-vue'
```

## CSS Variables

Status text and outline borders use the corresponding theme semantic colors with light colored fills. Unselected tags remain neutral; selected status colors take precedence over hover. The neutral background switches between fill-2 and fill-3. color takes precedence over status. Keep text readable on custom backgrounds and set text-color when needed.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                  | Default / condition                                                                                                 | Affected styles                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `--c-tag-background-color-not-checked-hover`              | `var(--c-sys-color-state-hover)`                                                                                    | `background-color`                                    |
| `--c-tag-blue-background-color`                           | `var(--c-blue-1)`                                                                                                   | `background-color`                                    |
| `--c-tag-blue-background-color-hover`                     | `var(--c-blue-2)`                                                                                                   | `background-color`                                    |
| `--c-tag-blue-border-color`                               | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-blue-border-color-hover`                         | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-blue-icon-color`                                 | `var(--c-blue-6)`                                                                                                   | `color`                                               |
| `--c-tag-blue-text-color`                                 | `var(--c-blue-6)`                                                                                                   | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-border-radius`                                   | `var(--c-sys-radius-sm)`                                                                                            | `border-radius`                                       |
| `--c-tag-border-type`                                     | `solid`                                                                                                             | `border`                                              |
| `--c-tag-border-width`                                    | `var(--c-sys-border-width)`                                                                                         | `border`, `line-height`                               |
| `--c-tag-brand-background-color`                          | `var(--c-brand-1)`                                                                                                  | `background-color`                                    |
| `--c-tag-brand-background-color-hover`                    | `var(--c-brand-2)`                                                                                                  | `background-color`                                    |
| `--c-tag-brand-border-color`                              | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-brand-border-color-hover`                        | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-brand-icon-color`                                | `var(--c-brand-6)`                                                                                                  | `color`                                               |
| `--c-tag-brand-text-color`                                | `var(--c-brand-6)`                                                                                                  | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-close-font-size`                                 | `var(--c-sys-font-size-xs)`                                                                                         | `font-size`                                           |
| `--c-tag-close-margin-left`                               | `var(--c-sys-space-2)`                                                                                              | `margin-inline-start`                                 |
| `--c-tag-custom-text-color`                               | `var(--c-sys-color-content-on-dark)`                                                                                | `color`                                               |
| `--c-tag-cyan-background-color`                           | `var(--c-cyan-1)`                                                                                                   | `background-color`                                    |
| `--c-tag-cyan-background-color-hover`                     | `var(--c-cyan-2)`                                                                                                   | `background-color`                                    |
| `--c-tag-cyan-border-color`                               | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-cyan-border-color-hover`                         | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-cyan-icon-color`                                 | `var(--c-cyan-6)`                                                                                                   | `color`                                               |
| `--c-tag-cyan-text-color`                                 | `var(--c-cyan-6)`                                                                                                   | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-default-background-color`                        | `color-mix(in srgb, var(--c-sys-color-content-primary) var(--c-sys-recipe-tonal-neutral-default), transparent)`     | `background-color`                                    |
| `--c-tag-default-background-color-hover`                  | `var(--c-color-fill-3)`                                                                                             | `background-color`                                    |
| `--c-tag-default-border-color`                            | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-default-border-color-hover`                      | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-default-icon-color`                              | `var(--c-sys-color-content-secondary)`                                                                              | `color`                                               |
| `--c-tag-default-text-color`                              | `var(--c-sys-color-content-primary)`                                                                                | `color`                                               |
| `--c-tag-fade-duration`                                   | `var(--c-sys-motion-duration-fast)`                                                                                 | `transition`                                          |
| `--c-tag-gold-background-color`                           | `var(--c-gold-1)`                                                                                                   | `background-color`                                    |
| `--c-tag-gold-background-color-hover`                     | `var(--c-gold-2)`                                                                                                   | `background-color`                                    |
| `--c-tag-gold-border-color`                               | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-gold-border-color-hover`                         | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-gold-icon-color`                                 | `var(--c-gold-6)`                                                                                                   | `color`                                               |
| `--c-tag-gold-text-color`                                 | `var(--c-gold-6)`                                                                                                   | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-gray-background-color`                           | `var(--c-gray-2)`                                                                                                   | `background-color`                                    |
| `--c-tag-gray-background-color-hover`                     | `var(--c-gray-3)`                                                                                                   | `background-color`                                    |
| `--c-tag-gray-border-color`                               | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-gray-border-color-hover`                         | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-gray-icon-color`                                 | `var(--c-sys-color-content-secondary)`                                                                              | `color`                                               |
| `--c-tag-gray-text-color`                                 | `var(--c-sys-color-content-secondary)`                                                                              | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-green-background-color`                          | `var(--c-green-1)`                                                                                                  | `background-color`                                    |
| `--c-tag-green-background-color-hover`                    | `var(--c-green-2)`                                                                                                  | `background-color`                                    |
| `--c-tag-green-border-color`                              | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-green-border-color-hover`                        | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-green-icon-color`                                | `var(--c-green-6)`                                                                                                  | `color`                                               |
| `--c-tag-green-text-color`                                | `var(--c-green-6)`                                                                                                  | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-icon-margin-right`                               | `var(--c-sys-space-2)`                                                                                              | `margin-inline-end`                                   |
| `--c-tag-lime-background-color`                           | `var(--c-lime-1)`                                                                                                   | `background-color`                                    |
| `--c-tag-lime-background-color-hover`                     | `var(--c-lime-2)`                                                                                                   | `background-color`                                    |
| `--c-tag-lime-border-color`                               | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-lime-border-color-hover`                         | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-lime-icon-color`                                 | `var(--c-lime-6)`                                                                                                   | `color`                                               |
| `--c-tag-lime-text-color`                                 | `var(--c-lime-6)`                                                                                                   | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-magenta-background-color`                        | `var(--c-magenta-1)`                                                                                                | `background-color`                                    |
| `--c-tag-magenta-background-color-hover`                  | `var(--c-magenta-2)`                                                                                                | `background-color`                                    |
| `--c-tag-magenta-border-color`                            | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-magenta-border-color-hover`                      | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-magenta-icon-color`                              | `var(--c-magenta-6)`                                                                                                | `color`                                               |
| `--c-tag-magenta-text-color`                              | `var(--c-magenta-6)`                                                                                                | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-orange-background-color`                         | `var(--c-orange-1)`                                                                                                 | `background-color`                                    |
| `--c-tag-orange-background-color-hover`                   | `var(--c-orange-2)`                                                                                                 | `background-color`                                    |
| `--c-tag-orange-border-color`                             | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-orange-border-color-hover`                       | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-orange-icon-color`                               | `var(--c-orange-6)`                                                                                                 | `color`                                               |
| `--c-tag-orange-text-color`                               | `var(--c-orange-6)`                                                                                                 | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-orangered-background-color`                      | `var(--c-orangered-1)`                                                                                              | `background-color`                                    |
| `--c-tag-orangered-background-color-hover`                | `var(--c-orangered-2)`                                                                                              | `background-color`                                    |
| `--c-tag-orangered-border-color`                          | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-orangered-border-color-hover`                    | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-orangered-icon-color`                            | `var(--c-orangered-6)`                                                                                              | `color`                                               |
| `--c-tag-orangered-text-color`                            | `var(--c-orangered-6)`                                                                                              | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-padding-horizontal`                              | `var(--c-sys-space-4)`                                                                                              | `padding`                                             |
| `--c-tag-padding-vertical`                                | `0`                                                                                                                 | `line-height`, `padding`                              |
| `--c-tag-pinkpurple-background-color`                     | `var(--c-pinkpurple-1)`                                                                                             | `background-color`                                    |
| `--c-tag-pinkpurple-background-color-hover`               | `var(--c-pinkpurple-2)`                                                                                             | `background-color`                                    |
| `--c-tag-pinkpurple-border-color`                         | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-pinkpurple-border-color-hover`                   | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-pinkpurple-icon-color`                           | `var(--c-pinkpurple-6)`                                                                                             | `color`                                               |
| `--c-tag-pinkpurple-text-color`                           | `var(--c-pinkpurple-6)`                                                                                             | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-purple-background-color`                         | `var(--c-purple-1)`                                                                                                 | `background-color`                                    |
| `--c-tag-purple-background-color-hover`                   | `var(--c-purple-2)`                                                                                                 | `background-color`                                    |
| `--c-tag-purple-border-color`                             | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-purple-border-color-hover`                       | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-purple-icon-color`                               | `var(--c-purple-6)`                                                                                                 | `color`                                               |
| `--c-tag-purple-text-color`                               | `var(--c-purple-6)`                                                                                                 | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-red-background-color`                            | `var(--c-red-1)`                                                                                                    | `background-color`                                    |
| `--c-tag-red-background-color-hover`                      | `var(--c-red-2)`                                                                                                    | `background-color`                                    |
| `--c-tag-red-border-color`                                | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-red-border-color-hover`                          | `transparent`                                                                                                       | `border-color`                                        |
| `--c-tag-red-icon-color`                                  | `var(--c-red-6)`                                                                                                    | `color`                                               |
| `--c-tag-red-text-color`                                  | `var(--c-red-6)`                                                                                                    | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-size-lg`                                         | `var(--c-size-7)`                                                                                                   | `height`, `line-height`                               |
| `--c-tag-size-lg-font-size`                               | `var(--c-sys-font-size-md)`                                                                                         | `font-size`                                           |
| `--c-tag-size-md`                                         | `var(--c-size-6)`                                                                                                   | `height`, `line-height`                               |
| `--c-tag-size-md-font-size`                               | `var(--c-sys-font-size-xs)`                                                                                         | `font-size`                                           |
| `--c-tag-size-sm`                                         | `var(--c-size-5)`                                                                                                   | `height`, `line-height`                               |
| `--c-tag-size-sm-font-size`                               | `var(--c-sys-font-size-xs)`                                                                                         | `font-size`                                           |
| `--c-tag-size-xl`                                         | `var(--c-size-8)`                                                                                                   | `height`, `line-height`                               |
| `--c-tag-size-xl-font-size`                               | `var(--c-sys-font-size-md)`                                                                                         | `font-size`                                           |
| `--c-tag-size-xs`                                         | `var(--c-size-4)`                                                                                                   | `height`, `line-height`                               |
| `--c-tag-size-xs-font-size`                               | `var(--c-sys-font-size-xs)`                                                                                         | `font-size`                                           |
| `--c-tag-status-danger-background-color`                  | `var(--c-sys-color-status-danger)`                                                                                  | `background-color`                                    |
| `--c-tag-status-danger-text-color`                        | `var(--c-sys-color-content-on-danger)`                                                                              | `color`                                               |
| `--c-tag-status-info-background-color`                    | `var(--c-sys-color-status-info)`                                                                                    | `background-color`                                    |
| `--c-tag-status-info-text-color`                          | `var(--c-sys-color-content-on-info)`                                                                                | `color`                                               |
| `--c-tag-status-primary-background-color`                 | `var(--c-sys-color-action-primary)`                                                                                 | `background-color`                                    |
| `--c-tag-status-primary-text-color`                       | `var(--c-sys-color-content-on-action)`                                                                              | `color`                                               |
| `--c-tag-status-secondary-background-color`               | `var(--c-sys-color-status-secondary)`                                                                               | `background-color`                                    |
| `--c-tag-status-secondary-text-color`                     | `var(--c-sys-color-content-on-secondary)`                                                                           | `color`                                               |
| `--c-tag-status-success-background-color`                 | `var(--c-sys-color-status-success)`                                                                                 | `background-color`                                    |
| `--c-tag-status-success-text-color`                       | `var(--c-sys-color-content-on-success)`                                                                             | `color`                                               |
| `--c-tag-status-tertiary-background-color`                | `var(--c-sys-color-status-tertiary)`                                                                                | `background-color`                                    |
| `--c-tag-status-tertiary-text-color`                      | `var(--c-sys-color-content-on-tertiary)`                                                                            | `color`                                               |
| `--c-tag-status-warning-background-color`                 | `var(--c-sys-color-status-warning)`                                                                                 | `background-color`                                    |
| `--c-tag-status-warning-text-color`                       | `var(--c-sys-color-content-on-warning)`                                                                             | `color`                                               |
| `--c-tag-text-font-weight`                                | `var(--c-sys-font-weight-medium)`                                                                                   | `font-weight`                                         |
| `--c-tag-variant-default-default-background-color`        | `var(--c-sys-color-status-default)`                                                                                 | `background-color`                                    |
| `--c-tag-variant-default-default-text-color`              | `var(--c-sys-color-content-on-default)`                                                                             | `color`                                               |
| `--c-tag-variant-outline-default-border-color`            | `var(--c-sys-color-border-default)`                                                                                 | `border`                                              |
| `--c-tag-variant-outline-default-color`                   | `var(--c-sys-color-content-primary)`                                                                                | `color`                                               |
| `--c-tag-variant-outline-status-danger-color`             | `var(--c-sys-color-content-danger)`                                                                                 | `border`, `color`                                     |
| `--c-tag-variant-outline-status-info-color`               | `var(--c-sys-color-content-info)`                                                                                   | `border`, `color`                                     |
| `--c-tag-variant-outline-status-primary-color`            | `var(--c-sys-color-content-brand)`                                                                                  | `border`, `color`                                     |
| `--c-tag-variant-outline-status-secondary-color`          | `var(--c-sys-color-content-secondary)`                                                                              | `border`, `color`                                     |
| `--c-tag-variant-outline-status-success-color`            | `var(--c-sys-color-content-success)`                                                                                | `border`, `color`                                     |
| `--c-tag-variant-outline-status-tertiary-color`           | `var(--c-sys-color-content-tertiary)`                                                                               | `border`, `color`                                     |
| `--c-tag-variant-outline-status-warning-color`            | `var(--c-sys-color-content-warning)`                                                                                | `border`, `color`                                     |
| `--c-tag-variant-tonal-status-danger-background-color`    | `color-mix(in srgb, var(--c-sys-color-content-danger) var(--c-sys-recipe-tonal-mix), transparent)`                  | `background-color`                                    |
| `--c-tag-variant-tonal-status-danger-text-color`          | `var(--c-sys-color-content-danger)`                                                                                 | `color`                                               |
| `--c-tag-variant-tonal-status-info-background-color`      | `color-mix(in srgb, var(--c-sys-color-content-info) var(--c-sys-recipe-tonal-mix), transparent)`                    | `background-color`                                    |
| `--c-tag-variant-tonal-status-info-text-color`            | `var(--c-sys-color-content-info)`                                                                                   | `color`                                               |
| `--c-tag-variant-tonal-status-primary-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-brand) var(--c-sys-recipe-tonal-mix), transparent)`                   | `background-color`                                    |
| `--c-tag-variant-tonal-status-primary-text-color`         | `var(--c-sys-color-content-brand)`                                                                                  | `color`                                               |
| `--c-tag-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) var(--c-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color`                                    |
| `--c-tag-variant-tonal-status-secondary-text-color`       | `var(--c-sys-color-content-secondary)`                                                                              | `color`                                               |
| `--c-tag-variant-tonal-status-success-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-success) var(--c-sys-recipe-tonal-mix), transparent)`                 | `background-color`                                    |
| `--c-tag-variant-tonal-status-success-text-color`         | `var(--c-sys-color-content-success)`                                                                                | `color`                                               |
| `--c-tag-variant-tonal-status-tertiary-background-color`  | `color-mix(in srgb, var(--c-sys-color-content-tertiary) var(--c-sys-recipe-tonal-neutral-tertiary), transparent)`   | `background-color`                                    |
| `--c-tag-variant-tonal-status-tertiary-text-color`        | `var(--c-sys-color-content-tertiary)`                                                                               | `color`                                               |
| `--c-tag-variant-tonal-status-warning-background-color`   | `color-mix(in srgb, var(--c-sys-color-content-warning) var(--c-sys-recipe-tonal-mix), transparent)`                 | `background-color`                                    |
| `--c-tag-variant-tonal-status-warning-text-color`         | `var(--c-sys-color-content-warning)`                                                                                | `color`                                               |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-tag-blue-border-color: transparent;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.
