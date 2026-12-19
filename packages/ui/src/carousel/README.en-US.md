---
lang: en-US
permalink: /en/components/carousel/
---

# Carousel

Present a sequence of slides that users can navigate or play automatically.

## Basic examples

### Basic usage

<demo src="./__demos__/basic.vue"></demo>

## Direction and layout

### Vertical

- `orientation`: Controls the content direction.

<demo src="./__demos__/vertical.vue"></demo>

### Multi Slides

Preview configuration: `:slides-per-view="2.5"`, `:space-between="10"`, `:model-value="current"`, `:loop="loop"`.

<demo src="./__demos__/multi-slides.en-US.vue"></demo>

### Centered Slides

Preview configuration: `:slides-per-view="1.5"`, `:space-between="10"`, `centered-slides`.

<demo src="./__demos__/centered-slides.vue"></demo>

### Auto Sized

- `height`: Constrains the component height.

<demo src="./__demos__/auto-sized.en-US.vue"></demo>

## Navigation and effects

### Navigation

Preview configuration: `show-arrow="always"`, `show-arrow="hover"`.

<demo src="./__demos__/navigation.vue"></demo>

### Indicator style and position

All indicator presets use the same three local slides and active-slide model. Click an indicator or a navigation arrow in any specimen: every specimen changes to the same slide. The first group compares dot, line and slider; the second compares top and outer positions. The grid stacks on narrow screens.

<demo src="./__demos__/indicator-comparison.en-US.vue"></demo>

### Transition effects

Change adjacent slides to compare fade, card and slide effects independently of autoplay and input methods.

<demo src="./__demos__/effect-comparison.en-US.vue"></demo>

### Custom Indicator

<demo src="./__demos__/custom-indicator.en-US.vue"></demo>

## Playback and interaction

### Forbid Loop

Preview configuration: `:loop="false"`.

<demo src="./__demos__/forbid-loop.vue"></demo>

### Autoplay

- `height`: Constrains the component height.

<demo src="./__demos__/autoplay.en-US.vue"></demo>

### Auto Play Hover

Preview configuration: `:auto-play="{ interval: 2000, hoverToPause: true }"`.

<demo src="./__demos__/auto-play-hover.vue"></demo>

### Trigger

Preview configuration: `trigger="hover"`.

<demo src="./__demos__/trigger.vue"></demo>

### Mousewheel

Preview configuration: `mousewheel`.

<demo src="./__demos__/mousewheel.vue"></demo>

### Keyboard

Preview configuration: `keyboard`.

<demo src="./__demos__/keyboard.vue"></demo>

### Change Event

<demo src="./__demos__/change-event.vue"></demo>

### Controlled

- `height`: Constrains the component height.

<demo src="./__demos__/controlled.en-US.vue"></demo>

### Interactive Content

- `height`: Constrains the component height.

<demo src="./__demos__/interactive-content.en-US.vue"></demo>

## Lifecycle

### Scheduler Lifecycle

- `height`: Constrains the component height.

<demo src="./__demos__/scheduler-lifecycle.en-US.vue"></demo>

## Looping and autoplay

Each slide always has one component instance. Ordinary previous/next navigation recycles positions after the departing slide exits. Multi-slide or centered jumps that would require one slide in two positions settle immediately without animation, cloning interactive content or queuing unlimited transitions. Fewer items than visible slides are not cloned to fill space. Accessible names follow global Locale; explicit label props take precedence.

Native root listeners such as `keydown`, `mouseenter`, `mouseleave`, `focusin` and `focusout` run alongside internal navigation and autoplay pause handling. Native `.once` listeners fire once for the root element lifetime.

`space-between` also accepts valid CSS lengths such as percentages and `calc()`. Multi-slide layout uses unscaled CSS pixels, so ancestor scaling does not change the gap-to-slide proportion.

If a focused slide becomes inaccessible through navigation or removal, focus moves to the carousel container. Focus in a still-visible slide or outside the carousel is preserved. The container is programmatically focusable but is not in the Tab order unless `keyboard` is enabled; an explicit `tabindex` remains under caller control.

The autoplay example sets `auto-play=false` on focus entry and provides an external switch for an explicit restart. The component itself only pauses temporarily while focus is inside; playback resumes on blur. This differs from the WAI-ARIA APG recommendation to stop on focus until the user explicitly restarts, and is not a claim of full APG conformance; applications requiring that behavior should control playback state. Reduced motion disables transitions but does not by itself stop automatic navigation.

