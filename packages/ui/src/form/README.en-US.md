---
lang: en-US
permalink: /en/components/form/
---

# Form

Collects, validates, and submits field data together with `FormItem`. Labels are rendered by `FormItem`'s `label` prop (or `#label` slot), while controls provide placeholder text only. Input and selection fields default to the `outline` variant.

## Basic examples

### Basic usage

- `model`: Form data object

<demo src="./__demos__/basic.vue"></demo>

## Form appearance and layout

### Disabled

- `disabled`: Whether to disable the form

<demo src="./__demos__/disabled.vue"></demo>

### Layout

`edit-mode` describes editing behavior: `direct` always shows the control; `click` and `dblclick` activate the existing editor overlay near the field. `readPretty` is an independent boolean. FormItem and fields inherit the mode when omitted. Horizontal items use zero Row gutter by default, preserving 16px item spacing (explicit `row-props.gutter` overrides remain available).

Reading direction and alignment: `content-align` accepts `start`, `center`, and `end` (default `start`), and `label-align` accepts `start` and `end` (default `end`). Default LTR placement stays unchanged while RTL follows reading order; item overrides and explicit label-column styles retain precedence, and direction changes preserve values, validation, and disabled/readonly state.

Combine `layout`, `content-align` with `direct / click / dblclick` editing and the independent `readPretty` boolean to compare label, value and wrapped-text alignment. Notes can override the form layout, and values survive every switch. Click or double-click a value to edit in a popover; readPretty displays saved text.

<demo src="./__demos__/layout.en-US.vue"></demo>

### Decoration

- `model`: Form data object
- `layout`: The layout of the form, including horizontal, vertical, and multi-column

<demo src="./__demos__/decoration.en-US.vue"></demo>

### Extra

Preview configuration: `type="text"`, `placeholder="请输入"`.

<demo src="./__demos__/extra.en-US.vue"></demo>

### Partial form section

Group only the onsite SOP, safety notice and key points. The page uses Divider to separate subsequent fields. Switching between heading-line, plain and outline or toggling the title marker preserves your entries. Section adapts its layout to the parent Form. Fields receive label sizing, disabled state and validation directly from Form; use Form/FormItem layout props to configure them. Supply a title or title slot. Folding and local layout overrides are not supported.

<demo src="./__demos__/section.en-US.vue"></demo>

### Section header actions

The extra slot places actions at the right of the title. Use template fills the three onsite fields; Clear resets them. Edit the outside skill level, then use either action to verify that it stays unchanged.

<demo src="./__demos__/section-actions.en-US.vue"></demo>

### Label width strategies

Enter values, then switch between measured labels, responsive columns and fixed widths: all three strategies retain the same form model. Edit the longest label or hide the contact field to observe remeasurement. Below 576px, the responsive strategy stacks labels above controls; fixed widths use 6rem with an 8rem contact-field override.

<demo src="./__demos__/label-width-comparison.en-US.vue"></demo>

## Fields and data model

### Nested Data

- `model`: Form data object

<demo src="./__demos__/nested-data.vue"></demo>

### Field Components

- `model`: Form data object

<demo src="./__demos__/field-components.en-US.vue"></demo>

### Field Choice

- `model`: Form data object

<demo src="./__demos__/field-choice.en-US.vue"></demo>

### Field Selection

- `model`: Form data object

<demo src="./__demos__/field-selection.en-US.vue"></demo>

### Field Tree

- `model`: Form data object

<demo src="./__demos__/field-tree.en-US.vue"></demo>

### Field Date

- `model`: Form data object

<demo src="./__demos__/field-date.en-US.vue"></demo>

### Field Time

- `model`: Form data object

<demo src="./__demos__/field-time.en-US.vue"></demo>

### Field Rating

- `model`: Form data object

<demo src="./__demos__/field-rating.en-US.vue"></demo>

### Field Upload

- `model`: Form data object

<demo src="./__demos__/field-upload.en-US.vue"></demo>

### Field Specialized

- `model`: Form data object

<demo src="./__demos__/field-specialized.en-US.vue"></demo>

## Validation and submission

### Validate

- `model`: Form data object

<demo src="./__demos__/validate.vue"></demo>

### Cross Field

- `model`: Form data object

<demo src="./__demos__/cross-field.en-US.vue"></demo>

### Clear Trigger

- `model`: Form data object
- `layout`: The layout of the form, including horizontal, vertical, and multi-column

<demo src="./__demos__/clear-trigger.en-US.vue"></demo>

### Empty markers and required validation

The API uses -1 for no selection. Validate the initial value to see a required error, choose a department and validate successfully, then clear to -1 and validate again. Form provides recognition settings; the field defines clear output. Custom validators still receive the original value.

<demo src="./__demos__/en-US/empty-values-validation.vue"></demo>

### Feedback

Preview configuration: `placeholder="please enter your username..."`.

<demo src="./__demos__/feedback.vue"></demo>

