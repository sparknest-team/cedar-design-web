---
lang: en-US
permalink: /en/components/time-range/
---

# TimeRange

A pair of time endpoints with explicit confirmation.

```ts
import type { TimeRangeInstance, TimeRangeProps } from '@cedar-design/ui-vue'
```

`empty-value` accepts explicit `null` (or `() => null`). Clearing publishes null unchanged; omitted values preserve the existing default. Editors render null as blank without converting ordinary empty-string input to null. In popup editing, clearing changes the draft; confirm commits it and cancel preserves the original model.

## Basic examples

### Basic usage

<demo src="./__demos__/basic.vue"></demo>

### Range grouping

Choose an endpoint to edit with `endpoint`. With `part`, edit both times side by side.

Range values stay `[start, end]`. LTR/RTL changes affect layout without swapping endpoints or changing cross-day meaning. Time columns and start/end panels follow reading order. Left/Right moves focus visually, including across endpoints. Cedar Up/Down moves focus and Enter/Space selects; Maple Up/Down retains wheel selection semantics. Existing draft/confirmation configuration is preserved, and popovers inherit source field direction.

<demo src="./__demos__/range-grouping.en-US.vue"></demo>

## Appearance and presentation

### Size

- `size`: Controls the component size.

<demo src="./__demos__/size.vue"></demo>

### Field Appearance

- `format`: Controls the displayed format.
- `variant`: Input variant

The time field manages open/defaultOpen, disabled, trigger, closeOnClickReference, preventFocus and visibility updates. An explicit top-level popup-container takes precedence over nested configuration; popupClass is merged. Inline presentation fixes popupOffset=4, and Maple also fixes unmountOnClose=true, so those nested fields may not control the final values.

<demo src="./__demos__/field-appearance.en-US.vue"></demo>

### Range formats and 12-hour clocks

Compare minute, second and 12-hour range displays and edit both endpoints. Next-day rules and model formats remain separate.

Inherited, format-derived and effective-step defaults describe resolved behavior; raw Props may be undefined. Without format, the default is HH:mm:ss, or hh:mm:ss a with use12Hours=true. Bounds use 24-hour clock times, separate from Date-family valueFormat/time-zone rules.

<demo src="./__demos__/format-comparison.en-US.vue"></demo>

### Placeholder

<demo src="./__demos__/placeholder.en-US.vue"></demo>

### Show Next Day

- `format`: Controls the displayed format.

<demo src="./__demos__/show-next-day.en-US.vue"></demo>

## Value model and selection rules

### Format Model

- `format`: Controls the displayed format.

<demo src="./__demos__/format-model.en-US.vue"></demo>

### Step

- `format`: Controls the displayed format.
- `step`: Controls the allowed increment.

<demo src="./__demos__/step.en-US.vue"></demo>

### Bounds

- `format`: Controls the displayed format.
- `min`: Sets the lower bound.
- `max`: Sets the upper bound.

<demo src="./__demos__/bounds.en-US.vue"></demo>

## Input and state control

### Interaction state comparison

Toggle the state, interact with the component, and restore editing using the controls outside the specimen. Error appearance alone does not run validation.

This component supports `edit-mode` with field > FormItem > Form precedence. When unset, it defaults to `direct` and preserves `direct` editing. Supported values: `direct / click / dblclick`. Non-direct modes open the editor through the field value trigger and keep one draft; v-model updates only after confirmation. Cancel, reset or enabling readPretty discards the draft.

Cedar uses edit-mode="click" / "dblclick" to open an editor popup near the field. Enter/F2 also opens it; cancel/Escape discards the draft, and confirmation commits it. readPretty is an independent reading setting, separate from readonly and disabled.

`before-commit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / default-open / update:open` control the editor. `#read="{ value, text }"` customizes read content. See the unified field presentation examples in Form.

Inline date/time fields retain their existing confirmation policy. In click/dblclick editors, internal panels hide confirmation tools, and the edit layer supplies one confirm/cancel pair. Standalone DatePicker, DateRangePicker, TimePicker and TimeRangePicker retain panel APIs/confirmation and do not inherit Form field presentation.

`read-pretty` is an independent boolean alongside `readonly` and `disabled`. It inherits from field to FormItem to Form; explicit `false` overrides the parent. The default is `false`. Reading mode renders no editor.

<demo src="./__demos__/state-lab.vue"></demo>

### Text Entry

- `format`: Controls the displayed format.
- `min`: Sets the lower bound.
- `max`: Sets the upper bound.

