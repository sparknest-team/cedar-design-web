---
lang: en-US
permalink: /en/components/date/
---

# Date

Select one date. Use `format` for the input text and `value-format` for the submitted value.

## Basic examples

### Basic

Use the arrow keys to navigate dates and Escape to close a popup.

<demo src="./__demos__/basic.vue"></demo>

## Appearance and date presentation

### Appearance configuration comparison

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

### Control Sizes

<demo src="../field-decorator/__demos__/control-sizes.en-US.vue"></demo>

### Type

<demo src="./__demos__/type.vue"></demo>

### Locale Isolation

The display follows the interface language. Month names in `value-format` use English so a locale change preserves saved values.

<demo src="./picker/__demos__/locale-isolation.en-US.vue"></demo>

## Time and selection rules

### Show Time

<demo src="./__demos__/show-time.en-US.vue"></demo>

## Value model and text input

### Value Formats

Save the same date as a string, Date object or timestamp and compare the bound values.

<demo src="./__demos__/value-formats.en-US.vue"></demo>

### String Values

Include the year in `value-format` when the input shows only month and day but the saved dates can span years.

<demo src="./__demos__/en-US/string-values.vue"></demo>

### Period Text

<demo src="./picker/__demos__/period-text.en-US.vue"></demo>

### Text Entry

<demo src="./picker/__demos__/text-entry.en-US.vue"></demo>

## Interaction and field configuration

### Api Review

<demo src="./__demos__/state-lab.vue"></demo>

### Rejected Close

<demo src="./__demos__/rejected-close.en-US.vue"></demo>

### Field Panel Tools

<demo src="./picker/__demos__/field-panel-tools.en-US.vue"></demo>

### Field Protocol

<demo src="./__demos__/field-protocol.en-US.vue"></demo>

### Entry Boundary

Panel selections update a draft. When confirmation is required, cancelling keeps the original value.

<demo src="./picker/__demos__/entry-boundary.en-US.vue"></demo>

### Passthrough Options

<demo src="./__demos__/passthrough-options.en-US.vue"></demo>

### Props

#### Copying and editing

Use `icon` to select and copy text in the input. Open the panel with the icon or keyboard.

<demo src="./__demos__/open-trigger-target.en-US.vue"></demo>

## DatePicker

### Basic examples

#### Basic usage

<demo src="./picker/__demos__/basic.vue"></demo>

### Date views and presentation

#### Mode

<demo src="./picker/__demos__/mode.vue"></demo>

#### Month Labels

<demo src="./picker/__demos__/month-labels.en-US.vue"></demo>

#### Responsive Panels

<demo src="./picker/__demos__/responsive-panels.en-US.vue"></demo>

### Time and selection rules

#### Show Time

<demo src="./picker/__demos__/show-time.vue"></demo>

#### Disabled Parts

<demo src="./picker/__demos__/disabled-parts.vue"></demo>

#### Current Range

<demo src="./picker/__demos__/current-range.en-US.vue"></demo>

#### Time Presentation

<demo src="./picker/__demos__/time-presentation.en-US.vue"></demo>

### Shortcuts and customization

#### Short Cuts

<demo src="./picker/__demos__/short-cuts.vue"></demo>

#### Footer

<demo src="./picker/__demos__/footer.vue"></demo>

#### Panel Tools

Navigating changes the visible month. Selecting a shortcut changes the selection.

<demo src="./picker/__demos__/panel-tools.en-US.vue"></demo>

## API

### Date Props

