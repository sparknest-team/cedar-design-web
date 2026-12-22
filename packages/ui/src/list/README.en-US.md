---
lang: en-US
permalink: /en/components/list/
---

# List

Display a collection of items in a list.

## Basic examples

### Basic usage

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Size

- `size`: Controls the component size.

<demo src="./__demos__/size.vue"></demo>

## Content and layout

### Prefix Suffix

Preview configuration: `shape="square"`.

<demo src="./__demos__/prefix-suffix.en-US.vue"></demo>

### Actions Layout

- `data`: Supplies the example data.

<demo src="./__demos__/actions-layout.vue"></demo>

## Scrolling and virtualization

### Bounded Scroll

- `data`: Supplies the example data.
- `size`: Controls the component size.

<demo src="./__demos__/bounded-scroll.en-US.vue"></demo>

### Virtual List

- `data`: Supplies the example data.

<demo src="./__demos__/virtual-list.vue"></demo>

### Virtual Navigation

- `data`: Supplies the example data.

<demo src="./__demos__/virtual-navigation.en-US.vue"></demo>

## Lifecycle

### Virtual Lifecycle

On KeepAlive reactivation, the virtual list restores its last recorded vertical and horizontal scroll positions within the current scrollable range. A new scroll command issued during reactivation takes precedence.

- `data`: Supplies the example data.

<demo src="./__demos__/virtual-lifecycle.vue"></demo>

## API

The virtual list covers the viewport before prerendering additional items on either side according to `buffer`; `buffer=0` is valid. `estimatedSize` must be finite and positive, including values below 1; invalid values fall back to 30px. `fixedSize` can change dynamically. Variable-height mode uses measured and estimated sizes and, when available, `ResizeObserver` to watch measurable mounted roots. The `item` slot receives the original index and unknown data, may return multiple measurable root nodes, and should provide a stable `itemKey`; measurement uses the combined root bounds for each item. To expose the complete collection to assistive technology, business rows can supply `aria-setsize` and `aria-posinset` using the actual data.

When a row component replaces its single DOM root, the list measures the new element and uses its height to position subsequent rows.

A virtual row can contain multiple component roots alongside elements from the item slot. The list updates the row height and scroll position when a nested component adds or removes roots. If a previously measured row becomes empty while the list is visible, its height is recorded as zero. Restoring elements measures the row again. The list remeasures spacing when a row root’s class or inline style changes or when a DOM ancestor’s theme class changes. Moving the list to a new container updates which ancestors it observes. A media query or external stylesheet can still change spacing without changing these attributes, leaving the cached height stale. In that case, wrap the row in a single element appropriate to the list semantics and include the spacing inside its measured height.

Server rendering currently fails when the same node combines `v-for` and `v-memo` inside the `default`, `header`, `footer`, `empty` or `item` slot. Data mode is affected with or without virtualization. Temporarily remove `v-memo` from that node. All five slots support the following workaround. Render a single-root child component in the slot and place `v-for`, a stable `:key`, and `v-memo` inside the child’s own template. For virtual items, the child’s root element also carries the row index. Include editable display values in the memo dependencies so that reordering after an edit preserves the updated value.

### List Props

| Prop               | Description                                                                        | Type                          | Default   |
| ------------------ | ---------------------------------------------------------------------------------- | ----------------------------- | --------- |
| data               | Data consumed by item slot                                                         | unknown[]                     | undefined |
| size               | Implemented sizes only; xs/xl are not supported                                    | 'sm' \| 'md' \| 'lg'          | md        |
| bordered           | Outer border                                                                       | boolean                       | true      |
| split              | Item/header/footer separators, independent of border                               | boolean                       | true      |
| loading            | Initial loading/refresh feedback, not pagination state                             | boolean                       | false     |
| max-height         | Maximum ordinary viewport height; number in px or CSS length, zero means unlimited | number \| string              | 0         |
| virtual-list-props | Data virtualization; ignored when default slot exists                              | ListVirtualListProps          | undefined |
| scrollbar          | Ordinary viewport custom scrollbar; false uses native scrolling                    | boolean \| ListScrollbarProps | true      |

Virtual lists use a dedicated viewport without nesting a custom scrollbar. virtualListProps.height overrides maxHeight; with neither, height defaults to 200px. Numeric and unit-bearing CSS lengths are accepted. Invalid/nonpositive max-height does not constrain height.

ListVirtualListProps supports height, threshold, fixedSize, estimatedSize, buffer, itemKey and component. List.data supplies data. Counts at or below threshold render all items. Variable heights use measurements and estimatedSize; buffer controls overscan rows.

ListScrollbarProps supports type: 'track'|'embed', outerClass, outerStyle, hide, disableHorizontal and disableVertical. JavaScript object fields use camelCase.

List handles display and an optional virtual viewport. Compose InfiniteScroll status/target behavior for pagination rather than duplicating its loading state machine inside List.

### List Events

| Event    | Description                             | Arguments      |
| -------- | --------------------------------------- | -------------- |
| `scroll` | one notification per real scroll event. | `event: Event` |

### List Methods

