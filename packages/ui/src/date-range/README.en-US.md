---
lang: en-US
permalink: /en/components/date-range/
---

# DateRange

Select a start and an end date. Values are stored in that order. Lock either endpoint to edit only the other.

## Basic examples

### Basic

Use the arrow keys to navigate dates and Escape to close a popup.

Preview configuration: `aria-label="独立面板快捷位置"`, `:options="positions"`, `variant="button"`, `size="sm"`.

<demo src="./__demos__/basic.vue"></demo>

### Quarter range

<demo src="./__demos__/quarter-range.en-US.vue"></demo>

### Range grouping

Edit by endpoint to change one side at a time. When choosing in reverse on the dual calendar, `exchange-time` controls whether the times swap with the dates.

<demo src="./__demos__/range-grouping.en-US.vue"></demo>

## Appearance and date presentation

### Appearance configuration comparison

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

### Mode

<demo src="./__demos__/mode.vue"></demo>

### Separator

<demo src="./__demos__/separator.en-US.vue"></demo>

## Time and range rules

### Show Time

<demo src="./__demos__/show-time.en-US.vue"></demo>

### Boundaries

Disabled-date rules apply to the endpoints. A range between two selectable endpoints may include disabled dates.

<demo src="./__demos__/boundaries.en-US.vue"></demo>

## Value model and text input

### String Values

Include the year in `value-format` when the input shows only month and day but the saved dates can span years.

<demo src="./__demos__/en-US/string-values.vue"></demo>

### Text Entry

<demo src="../date/picker/__demos__/text-entry.en-US.vue"></demo>

## Interaction and field configuration

### Api Review

<demo src="./__demos__/state-lab.vue"></demo>

### Rejected Close

<demo src="./__demos__/rejected-close.en-US.vue"></demo>

### Field Panel Tools

<demo src="./__demos__/field-panel-tools.en-US.vue"></demo>

### Entry Boundary

Panel selections update a draft. When confirmation is required, cancelling keeps the original value.

<demo src="./__demos__/entry-boundary.en-US.vue"></demo>

### Passthrough Options

<demo src="./__demos__/passthrough-options.en-US.vue"></demo>

### Props

#### Copying and editing

Use `icon` to select and copy text in the input. Open the panel with the icon or keyboard.

<demo src="./__demos__/open-trigger-target.en-US.vue"></demo>

## DateRangePicker

### Basic examples

#### Basic usage

<demo src="./__demos__/picker/basic.vue"></demo>

### Range grouping

Edit by endpoint to change one side at a time. When choosing in reverse on the dual calendar, `exchange-time` controls whether the times swap with the dates.

<demo src="./__demos__/picker/range-grouping.en-US.vue"></demo>

#### Quarter range

<demo src="./__demos__/picker/quarter-range.en-US.vue"></demo>

### Date views and presentation

#### Mode

<demo src="./__demos__/picker/mode.vue"></demo>

#### Responsive Panels

<demo src="../date/picker/__demos__/responsive-panels.en-US.vue"></demo>

### Time and selection rules

#### Disabled Parts

<demo src="./__demos__/picker/disabled-parts.vue"></demo>

#### Show Time

<demo src="./__demos__/picker/show-time.vue"></demo>

#### Endpoint Lock

A locked endpoint keeps its value. If editing the other endpoint reverses the range, correct it before confirming.

<demo src="./__demos__/picker/endpoint-lock.en-US.vue"></demo>

## API

### DateRange Props