<demo src="./__demos__/text-entry.en-US.vue"></demo>

### Default State

- `format`: Controls the displayed format.

<demo src="./__demos__/default-state.en-US.vue"></demo>

### Selection Events

- `readonly`: Displays the current value without allowing edits.
- `disabled`: Prevents user interaction.
- `format`: Controls the displayed format.

<demo src="./__demos__/selection-events.en-US.vue"></demo>

### Copying and editing

With open-trigger-target="icon", use the input area to edit or copy and the suffix button to open. Existing text remains copyable when editing or search is disabled.

<demo src="./__demos__/open-trigger-target.en-US.vue"></demo>

## TimeRangePicker

### Basic examples

#### Basic usage

Preview configuration: `:default-value="['09:00:00', '18:00:00']"`.

<demo src="./__demos__/picker/basic.vue"></demo>

### Range grouping

Choose an endpoint to edit with `endpoint`. With `part`, edit both times side by side.

<demo src="./__demos__/picker/range-grouping.en-US.vue"></demo>

### Format and presentation

#### Format

- `format`: Controls the displayed format.

<demo src="./__demos__/picker/format.vue"></demo>

#### Use12Hours

- `format`: Controls the displayed format.

<demo src="./__demos__/picker/use12Hours.vue"></demo>

### Selection rules and interaction

#### Disabled Parts

Preview configuration: `:default-value="['09:00:00', '18:00:00']"`, `:disabled-hours="() => [1, 2, 4, 14]"`, `:disabled-minutes="() => [1, 2, 3, 4, 14, 15, 16, 20, 50]"`, `:disabled-seconds="() => [1, 2, 3, 4, 5, 6, 7, 10, 14]"`.

<demo src="./__demos__/picker/disabled-parts.vue"></demo>

#### Step

- `step`: Controls the allowed increment.

<demo src="./__demos__/picker/step.vue"></demo>

#### No Confirm

Preview configuration: `disable-confirm`, `:default-value="['09:00:00', '18:00:00']"`.

<demo src="./__demos__/picker/no-confirm.vue"></demo>

#### Show Next Day

Preview configuration: `:default-value="['22:00:00', '06:00:00']"`, `show-next-day`.

<demo src="./__demos__/picker/show-next-day.vue"></demo>

#### Panel Behavior

- `format`: Controls the displayed format.
- `readonly`: Displays the current value without allowing edits.

<demo src="./__demos__/panel-behavior.en-US.vue"></demo>

## API

### Popup configuration and field notifications

`popup-props` configures local Trigger positioning/appearance, e.g. `{ placement: 'top-start' }`, without overriding field open, disabled, trigger or other state/interaction. Top-level `popup-container`, including false, takes precedence. `input-editable` defaults to true and can disable desktop typing. `time-range-picker-props`, including class/style, controls panel appearance. Panel and popup configuration uses the declared props; id/aria-* fall through to the field.

`click(event)` notifies only clicks on non-disabled fields. Readonly may notify without expanding. Closing consistently listens to `open-change(false)`, a close request that controlled open still requires the parent to accept. Neither platform has a field close event; a close request is not a value commit.

`suffix-icon` receives `focus: boolean` and `popupOpen: boolean`. `focus(index = 0)` focuses start (0) or end (1) without committing; `blur()` removes focus and requests closing.

A `placeholder` string applies to both endpoints; arrays provide start/end text, with missing entries empty. Explicit empty strings do not fall back to default text.

### TimeRange Methods

Call `focus()` to open and focus an editable field. `blur()` clears focus.

### TimeRange Props

Set `empty-value` to `null` to submit null when cleared. In popup editing, confirm to save or cancel to keep the previous value.

During deferred editing, clearing retains the configured valid empty-value and confirmation submits that empty value; null is not replaced by midnight. A newly created empty wheel panel may initialize a visible candidate without selecting or committing a model. Later explicit empty drafts in that panel are not automatically refilled. Reopening and cancelling does not publish another value.

Use `:placeholder="['Start', 'End']"` to set each endpoint’s placeholder.

When FormItem's `for` explicitly targets one input, unnamed range endpoints use the form label together with localized start/end names. Explicit accessible names supplied on the field take precedence. Older custom locales can provide `fieldPresentation.rangeStart` and `fieldPresentation.rangeEnd`; when absent, the existing date or time start/end labels are used.