| Prop                  | Description                                                                                                                                                                                                                   | Type                                                                                        | Default behavior             |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------- |
| `before-commit`       | Explicit field-save guard using payload, done and context                                                                                                                                                                     | `BeforeFieldCommit`                                                                         | `undefined`                  |
| `blur-color`          | Color while unfocused                                                                                                                                                                                                         | `string`                                                                                    | Theme default                |
| `clearable`           | Allow clearing with disabled, readonly and pending guards                                                                                                                                                                     | `boolean`                                                                                   | `true`                       |
| `date-picker-props`   | Date-panel presentation options, with model/rules/type owned by the field                                                                                                                                                     | `DatePickerOptions`                                                                         | `{}`                         |
| `default-open`        | Initial uncontrolled opening, read only at creation                                                                                                                                                                           | `boolean`                                                                                   | `false`                      |
| `default-value`       | Initial uncontrolled value, read only at creation                                                                                                                                                                             | `Date \| string \| number`                                                                  | `undefined`                  |
| `disable-confirm`     | Commit on selection; false retains draft for confirmation                                                                                                                                                                     | `boolean`                                                                                   | `false`                      |
| `disabled`            | Disable interaction; fields inherit FormItem/Form when unset                                                                                                                                                                  | `boolean`                                                                                   | Inherited, finally false     |
| `disabled-date`       | Return true to disable the date; side is start/end                                                                                                                                                                            | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'`                   | `undefined`                  |
| `disabled-time`       | Return disabled hour/minute/second lists for a date and endpoint                                                                                                                                                              | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'`          | `undefined`                  |
| `edit-mode`           | Field editing mode, inherited from FormItem/Form when unset                                                                                                                                                                   | `FieldEditMode`<br>`'direct' \| 'click' \| 'dblclick'`                                      | Inherited, finally direct    |
| `empty-text`          | Empty text in read-pretty mode                                                                                                                                                                                                | `string`                                                                                    | Inherited, finally '-'       |
| `empty-value`         | Value written on clear, or a function returning it. Defaults to `undefined`                                                                                                                                                   | `Date \| string \| number \| null \| (() => Date \| string \| number \| null \| undefined)` | `undefined`                  |
| `empty-values`        | Empty-value recognition list, replaced rather than merged                                                                                                                                                                     | `readonly unknown[]`                                                                        | Inherited/family default     |
| `error`               | Field error presentation, inherited when unset                                                                                                                                                                                | `boolean`                                                                                   | Inherited, finally false     |
| `focus-color`         | Color while focused                                                                                                                                                                                                           | `string`                                                                                    | Theme default                |
| `format`              | Display/text-input format; a function only formats without reverse text parsing                                                                                                                                               | `string \| ((date: Date) => string)`                                                        | From precision/time settings |
| `hint`                | Floating placeholder hint, suppressed by an outer Form label                                                                                                                                                                  | `boolean`                                                                                   | `false`                      |
| `input-editable`      | Allow text input without removing panel selection                                                                                                                                                                             | `boolean`                                                                                   | `true`                       |
| `line`                | Show the field border or underline                                                                                                                                                                                            | `boolean`                                                                                   | `true`                       |
| `loading`             | Manual loading feedback, independent of event return values                                                                                                                                                                   | `boolean`                                                                                   | `false`                      |
| `loading-mode`        | Field loading presentation mode                                                                                                                                                                                               | `default \| line`                                                                           | default                      |
| `max`                 | Inclusive maximum; a supplied invalid boundary is not silently ignored                                                                                                                                                        | `Date \| string \| number`                                                                  | `undefined`                  |
| `min`                 | Inclusive minimum; a supplied invalid boundary is not silently ignored                                                                                                                                                        | `Date \| string \| number`                                                                  | `undefined`                  |
| `model-value`         | External date value; undefined is uncontrolled, null is explicitly empty                                                                                                                                                      | `Date \| string \| number \| null`                                                          | `undefined`                  |
| `open`                | Controlled field editor opening                                                                                                                                                                                               | `boolean`                                                                                   | `undefined`                  |
| `open-trigger-target` | Open by field or icon click, without restricting keyboard opening                                                                                                                                                             | `field \| icon`                                                                             | field                        |
| `placeholder`         | Field placeholder, following Locale when omitted                                                                                                                                                                              | `string`                                                                                    | `undefined`                  |
| `popup-container`     | Editor container; false renders in place                                                                                                                                                                                      | `PopupContainer`                                                                            | Shared container default     |
| `popup-props`         | Trigger presentation options, filtering owned state/model/rules/control listeners at runtime                                                                                                                                  | `Record<string, unknown>`                                                                   | `{}`                         |
| `read-pretty`         | Read-pretty presentation without an editor, independent of readonly                                                                                                                                                           | `boolean`                                                                                   | Inherited, finally false     |
| `readonly`            | Readonly; fields allow focus/copy without value changes or opening editing                                                                                                                                                    | `boolean`                                                                                   | Inherited, finally false     |
| `separator`           | Separator text for joined/range display, including an empty string                                                                                                                                                            | `string`                                                                                    | `, `                         |
| `show-time`           | Enable time precision/selection, with visible precision controlled by format                                                                                                                                                  | `boolean`                                                                                   | `false`                      |
| `size`                | Five sizes, following field Form inheritance                                                                                                                                                                                  | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                   | Inherited, finally md        |
| `text-color`          | Content text color                                                                                                                                                                                                            | `string`                                                                                    | Theme default                |
| `time-picker-props`   | Presentation options for the Cedar embedded time panel, excluding date model/rules                                                                                                                                            | `DateTimePickerOptions`                                                                     | `{}`                         |
| `time-zone`           | Use an IANA name such as `Asia/Shanghai`. Strings use local time in that zone. Date objects and timestamps represent instants. A skipped daylight-saving time cannot be submitted. A repeated time uses its first occurrence. | `string`                                                                                    | System local time zone       |
| `type`                | Date selection precision                                                                                                                                                                                                      | `date \| month \| year \| week \| quarter`                                                  | `date`                       |
| `value-format`        | Serialized model format: Date, timestamp or format tokens, independent of display format                                                                                                                                      | `string`                                                                                    | From precision/time settings |
| `variant`             | Field appearance                                                                                                                                                                                                              | `filled \| outline \| standard`                                                             | `outline`                    |