Slide numbers start at 1; finite fractions are truncated toward zero and then wrapped or clamped according to `loop`. Finite `move-speed` values use non-negative milliseconds; non-finite values use the CSS transition duration. The root is a named region and default indicator buttons have localized slide names and current state; their container has no separate group name. `line` and `slider` share the same default bar dimensions; `slider` can grow into available container space and is not draggable.

## API

### Carousel Props

Use ordinary `v-model`. `modelValue` is the current slide number, starting at 1. `defaultValue` initializes uncontrolled state only on creation; later changes do not reset it. An explicit bound value takes precedence. Initialization does not emit `update:modelValue`.

| Prop                         | Description                                                                                                      | Type                                          | Default             |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------- |
| `model-value`                | Controlled one-based slide number                                                                                | `number`                                      | `undefined`         |
| `default-value`              | Uncontrolled initial index                                                                                       | `number`                                      | `1`                 |
| `loop`                       | Loop without duplicating instances                                                                               | `boolean`                                     | `true`              |
| `auto-play`                  | Autoplay configuration                                                                                           | `boolean \| number \| CarouselAutoPlayConfig` | `false`             |
| `move-speed`                 | Explicit duration in milliseconds                                                                                | `number`                                      | `undefined (token)` |
| `trigger`                    | Indicator trigger                                                                                                | `click \| hover`                              | `click`             |
| `orientation`                | Horizontal/vertical axis of carousel sliding, default horizontal; does not determine indicator position          | `horizontal \| vertical`                      | `horizontal`        |
| `show-arrow`                 | Arrow visibility                                                                                                 | `always \| hover \| never`                    | `always`            |
| `arrow-class`                | Additional arrow class                                                                                           | `string`                                      | `undefined`         |
| `indicator`                  | Show indicators                                                                                                  | `boolean`                                     | `true`              |
| `indicator-type`             | Indicator appearance                                                                                             | `dot \| line \| slider`                       | `dot`               |
| `indicator-position`         | Indicator edge or outer region of the carousel container, default bottom. Not a trigger-relative popup placement | `bottom \| top \| left \| right \| outer`     | `bottom`            |
| `indicator-class`            | Additional indicator class                                                                                       | `string`                                      | `undefined`         |
| `indicator-color`            | Custom indicator background                                                                                      | `string`                                      | `undefined`         |
| `height`                     | Container height; numbers are px                                                                                 | `number \| string`                            | `undefined`         |
| `transition-timing-function` | Explicit timing function                                                                                         | `string`                                      | `undefined (token)` |
| `touchable`                  | Touch dragging                                                                                                   | `boolean`                                     | `true`              |
| `draggable`                  | Mouse dragging, independent of touch                                                                             | `boolean`                                     | `false`             |
| `mousewheel`                 | Wheel navigation                                                                                                 | `boolean`                                     | `false`             |
| `keyboard`                   | Scoped arrow/Home/End navigation                                                                                 | `boolean`                                     | `false`             |
| `slides-per-view`            | Visible count; auto uses item size                                                                               | `number \| auto`                              | `1`                 |
| `space-between`              | Item gap; numbers/numeric strings are px                                                                         | `number \| string`                            | `0`                 |
| `effect`                     | Effect; all supported by both libraries                                                                          | `slide \| fade \| card`                       | `slide`             |
| `centered-slides`            | Center active slide                                                                                              | `boolean`                                     | `false`             |
| `aria-label`                 | Carousel accessible name                                                                                         | `string`                                      | Locale              |
| `previous-button-aria-label` | Previous button accessible name                                                                                  | `string`                                      | Locale              |
| `next-button-aria-label`     | Next button accessible name                                                                                      | `string`                                      | Locale              |

### Model and interaction

Public slide numbers start at 1. Controlled actions emit update:model-value, then change(slideNumber, previousSlideNumber, isManual), and do not move until the parent accepts current. External assignments do not emit change. Method option event:false suppresses only change, not the model proposal. isManual is true for user actions and false for autoplay.

loop moves existing children across boundaries without cloning component instances. Without looping or centering, the final viewport is clamped to avoid empty space; selection can move within the final visible group without moving the track. Partly visible slides remain accessible; fully offscreen slides are inert. fade displays one slide. auto uses explicit CarouselItem width horizontally or height vertically; vertical mode requires a container height. Only CarouselItem children, including those inside Vue Fragments, count as slides; comments and ordinary elements do not.