| Prop                      | Description                                                                                                                                                                                      | Type                                                              | Default behavior          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- | ------------------------- |
| `range-grouping`          | Choose an endpoint to edit with `endpoint`. With `part`, edit both times side by side.                                                                                                           | `endpoint \| part`                                                | `part`                    |
| `before-commit`           | Explicit field-save guard using payload, done and context                                                                                                                                        | `BeforeFieldCommit`                                               | `undefined`               |
| `blur-color`              | Color while unfocused                                                                                                                                                                            | `string`                                                          | Theme default             |
| `clearable`               | Allow clearing with disabled, readonly and pending guards                                                                                                                                        | `boolean`                                                         | `true`                    |
| `default-open`            | Initial uncontrolled opening, read only at creation                                                                                                                                              | `boolean`                                                         | `false`                   |
| `default-value`           | Initial uncontrolled value, read only at creation                                                                                                                                                | `TimeValue[]`                                                     | `undefined`               |
| `disable-confirm`         | Commit a valid selection immediately; fields also request closing                                                                                                                                | `boolean`                                                         | `false`                   |
| `disabled`                | Disable interaction; fields inherit FormItem/Form when unset                                                                                                                                     | `boolean`                                                         | Inherited, finally false  |
| `disabled-hours`          | Return disabled hours in the 0–23 clock                                                                                                                                                          | `() => number[]`                                                  | `undefined`               |
| `disabled-minutes`        | Return disabled minutes for the selected hour                                                                                                                                                    | `(hour?: number) => number[]`                                     | `undefined`               |
| `disabled-seconds`        | Return disabled seconds for the selected hour and minute                                                                                                                                         | `(hour?: number, minute?: number) => number[]`                    | `undefined`               |
| `edit-mode`               | Field editing mode, inherited from FormItem/Form when unset                                                                                                                                      | `FieldEditMode`<br>`'direct' \| 'click' \| 'dblclick'`            | Inherited, finally direct |
| `empty-text`              | Placeholder for empty values in read-pretty mode. Field settings override FormItem and Form. The read slot takes precedence. An empty string is valid.                                           | `string`                                                          | Inherited, finally '-'    |
| `empty-value`             | Clear output or factory, independent of empty-value recognition                                                                                                                                  | `TimeValue[] \| null \| (() => TimeValue[] \| null \| undefined)` | `undefined`               |
| `empty-values`            | Values treated as empty. The field overrides FormItem and Form with the entire list. Built-in required validation uses this list. [Empty-value rules](/en/guide/empty-values/)                   | `readonly unknown[]`                                              | Inherited/family default  |
| `error`                   | Field error presentation, inherited when unset                                                                                                                                                   | `boolean`                                                         | Inherited, finally false  |
| `focus-color`             | Color while focused                                                                                                                                                                              | `string`                                                          | Theme default             |
| `format`                  | String parsing, display and output format; 12-hour defaults include a                                                                                                                            | `string`                                                          | From use12Hours           |
| `hide-disabled-options`   | Hide disabled time options; clocks retain tick positions                                                                                                                                         | `boolean`                                                         | `false`                   |
| `hint`                    | Floating placeholder hint, suppressed by an outer Form label                                                                                                                                     | `boolean`                                                         | `false`                   |
| `input-editable`          | Allow text input without removing panel selection                                                                                                                                                | `boolean`                                                         | `true`                    |
| `line`                    | Show the field border or underline                                                                                                                                                               | `boolean`                                                         | `true`                    |
| `loading`                 | Manual loading feedback, independent of event return values                                                                                                                                      | `boolean`                                                         | `false`                   |
| `loading-mode`            | Loading indicator style. Use default for the spinner or line for a progress line beneath the field. Loading does not implicitly disable editing or change readonly. Set those states separately. | `default \| line`                                                 | `default`                 |
| `max`                     | Maximum inclusive clock time in HH:mm or HH:mm:ss                                                                                                                                                | `string`                                                          | `undefined`               |
| `min`                     | Minimum inclusive clock time in HH:mm or HH:mm:ss                                                                                                                                                | `string`                                                          | `undefined`               |
| `model-value`             | External value; numbers and Dates retain their input kind, while normal commits output formatted strings                                                                                         | `TimeRangeModelValue`                                             | `undefined`               |
| `open`                    | Controlled field editor opening                                                                                                                                                                  | `boolean`                                                         | `undefined`               |
| `open-trigger-target`     | Open by field or icon click, without restricting keyboard opening                                                                                                                                | `field \| icon`                                                   | `field`                   |
| `placeholder`             | Placeholder text; ranges also accept start/end arrays                                                                                                                                            | `string \| string[]`                                              | `undefined`               |
| `popup-container`         | Editor container; false renders in place                                                                                                                                                         | `PopupContainer`                                                  | Shared container default  |
| `popup-props`             | Popup presentation options, excluding model, state and owned events                                                                                                                              | `TimePopupPresentationProps`                                      | `{}`                      |
| `read-pretty`             | Read-pretty presentation without an editor, independent of readonly                                                                                                                              | `boolean`                                                         | Inherited, finally false  |
| `readonly`                | Readonly; fields allow focus/copy without value changes or opening editing                                                                                                                       | `boolean`                                                         | Inherited, finally false  |
| `separator`               | Range separator text, including an empty string                                                                                                                                                  | `string`                                                          | `~`                       |
| `show-next-day`           | Ranges only: allow an earlier end time as next day without swapping endpoints                                                                                                                    | `boolean`                                                         | `false`                   |
| `size`                    | Five sizes, following field Form inheritance                                                                                                                                                     | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`         | Inherited, finally md     |
| `step`                    | Hour/minute/second steps from midnight; invalid steps fall back to 1                                                                                                                             | `TimeStep`                                                        | Effective steps are all 1 |
| `text-color`              | Content text color                                                                                                                                                                               | `string`                                                          | Theme default             |
| `time-range-picker-props` | Range-panel presentation options; model, rules and state remain owned by the field                                                                                                               | `TimePanelPresentationProps`                                      | `{}`                      |
| `use12-hours`             | 12-hour panel; disabled-hour callbacks still use 0–23                                                                                                                                            | `boolean`                                                         | `false`                   |
| `variant`                 | Field appearance                                                                                                                                                                                 | `filled \| outline \| standard`                                   | `outline`                 |

### TimeRange Events

| Event               | When it fires                                        | Listener arguments                                                                                    |
| ------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `update:modelValue` | Requests a v-model update when a value is committed. | `value: (Date \| string \| number)[] \| null \| undefined`                                            |
| `change`            | The committed value changes.                         | `value: (Date \| string \| number)[] \| null \| undefined, dates: (Date \| undefined)[] \| undefined` |
| `select`            | The user selects a candidate and updates the draft.  | `value: (string \| undefined)[] \| undefined, dates: (Date \| undefined)[] \| undefined`              |
| `clear`             | The user clears the field.                           | None                                                                                                  |
| `click`             | The user clicks the field trigger.                   | `event: Event`                                                                                        |
| `focus`             | Focus enters the field.                              | None                                                                                                  |
| `blur`              | Focus leaves the field.                              | None                                                                                                  |
| `update:open`       | Requests an update to v-model:open.                  | `open: boolean`                                                                                       |
| `open-change`       | Opening or closing is requested.                     | `open: boolean`                                                                                       |

### TimeRangePicker Props

| Prop                    | Description                                                                            | Type                                           | Default behavior          |
| ----------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------- |
| `range-grouping`        | Choose an endpoint to edit with `endpoint`. With `part`, edit both times side by side. | `endpoint \| part`                             | `part`                    |
| `default-value`         | Initial uncontrolled value, read only at creation                                      | `TimeValue[]`                                  | `undefined`               |
| `disable-confirm`       | Commit a valid selection immediately; fields also request closing                      | `boolean`                                      | `false`                   |
| `disabled`              | Disable panel selection and confirmation                                               | `boolean`                                      | `false`                   |
| `disabled-hours`        | Return disabled hours in the 0–23 clock                                                | `() => number[]`                               | `undefined`               |
| `disabled-minutes`      | Return disabled minutes for the selected hour                                          | `(hour?: number) => number[]`                  | `undefined`               |
| `disabled-seconds`      | Return disabled seconds for the selected hour and minute                               | `(hour?: number, minute?: number) => number[]` | `undefined`               |
| `format`                | String parsing, display and output format; 12-hour defaults include a                  | `string`                                       | From use12Hours           |
| `hide-disabled-options` | Hide disabled time options; clocks retain tick positions                               | `boolean`                                      | `false`                   |
| `max`                   | Maximum inclusive clock time in HH:mm or HH:mm:ss                                      | `string`                                       | `undefined`               |
| `min`                   | Minimum inclusive clock time in HH:mm or HH:mm:ss                                      | `string`                                       | `undefined`               |
| `model-value`           | Panel external value, seeding draft and accepting later changes                        | `TimeValue[]`                                  | `undefined`               |
| `readonly`              | Readonly panel without draft changes or confirmation                                   | `boolean`                                      | `false`                   |
| `show-next-day`         | Ranges only: allow an earlier end time as next day without swapping endpoints          | `boolean`                                      | `false`                   |
| `step`                  | Hour/minute/second steps from midnight; invalid steps fall back to 1                   | `TimeStep`                                     | Effective steps are all 1 |
| `use12-hours`           | 12-hour panel; disabled-hour callbacks still use 0–23                                  | `boolean`                                      | `false`                   |

### TimeRangePicker Events

| Event               | When it fires                                        | Listener arguments                                                          |
| ------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------- |
| `update:modelValue` | Requests a v-model update when a value is committed. | `value: (string \| undefined)[]`                                            |
| `change`            | The committed value changes.                         | `value: (string \| undefined)[], dates: (Date \| undefined)[] \| undefined` |
| `select`            | The user selects a candidate and updates the draft.  | `value: (string \| undefined)[], dates: (Date \| undefined)[] \| undefined` |
| `confirm`           | A valid selection is confirmed.                      | `value: (string \| undefined)[], dates: (Date \| undefined)[] \| undefined` |

With `disable-confirm`, a valid selection confirms immediately. An unchanged value can still emit `confirm`; only a changed value emits `change`.

### Field notifications and public types

Field update:modelValue/change use TimeModelValue (TimeRangeModelValue for ranges). Normal selections commit formatted strings; explicit clears retain configured null, timestamps, Date objects or range arrays accepted by the property. Auxiliary dates may be undefined; clearing a range to an empty array also yields an empty auxiliary array. Clear does not emit select. Select remains a formatted user draft, which may be incomplete for a range.

Exports TimeEmits, TimeModelValue, TimeReadScope, TimeSuffixIconScope, TimeSlots, TimeActionsScope and TimeExpose, plus TimeRangeEmits, TimeRangeModelValue, TimeRangeReadScope, TimeRangeSlots, TimeRangeActionsScope and TimeRangeExpose. Import each from the root or its component entry. Instances include the public Expose contract.

Field read receives { value, text } with a nullable model; suffix-icon receives { focus, popupOpen }; clear-icon receives a guarded clear(event?). Range fields also support separator. Cedar direct mode supports a default custom trigger, while Maple does not. Neither platform currently forwards field loading-icon, so types do not promise it. actions/extra operate on panel drafts: Cedar forwards them in direct mode; Maple forwards them during deferred editing, not direct mode. Inner confirm is not the outer final-save entry.

<!-- time-contract:start -->

Events notify only; listener Promises are not collected. update:modelValue and change include null, 0, Date or range arrays allowed by the clearing policy. select reports formatted draft rather than saving. Field update:open/open-change are opening requests; initialization does not notify automatically.

Field focus(index?)/blur() target the actual input or trigger without changing model. read receives value/text, suffix-icon receives focus/popupOpen, and clear-icon receives guarded clear(event?). prefix, selected, suffix and extra are unscoped; ranges also have separator. Cedar direct mode has a custom default trigger slot; Maple does not.

actions/extra belong to panel draft: Cedar direct forwards them, Maple direct does not, and deferred editing forwards them. Panel confirm() is not the outer field final-save entry point. Pure panels have actions/extra, without field read/clear-icon/loading-icon slots. Standalone panels expose no ref.confirm() method; custom confirmation uses actions.confirm.

### Panel Events

Pure-panel business events are update:modelValue, change, select and confirm. select reports candidates; valid confirmation notifies confirm, while update:modelValue/change only occur for an actual value change. Field opening, clearing and focus events do not belong to pure panels.

Complete panel actions scope below; extra has no arguments.

```ts
import type { TimeValue } from '@cedar-design/ui-vue'

type PanelActionsScope = {
  confirm: () => boolean
  canConfirm: boolean
  value: Array<TimeValue | undefined> | undefined
}
```

### Explicit save guard

beforeCommit(payload, done, context) belongs to field saving. payload contains value/previousValue; context has signal and optional event. Returning undefined waits for done, while boolean/Promise results settle by their result. FormItem validates candidates first; failure retains draft. Ordinary select/change/confirm/click listener returns do not use this task protocol.

<!-- time-contract:end -->

## Types

```ts
import {
  TimeRange,
  TimeRangePicker,
  type TimeRangeInstance,
  type TimeRangePickerInstance,
  type TimeRangePickerProps,
  type TimeRangeProps,
} from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page. The appearance of composed controls follows the public variables of `time`; a shared variable can affect other controls in the same DOM subtree.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
