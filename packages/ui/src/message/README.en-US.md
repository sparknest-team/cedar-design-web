---
lang: en-US
permalink: /en/components/message/
---

# Message

Show brief feedback about an action.

## Basic examples

### Basic usage

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Type

<demo src="./__demos__/type.vue"></demo>

### Variant

The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border).

Exceptions from close/closed notification callbacks do not retain closed entries or empty manager hosts. Resource cleanup is independent of callback execution.

<demo src="./__demos__/variant.en-US.vue"></demo>

### Appearance Lab

Enable the loading icon to set its display time in seconds. The example starts at 3 seconds. Enter 0 to keep the message open. The example converts seconds to milliseconds for the duration option. Turn on the overlay to block background clicks with either a regular or a loading message. Opacity ranges from 0 (transparent) to 1 (opaque) and starts at 0.6.

- `status`: Selects the semantic state.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

## Layout and arrangement

### Location

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Content, icons and close-button spacing follow reading order. Direction changes do not alter message type, timers or closing. Programmatic calls use explicit configuration or document direction.

<demo src="./__demos__/location.vue"></demo>

## Content and presentation

### Time

<demo src="./__demos__/time.vue"></demo>

### Update

<demo src="./__demos__/update.vue"></demo>

### Pause On Hover

<demo src="./__demos__/pause-on-hover.vue"></demo>

### Component

- `status`: Selects the semantic state.

`Message.Component` forwards `id`, `class`, `style`, `aria-*` and native event listeners to its actual `role="alert"` region: the Cedar message root or the Maple inner visible panel. Each attribute is applied once. Required internal roles and classes remain; component lifecycle listeners such as `open` are not bound as DOM listeners. Native attributes update with the parent in both inline and Teleport modes. `dir` continues to determine reading direction. A function service `id` identifies the message for updates and is separate from a component native DOM `id`.

<demo src="./__demos__/component.vue"></demo>

## Customization and slots

### Custom Icon

<demo src="./__demos__/custom-icon.vue"></demo>

## Interaction and control

### Closable

<demo src="./__demos__/closable.vue"></demo>

### Loading

<demo src="./__demos__/loading.vue"></demo>

<demo src="./__demos__/multiple.vue"></demo>

## API

### Message Options

| Prop                 | Description                                                                                                        | Type                                                         | Default                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ | ----------------------- |
| `open`               | Controlled visibility Supports `v-model:open`.                                                                     | `boolean`                                                    | `false`                 |
| id                   | Unique queue identifier; the same id updates the existing instance                                                 | `string \| number`                                           | Automatically generated |
| status               | Semantic status                                                                                                    | `default \| primary \| info \| success \| warning \| danger` | `default`               |
| `loading`            | Show a spinner in place of the built-in status icon. Color still follows status.                                   | `boolean`                                                    | `false`                 |
| `overlay`            | Show a backdrop that blocks background clicks. Applies to all messages.                                            | `boolean`                                                    | `false`                 |
| `overlayClass`       | Custom backdrop class.                                                                                             | `string`                                                     | `undefined`             |
| `overlayStyle`       | Custom backdrop style. The default theme uses black at 60% opacity.                                                | `CSSProperties`                                              | `undefined`             |
| variant              | Visual emphasis                                                                                                    | `default \| standard \| text \| outline \| tonal`            | `default`               |
| position             | Region of the message itself in the viewport: top/center/bottom, default top. Not positioned relative to a trigger | `top \| center \| bottom`                                    | `top`                   |
| content              | Content                                                                                                            | `MessageContent`                                             | -                       |
| icon                 | Custom icon                                                                                                        | `MessageContent`                                             | -                       |
| action               | Action-area content                                                                                                | `MessageContent`                                             | -                       |
| duration             | Auto-close duration in ms; `0` disables automatic closing                                                          | `number`                                                     | `3000`                  |
| showIcon             | All statuses show an icon by default. Set to `false` to hide it.                                                   | `boolean`                                                    | `true`                  |
| closable             | Show the close button                                                                                              | `boolean`                                                    | `false`                 |
| pauseOnHover         | Pause while hovered                                                                                                | `boolean`                                                    | `false`                 |
| resetOnUpdate        | Whether same-id updates reset the complete duration                                                                | `boolean`                                                    | `false`                 |
| closeButtonAriaLabel | Close button label                                                                                                 | `string`                                                     | `Close message`         |
| popupContainer       | Mount container; function-call queues are isolated by container and position                                       | `string \| HTMLElement \| false`                             | `body`                  |

Function options additionally accept `onOpen / onOpened / onClose / onClosed`. Close callbacks receive the current `id`.