## Field presentation and interaction

### State Lab

- `layout`: The layout of the form, including horizontal, vertical, and multi-column

<demo src="./__demos__/state-lab.en-US.vue"></demo>

### Field Presentation

- `model`: Form data object

<demo src="./__demos__/field-presentation.en-US.vue"></demo>

### Reading placeholders and inheritance

Initially in reading mode, Name inherits Form’s default “-”, Code uses the FormItem override, Nickname uses the field override, and Quantity remains 0. Changing Form text only affects inheriting fields. Toggling reading/editing does not rewrite the model. Precedence is Field > FormItem > Form; custom read slots win.

<demo src="./__demos__/en-US/empty-text.vue"></demo>

### Presentation Status

- `layout`: The layout of the form, including horizontal, vertical, and multi-column

<demo src="./__demos__/presentation-status.en-US.vue"></demo>

### Platform Presentation

- `model`: Form data object
- `layout`: The layout of the form, including horizontal, vertical, and multi-column

<demo src="./__demos__/platform-presentation.en-US.vue"></demo>

### Field Panel Actions

Preview configuration: `default-value="2026-10-20 09:30:00"`, `show-time`, `:disable-confirm="false"`.

<demo src="./__demos__/field-panel-actions.en-US.vue"></demo>

### Scroll Assign

- `model`: Form data object
- `scroll-to-error`: Scroll to the first (start) or last (end) invalid field; omitted disables scrolling

<demo src="./__demos__/scroll-assign.vue"></demo>

### Confirmation event source

<demo src="./__demos__/change-source.en-US.vue"></demo>

## Dynamic and async fields

### Dynamic Form

- `model`: Form data object

<demo src="./__demos__/dynamic-form.vue"></demo>

### Async Validate Form

- `model`: Form data object

<demo src="./__demos__/async-validate-form.en-US.vue"></demo>

### Async Fields

- `model`: Form data object

<demo src="./__demos__/async-fields.en-US.vue"></demo>

### Presentation State

- `model`: Form data object
- `disabled`: Whether to disable the form
- `readonly`: Whether form controls are readonly
- `rules`: Form item validation rules

<demo src="./__demos__/presentation-state.en-US.vue"></demo>

### Async Race

- `model`: Form data object
- `disabled`: Whether to disable the form
- `readonly`: Whether form controls are readonly

<demo src="./__demos__/async-race.en-US.vue"></demo>

### Field Range Boundaries

- `model`: Form data object

<demo src="./__demos__/field-range-boundaries.en-US.vue"></demo>

### Async submit input ownership

A native submission owns the reactive model and validation definitions it starts with. Changing model fields (including other fields and change-then-restore), replacing model/rules, changing FormItem rules/required/field, or adding/removing registered fields invalidates a waiting submission. Its eventual success or error does not emit submit, submit-success or submit-failed and does not trigger automatic error scrolling. Submit again to validate the latest inputs. This is logical invalidation, not request cancellation or automatic resubmission, and does not change imperative validation return contracts. Completed submission history is retained. Use reactive state so Vue can observe input changes. Ordinary event listener Promises are not collected.

<demo src="./__demos__/submit-inputs.en-US.vue"></demo>

### Dynamic field identity and reset

A reused FormItem automatically unregisters the old field and registers the new nonempty field. Clearing field unregisters it. Each field path retains its first available initial value within that item instance; revisiting a field does not replace its initial value with current edits. Reset clones that field baseline, including 0, false, null and missing/undefined values. Identity changes cancel its editor and invalidate old feedback and field-set callbacks. Already-started imperative validation promises still settle independently; callers own their result text.

An existing model object with a missing property captures undefined. Model/rule replacement does not rebase an already-captured initial value. For async initial data, bind the field or render the item when that data is ready. Recreating the item starts fresh initial baselines.

<demo src="./__demos__/field-identity.en-US.vue"></demo>

### Five density levels and item spacing

xs/sm/md/lg/xl select geometry through size classes. All sizes default to 16px item spacing; control height and label font size still follow size. Item bottom spacing and reserved validation-message height both use size-*-item-margin-bottom. Inline layout uses inline-item-margin-bottom; error/help do not add item bottom spacing again.

| Variable                              | Default                     |
| ------------------------------------- | --------------------------- |
| `--c-form-size-xl-height`             | `var(--c-size-xl)`          |
| `--c-form-size-xl-label-font-size`    | `var(--c-sys-font-size-lg)` |
| `--c-form-size-xl-item-margin-bottom` | `var(--c-spacing-7)`        |

### edit-mode inheritance

Form supports `direct / click / dblclick`. When unset, each field retains its own default; FormItem and fields inherit explicitly configured ancestor values, and an explicit field value takes precedence. readPretty controls reading independently of readonly/disabled. Submitting the form fails while a confirmation editor remains unfinished, preserving its draft; reset cancels editing. Existing default slots and v-model are unchanged, and no editor slot is required.