### Date Events

| Event                 | When it fires                                                       | Listener arguments                                                                              |
| --------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `update:modelValue`   | Requests a v-model update when a value is committed.                | `value: Date \| string \| number \| null \| undefined`                                          |
| `change`              | The committed value changes.                                        | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `select`              | The user selects a candidate and updates the draft.                 | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `update:pickerValue`  | Calendar navigation requests an updated viewport.                   | `value: Date \| string \| number`                                                               |
| `picker-value-change` | The visible calendar dates change.                                  | `value: Date \| string \| number, dates: Date \| undefined, texts: string`                      |
| `select-shortcut`     | A shortcut is accepted. The argument is the original shortcut item. | `shortcut: NonNullable<DateProps['shortcuts']>[number]`                                         |
| `clear`               | The user clears the field.                                          | None                                                                                            |
| `click`               | The user clicks the field trigger.                                  | `event: Event`                                                                                  |
| `focus`               | Focus enters the field.                                             | None                                                                                            |
| `blur`                | Focus leaves the field.                                             | None                                                                                            |
| `update:open`         | Requests an update to v-model:open.                                 | `open: boolean`                                                                                 |
| `open-change`         | Opening or closing is requested.                                    | `open: boolean`                                                                                 |

The listener receives separate arguments: `value` follows `value-format`, `dates` contains parsed dates and `texts` contains display text formatted with `format`.

### Date Slots

| Slot              | Purpose                                                                    | Parameters                                      |
| ----------------- | -------------------------------------------------------------------------- | ----------------------------------------------- |
| `default`         | Replace the trigger and preserve its accessible name and keyboard controls | —                                               |
| `selected`        | Customize the displayed selection                                          | —                                               |
| `prefix / suffix` | Add content before or after the value                                      | —                                               |
| `suffix-icon`     | Customize the expand icon                                                  | `{ focus, popupOpen }`                          |
| `clear-icon`      | Customize the clear button                                                 | `{ clear }`                                     |
| `read`            | Customize the read-pretty display                                          | `{ value, text }`                               |
| `cell`            | Customize a calendar cell                                                  | `{ date }`                                      |
| `extra`           | Add content above the footer buttons                                       | —                                               |
| `actions`         | Replace the confirm and Now buttons using their disabled states            | `{ confirm, disabled, selectNow, nowDisabled }` |

### Date Methods

| Method    | Purpose              |
| --------- | -------------------- |
| `focus()` | Focus the date input |
| `blur()`  | Blur the input       |

### DatePicker Props