| Prop                   | Description                                                                                                                                                                                                                                                                                                                              | Type                                                                                                                          | Default behavior             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `range-grouping`       | With `endpoint`, one calendar edits the active endpoint. With `part`, two calendars let you select the start and end in sequence. With time enabled, the endpoint calendar offers half-hour shortcuts on the right. Use the clock below for precise time selection. The default is `part`. Only `endpoint` shows the start/end switcher. | `endpoint \| part`                                                                                                            | `part`                       |
| `before-commit`        | Explicit field-save guard using payload, done and context                                                                                                                                                                                                                                                                                | `BeforeFieldCommit`                                                                                                           | `undefined`                  |
| `blur-color`           | Color while unfocused                                                                                                                                                                                                                                                                                                                    | `string`                                                                                                                      | Theme default                |
| `clearable`            | Allow clearing with disabled, readonly and pending guards                                                                                                                                                                                                                                                                                | `boolean`                                                                                                                     | `true`                       |
| `shortcuts`            | Shortcuts with values or on-demand synchronous value factories, optional format/disabled                                                                                                                                                                                                                                                 | `DateRangeProps['shortcuts']`                                                                                                 | `[]`                         |
| `shortcuts-position`   | Shortcut position                                                                                                                                                                                                                                                                                                                        | `left \| bottom \| right`                                                                                                     | `bottom`                     |
| `preview-shortcut`     | Preview shortcuts on hover/focus without committing                                                                                                                                                                                                                                                                                      | `boolean`                                                                                                                     | `true`                       |
| `picker-value`         | Controlled calendar viewport, separate from selection; range viewports contain two dates                                                                                                                                                                                                                                                 | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                          | `undefined`                  |
| `default-picker-value` | Initial calendar viewport, read once; selected values take precedence over the current date                                                                                                                                                                                                                                              | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                          | `undefined`                  |
| `day-start-of-week`    | First day of week for calendars, an integer from 0 to 6                                                                                                                                                                                                                                                                                  | `DateWeekStart`                                                                                                               | `0`                          |
| `abbreviation`         | Use abbreviated month-grid names; false uses full month names                                                                                                                                                                                                                                                                            | `boolean`                                                                                                                     | `true`                       |
| `show-now-button`      | Show Now to stage the current date or time for the active endpoint                                                                                                                                                                                                                                                                       | `boolean`                                                                                                                     | `true`                       |
| `show-current`         | Highlight the current date without changing selection or model                                                                                                                                                                                                                                                                           | `boolean`                                                                                                                     | `true`                       |
| `default-open`         | Initial uncontrolled opening, read only at creation                                                                                                                                                                                                                                                                                      | `boolean`                                                                                                                     | `false`                      |
| `default-value`        | Initial uncontrolled value, read only at creation                                                                                                                                                                                                                                                                                        | `(Date \| string \| number \| undefined)[]`                                                                                   | `undefined`                  |
| `disable-confirm`      | Commit on selection; false retains draft for confirmation                                                                                                                                                                                                                                                                                | `boolean`                                                                                                                     | `false`                      |
| `disabled`             | Disable all or lock start/end separately; fields inherit FormItem/Form when unset                                                                                                                                                                                                                                                        | `boolean \| boolean[]`                                                                                                        | Inherited, finally false     |
| `disabled-date`        | Return true to disable the date; side is start/end                                                                                                                                                                                                                                                                                       | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'`                                                     | `undefined`                  |
| `disabled-time`        | Return disabled hour/minute/second lists for a date and endpoint                                                                                                                                                                                                                                                                         | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'`                                            | `undefined`                  |
| `edit-mode`            | Field editing mode, inherited from FormItem/Form when unset                                                                                                                                                                                                                                                                              | `FieldEditMode`<br>`'direct' \| 'click' \| 'dblclick'`                                                                        | Inherited, finally direct    |
| `empty-text`           | Empty text in read-pretty mode                                                                                                                                                                                                                                                                                                           | `string`                                                                                                                      | Inherited, finally '-'       |
| `empty-value`          | Value written on clear, or a function returning it. Defaults to `[]`                                                                                                                                                                                                                                                                     | `(Date \| string \| number \| undefined)[] \| null \| (() => (Date \| string \| number \| undefined)[] \| null \| undefined)` | `undefined`                  |
| `empty-values`         | Empty-value recognition list, replaced rather than merged                                                                                                                                                                                                                                                                                | `readonly unknown[]`                                                                                                          | Inherited/family default     |
| `error`                | Field error presentation, inherited when unset                                                                                                                                                                                                                                                                                           | `boolean`                                                                                                                     | Inherited, finally false     |
| `focus-color`          | Color while focused                                                                                                                                                                                                                                                                                                                      | `string`                                                                                                                      | Theme default                |
| `format`               | Display/text-input format; a function only formats without reverse text parsing                                                                                                                                                                                                                                                          | `string \| ((date: Date) => string)`                                                                                          | From precision/time settings |
| `hint`                 | Floating placeholder hint, suppressed by an outer Form label                                                                                                                                                                                                                                                                             | `boolean`                                                                                                                     | `false`                      |
| `input-editable`       | Allow text input without removing panel selection                                                                                                                                                                                                                                                                                        | `boolean`                                                                                                                     | `true`                       |
| `line`                 | Show the field border or underline                                                                                                                                                                                                                                                                                                       | `boolean`                                                                                                                     | `true`                       |
| `loading`              | Manual loading feedback, independent of event return values                                                                                                                                                                                                                                                                              | `boolean`                                                                                                                     | `false`                      |
| `loading-mode`         | Field loading presentation mode                                                                                                                                                                                                                                                                                                          | `default \| line`                                                                                                             | default                      |
| `max`                  | Inclusive maximum; a supplied invalid boundary is not silently ignored                                                                                                                                                                                                                                                                   | `Date \| string \| number`                                                                                                    | `undefined`                  |
| `min`                  | Inclusive minimum; a supplied invalid boundary is not silently ignored                                                                                                                                                                                                                                                                   | `Date \| string \| number`                                                                                                    | `undefined`                  |
| `model-value`          | External date value; undefined is uncontrolled, null is explicitly empty                                                                                                                                                                                                                                                                 | `(Date \| string \| number \| undefined)[] \| null`                                                                           | `undefined`                  |
| `open`                 | Controlled field editor opening                                                                                                                                                                                                                                                                                                          | `boolean`                                                                                                                     | `undefined`                  |
| `open-trigger-target`  | Open by field or icon click, without restricting keyboard opening                                                                                                                                                                                                                                                                        | `field \| icon`                                                                                                               | field                        |
| `placeholder`          | A range string applies to both endpoints, arrays configure each; omitted follows Locale                                                                                                                                                                                                                                                  | `string \| string[]`                                                                                                          | `undefined`                  |
| `popup-container`      | Editor container; false renders in place                                                                                                                                                                                                                                                                                                 | `PopupContainer`                                                                                                              | Shared container default     |
| `popup-props`          | Trigger presentation options, filtering owned state/model/rules/control listeners at runtime                                                                                                                                                                                                                                             | `Record<string, unknown>`                                                                                                     | `{}`                         |
| `read-pretty`          | Read-pretty presentation without an editor, independent of readonly                                                                                                                                                                                                                                                                      | `boolean`                                                                                                                     | Inherited, finally false     |
| `readonly`             | Readonly; fields allow focus/copy without value changes or opening editing                                                                                                                                                                                                                                                               | `boolean`                                                                                                                     | Inherited, finally false     |
| `separator`            | Separator text for joined/range display, including an empty string                                                                                                                                                                                                                                                                       | `string`                                                                                                                      | `~`                          |
| `show-time`            | Enable time precision/selection, with visible precision controlled by format                                                                                                                                                                                                                                                             | `boolean`                                                                                                                     | `false`                      |
| `size`                 | Five sizes, following field Form inheritance                                                                                                                                                                                                                                                                                             | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                                     | Inherited, finally md        |
| `text-color`           | Content text color                                                                                                                                                                                                                                                                                                                       | `string`                                                                                                                      | Theme default                |
| `time-picker-props`    | Presentation options for the Cedar embedded time panel, excluding date model/rules                                                                                                                                                                                                                                                       | `DateTimePickerOptions`                                                                                                       | `{}`                         |
| `time-zone`            | Use an IANA name such as `Asia/Shanghai`. Strings use local time in that zone. Date objects and timestamps represent instants. A skipped daylight-saving time cannot be submitted. A repeated time uses its first occurrence.                                                                                                            | `string`                                                                                                                      | System local time zone       |
| `type`                 | Date selection precision                                                                                                                                                                                                                                                                                                                 | `date \| month \| year \| week \| quarter`                                                                                    | `date`                       |
| `value-format`         | Serialized model format: Date, timestamp or format tokens, independent of display format                                                                                                                                                                                                                                                 | `string`                                                                                                                      | From precision/time settings |
| `variant`              | Field appearance                                                                                                                                                                                                                                                                                                                         | `filled \| outline \| standard`                                                                                               | `outline`                    |