`read-pretty` is an independent boolean alongside `readonly` and `disabled`. It inherits from field to FormItem to Form; explicit `false` overrides the parent. The default is `false`. Reading mode renders no editor.

## Business workflows

### Task Workflow

- `model`: Form data object
- `layout`: The layout of the form, including horizontal, vertical, and multi-column

<demo src="./__demos__/task-workflow.en-US.vue"></demo>

## Accessibility and advanced notes

<details>
<summary>Expand accessibility labels, dynamic layout, and environment notes</summary>

**Label association and accessibility**

- Default single-control association: After mounting, the default label focuses the only text input, textarea, or select in the field content; read-only display clears that target.
- Explicit `for` and `id`: Set `for` and the matching control `id` for server-rendered HTML, streamed HTML (allocate a stable ID in the parent and forward it to the native input, using distinct IDs for repeated rows), or targeting a specific control in a composite field. Explicit `aria-label` or `aria-labelledby` retains native precedence, and selection/date/time controls do not let `placeholder` override an associated label.
- Error and help descriptions: When `validate-status="danger"` has no automatic validation error, visible `help` text or slot content is associated via `aria-describedby` while preserving supplied descriptions; automatic errors take precedence.
- Multiple controls and groups: When a `FormItem` contains multiple independent controls (including a range field alongside an independent input, or mixed Transfer/ColorPicker controls), the visible label names the whole group—give each control its own accessible name or place them in separate `FormItem`s. Date and time range fields associate the label with their range group and provide localized endpoint names. Single-value and range Sliders match `for` to `id` to label the thumb/numeric input or the group (use an `aria-label` array for range endpoints); the `tooltip` button is independently focusable and not merged into the field label. A single deferred Input targets the trigger while closed and the native input while editing.

```vue
<script setup>
import { useId } from 'vue'

const contactLabelId = useId()
</script>

<template>
  <c-form-item label-component="span">
    <template #label><span :id="contactLabelId">Contact</span></template>
    <div role="group" :aria-labelledby="contactLabelId">
      <c-input aria-label="Email" />
      <input aria-label="Phone" />
    </div>
  </c-form-item>
</template>
```

**Switching `no-style` dynamically**

- Fields can be edited and validated normally when `no-style` stays unchanged for the lifetime of a `FormItem`. Changing it dynamically remounts descendant fields, which can lose focus, uncommitted drafts, and validation state and change their reset baseline.
- For a single field, place `field` and `:no-style` on the same `FormItem` to preserve its `resetFields()` baseline; binding with `v-model` shows the last published model value after remounting (switching can still trigger native `change` and `blur` events).
- When focus and selection must survive the switch, keep the inner `no-style` field mounted and switch `layout` and `hide-label` on the outer `FormItem` (providing an accessible name on the input for when the label is hidden):

```vue
<script setup>
import { reactive, ref } from 'vue'
import { Form as CForm, FormItem as CFormItem, Input as CInput } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const compact = ref(false)
const model = reactive({ account: '' })
</script>

<template>
  <label><input v-model="compact" type="checkbox" /> Compact layout</label>
  <CForm :model="model" edit-mode="direct">
    <CFormItem label="Account" :layout="compact ? 'vertical' : 'horizontal'" :hide-label="compact">
      <CFormItem field="account" no-style>
        <CInput v-model="model.account" aria-label="Account" />
      </CFormItem>
    </CFormItem>
  </CForm>
</template>
```

**Special environments and state sync**

- **SSR async resolution order (Vue 3.2.47 vs 3.5.45)**: In SSR with Vue 3.2.47, if multiple asynchronous form items resolve in opposite orders on the server and client, updating one item can duplicate generated description IDs or associate it with another field's error (setting a stable Input `id` alone does not prevent this); the same scenario passes in Vue 3.5.45.
- **Deferred Slider inside Shadow DOM**: Its slider and number input associate with the current form validation error or plain `help` text in an explicit error state even when the popup is teleported to `body`. To reference a `#help` slot or hints inside the shadow root, set `:popup-container="false"` or pass a container in that same root.
- **Nested `no-style` with `read-pretty` and `KeepAlive`**: A nested `no-style` field in `read-pretty` mode hides its validation feedback, and `setFields` keeps its message out of the parent's error description so only editable siblings report errors. When `KeepAlive` deactivates a nested `no-style` field, the parent removes its error description and restores current errors (including updates via `setFields` while inactive) on reactivation.

</details>

## API

Use edit-mode for editing presentation and read-pretty for reading state. The internal descriptor fieldEditModeProp is not a public Form or FormItem prop.

### Form Props