| Prop                   | Description                                                                                                                                                                                                                   | Type                                                                                                 | Default behavior             |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------- |
| `abbreviation`         | Use abbreviated month-grid names; false uses full month names                                                                                                                                                                 | `boolean`                                                                                            | `true`                       |
| `day-start-of-week`    | First day of week for calendars, an integer from 0 to 6                                                                                                                                                                       | `DateWeekStart`                                                                                      | `0`                          |
| `default-picker-value` | Initial calendar viewport, read once; selected values take precedence over the current date                                                                                                                                   | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined`                  |
| `default-value`        | Initial uncontrolled value, read only at creation                                                                                                                                                                             | `Date \| string \| number`                                                                           | `undefined`                  |
| `disable-confirm`      | Commit on selection; false retains draft for confirmation                                                                                                                                                                     | `boolean`                                                                                            | `true`                       |
| `disabled`             | Disable panel selection and commit                                                                                                                                                                                            | `boolean`                                                                                            | `false`                      |
| `disabled-date`        | Return true to disable the date; side is start/end                                                                                                                                                                            | `(date: Date, side: DateSide) => boolean`<br>`DateSide: 'end' \| 'start'`                            | `undefined`                  |
| `disabled-time`        | Return disabled hour/minute/second lists for a date and endpoint                                                                                                                                                              | `(date: Date, side: DateSide) => DateDisabledTime`<br>`DateSide: 'end' \| 'start'`                   | `undefined`                  |
| `empty-value`          | Value written on clear, or a function returning it. Defaults to `undefined`                                                                                                                                                   | `Date \| string \| number \| null \| (() => Date \| string \| number \| null \| undefined)`          | `undefined`                  |
| `format`               | Display/text-input format; a function only formats without reverse text parsing                                                                                                                                               | `string \| ((date: Date) => string)`                                                                 | From precision/time settings |
| `max`                  | Inclusive maximum; a supplied invalid boundary is not silently ignored                                                                                                                                                        | `Date \| string \| number`                                                                           | `undefined`                  |
| `min`                  | Inclusive minimum; a supplied invalid boundary is not silently ignored                                                                                                                                                        | `Date \| string \| number`                                                                           | `undefined`                  |
| `model-value`          | External date value; undefined is uncontrolled, null is explicitly empty                                                                                                                                                      | `Date \| string \| number \| null`                                                                   | `undefined`                  |
| `picker-value`         | Controlled calendar viewport, separate from selection; range viewports contain two dates                                                                                                                                      | `Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` | `undefined`                  |
| `preview-shortcut`     | Preview shortcuts on hover/focus without committing                                                                                                                                                                           | `boolean`                                                                                            | `true`                       |
| `readonly`             | Readonly panel without candidate changes or commits                                                                                                                                                                           | `boolean`                                                                                            | `false`                      |
| `shortcuts`            | Shortcuts with values or on-demand synchronous value factories, optional format/disabled                                                                                                                                      | `DateProps['shortcuts']`                                                                             | `[]`                         |
| `shortcuts-position`   | Shortcut position                                                                                                                                                                                                             | `left \| bottom \| right`                                                                            | `bottom`                     |
| `show-current`         | Highlight the current date without changing selection or model                                                                                                                                                                | `boolean`                                                                                            | `true`                       |
| `show-now-button`      | Show the Now button in single-selection mode                                                                                                                                                                                  | `boolean`                                                                                            | `true`                       |
| `show-time`            | Enable time precision/selection, with visible precision controlled by format                                                                                                                                                  | `boolean`                                                                                            | `false`                      |
| `time-picker-props`    | Presentation options for the Cedar embedded time panel, excluding date model/rules                                                                                                                                            | `DateTimePickerOptions`                                                                              | `{}`                         |
| `time-zone`            | Use an IANA name such as `Asia/Shanghai`. Strings use local time in that zone. Date objects and timestamps represent instants. A skipped daylight-saving time cannot be submitted. A repeated time uses its first occurrence. | `string`                                                                                             | System local time zone       |
| `type`                 | Date selection precision                                                                                                                                                                                                      | `date \| month \| year \| week \| quarter`                                                           | `date`                       |
| `value-format`         | Serialized model format: Date, timestamp or format tokens, independent of display format                                                                                                                                      | `string`                                                                                             | From precision/time settings |

### DatePicker Events

| Event                 | When it fires                                                       | Listener arguments                                                                              |
| --------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `update:modelValue`   | Requests a v-model update when a value is committed.                | `value: Date \| string \| number \| null \| undefined`                                          |
| `change`              | The committed value changes.                                        | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `select`              | The user selects a candidate and updates the draft.                 | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `confirm`             | A valid selection is confirmed.                                     | `value: Date \| string \| number \| null \| undefined, dates: Date \| undefined, texts: string` |
| `update:pickerValue`  | Calendar navigation requests an updated viewport.                   | `value: Date \| string \| number`                                                               |
| `picker-value-change` | The visible calendar dates change.                                  | `value: Date \| string \| number, dates: Date \| undefined, texts: string`                      |
| `select-shortcut`     | A shortcut is accepted. The argument is the original shortcut item. | `shortcut: NonNullable<DatePickerProps['shortcuts']>[number]`                                   |

The listener receives separate arguments: `value` follows `value-format`, `dates` contains parsed dates and `texts` contains display text formatted with `format`.

### DatePicker Slots

| Slot      | Purpose                                                         | Parameters                                      |
| --------- | --------------------------------------------------------------- | ----------------------------------------------- |
| `cell`    | Customize a calendar cell                                       | `{ date }`                                      |
| `extra`   | Add content above the footer buttons                            | —                                               |
| `actions` | Replace the confirm and Now buttons using their disabled states | `{ confirm, disabled, selectNow, nowDisabled }` |

## Types

```ts
import {
  Date as DateField,
  DatePicker,
  type DateInstance,
  type DatePickerInstance,
  type DatePickerProps,
  type DateProps,
} from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                   | Default / condition                                                                             | Affected styles                                                                                                                                                            |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-date-picker-actions-padding`                          | `8px 12px`                                                                                      | `padding`                                                                                                                                                                  |
| `--c-date-picker-body-padding-horizontal`                  | `var(--c-spacing-7)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-body-padding-vertical`                    | `14px`                                                                                          | `padding`                                                                                                                                                                  |
| `--c-date-picker-box-shadow`                               | `var(--c-shadow1-down)`                                                                         | `box-shadow`                                                                                                                                                               |
| `--c-date-picker-btn-confirm-margin-vertical`              | `5px`                                                                                           | `margin`                                                                                                                                                                   |
| `--c-date-picker-cell-bg-disabled`                         | `var(--c-color-fill-1)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-bg-hover-in-range`                   | `var(--c-color-fill-2)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-bg-in-range`                         | `var(--c-color-primary-light-1)`                                                                | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-font-size`                           | `var(--c-font-size-body-3)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-cell-font-weight-in-view`                 | `var(--c-font-weight-500)`                                                                      | `font-weight`                                                                                                                                                              |
| `--c-date-picker-cell-hover-range-boundary-bg`             | `var(--c-color-fill-2)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-hover-range-boundary-text-color`     | `var(--c-color-text-1)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-cell-range-boundary-bg`                   | `rgb(var(--c-primary-6))`                                                                       | `background-color`                                                                                                                                                         |
| `--c-date-picker-cell-range-boundary-text-color`           | `var(--c-color-white)`                                                                          | `color`                                                                                                                                                                    |
| `--c-date-picker-cell-text-color-in-view`                  | `var(--c-color-text-1)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-cell-text-color-not-in-view`              | `var(--c-color-text-4)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-container-border-radius`                  | `var(--c-border-radius-md)`                                                                     | `border-radius`                                                                                                                                                            |
| `--c-date-picker-container-min-height`                     | `var(--c-size-15)`                                                                              | `min-height`                                                                                                                                                               |
| `--c-date-picker-datetime-popover-width`                   | `calc(var(--c-date-picker-panel-date-width) + var(--c-date-picker-time-panel-min-width) + 2px)` | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-footer-btn-wrapper-padding-horizontal`    | `var(--c-spacing-4)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-footer-btn-wrapper-padding-vertical`      | `3px`                                                                                           | `padding`                                                                                                                                                                  |
| `--c-date-picker-footer-extra-font-size`                   | `var(--c-font-size-body-1)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-footer-extra-padding-horizontal`          | `var(--c-spacing-9)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-footer-extra-padding-vertical`            | `var(--c-spacing-4)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-footer-now-height`                        | `var(--c-size-9)`                                                                               | `height`, `line-height`                                                                                                                                                    |
| `--c-date-picker-header-label-border-radius`               | `var(--c-border-radius-sm)`                                                                     | `border-radius`                                                                                                                                                            |
| `--c-date-picker-header-label-padding`                     | `var(--c-spacing-1)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-header-padding-horizontal`                | `var(--c-spacing-7)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-header-padding-vertical`                  | `var(--c-spacing-4)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-header-title-font-size`                   | `var(--c-font-size-body-3)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-header-title-line-height`                 | `var(--c-size-6)`                                                                               | `line-height`                                                                                                                                                              |
| `--c-date-picker-panel-background`                         | `var(--c-sys-color-surface-overlay)`                                                            | `background`                                                                                                                                                               |
| `--c-date-picker-panel-border`                             | `var(--c-color-border-2)`                                                                       | `border`                                                                                                                                                                   |
| `--c-date-picker-panel-border-color`                       | `var(--c-color-neutral-3)`                                                                      | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-left`, `border-right`, `border-top`                                                         |
| `--c-date-picker-panel-cell-bg-hover`                      | `var(--c-color-fill-3)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-panel-cell-bg-selected`                   | `rgb(var(--c-primary-6))`                                                                       | `background-color`                                                                                                                                                         |
| `--c-date-picker-panel-cell-border-radius`                 | `var(--c-date-picker-panel-cell-circle-height)`                                                 | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`                                                                 |
| `--c-date-picker-panel-cell-boundary-border-radius`        | `var(--c-date-picker-panel-cell-circle-height)`                                                 | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`                                                |
| `--c-date-picker-panel-cell-circle-height`                 | `var(--c-size-6)`                                                                               | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `height`, `line-height`, `min-width`, `width` |
| `--c-date-picker-panel-cell-padding-vertical`              | `var(--c-spacing-2)`                                                                            | `padding`, `padding-inline-end`, `padding-inline-start`                                                                                                                    |
| `--c-date-picker-panel-cell-selected-border-radius`        | `var(--c-border-radius-circle)`                                                                 | `border-radius`                                                                                                                                                            |
| `--c-date-picker-panel-cell-text-color-hover`              | `var(--c-color-text-1)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-panel-cell-text-color-selected`           | `var(--c-color-white)`                                                                          | `color`                                                                                                                                                                    |
| `--c-date-picker-panel-current-time-dot-color`             | `rgb(var(--c-primary-6))`                                                                       | `background-color`                                                                                                                                                         |
| `--c-date-picker-panel-date-width`                         | `265px`                                                                                         | `flex`, `min-width`, `width`                                                                                                                                               |
| `--c-date-picker-panel-label-bg-hover`                     | `var(--c-color-fill-3)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-panel-month-width`                        | `265px`                                                                                         | `width`                                                                                                                                                                    |
| `--c-date-picker-panel-preferred-width`                    | `var(--c-date-picker-popover-width)`                                                            | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-panel-quarter-width`                      | `265px`                                                                                         | `width`                                                                                                                                                                    |
| `--c-date-picker-panel-radius`                             | `8px`                                                                                           | `border-radius`                                                                                                                                                            |
| `--c-date-picker-panel-time-cell-spacing-horizontal`       | `var(--c-spacing-2)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-panel-time-cell-width`                    | `var(--c-size-9)`                                                                               | `width`                                                                                                                                                                    |
| `--c-date-picker-panel-time-padding`                       | `var(--c-spacing-3)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-panel-time-padding-horizontal`            | `var(--c-spacing-5)`                                                                            | `padding-inline-start`                                                                                                                                                     |
| `--c-date-picker-panel-week-width`                         | `298px`                                                                                         | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-panel-year-width`                         | `265px`                                                                                         | `width`                                                                                                                                                                    |
| `--c-date-picker-popover-gap`                              | `32px`                                                                                          | `max-height`, `max-width`                                                                                                                                                  |
| `--c-date-picker-popover-max-height`                       | `calc(100dvh - var(--c-date-picker-popover-gap))`                                               | `max-height`                                                                                                                                                               |
| `--c-date-picker-popover-width`                            | `calc(var(--c-date-picker-panel-date-width) + 2px)`                                             | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-preview-outline`                          | `1px dashed var(--c-color-primary)`                                                             | `outline`                                                                                                                                                                  |
| `--c-date-picker-range-panel-min-width`                    | `224px`                                                                                         | `min-width`                                                                                                                                                                |
| `--c-date-picker-range-popover-width`                      | `calc(var(--c-date-picker-panel-date-width) * 2 + 2px)`                                         | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-row-padding-vertical`                     | `var(--c-spacing-1)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-active-text-color`              | `var(--c-sys-color-action-primary)`                                                             | `color`                                                                                                                                                                    |
| `--c-date-picker-shortcuts-column-width`                   | `128px`                                                                                         | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-shortcuts-inline-item-margin-right`       | `var(--c-spacing-5)`                                                                            | `margin-inline`                                                                                                                                                            |
| `--c-date-picker-shortcuts-inline-item-margin-vertical`    | `5px`                                                                                           | `margin-block`                                                                                                                                                             |
| `--c-date-picker-shortcuts-item-padding-horizontal`        | `var(--c-spacing-7)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-item-padding-vertical`          | `var(--c-spacing-3)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-margin-top`                     | `var(--c-spacing-5)`                                                                            | `margin`                                                                                                                                                                   |
| `--c-date-picker-shortcuts-max-height`                     | `300px`                                                                                         | `max-height`                                                                                                                                                               |
| `--c-date-picker-shortcuts-placement-item-margin-vertical` | `5px`                                                                                           | `margin`                                                                                                                                                                   |
| `--c-date-picker-shortcuts-placement-padding-horizontal`   | `var(--c-spacing-4)`                                                                            | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-placement-padding-vertical`     | `5px`                                                                                           | `padding`                                                                                                                                                                  |
| `--c-date-picker-shortcuts-width`                          | `106px`                                                                                         | `width`                                                                                                                                                                    |
| `--c-date-picker-switch-icon-bg`                           | `var(--c-color-bg-popup)`                                                                       | `background-color`                                                                                                                                                         |
| `--c-date-picker-switch-icon-bg-hover`                     | `var(--c-color-fill-3)`                                                                         | `background-color`                                                                                                                                                         |
| `--c-date-picker-switch-icon-border-radius`                | `var(--c-border-radius-circle)`                                                                 | `border-radius`                                                                                                                                                            |
| `--c-date-picker-switch-icon-color`                        | `var(--c-color-text-2)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-switch-icon-font-size`                    | `var(--c-font-size-body-1)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-switch-icon-margin`                       | `var(--c-spacing-1)`                                                                            | `margin-left`, `margin-right`                                                                                                                                              |
| `--c-date-picker-switch-icon-size`                         | `var(--c-size-6)`                                                                               | `height`, `width`                                                                                                                                                          |
| `--c-date-picker-time-panel-min-width`                     | `160px`                                                                                         | `flex`, `min-width`, `width`                                                                                                                                               |
| `--c-date-picker-timepicker-height`                        | `276px`                                                                                         | `height`                                                                                                                                                                   |
| `--c-date-picker-timepicker-title-font-size`               | `var(--c-font-size-body-3)`                                                                     | `font-size`                                                                                                                                                                |
| `--c-date-picker-timepicker-title-height`                  | `var(--c-size-10)`                                                                              | `height`, `line-height`                                                                                                                                                    |
| `--c-date-picker-today-dot-offset`                         | `var(--c-spacing-1)`                                                                            | `bottom`, `margin-left`                                                                                                                                                    |
| `--c-date-picker-today-dot-size`                           | `var(--c-spacing-2)`                                                                            | `height`, `width`                                                                                                                                                          |
| `--c-date-picker-transition-duration-1`                    | `var(--c-transition-duration-1)`                                                                | `transition`                                                                                                                                                               |
| `--c-date-picker-transition-timing-function-linear`        | `var(--c-transition-timing-function-linear)`                                                    | `transition`                                                                                                                                                               |
| `--c-date-picker-week-list-item-color`                     | `var(--c-color-text-3)`                                                                         | `color`                                                                                                                                                                    |
| `--c-date-picker-week-list-item-height`                    | `var(--c-size-8)`                                                                               | `height`, `line-height`                                                                                                                                                    |
| `--c-date-picker-week-popover-width`                       | `calc(var(--c-date-picker-panel-week-width) + 2px)`                                             | `flex`, `width`                                                                                                                                                            |
| `--c-date-picker-week-range-popover-width`                 | `calc(var(--c-date-picker-panel-week-width) * 2 + 2px)`                                         | `flex`, `width`                                                                                                                                                            |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-date-picker-actions-padding: 8px 12px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
