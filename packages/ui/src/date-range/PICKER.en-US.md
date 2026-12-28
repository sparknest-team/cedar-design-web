---
lang: en-US
permalink: /en/components/date-range-picker/
---

# Date Range Picker

Select a start and an end date directly on the page.

## Basic examples

### Basic usage

<demo src="./__demos__/picker/basic.vue"></demo>

### Range grouping

Edit by endpoint to change one side at a time. When choosing in reverse on the dual calendar, `exchange-time` controls whether the times swap with the dates.

<demo src="./__demos__/picker/range-grouping.en-US.vue"></demo>

### Quarter range

<demo src="./__demos__/picker/quarter-range.en-US.vue"></demo>

## Date views and presentation

### Mode

<demo src="./__demos__/picker/mode.vue"></demo>

### Responsive Panels

<demo src="../date/picker/__demos__/responsive-panels.en-US.vue"></demo>

## Time and selection rules

### Disabled Parts

<demo src="./__demos__/picker/disabled-parts.vue"></demo>

### Show Time

<demo src="./__demos__/picker/show-time.vue"></demo>

### Endpoint Lock

A locked endpoint keeps its value. If editing the other endpoint reverses the range, correct it before confirming.

<demo src="./__demos__/picker/endpoint-lock.en-US.vue"></demo>

## Shortcuts and customization

### Entry Boundary

Panel selections update a draft. When confirmation is required, cancelling keeps the original value.

<demo src="./__demos__/entry-boundary.en-US.vue"></demo>

## API

### DateRangePicker Props

| Prop                   | Description                                                                                                                                                                                                                                                                                                                              | Type                                                                                                                          | Default behavior             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `range-grouping`       | With `endpoint`, one calendar edits the active endpoint. With `part`, two calendars let you select the start and end in sequence. With time enabled, the endpoint calendar offers half-hour shortcuts on the right. Use the clock below for precise time selection. The default is `part`. Only `endpoint` shows the start/end switcher. | `endpoint \| part`                                                                                                            | `part`                       |
| `abbreviation`         | Use abbreviated month-grid names; false uses full month names                                                                                                                                                                                                                                                                            | `boolean`                                                                                                                     | `true`                       |
| `day-start-of-week`    | First day of week for calendars, an integer from 0 to 6                                                                                                                                                                                                                                                                                  | `DateWeekStart`                                                                                                               | `0`                          |
| `default-picker-value` | Initial calendar viewport, read once; selected values take precedence over the current date                                                                                                                                                                                                                                              | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                          | `undefined`                  |
| `default-value`        | Initial uncontrolled value, read only at creation                                                                                                                                                                                                                                                                                        | `(Date \| string \| number \| undefined)[]`                                                                                   | `undefined`                  |
| `disable-confirm`      | Commit on selection; false retains draft for confirmation                                                                                                                                                                                                                                                                                | `boolean`                                                                                                                     | `true`                       |
| `disabled`             | Disable all or lock start/end separately; fields inherit FormItem/Form when unset                                                                                                                                                                                                                                                        | `boolean \| boolean[]`                                                                                                        | `false`                      |
| `disabled-date`        | Return true to disable the date; side is start/end                                                                                                                                                                                                                                                                                       | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'`                                                     | `undefined`                  |
| `disabled-time`        | Return disabled hour/minute/second lists for a date and endpoint                                                                                                                                                                                                                                                                         | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'`                                            | `undefined`                  |
| `empty-value`          | Value written on clear, or a function returning it. Defaults to `[]`                                                                                                                                                                                                                                                                     | `(Date \| string \| number \| undefined)[] \| null \| (() => (Date \| string \| number \| undefined)[] \| null \| undefined)` | `undefined`                  |
| `exchange-time`        | When interactive candidates reverse, swap times together with dates; model/text/shortcut values are not reordered                                                                                                                                                                                                                        | `boolean`                                                                                                                     | `true`                       |
| `format`               | Display/text-input format; a function only formats without reverse text parsing                                                                                                                                                                                                                                                          | `string \| ((date: Date) => string)`                                                                                          | From precision/time settings |
| `max`                  | Inclusive maximum; a supplied invalid boundary is not silently ignored                                                                                                                                                                                                                                                                   | `Date \| string \| number`                                                                                                    | `undefined`                  |
| `min`                  | Inclusive minimum; a supplied invalid boundary is not silently ignored                                                                                                                                                                                                                                                                   | `Date \| string \| number`                                                                                                    | `undefined`                  |
| `model-value`          | External date value; undefined is uncontrolled, null is explicitly empty                                                                                                                                                                                                                                                                 | `(Date \| string \| number \| undefined)[] \| null`                                                                           | `undefined`                  |
| `picker-value`         | Controlled calendar viewport, separate from selection; range viewports contain two dates                                                                                                                                                                                                                                                 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                          | `undefined`                  |
| `preview-shortcut`     | Preview shortcuts on hover/focus without committing                                                                                                                                                                                                                                                                                      | `boolean`                                                                                                                     | `true`                       |
| `readonly`             | Readonly panel without candidate changes or commits                                                                                                                                                                                                                                                                                      | `boolean`                                                                                                                     | `false`                      |
| `shortcuts`            | Shortcuts with values or on-demand synchronous value factories, optional format/disabled                                                                                                                                                                                                                                                 | `DateRangeProps['shortcuts']`                                                                                                 | `[]`                         |
| `shortcuts-position`   | Shortcut position                                                                                                                                                                                                                                                                                                                        | `left \| bottom \| right`                                                                                                     | `bottom`                     |
| `show-now-button`      | Show Now to stage the current date or time for the active endpoint                                                                                                                                                                                                                                                                       | `boolean`                                                                                                                     | `true`                       |
| `show-current`         | Highlight the current date without changing selection or model                                                                                                                                                                                                                                                                           | `boolean`                                                                                                                     | `true`                       |
| `show-time`            | Enable time precision/selection, with visible precision controlled by format                                                                                                                                                                                                                                                             | `boolean`                                                                                                                     | `false`                      |
| `time-picker-props`    | Presentation options for the Cedar embedded time panel, excluding date model/rules                                                                                                                                                                                                                                                       | `DateTimePickerOptions`                                                                                                       | `{}`                         |
| `time-zone`            | Use an IANA name such as `Asia/Shanghai`. Strings use local time in that zone. Date objects and timestamps represent instants. A skipped daylight-saving time cannot be submitted. A repeated time uses its first occurrence.                                                                                                            | `string`                                                                                                                      | System local time zone       |
| `type`                 | Date selection precision                                                                                                                                                                                                                                                                                                                 | `date \| month \| year \| week \| quarter`                                                                                    | `date`                       |
| `value-format`         | Serialized model format: Date, timestamp or format tokens, independent of display format                                                                                                                                                                                                                                                 | `string`                                                                                                                      | From precision/time settings |