| Parameter         | Description                                                                                                                                                          | Type                                               |        Default        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | :-------------------: |
| model             | Form data object                                                                                                                                                     | `object`                                           |         `{}`          |
| layout            | The layout of the form, including horizontal, vertical, and multi-column                                                                                             | `'horizontal' \| 'vertical' \| 'inline'`           |    `'horizontal'`     |
| size              | The size of the form                                                                                                                                                 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`             |        `'md'`         |
| label-col-flex    | Label-column flex; numbers are flex ratios, unit-bearing strings are widths                                                                                          | `number \| string`                                 |          `-`          |
| label-col-style   | Per-instance label column style                                                                                                                                      | `CSSProperties`                                    |          `-`          |
| wrapper-col-style | Per-instance control column style                                                                                                                                    | `CSSProperties`                                    |          `-`          |
| label-col-props   | Label layout options; same parameters as the col component                                                                                                           | `object`                                           | `span: 5, offset: 0`  |
| wrapper-col-props | Form-control layout options; same parameters as the col component                                                                                                    | `object`                                           | `span: 19, offset: 0` |
| label-align       | Label alignment                                                                                                                                                      | `'start' \| 'end'`                                 |        `'end'`        |
| `content-align`   | Content alignment shared by direct fields, editor triggers and readPretty output; independent of label-align                                                         | `'start' \| 'center' \| 'end'`                     |       `'start'`       |
| `read-pretty`     | Independent reading toggle. When true, displays the saved value; when false, restores the current edit-mode. FormItem inherits Form when unset                       | `boolean`                                          |          `-`          |
| `item-divider`    | Show a divider between adjacent sibling form items within each group                                                                                                 | `boolean`                                          |        `false`        |
| `edit-mode`       | Shared editing mode for form fields; when unset, preserves each field default                                                                                        | `'direct' \| 'click' \| 'dblclick'`                |          `-`          |
| disabled          | Whether to disable the form                                                                                                                                          | `boolean`                                          |          `-`          |
| readonly          | Whether form controls are readonly                                                                                                                                   | `boolean`                                          |          `-`          |
| rules             | Form item validation rules                                                                                                                                           | `Record<string, FormFieldRule \| FormFieldRule[]>` |          `-`          |
| auto-label-width  | Automatically measure label widths; only effective with `layout="horizontal"`                                                                                        | `boolean`                                          |        `false`        |
| id                | Prefix for form-control ids                                                                                                                                          | `string`                                           |          `-`          |
| scroll-to-error   | After failed validation, scroll to the first (start) or last (end) invalid field in document order; this is not viewport alignment                                   | `'start' \| 'end'`                                 |     Do not scroll     |
| `empty-values`    | Empty values for descendant field presentation and required validation. FormItem and field settings override this list. [Empty-value rules](/en/guide/empty-values/) | `readonly unknown[]`                               |       Inherited       |
| `empty-text`      | Placeholder for empty values in read-pretty mode. Field settings override FormItem and Form. The read slot takes precedence. An empty string is valid.               | `string`                                           |         `'-'`         |

FormFieldRule retains object rules and callback errors: callback(message) reports business validation failure. An asynchronous rule must return a Promise; normal completion without an error callback means success. A delayed callback without a returned Promise is not awaited. Returning false or an error string does not replace callback.

Unexpected throws or Promise rejection reject public validate. Handle them with try/catch. The current task releases validating and restores the previous business error without synthesizing a new validation failure. A stale exception cannot clear a newer pending task.

```ts
import type { FormFieldRule } from '@cedar-design/ui-vue'