### DateRange Events

| Event                 | When it fires                                                       | Listener arguments                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue`   | Requests a v-model update when a value is committed.                | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined`                                                                       |
| `change`              | The committed value changes.                                        | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `select`              | The user selects a candidate and updates the draft.                 | `value: (Date \| string \| number \| null \| undefined)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined, texts: string \| string[]` |
| `update:pickerValue`  | Calendar navigation requests an updated viewport.                   | `value: (Date \| string \| number)[]`                                                                                                                 |
| `picker-value-change` | The visible calendar dates change.                                  | `value: (Date \| string \| number)[], dates: (Date \| undefined)[], texts: string[]`                                                                  |
| `select-shortcut`     | A shortcut is accepted. The argument is the original shortcut item. | `shortcut: NonNullable<DateRangeProps['shortcuts']>[number]`                                                                                          |
| `clear`               | The user clears the field.                                          | None                                                                                                                                                  |
| `click`               | The user clicks the field trigger.                                  | `event: Event`                                                                                                                                        |
| `focus`               | Focus enters the field.                                             | None                                                                                                                                                  |
| `blur`                | Focus leaves the field.                                             | None                                                                                                                                                  |
| `update:open`         | Requests an update to v-model:open.                                 | `open: boolean`                                                                                                                                       |
| `open-change`         | Opening or closing is requested.                                    | `open: boolean`                                                                                                                                       |