auto-play=true uses 3000ms and pauses on hover; a number sets milliseconds without hover pausing; an object configures interval/hoverToPause. Focus within, dragging, hidden documents/ancestors and KeepAlive deactivation always pause playback. Reduced-motion preferences are respected. Interactive children such as inputs/buttons keep native behavior; mark custom interactive areas with data-carousel-no-drag. show-arrow=hover also shows arrows on keyboard focus.

### Carousel Events

| Event              | Arguments                                                           |
| ------------------ | ------------------------------------------------------------------- |
| update:model-value | slideNumber: number                                                 |
| change             | slideNumber: number, previousSlideNumber: number, isManual: boolean |

### Carousel Slots

| Slot                    | Arguments                                                 |
| ----------------------- | --------------------------------------------------------- |
| default                 | CarouselItem                                              |
| prev / next / indicator | { slideNumber, length, hovering, prev, next, to, resize } |

### Carousel Methods

| Method      | Signature                                                  |
| ----------- | ---------------------------------------------------------- |
| prev / next | (options?: CarouselToOptions) => void                      |
| to          | (slideNumber: number, options?: CarouselToOptions) => void |
| resize      | () => void                                                 |

CarouselItem has no own props, events or methods. Its default slot supplies slide content.

## Types

```ts
import {
  Carousel,
  CarouselItem,
  type CarouselInstance,
  type CarouselItemInstance,
  type CarouselItemProps,
  type CarouselProps,
} from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                     | Default / condition                     | Affected styles                  |
| -------------------------------------------- | --------------------------------------- | -------------------------------- |
| `--c-carousel-arrow-background-color`        | `rgb(0 0 0 / 35%)`                      | `background`                     |
| `--c-carousel-arrow-background-color-hover`  | `rgb(0 0 0 / 55%)`                      | `background`                     |
| `--c-carousel-arrow-color`                   | `var(--c-sys-color-content-on-dark)`    | `color`                          |
| `--c-carousel-arrow-disabled-opacity`        | `0.4`                                   | `opacity`                        |
| `--c-carousel-arrow-font-size`               | `var(--c-sys-font-size-xl)`             | `font-size`                      |
| `--c-carousel-arrow-margin`                  | `var(--c-sys-space-4)`                  | `bottom`, `left`, `right`, `top` |
| `--c-carousel-arrow-size`                    | `var(--c-sys-control-height-md)`        | `height`, `width`                |
| `--c-carousel-card-duration`                 | `var(--c-sys-motion-duration-standard)` | `transition`                     |
| `--c-carousel-card-opacity`                  | `0.6`                                   | `opacity`                        |
| `--c-carousel-card-scale`                    | `0.85`                                  | `transform`                      |
| `--c-carousel-fade-duration`                 | `var(--c-sys-motion-duration-standard)` | `transition`                     |
| `--c-carousel-focus-color`                   | `var(--c-sys-color-action-primary)`     | Component styling                |
| `--c-carousel-focus-offset`                  | `2px`                                   | Component styling                |
| `--c-carousel-focus-width`                   | `2px`                                   | Component styling                |
| `--c-carousel-indicator-color-active`        | `var(--c-sys-color-content-on-dark)`    | `background`                     |
| `--c-carousel-indicator-color-default`       | `rgb(255 255 255 / 35%)`                | `background`                     |
| `--c-carousel-indicator-dot-size`            | `8px`                                   | `height`, `width`                |
| `--c-carousel-indicator-gap`                 | `var(--c-sys-space-3)`                  | `gap`                            |
| `--c-carousel-indicator-line-border-radius`  | `var(--c-sys-radius-sm)`                | `border-radius`                  |
| `--c-carousel-indicator-line-height`         | `3px`                                   | `height`                         |
| `--c-carousel-indicator-line-width`          | `20px`                                  | `width`                          |
| `--c-carousel-indicator-outer-margin-bottom` | `var(--c-sys-space-8)`                  | `padding-bottom`                 |
| `--c-carousel-indicator-position`            | `var(--c-sys-space-4)`                  | `bottom`, `left`, `right`, `top` |
| `--c-carousel-navigation-z-index`            | `10`                                    | `z-index`                        |
| `--c-carousel-transition-duration`           | `var(--c-sys-motion-duration-standard)` | `transition`                     |
| `--c-carousel-transition-timing-function`    | `ease`                                  | `transition`                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-carousel-arrow-background-color: rgb(0 0 0 / 35%);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