const nameRule: FormFieldRule<string> = {
  validator: async (value, callback, context) => {
    await Promise.resolve()
    if (!value) callback(`${context?.field} is required`)
  },
}
```

### Form Events

| Event          | Description                                                            | Arguments                                                                                                     |
| -------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| submit         | Triggered when the form is submitted                                   | data: `{values: Record<string, any>; errors: Record<string, FormValidatedError> \| undefined}`<br>ev: `Event` |
| submit-success | Emitted when validation succeeds                                       | values: `Record<string, any>`<br>ev: `Event`                                                                  |
| submit-failed  | Emitted when validation fails                                          | data: `{values: Record<string, any>; errors: Record<string, FormSubmitError>}`<br>ev: `Event`                 |
| reset          | Emitted on native reset; also resets field values and validation state | ev: `Event`                                                                                                   |

### Form Methods

| Method        | Description                     | Arguments                                                                                                    | Returns                                                  |
| ------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| validate      | Validate all form data          | callback: `(errors: undefined \| Record<string, FormValidatedError>) => void`                                | Promise<undefined \| Record<string, FormValidatedError>> |
| validateField | Validate selected form fields   | field: `string \| string[]`<br>callback: `(errors: undefined \| Record<string, FormValidatedError>) => void` | Promise<undefined \| Record<string, FormValidatedError>> |
| resetFields   | Reset form data                 | field: `string \| string[]`                                                                                  | -                                                        |
| clearValidate | Clear validation state          | field: `string \| string[]`                                                                                  | -                                                        |
| setFields     | Set form-item values and states | data: `Record<string, FormFieldData>`                                                                        | -                                                        |
| scrollToField | Scroll to a form item           | `field: string`                                                                                              | `-`                                                      |

Form and FormItem default slots have no scoped arguments. FormItem also provides label, help and extra slots without model helpers. Form manages state through the model object and field paths.

`validate(callback?)` and `validateField(fields, callback?)` await their rules, returning undefined on success or an error record by field on business failure. Callbacks only notify for a current task. Errors contain field, message, label, value, type and isRequiredError. The value remains the original field value.

submit-success precedes submit; business failure sends submit-failed before submit. An unfinished editing session sends only submit-failed. Its errors.editing contains only field="editing" and message, without fabricated field-validation data. FormSubmitError distinguishes this notice from a full FormValidatedError.

These events notify only: listener Promises are not awaited and do not execute requests or control loading. Business code manages asynchronous-save loading. Native reset prevents default behavior, resets fields and then notifies reset. Form resetFields writes to model; an inner Form inside FilterForm has its own scope.

`beforeCommit` belongs to fields supporting editing transactions. Its signature is `(payload, done, context) => void | boolean | Promise<void | boolean>`. The payload contains value and previousValue; context contains signal and an optional event. Returning undefined waits for done; a boolean or Promise settles by its result. It is not a Form submit event or general loading entry point.

```ts
import type {
  FormBeforeFieldCommit,
  FormEmits,
  FormFieldData,
  FormInstance,
  FormItemInstance,
  FormItemProps,
  FormItemSlots,
  FormProps,
  FormSlots,
  FormSubmitError,
  FormValidatedError,
  FormValidateErrors,
} from '@cedar-design/ui-vue'
```

Custom form controls can call `useFormErrorDescription()` in `setup` and bind `describe(existingIds)` to the interactive element's `aria-describedby`. Existing descriptions are preserved, and the FormItem error ID follows the visible error. Outside FormItem, only the existing descriptions are retained.

See [Section](/en/components/section/) for section props and slots.

### FormItem Props

Layout, label/content columns, styles, alignment and flex inherit from Form when omitted; explicit values override them.

| Parameter         | Description                                                                                                                                                       | Type                                                  |       Default       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | :-----------------: |
| field             | Field path in the data object; required for data fields                                                                                                           | `string`                                              |        `''`         |
| label             | Label text                                                                                                                                                        | `string`                                              |         `-`         |
| tooltip           | Hint content                                                                                                                                                      | `string`                                              |         `-`         |
| show-colon        | Whether to show a colon                                                                                                                                           | `boolean`                                             |       `false`       |
| no-style          | Render the default slot without layout elements. Toggling this prop remounts descendant fields. Use `layout` and `hide-label` to adjust the layout while editing. | `boolean`                                             |       `false`       |
| disabled          | Whether disabled                                                                                                                                                  | `boolean`                                             |         `-`         |
| readonly          | Readonly state; inherits from Form when omitted                                                                                                                   | `boolean`                                             |         `-`         |
| help              | Help text                                                                                                                                                         | `string`                                              |         `-`         |
| extra             | Extra text                                                                                                                                                        | `string`                                              |         `-`         |
| required          | Whether a value is required                                                                                                                                       | `boolean`                                             |       `false`       |
| asterisk-position | Logical start/end position of the required asterisk within the field label, default start; not the form or popup position                                         | `'start' \| 'end'`                                    |      `'start'`      |
| rules             | Field validation rules; take precedence over Form rules                                                                                                           | `FormFieldRule \| FormFieldRule[]`                    |         `-`         |
| validate-status   | Validation state                                                                                                                                                  | `'success' \| 'warning' \| 'danger' \| 'validating'`  |         `-`         |
| validate-trigger  | Events that trigger validation; `clear` is emitted only by a control `clear` action and is distinct from `change`                                                 | `'change' \| 'input' \| 'focus' \| 'blur' \| 'clear'` |     `'change'`      |
| size              | Control size; inherits from Form when omitted. Form layout still controls label appearance                                                                        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                |         `-`         |
| layout            | Form-item layout; inherits from Form when omitted                                                                                                                 | `'horizontal' \| 'vertical' \| 'inline'`              |         `-`         |
| label-align       | Label alignment; inherits from Form when omitted                                                                                                                  | `'start' \| 'end'`                                    |         `-`         |
| `content-align`   | Content alignment shared by direct fields, editor triggers and readPretty output; independent of label-align                                                      | `'start' \| 'center' \| 'end'`                        | `-` (inherits Form) |
| `read-pretty`     | Independent reading toggle. When true, displays the saved value; when false, restores the current edit-mode. FormItem inherits Form when unset                    | `boolean`                                             |         `-`         |
| `edit-mode`       | Editing mode; inherits Form when unset and may be overridden by individual fields                                                                                 | `'direct' \| 'click' \| 'dblclick'`                   |         `-`         |
| label-col-props   | Label layout options; same parameters as the col component                                                                                                        | `object`                                              |         `-`         |
| wrapper-col-props | Form-control layout options; same parameters as the col component                                                                                                 | `object`                                              |         `-`         |
| hide-label        | Hide label                                                                                                                                                        | `boolean`                                             |       `false`       |
| hide-asterisk     | Whether to hide the required marker                                                                                                                               | `boolean`                                             |       `false`       |
| label-col-style   | Style for the label layout component                                                                                                                              | `object`                                              |         `-`         |
| wrapper-col-style | Style for the control layout component                                                                                                                            | `object`                                              |         `-`         |
| row-props         | Form-item layout options; same parameters as the row component                                                                                                    | `object`                                              |         `-`         |
| row-class         | Class for the form-item layout component                                                                                                                          | `string\|array\|object`                               |         `-`         |
| content-class     | Class for the control wrapper                                                                                                                                     | `string\|array\|object`                               |         `-`         |
| content-flex      | Whether the content wrapper uses flex layout                                                                                                                      | `boolean`                                             |       `true`        |
| label-col-flex    | Sets flex on the label `Col` component; the control `Col` flex is then set to `auto`                                                                              | `number\|string`                                      |         `-`         |
| feedback          | Whether to show control feedback icons                                                                                                                            | `boolean`                                             |       `false`       |
| label-component   | Element used to render the form-item label                                                                                                                        | `string`                                              |      `'label'`      |
| for               | ID of the control associated with the label                                                                                                                       | `string`                                              |          -          |

### FormItem Slots

When rendering a list of inputs in the default slot on the server, use `v-for` with a stable `:key`. Adding `v-memo` to the same node can leave the inputs out of the initial HTML. This applies to both values of `no-style`. To keep `v-memo`, move the list template into a separate Vue component and render that component in the slot, for example `<FieldList :rows="rows" />`. Keep the loop, key, and memo dependencies together in `FieldList.vue`.

| Slot  |  Description  | Prop |
| ----- | :-----------: | ---- |
| label |     Label     | -    |
| help  | Help content  | -    |
| extra | Extra content | -    |

## Types

```ts
import {
  Form,
  FormItem,
  type FormInstance,
  type FormItemInstance,
  type FormItemProps,
  type FormProps,
} from '@cedar-design/ui-vue'
```

### FormFieldRule

| Parameter | Description                                                                               | Type                                                                                                        | Default |
| --------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | :-----: |
| type      | Validated value type; defaults to `'string'`                                              | `'string'    \| 'number'    \| 'boolean'    \| 'array'    \| 'object'    \| 'email'    \| 'url'    \| 'ip'` |   `-`   |
| required  | Whether the value is required                                                             | `boolean`                                                                                                   | `false` |
| message   | Message displayed on validation failure                                                   | `string`                                                                                                    |   `-`   |
| length    | Required length for string/array values                                                   | `number`                                                                                                    |   `-`   |
| maxLength | Maximum string length                                                                     | `number`                                                                                                    |   `-`   |
| minLength | Minimum string length                                                                     | `number`                                                                                                    |   `-`   |
| match     | Pattern matching for strings                                                              | `RegExp`                                                                                                    |   `-`   |
| uppercase | Uppercase string validation                                                               | `boolean`                                                                                                   | `false` |
| lowercase | Lowercase string validation                                                               | `boolean`                                                                                                   | `false` |
| min       | Minimum numeric value                                                                     | `number`                                                                                                    |   `-`   |
| max       | Maximum numeric value                                                                     | `number`                                                                                                    |   `-`   |
| equal     | Numeric-value validation                                                                  | `number`                                                                                                    |   `-`   |
| positive  | Positive-number validation                                                                | `boolean`                                                                                                   | `false` |
| negative  | Negative-number validation                                                                | `boolean`                                                                                                   | `false` |
| true      | Whether a boolean is `true`                                                               | `boolean`                                                                                                   | `false` |
| false     | Whether a boolean is `false`                                                              | `boolean`                                                                                                   | `false` |
| includes  | Whether an array contains the specified value                                             | `any[]`                                                                                                     |   `-`   |
| deepEqual | Whether array elements are equal                                                          | `any`                                                                                                       |   `-`   |
| empty     | Whether an object is empty                                                                | `boolean`                                                                                                   | `false` |
| hasKeys   | Whether an object contains the specified property                                         | `string[]`                                                                                                  |   `-`   |
| validator | Custom validation; context contains model/field; asynchronous rules must return a Promise | `(value, callback, context?) => void \| Promise<void>`                                                      |   `-`   |

### FormFieldData

| Parameter | Description         | Type                                                                         | Default |
| --------- | ------------------- | ---------------------------------------------------------------------------- | :-----: |
| value     | Field value         | `any`                                                                        |   `-`   |
| status    | Field state         | `FormValidateStatus`<br>`'danger' \| 'success' \| 'warning' \| 'validating'` |   `-`   |
| message   | Field error message | `string`                                                                     |   `-`   |

### FormValidatedError

| Parameter       | Description                            | Type      | Default |
| --------------- | -------------------------------------- | --------- | :-----: |
| label           | Label text                             | `string`  |   `-`   |
| field           | Field name                             | `string`  |   `-`   |
| value           | Field value                            | `any`     |   `-`   |
| type            | Field type                             | `string`  |   `-`   |
| isRequiredError | Whether this is a required-field error | `boolean` | `false` |
| message         | Error message                          | `string`  |   `-`   |

### FormItemEventHandler

| Parameter | Description | Type                   | Default |
| --------- | ----------- | ---------------------- | :-----: |
| onChange  | onChange    | `(ev?: Event) => void` |   `-`   |
| onInput   | onInput     | `(ev?: Event) => void` |   `-`   |
| onFocus   | onFocus     | `(ev?: Event) => void` |   `-`   |
| onBlur    | onBlur      | `(ev?: Event) => void` |   `-`   |

### useFormItem

```ts
const useFormItem = (data: {
  size?: Ref<Size | undefined>
  disabled?: Ref<boolean>
  readonly?: Ref<boolean>
  status?: Ref<SemanticStatus | undefined>
}) => {
  mergedSize: Ref<Size>
  mergedDisabled: Ref<boolean>
  mergedReadonly: Ref<boolean>
  mergedStatus: Ref<SemanticStatus | undefined>
  feedback: Ref<string | undefined>
  eventHandlers: Ref<FormItemEventHandler | undefined>
}
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                            | Default / condition                                                                                                      | Affected styles                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `--c-form-error-text-font-size`                     | `var(--c-sys-font-size-xs)`                                                                                              | `font-size`                                                         |
| `--c-form-extra-margin-bottom`                      | `var(--c-sys-space-2)`                                                                                                   | `margin-bottom`                                                     |
| `--c-form-extra-margin-top`                         | `var(--c-sys-space-2)`                                                                                                   | `margin-top`                                                        |
| `--c-form-extra-text-color`                         | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                             |
| `--c-form-extra-text-font-size`                     | `var(--c-sys-font-size-xs)`                                                                                              | `font-size`                                                         |
| `--c-form-feedback-icon-font-size`                  | `14px`                                                                                                                   | `font-size`                                                         |
| `--c-form-feedback-icon-right`                      | `9px`                                                                                                                    | `inset-inline-end`                                                  |
| `--c-form-feedback-loading-font-size`               | `12px`                                                                                                                   | `font-size`                                                         |
| `--c-form-has-feedback-control-padding-right`       | `28px`                                                                                                                   | `padding-inline-end`                                                |
| `--c-form-inline-item-margin-bottom`                | `var(--c-sys-space-4)`                                                                                                   | `margin-bottom`                                                     |
| `--c-form-inline-item-margin-right`                 | `var(--c-sys-space-8)`                                                                                                   | `margin-inline-end`                                                 |
| `--c-form-label-margin-right`                       | `var(--c-sys-space-6)`                                                                                                   | `padding-inline-end`                                                |
| `--c-form-label-text-color`                         | `var(--c-sys-color-content-primary)`                                                                                     | `color`                                                             |
| `--c-form-line-height`                              | `var(--c-line-height)`                                                                                                   | `line-height`, `padding-top`                                        |
| `--c-form-required-symbol-color`                    | `var(--c-sys-color-content-danger)`                                                                                      | `color`                                                             |
| `--c-form-required-symbol-font-size`                | `var(--c-sys-font-size-xs)`                                                                                              | `font-size`                                                         |
| `--c-form-size-lg-height`                           | `var(--c-size-lg)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-lg-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-lg-label-font-size`                  | `var(--c-sys-font-size-md)`                                                                                              | `font-size`                                                         |
| `--c-form-size-md-height`                           | `var(--c-size-md)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-md-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-md-label-font-size`                  | `var(--c-sys-font-size-md)`                                                                                              | `font-size`                                                         |
| `--c-form-size-sm-height`                           | `var(--c-size-sm)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-sm-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-sm-label-font-size`                  | `var(--c-sys-font-size-md)`                                                                                              | `font-size`                                                         |
| `--c-form-size-xl-height`                           | `var(--c-size-xl)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-xl-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-xl-label-font-size`                  | `var(--c-sys-font-size-lg)`                                                                                              | `font-size`                                                         |
| `--c-form-size-xs-height`                           | `var(--c-size-xs)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-xs-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-xs-label-font-size`                  | `var(--c-sys-font-size-xs)`                                                                                              | `font-size`                                                         |
| `--c-form-status-danger-background-color`           | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | Component styling                                                   |
| `--c-form-status-danger-border-color`               | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-danger-background-color-focus`     | `var(--c-sys-color-surface-default)`                                                                                     | Component styling                                                   |
| `--c-form-status-danger-border-color-focus`         | `var(--c-sys-color-content-danger)`                                                                                      | Component styling                                                   |
| `--c-form-status-danger-focus-shadow-color`         | `var(--c-color-danger-light-2)`                                                                                          | Component styling                                                   |
| `--c-form-status-danger-focus-shadow-size`          | `var(--c-shadow-distance-none)`                                                                                          | Component styling                                                   |
| `--c-form-status-danger-background-color-hover`     | `var(--c-color-danger-light-2)`                                                                                          | Component styling                                                   |
| `--c-form-status-danger-border-color-hover`         | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-danger-tip-icon-color`             | `var(--c-sys-color-content-danger)`                                                                                      | `color`                                                             |
| `--c-form-status-danger-tip-text-color`             | `var(--c-sys-color-content-danger)`                                                                                      | `color`                                                             |
| `--c-form-status-success-background-color`          | `var(--c-sys-color-fill-subtle)`                                                                                         | Component styling                                                   |
| `--c-form-status-success-border-color`              | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-success-background-color-focus`    | `var(--c-sys-color-surface-default)`                                                                                     | Component styling                                                   |
| `--c-form-status-success-border-color-focus`        | `var(--c-sys-color-content-success)`                                                                                     | Component styling                                                   |
| `--c-form-status-success-focus-shadow-color`        | `var(--c-color-success-light-2)`                                                                                         | Component styling                                                   |
| `--c-form-status-success-focus-shadow-size`         | `var(--c-shadow-distance-none)`                                                                                          | Component styling                                                   |
| `--c-form-status-success-background-color-hover`    | `var(--c-sys-color-fill-default)`                                                                                        | Component styling                                                   |
| `--c-form-status-success-border-color-hover`        | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-success-tip-icon-color`            | `var(--c-sys-color-content-success)`                                                                                     | `color`                                                             |
| `--c-form-status-success-tip-text-color`            | `var(--c-sys-color-content-success)`                                                                                     | `color`                                                             |
| `--c-form-status-validating-background-color`       | `var(--c-sys-color-fill-subtle)`                                                                                         | Component styling                                                   |
| `--c-form-status-validating-border-color`           | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-validating-background-color-focus` | `var(--c-sys-color-surface-default)`                                                                                     | Component styling                                                   |
| `--c-form-status-validating-border-color-focus`     | `var(--c-sys-color-action-primary)`                                                                                      | Component styling                                                   |
| `--c-form-status-validating-focus-shadow-color`     | `var(--c-color-primary-light-2)`                                                                                         | Component styling                                                   |
| `--c-form-status-validating-focus-shadow-size`      | `var(--c-shadow-distance-none)`                                                                                          | Component styling                                                   |
| `--c-form-status-validating-background-color-hover` | `var(--c-sys-color-fill-default)`                                                                                        | Component styling                                                   |
| `--c-form-status-validating-border-color-hover`     | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-validating-tip-icon-color`         | `var(--c-sys-color-content-brand)`                                                                                       | `color`                                                             |
| `--c-form-status-validating-tip-text-color`         | `var(--c-sys-color-content-brand)`                                                                                       | `color`                                                             |
| `--c-form-status-warning-background-color`          | `var(--c-color-warning-light-1)`                                                                                         | Component styling                                                   |
| `--c-form-status-warning-border-color`              | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-warning-background-color-focus`    | `var(--c-sys-color-surface-default)`                                                                                     | Component styling                                                   |
| `--c-form-status-warning-border-color-focus`        | `var(--c-sys-color-content-warning)`                                                                                     | Component styling                                                   |
| `--c-form-status-warning-focus-shadow-color`        | `var(--c-color-warning-light-2)`                                                                                         | Component styling                                                   |
| `--c-form-status-warning-focus-shadow-size`         | `var(--c-shadow-distance-none)`                                                                                          | Component styling                                                   |
| `--c-form-status-warning-background-color-hover`    | `var(--c-color-warning-light-2)`                                                                                         | Component styling                                                   |
| `--c-form-status-warning-border-color-hover`        | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-warning-tip-icon-color`            | `var(--c-sys-color-content-warning)`                                                                                     | `color`                                                             |
| `--c-form-status-warning-tip-text-color`            | `var(--c-sys-color-content-warning)`                                                                                     | `color`                                                             |
| `--c-form-tooltip-margin-left`                      | `var(--c-sys-space-2)`                                                                                                   | `padding-inline-start`                                              |
| `--c-form-tooltip-text-color`                       | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                             |
| `--c-form-transition-duration-3`                    | `var(--c-sys-motion-duration-slow)`                                                                                      | `transition`                                                        |
| `--c-form-transition-duration-5`                    | `var(--c-transition-duration-5)`                                                                                         | `animation`                                                         |
| `--c-form-transition-timing-function-linear`        | `var(--c-transition-timing-function-linear)`                                                                             | `animation`, `transition`                                           |
| `--c-form-vertical-label-margin-bottom`             | `var(--c-sys-space-4)`                                                                                                   | `margin-bottom`, `padding-top`                                      |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-form-error-text-font-size: var(--c-sys-font-size-xs);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