### Message Events

| Event         | When it fires                              | Listener arguments |
| ------------- | ------------------------------------------ | ------------------ |
| `update:open` | The message requests dismissal with false. | `open: boolean`    |
| `open`        | The enter transition starts.               | None               |
| `opened`      | The enter transition finishes.             | None               |
| `close`       | The leave transition starts.               | None               |
| `closed`      | The leave transition finishes.             | None               |

`update:open`, `open`, `opened`, `close`, and `closed`, emitted once per visibility cycle. When an initially open message hydrates, it skips the initial enter animation and emits `opened` after `open` on mount.

When the message reopens, it emits `opened` from Vue’s `after-enter` hook. If the browser delays animation frames, the final visual state can appear after this event.

### Message Methods

| Method                                            | Description                                         |
| ------------------------------------------------- | --------------------------------------------------- |
| `Message(options \| string)`                      | Open a default message                              |
| `Message.primary/info/success/warning/error(...)` | Open a message with the corresponding status        |
| `Message.loading(...)`                            | Sets `loading: true` and defaults to `duration: 0`. |
| `Message.clear(position?)`                        | Clear all messages or a specified position          |
| `Message.setDefaultOptions(options)`              | Set defaults for subsequent calls                   |
| `Message.resetDefaultOptions()`                   | Restore defaults                                    |

Returns `{ close() }`; repeated calls do not repeat closing. A handle owns a specific message item: it remains valid for same-id updates of that item, but cannot close a new item after the old item completed leaving and its id was reused.

The optional second appContext argument applies to each message: injections, registered components, global properties and error handling use that application context. It does not capture a local Provider at the call site. Applications still share one queue and chronological stack per target/position; Message.clear continues clearing across applications. Each call uses its explicit context, then the current install default. An update with no available context retains the existing item scope. Switching a same-id item to another available context remounts its presentation and restarts its duration while keeping its business handle valid; other items keep their presentation and timers.

`Message.Component` retains its real Props and instance types. Its `restartTimer()` instance method resets only while active, open and resetOnUpdate=true. It is not a service-handle method; while hover-paused, it resets only the saved remaining duration.

| Component instance method | Description                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| restartTimer()            | Reset the current duration, subject to active, open, resetOnUpdate and hover-pause state |

`MessageContent` is `VNodeChild | (() => VNodeChild)`: text, numbers, empty boolean children, VNodes, nested child arrays and synchronous render functions. Arbitrary plain objects and asynchronous tasks are not renderable content. content, icon and action share this protocol; local slots take precedence. Numeric zero renders as text in the content, icon and action regions.

duration must be finite and nonnegative. Negative values, NaN and Infinity do not schedule automatic closure and trigger development prop validation. Zero stays open; restartTimer follows the same rules.

### Message Slots

| Slot      | Description      | Arguments |
| --------- | ---------------- | --------- |
| `default` | Message content. | —         |
| `icon`    | Message icon.    | —         |
| `action`  | Message action.  | —         |

A teleported Message keeps its placement and actions through its leave transition when a Card is expanded.

Messages automatically stay above active popups in the current document and track newly opened popups and explicit `zIndex` changes. They do not take over dialog focus or Esc handling. `--c-message-z-index` sets the minimum message stacking level. Custom mount containers must still avoid ancestor stacking contexts and clipping constraints.

## Types

```ts
import { Message, type MessageInstance, type MessageProps } from '@cedar-design/ui-vue'
```

## CSS Variables