| Method           | Description                                                                                                                                                                                                          | Arguments                  |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `scrollIntoView` | virtual-list positioning. index overrides key; align is top/bottom/auto. auto does nothing for a fully visible item, otherwise scrolls the minimum distance required. Invalid targets or nonvirtual mode do nothing. | `{ index?, key?, align? }` |

### List Slots

| Slot      | Description                                       | Arguments         |
| --------- | ------------------------------------------------- | ----------------- |
| `default` | List content, taking precedence over data.        | —                 |
| `item`    | Render a data item.                               | `{ item, index }` |
| `header`  | List header.                                      | —                 |
| `footer`  | List footer.                                      | —                 |
| `empty`   | Shown without default content or data while idle. | —                 |

### ListItem Slots

| Slot      | Description   | Arguments |
| --------- | ------------- | --------- |
| `prefix`  | Item prefix.  | —         |
| `default` | Item content. | —         |
| `suffix`  | Item suffix.  | —         |

## Types

```ts
import { List, ListItem, type ListInstance, type ListItemInstance, type ListProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                     | Default / condition                             | Affected styles                         |
| -------------------------------------------- | ----------------------------------------------- | --------------------------------------- |
| `--c-list-background-color`                  | `transparent`                                   | `background`                            |
| `--c-list-border-color`                      | `var(--c-sys-surface-card-border-color)`        | `border`, `border-bottom`, `border-top` |
| `--c-list-border-radius`                     | `var(--c-sys-surface-card-radius)`              | `border-radius`                         |
| `--c-list-border-width`                      | `var(--c-sys-surface-card-border-width)`        | `border`, `border-bottom`, `border-top` |
| `--c-list-box-shadow`                        | `var(--c-sys-surface-card-shadow)`              | `box-shadow`                            |
| `--c-list-empty-color`                       | `var(--c-list-text-color)`                      | `color`                                 |
| `--c-list-empty-padding`                     | `16px`                                          | `padding`                               |
| `--c-list-font-size`                         | `var(--c-sys-font-size-md)`                     | `font-size`                             |
| `--c-list-font-size-header`                  | `var(--c-font-size-title-1)`                    | `font-size`                             |
| `--c-list-font-weight-header`                | `var(--c-sys-font-weight-medium)`               | `font-weight`                           |
| `--c-list-item-prefix-margin-right`          | `var(--c-sys-space-7)`                          | `margin-inline-end`                     |
| `--c-list-item-suffix-margin-left`           | `var(--c-sys-space-7)`                          | `margin-inline-start`                   |
| `--c-list-line-height`                       | `var(--c-line-height)`                          | `line-height`                           |
| `--c-list-line-height-header`                | `1.5`                                           | `line-height`                           |
| `--c-list-loading-padding`                   | `0px`                                           | `padding`                               |
| `--c-list-size-lg-padding-horizontal-footer` | `var(--c-list-size-lg-padding-horizontal-item)` | `padding`                               |
| `--c-list-size-lg-padding-horizontal-header` | `var(--c-sys-space-7)`                          | `padding`                               |
| `--c-list-size-lg-padding-horizontal-item`   | `var(--c-sys-space-7)`                          | `padding`                               |
| `--c-list-size-lg-padding-vertical-footer`   | `var(--c-list-size-lg-padding-vertical-item)`   | `padding`                               |
| `--c-list-size-lg-padding-vertical-header`   | `var(--c-sys-space-6)`                          | `padding`                               |
| `--c-list-size-lg-padding-vertical-item`     | `17px`                                          | `padding`                               |
| `--c-list-size-md-padding-horizontal-footer` | `var(--c-list-size-md-padding-horizontal-item)` | `padding`                               |
| `--c-list-size-md-padding-horizontal-header` | `var(--c-sys-space-6)`                          | `padding`                               |
| `--c-list-size-md-padding-horizontal-item`   | `var(--c-sys-space-6)`                          | `padding`                               |
| `--c-list-size-md-padding-vertical-footer`   | `var(--c-list-size-md-padding-vertical-item)`   | `padding`                               |
| `--c-list-size-md-padding-vertical-header`   | `var(--c-sys-space-5)`                          | `padding`                               |
| `--c-list-size-md-padding-vertical-item`     | `13px`                                          | `padding`                               |
| `--c-list-size-sm-padding-horizontal-footer` | `var(--c-list-size-sm-padding-horizontal-item)` | `padding`                               |
| `--c-list-size-sm-padding-horizontal-header` | `var(--c-sys-space-5)`                          | `padding`                               |
| `--c-list-size-sm-padding-horizontal-item`   | `var(--c-sys-space-5)`                          | `padding`                               |
| `--c-list-size-sm-padding-vertical-footer`   | `var(--c-list-size-sm-padding-vertical-item)`   | `padding`                               |
| `--c-list-size-sm-padding-vertical-header`   | `var(--c-sys-space-4)`                          | `padding`                               |
| `--c-list-size-sm-padding-vertical-item`     | `9px`                                           | `padding`                               |
| `--c-list-text-color`                        | `var(--c-color-text-1)`                         | `color`                                 |
| `--c-list-text-color-header`                 | `var(--c-color-text-1)`                         | `color`                                 |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-list-background-color: transparent;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