### DateRangePicker Events

| Event                 | When it fires                                                       | Listener arguments                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue`   | Requests a v-model update when a value is committed.                | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                                                                       |
| `change`              | The committed value changes.                                        | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select`              | The user selects a candidate and updates the draft.                 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `confirm`             | A valid selection is confirmed.                                     | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue`  | Calendar navigation requests an updated viewport.                   | `value: (Date \| string \| number)[]`                                                                                                                 |
| `picker-value-change` | The visible calendar dates change.                                  | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]`                                                                  |
| `select-shortcut`     | A shortcut is accepted. The argument is the original shortcut item. | `shortcut: NonNullable<DateRangePickerProps['shortcuts']>[number]`                                                                                    |

The listener receives separate arguments: `value` follows `value-format`, `dates` contains parsed dates and `texts` contains display text formatted with `format`. Range arrays are in start/end order.

### DateRangePicker Slots

| Slot      | Purpose                                                         | Parameters                                      |
| --------- | --------------------------------------------------------------- | ----------------------------------------------- |
| `cell`    | Customize a calendar cell                                       | `{ date, type }`                                |
| `extra`   | Add content above the footer buttons                            | —                                               |
| `actions` | Replace the confirm and Now buttons using their disabled states | `{ confirm, disabled, selectNow, nowDisabled }` |

## Types

```ts
import { DateRangePicker, type DateRangePickerProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                     | Default / condition                                     | Affected styles    |
| ------------------------------------------------------------ | ------------------------------------------------------- | ------------------ |
| `--c-date-picker-cell-background-color-hover-in-range`       | `var(--c-sys-color-fill-subtle)`                        | `background-color` |
| `--c-date-picker-cell-background-color-in-range`             | `var(--c-color-primary-light-1)`                        | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-background-color` | `var(--c-sys-color-fill-subtle)`                        | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-text-color`       | `var(--c-sys-color-content-primary)`                    | `color`            |
| `--c-date-picker-cell-range-boundary-background-color`       | `var(--c-primary-6)`                                    | `background-color` |
| `--c-date-picker-cell-range-boundary-text-color`             | `var(--c-color-white)`                                  | `color`            |
| `--c-date-picker-range-panel-min-width`                      | `224px`                                                 | `min-width`        |
| `--c-date-picker-range-popover-width`                        | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)` | `flex`, `width`    |
| `--c-date-picker-week-range-popover-width`                   | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)` | `flex`, `width`    |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-date-picker-cell-hover-range-boundary-text-color: var(--c-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