Colors use `--c-message-{variant}-{status}-{bg|content-color|icon-color|border-color|close-color}`. bg sets the panel background; content-color sets body/action text unless separately styled; icon-color sets status icons; border-color sets borders; close-color sets close controls. With a custom background, verify all three foregrounds. Geometry retains platform density rather than forcing equal defaults. Variables must affect actual Teleport-container ancestors.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition                                                                                                                                                                 | Affected styles                            |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `--c-message-border-radius`                   | `var(--c-border-radius-sm)`                                                                                                                                                         | `border-radius`                            |
| `--c-message-border-style`                    | `solid`                                                                                                                                                                             | `border`                                   |
| `--c-message-border-width`                    | `1px`                                                                                                                                                                               | `border`                                   |
| `--c-message-box-shadow`                      | `var(--c-shadow2-down)`                                                                                                                                                             | `box-shadow`                               |
| `--c-message-close-btn-margin-left`           | `var(--c-spacing-4)`                                                                                                                                                                | `margin-inline-start`                      |
| `--c-message-close-icon-font-size`            | `12px`                                                                                                                                                                              | `font-size`                                |
| `--c-message-close-icon-hover-opacity`        | `0.08`                                                                                                                                                                              | `opacity`                                  |
| `--c-message-close-icon-hover-size`           | `20px`                                                                                                                                                                              | `height`, `width`                          |
| `--c-message-content-font-size`               | `var(--c-font-size-body-3)`                                                                                                                                                         | `font-size`                                |
| `--c-message-default-danger-bg`               | `var(--c-sys-color-status-danger)`                                                                                                                                                  | `background-color`                         |
| `--c-message-default-danger-border-color`     | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-default-danger-close-color`      | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-danger-content-color`    | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-danger-icon-color`       | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-default-bg`              | `var(--c-color-black)`<br>`rgb(var(--c-gray-9))` (`:root[cedar-theme="dark"]`)                                                                                                      | `background-color`                         |
| `--c-message-default-default-border-color`    | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-default-default-close-color`     | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme="dark"]`)                                                                        | `color`                                    |
| `--c-message-default-default-content-color`   | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme="dark"]`)                                                                        | `color`                                    |
| `--c-message-default-default-icon-color`      | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme="dark"]`)                                                                        | `color`                                    |
| `--c-message-default-info-bg`                 | `var(--c-sys-color-status-info)`                                                                                                                                                    | `background-color`                         |
| `--c-message-default-info-border-color`       | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-default-info-close-color`        | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-info-content-color`      | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-info-icon-color`         | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-primary-bg`              | `var(--c-sys-color-action-primary)`                                                                                                                                                 | `background-color`                         |
| `--c-message-default-primary-border-color`    | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-default-primary-close-color`     | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-primary-content-color`   | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-primary-icon-color`      | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-success-bg`              | `var(--c-sys-color-status-success)`                                                                                                                                                 | `background-color`                         |
| `--c-message-default-success-border-color`    | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-default-success-close-color`     | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-success-content-color`   | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-success-icon-color`      | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-warning-bg`              | `var(--c-sys-color-status-warning)`                                                                                                                                                 | `background-color`                         |
| `--c-message-default-warning-border-color`    | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-default-warning-close-color`     | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-warning-content-color`   | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-default-warning-icon-color`      | `var(--c-sys-color-content-on-dark)`                                                                                                                                                | `color`                                    |
| `--c-message-icon-font-size`                  | `20px`                                                                                                                                                                              | `font-size`                                |
| `--c-message-icon-margin-right`               | `var(--c-spacing-4)`                                                                                                                                                                | `margin-inline-end`, `margin-inline-start` |
| `--c-message-margin-bottom`                   | `var(--c-spacing-7)`                                                                                                                                                                | `margin-bottom`                            |
| `--c-message-padding-bottom`                  | `var(--c-spacing-5)`                                                                                                                                                                | `padding`                                  |
| `--c-message-padding-left`                    | `var(--c-spacing-7)`                                                                                                                                                                | `padding`                                  |
| `--c-message-padding-right`                   | `var(--c-spacing-7)`                                                                                                                                                                | `padding`                                  |
| `--c-message-padding-top`                     | `var(--c-spacing-5)`                                                                                                                                                                | `padding`                                  |
| `--c-message-text-danger-bg`                  | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`                         |
| `--c-message-text-danger-border-color`        | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-text-danger-close-color`         | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `color`                                    |
| `--c-message-text-danger-content-color`       | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `color`                                    |
| `--c-message-text-danger-icon-color`          | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `color`                                    |
| `--c-message-text-default-bg`                 | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`                         |
| `--c-message-text-default-border-color`       | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-text-default-close-color`        | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-text-default-content-color`      | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-text-default-icon-color`         | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-text-info-bg`                    | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`                         |
| `--c-message-text-info-border-color`          | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-text-info-close-color`           | `var(--c-sys-color-content-info)`                                                                                                                                                   | `color`                                    |
| `--c-message-text-info-content-color`         | `var(--c-sys-color-content-info)`                                                                                                                                                   | `color`                                    |
| `--c-message-text-info-icon-color`            | `var(--c-sys-color-content-info)`                                                                                                                                                   | `color`                                    |
| `--c-message-text-primary-bg`                 | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`                         |
| `--c-message-text-primary-border-color`       | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-text-primary-close-color`        | `var(--c-sys-color-content-brand)`                                                                                                                                                  | `color`                                    |
| `--c-message-text-primary-content-color`      | `var(--c-sys-color-content-brand)`                                                                                                                                                  | `color`                                    |
| `--c-message-text-primary-icon-color`         | `var(--c-sys-color-content-brand)`                                                                                                                                                  | `color`                                    |
| `--c-message-text-success-bg`                 | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`                         |
| `--c-message-text-success-border-color`       | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-text-success-close-color`        | `var(--c-sys-color-content-success)`                                                                                                                                                | `color`                                    |
| `--c-message-text-success-content-color`      | `var(--c-sys-color-content-success)`                                                                                                                                                | `color`                                    |
| `--c-message-text-success-icon-color`         | `var(--c-sys-color-content-success)`                                                                                                                                                | `color`                                    |
| `--c-message-text-warning-bg`                 | `var(--c-sys-color-surface-overlay)`                                                                                                                                                | `background-color`                         |
| `--c-message-text-warning-border-color`       | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-text-warning-close-color`        | `var(--c-sys-color-content-warning)`                                                                                                                                                | `color`                                    |
| `--c-message-text-warning-content-color`      | `var(--c-sys-color-content-warning)`                                                                                                                                                | `color`                                    |
| `--c-message-text-warning-icon-color`         | `var(--c-sys-color-content-warning)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-danger-bg`                 | `color-mix(in srgb, var(--c-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-danger) 18%, transparent)` (`:root[cedar-theme="dark"]`)    | `background-color`                         |
| `--c-message-tonal-danger-border-color`       | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-tonal-danger-close-color`        | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-danger-content-color`      | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-danger-icon-color`         | `var(--c-sys-color-content-danger)`                                                                                                                                                 | `color`                                    |
| `--c-message-tonal-default-bg`                | `color-mix(in srgb, var(--c-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 12%, transparent)` (`:root[cedar-theme="dark"]`) | `background-color`                         |
| `--c-message-tonal-default-border-color`      | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-tonal-default-close-color`       | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-default-content-color`     | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-default-icon-color`        | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-info-bg`                   | `color-mix(in srgb, var(--c-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-info) 18%, transparent)` (`:root[cedar-theme="dark"]`)        | `background-color`                         |
| `--c-message-tonal-info-border-color`         | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-tonal-info-close-color`          | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-info-content-color`        | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-info-icon-color`           | `var(--c-sys-color-content-info)`                                                                                                                                                   | `color`                                    |
| `--c-message-tonal-primary-bg`                | `color-mix(in srgb, var(--c-sys-color-action-primary) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-action-primary) 18%, transparent)` (`:root[cedar-theme="dark"]`)  | `background-color`                         |
| `--c-message-tonal-primary-border-color`      | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-tonal-primary-close-color`       | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-primary-content-color`     | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-primary-icon-color`        | `var(--c-sys-color-content-brand)`                                                                                                                                                  | `color`                                    |
| `--c-message-tonal-success-bg`                | `color-mix(in srgb, var(--c-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-success) 18%, transparent)` (`:root[cedar-theme="dark"]`)  | `background-color`                         |
| `--c-message-tonal-success-border-color`      | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-tonal-success-close-color`       | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-success-content-color`     | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-success-icon-color`        | `var(--c-sys-color-content-success)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-warning-bg`                | `color-mix(in srgb, var(--c-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-warning) 18%, transparent)` (`:root[cedar-theme="dark"]`)  | `background-color`                         |
| `--c-message-tonal-warning-border-color`      | `transparent`                                                                                                                                                                       | `border-color`                             |
| `--c-message-tonal-warning-close-color`       | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-warning-content-color`     | `var(--c-sys-color-content-primary)`                                                                                                                                                | `color`                                    |
| `--c-message-tonal-warning-icon-color`        | `var(--c-sys-color-content-warning)`                                                                                                                                                | `color`                                    |
| `--c-message-transition-duration`             | `var(--c-transition-duration-1)`                                                                                                                                                    | `animation`, `transition`                  |
| `--c-message-transition-duration-icon`        | `var(--c-transition-duration-4)`                                                                                                                                                    | `animation`                                |
| `--c-message-transition-timing-function`      | `var(--c-transition-timing-function-linear)`                                                                                                                                        | `animation`, `transition`                  |
| `--c-message-transition-timing-function-icon` | `var(--c-transition-timing-function-overshoot)`                                                                                                                                     | `animation`                                |
| `--c-message-wrapper-margin-bottom`           | `var(--c-spacing-12)`                                                                                                                                                               | `bottom`                                   |
| `--c-message-wrapper-margin-top`              | `var(--c-spacing-12)`                                                                                                                                                               | `top`                                      |
| `--c-message-wrapper-padding-horizontal`      | `var(--c-spacing-5)`                                                                                                                                                                | `padding`                                  |
| `--c-message-z-index`                         | `var(--c-z-index-message)`                                                                                                                                                          | `z-index`                                  |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-message-border-radius: var(--c-border-radius-sm);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