The listener receives separate arguments: `value` follows `value-format`, `dates` contains parsed dates and `texts` contains display text formatted with `format`. Range arrays are in start/end order. Clearing to `[]` gives `change([], [], [])`; clearing to `null` gives `change(null, undefined, '')`.

The `change(value, dates, texts)` event supplies the submitted range, parsed dates and display strings. Clearing to `[]` produces three empty arrays. Clearing to `null` emits `(null, undefined, '')`.

### DateRange Slots

| Slot              | Purpose                                                                    | Parameters                                      |
| ----------------- | -------------------------------------------------------------------------- | ----------------------------------------------- |
| `default`         | Replace the trigger and preserve its accessible name and keyboard controls | —                                               |
| `selected`        | Customize the displayed selection                                          | —                                               |
| `prefix / suffix` | Add content before or after the value                                      | —                                               |
| `suffix-icon`     | Customize the expand icon                                                  | `{ focus, popupOpen }`                          |
| `clear-icon`      | Customize the clear button                                                 | `{ clear }`                                     |
| `read`            | Customize the read-pretty display                                          | `{ value, text }`                               |
| `separator`       | Replace the range separator                                                | —                                               |
| `cell`            | Customize a calendar cell                                                  | `{ date, type }`                                |
| `extra`           | Add content above the footer buttons                                       | —                                               |
| `actions`         | Replace the confirm and Now buttons using their disabled states            | `{ confirm, disabled, selectNow, nowDisabled }` |

### DateRange Methods

| Method          | Purpose                                                      |
| --------------- | ------------------------------------------------------------ |
| `focus(index?)` | Focus the start (0) or end (1) input. Defaults to the start. |
| `blur()`        | Blur the input                                               |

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
import { DateRange, DateRangePicker, type DateRangePickerProps, type DateRangeProps } from '@cedar-design/ui-vue'
```

## CSS Variables

The table lists range-specific variables. For shared calendar cells and the today indicator, see [Date CSS variables](/en/components/date/#css-variables).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                               | Default / condition                                     | Affected styles    |
| ------------------------------------------------------ | ------------------------------------------------------- | ------------------ |
| `--c-date-picker-cell-bg-hover-in-range`               | `var(--c-color-fill-2)`                                 | `background-color` |
| `--c-date-picker-cell-bg-in-range`                     | `var(--c-color-primary-light-1)`                        | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-bg`         | `var(--c-color-fill-2)`                                 | `background-color` |
| `--c-date-picker-cell-hover-range-boundary-text-color` | `var(--c-color-text-1)`                                 | `color`            |
| `--c-date-picker-cell-range-boundary-bg`               | `rgb(var(--c-primary-6))`                               | `background-color` |
| `--c-date-picker-cell-range-boundary-text-color`       | `var(--c-color-white)`                                  | `color`            |
| `--c-date-picker-range-panel-min-width`                | `224px`                                                 | `min-width`        |
| `--c-date-picker-range-popover-width`                  | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)` | `flex`, `width`    |
| `--c-date-picker-week-range-popover-width`             | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)` | `flex`, `width`    |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-date-picker-cell-hover-range-boundary-text-color: var(--c-color-text-1);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
