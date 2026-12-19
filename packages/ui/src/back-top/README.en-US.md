---
permalink: /en/components/back-top/
lang: en-US
---

# BackTop

Visibility RAF and JS duration/easing interpolation have separate ownership. Old listeners/canceled or consumed frames cannot replay after target replacement/deactivation/disposal. Recheck after custom easing before writing; RAF/cancel/time origin use the target owner window. Retained inactive/disposed commands are inert, activation does not resume old animation. Scoped14/full30 per copy pass using controlled queues/iframe, not native browser/OS proof. Default200ms/API remain; no CSS token added.

A native button that scrolls the page or an explicit container to the top.

## Basic examples

### Basic usage

<demo src="./__demos__/basic.en-US.vue"></demo>

## Customization and slots

### Custom position

<demo src="./__demos__/custom-position.en-US.vue"></demo>

## Interaction and control

### Switch scroll container

<demo src="./__demos__/container.en-US.vue"></demo>

### Content and events

<demo src="./__demos__/custom.en-US.vue"></demo>

The examples use isolated local containers. Omit `target-container` to listen to the page, not the nearest scrollable ancestor. A selector that is invalid or missing hides the button; use a reactive getter for a container mounted asynchronously. `popup-container` controls where the button renders, not what scrolls.

## Lifecycle and edge cases

### Scheduling Lifecycle

duration must be finite, nonnegative milliseconds; zero scrolls immediately. Invalid durations produce Vue prop validation warnings in development and retain the immediate-completion runtime fallback. The easing presets are linear, quartOut and easeInOutCubic; invalid names warn and fall back to quartOut. A custom function receives progress from 0 to 1: finite results are clamped to 0–1, while nonfinite or nonnumeric results use the current linear progress. Promises are not awaited. Thrown errors propagate unchanged to the calling environment; that frame schedules no further animation, and scrollToTop can retry. No click success or extra error event is fabricated.

<demo src="./__demos__/scheduler-lifecycle.en-US.vue"></demo>

## API

### BackTop Props

| Prop               | Description                                                | Type                                                                           | Default         |
| ------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------- |
| `target-container` | Scroll target; omitted means page                          | `string \| HTMLElement \| (() => HTMLElement \| null \| undefined)`            | `—`             |
| `popup-container`  | Render target; false renders locally                       | `string \| HTMLElement \| false`                                               | `body`          |
| `visible-height`   | Inclusive scroll threshold in px, numeric strings accepted | `number \| string`                                                             | `200`           |
| `duration`         | Animation duration in ms; 0 is immediate                   | `number`                                                                       | `200`           |
| `easing`           | Built-in curve or normalized progress function             | `'linear' \| 'quartOut' \| 'easeInOutCubic' \| ((progress: number) => number)` | `'quartOut'`    |
| `right`            | Right offset; number in px, string accepts CSS units       | `number \| string`                                                             | `—`             |
| `bottom`           | Bottom offset; number in px, string accepts CSS units      | `number \| string`                                                             | `—`             |
| `elevation`        | Shadow level; true uses level 2                            | `boolean \| number`                                                            | `true`          |
| `aria-label`       | Accessible name                                            | `string`                                                                       | `'Back to top'` |

When `popup-container=false`, the button is positioned absolutely; give its containing block `position: relative`. Repeated clicks replace the previous animation; changing target, deactivation and unmount cancel queued work. Reduced-motion preference skips animation. Horizontal scroll position is preserved.

### BackTop Events

| Event   | Description                  | Arguments           |
| ------- | ---------------------------- | ------------------- |
| `click` | emitted once per activation. | `event: MouseEvent` |

### BackTop Slots

| Slot      | Description                                                                                            | Arguments |
| --------- | ------------------------------------------------------------------------------------------------------ | --------- |
| `default` | noninteractive text or icons. The root is already a native button; do not nest another Button or link. | —         |

### BackTop Methods

| Method        | Description                                                      | Arguments |
| ------------- | ---------------------------------------------------------------- | --------- |
| `scrollToTop` | scrolls the current target without emitting an additional click. | —         |

Tab focuses the visible button; Enter / Space activates it. Hidden buttons are not focusable.

## Types

```ts
import { BackTop, type BackTopInstance, type BackTopProps } from '@cedar-design/ui-vue'
```

### Imports and event types

The subentry default component and the named components from the subentry and root are the same component. Props includes actual listener parameters. Events remain notifications and do not await returned Promises. Use only the documented instance methods.

```ts
import { BackTop as RootBackTop } from '@cedar-design/ui-vue'
import type { BackTopInstance, BackTopProps } from '@cedar-design/ui-vue'
import BackTop, { BackTop as NamedBackTop } from '@cedar-design/ui-vue/back-top'
import type { BackTopProps as SubBackTopProps } from '@cedar-design/ui-vue/back-top'

const options: BackTopProps = { onClick: (event: MouseEvent) => event.preventDefault() }
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                              | Default / condition                 | Affected styles   |
| ------------------------------------- | ----------------------------------- | ----------------- |
| `--c-back-top-background-color`       | `var(--c-sys-color-surface-raised)` | `background`      |
| `--c-back-top-bottom`                 | `40px`                              | `bottom`          |
| `--c-back-top-button-border-radius`   | `50%`                               | `border-radius`   |
| `--c-back-top-button-size`            | `var(--c-sys-control-touch-target)` | `height`, `width` |
| `--c-back-top-focus-color`            | `var(--c-sys-color-action-primary)` | Component styling |
| `--c-back-top-focus-offset`           | `2px`                               | Component styling |
| `--c-back-top-focus-width`            | `2px`                               | Component styling |
| `--c-back-top-font-size`              | `var(--c-sys-font-size-md)`         | `font-size`       |
| `--c-back-top-hover-background-color` | `var(--c-sys-color-state-hover)`    | `background`      |
| `--c-back-top-icon-size`              | `20px`                              | `height`, `width` |
| `--c-back-top-right`                  | `40px`                              | `right`           |
| `--c-back-top-text-color`             | `var(--c-sys-color-content-brand)`  | `color`           |
| `--c-back-top-z-index`                | `var(--c-z-index-local-sticky)`     | `z-index`         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-back-top-background-color: var(--c-sys-color-surface-raised);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
