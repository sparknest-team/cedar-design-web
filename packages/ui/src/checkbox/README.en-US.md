---
lang: en-US
permalink: /en/components/checkbox/
---

# Checkbox

Toggle a value or select several options from a group.

## Reading direction

Checkbox labels and groups follow source dir without reversing value arrays. Space keeps its toggle meaning; disabled and readonly behavior remains effective. Changing direction does not select or clear options.

## Basic examples

### Basic usage

Preview configuration: `value="1"`.

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

## Groups and layout

### Option declaration comparison

Compare child-component declarations with options data. Both use a group model; field mapping and asynchronous data are separate.

<demo src="./__demos__/group-declaration-comparison.en-US.vue"></demo>

### Grid

- `disabled`: Prevents user interaction.

<demo src="./__demos__/grid.vue"></demo>

### Group State

Preview configuration: `:default-value="['a']"`, `:options="options"`, `:readonly="readonly"`, `:model-value="[]"`.

<demo src="./__demos__/group-state.en-US.vue"></demo>

## Options and value model

### Control Value

- `readonly`: Displays the current value without allowing edits.
- `disabled`: Prevents user interaction.

<demo src="./__demos__/control-value.en-US.vue"></demo>

### Option Data

Preview configuration: `:options="options"`, `:field-names="fields"`, `orientation="vertical"`, `:options="renderOptions"`.

<demo src="./__demos__/option-data.en-US.vue"></demo>

### Controlled Mode

Preview configuration: `:model-value="true"`, `:model-value="checked2"`, `:default-value="true"`.

<demo src="./__demos__/controlled-mode.vue"></demo>

## Selection and bulk actions

### Max Checked

- `disabled`: Prevents user interaction.

<demo src="./__demos__/max-checked.vue"></demo>

### Checked All Indeterminate

Preview configuration: `:model-value="checkedAll"`, `:indeterminate="indeterminate"`, `value="1"`, `value="2"`.

<demo src="./__demos__/checked-all-indeterminate.vue"></demo>

### Group Methods

Preview configuration: `:options="reverse ? [...options].reverse() : options"`, `:max="4"`, `orientation="vertical"`.

<demo src="./__demos__/group-methods.en-US.vue"></demo>

### Interaction state comparison

Toggle the state, interact with the component, and restore editing using the controls outside the specimen. Error appearance alone does not run validation.

Set `edit-mode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

`before-commit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / default-open / update:open` control the editor. `#read="{ value, text }"` customizes read content. See the unified field presentation examples in Form.

`empty-value` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged; omitted values preserve the existing default. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing changes the draft; confirm commits it and cancel preserves the original model.

The `options` prop accepts an array or `(query, { signal }) => array/Promise`. The component manages loading, cancellation and stale-result isolation; failures emit load-error. Single/multiple groups initialize with an empty-string query, searchable fields reload when the query changes, and root loading for tree fields remains independent of existing load-more child loading.

Public focus/blur methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

CheckboxGroup checkAll/inverseAll change values only through an active editor. When a deferred editor is closed, deactivated, or unmounted, calls return an independent array copy of the current business value without opening the editor or publishing model changes.

<demo src="./__demos__/state-lab.en-US.vue"></demo>

## Control and slot customization

### Native Control

- `readonly`: Displays the current value without allowing edits.
- `disabled`: Prevents user interaction.

<demo src="./__demos__/native-control.en-US.vue"></demo>

### Checked Custom

Preview configuration: `:default-value="['1']"`, `value="1"`, `:model-value="checked"`, `value="2"`.

<demo src="./__demos__/checked-custom.vue"></demo>

### Custom Control

Preview configuration: `:icon-size="28"`, `checked-color="#137547"`, `unchecked-color="#656565"`, `icon-size="1.5rem"`.

<demo src="./__demos__/custom-control.en-US.vue"></demo>

## Async options

### Async Options

Preview configuration: `edit-mode="direct"`, `:options="options"`, `:max="2"`.

<demo src="./__demos__/async-options.en-US.vue"></demo>

## Native input attributes and keyboard cancellation

Native `id`, `form`, `required`, constraints, aria/data attributes and keyboard listeners belong to the actual input. Class/`style` and other shell attributes remain on the label. Generated native IDs are stable and unique, and an external label can target an explicit `id`. HTML `required` participates in native browser `form` validation, separately from Form business rules.

Once / Capture / Passive native listener modifiers stay on the input rather than firing from interactive slot children. Native preventDefault can veto Enter / Space activation and RadioGroup arrow navigation; canceled Space leaves no delayed release action. Checked, disabled, input type and group Tab navigation remain component-managed.

The nullable Checkbox model is preserved. checked in default / checkbox slots is always boolean, with null shown as false; rendering alone never proposes a new model.

## API

### Checkbox Props

`string | number | boolean = string | number | boolean`；`boolean | (string | number | boolean)[] | null = boolean | (string | number | boolean)[] | null`；`string | number | boolean | null = string | number | boolean | null`。

| Prop                   | Description                                                                                                                                                                    | Type                                                                                                                                                                                     | Default     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| model-value (v-model)  | Controlled value                                                                                                                                                               | boolean \| (string \| number \| boolean)[] \| null                                                                                                                                       | undefined   |
| default-value          | Initial uncontrolled value                                                                                                                                                     | boolean \| (string \| number \| boolean)[] \| null                                                                                                                                       | false       |
| value                  | Option identifier in array/group mode                                                                                                                                          | string\|number\|boolean                                                                                                                                                                  | true        |
| variant                | Checkbox visual variant; group takes precedence                                                                                                                                | `'default' \| 'capsule' \| 'enclosed' \| 'outline'`                                                                                                                                      | `'default'` |
| size                   | Segment control size; inherits group or form when omitted                                                                                                                      | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                                                                                                                   | undefined   |
| status                 | Semantic status color; inherits group when omitted                                                                                                                             | `SemanticStatus`                                                                                                                                                                         | undefined   |
| disabled               | Disabled state; inherits from the form/group when omitted                                                                                                                      | boolean                                                                                                                                                                                  | undefined   |
| readonly               | Readonly state; inherits from the form/group when omitted                                                                                                                      | boolean                                                                                                                                                                                  | undefined   |
| error                  | Error state; inherits from the form/group when omitted                                                                                                                         | boolean                                                                                                                                                                                  | undefined   |
| indeterminate          | Whether to display an indeterminate state                                                                                                                                      | boolean                                                                                                                                                                                  | false       |
| checked-color          | Instance checked color; error/disabled states take precedence                                                                                                                  | string                                                                                                                                                                                   | undefined   |
| unchecked-color        | Instance unchecked color; error/disabled states take precedence                                                                                                                | string                                                                                                                                                                                   | undefined   |
| icon-size              | Positive length; invalid values diagnose and fall back to the theme Numbers are pixels, including positive fractions.                                                          | number \| string                                                                                                                                                                         | undefined   |
| ripple                 | Whether to enable ripple feedback                                                                                                                                              | boolean                                                                                                                                                                                  | true        |
| uninject-group-context | Ignore surrounding CheckboxGroup; form state still applies Read on mount. Remount the field to change its group membership.                                                    | boolean                                                                                                                                                                                  | false       |
| name                   | Native field name; inherits from Group when omitted                                                                                                                            | string                                                                                                                                                                                   | undefined   |
| aria-label             | Accessible name when no visible label exists                                                                                                                                   | string                                                                                                                                                                                   | undefined   |
| edit-mode              | Editing mode, inherited from FormItem and Form                                                                                                                                 | `'direct' \| 'click' \| 'dblclick'`                                                                                                                                                      | `'direct'`  |
| read-pretty            | Independent read presentation; explicit false overrides the parent                                                                                                             | `boolean`                                                                                                                                                                                | `false`     |
| clearable              | Deferred editor clearing; does not change native deselection                                                                                                                   | `boolean`                                                                                                                                                                                | `false`     |
| empty-value            | Explicit presentation clear output; does not control native unchecking                                                                                                         | `boolean \| (string \| number \| boolean)[] \| null \| (() => boolean \| (string \| number \| boolean)[] \| null)`                                                                       | `false`     |
| empty-values           | Values treated as empty. The field overrides FormItem and Form with the entire list. Built-in required validation uses this list. [Empty-value rules](/en/guide/empty-values/) | `readonly unknown[]`                                                                                                                                                                     | `-`         |
| empty-text             | Placeholder for empty values in read-pretty mode. Field settings override FormItem and Form. The read slot takes precedence. An empty string is valid.                         | `string`                                                                                                                                                                                 | `'-'`       |
| before-commit          | Guard before saving a deferred edit; return a boolean or Promise, or complete via done                                                                                         | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-`         |
| open                   | Controlled editor visibility, separate from native input focus                                                                                                                 | `boolean`                                                                                                                                                                                | `-`         |
| default-open           | Initial visibility of an uncontrolled editor                                                                                                                                   | `boolean`                                                                                                                                                                                | `false`     |
| popup-container        | Editor mount container                                                                                                                                                         | `string \| HTMLElement \| false`                                                                                                                                                         | `-`         |

### Checkbox Events

| Event             | Description                         | Arguments                                                                |
| ----------------- | ----------------------------------- | ------------------------------------------------------------------------ |
| update:modelValue | Proposes a new value                | value: boolean \| (string \| number \| boolean)[] \| null                |
| change            | Value change                        | value: boolean \| (string \| number \| boolean)[] \| null, event?: Event |
| click             | Click; not emitted while disabled   | event: MouseEvent                                                        |
| focus             | Focus                               | event: FocusEvent                                                        |
| blur              | Blur                                | event: FocusEvent                                                        |
| update:open       | Controlled editor visibility update | open: boolean                                                            |
| open-change       | Actual editor visibility change     | open: boolean                                                            |

### Checkbox Methods

| Method | Arguments              | Returns |
| ------ | ---------------------- | ------- |
| toggle | checked?: boolean      | void    |
| focus  | options?: FocusOptions | void    |
| blur   | -                      | void    |

### Checkbox Slots

| Slot               | Description                                            | Prop                                                                    |
| ------------------ | ------------------------------------------------------ | ----------------------------------------------------------------------- |
| checkbox           | Customize the complete control appearance              | checked: boolean, disabled: boolean, indeterminate: boolean             |
| checked-icon       | Checked icon                                           | -                                                                       |
| unchecked-icon     | Unchecked icon                                         | -                                                                       |
| indeterminate-icon | Half icon                                              | -                                                                       |
| default            | Label                                                  | checked: boolean                                                        |
| read               | Custom read content, taking precedence over empty-text | value: boolean \| (string \| number \| boolean)[] \| null, text: string |

### CheckboxGroup Props

During an explicit options request both group roots announce aria-busy and emit one load-error on failure. No loading prop or extra graphic is added, and loading/failure never proposes a new model.

| Prop                  | Description                                                                                               | Type                                                                                                                                                                                     | Default      |
| --------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| model-value (v-model) | Controlled value                                                                                          | (string \| number \| boolean)[] \| null                                                                                                                                                  | undefined    |
| default-value         | Initial uncontrolled value                                                                                | (string \| number \| boolean)[]                                                                                                                                                          | []           |
| max                   | Maximum selection count Zero prevents new selections and preserves existing checked values.               | number                                                                                                                                                                                   | undefined    |
| variant               | Group visual variant                                                                                      | `'default' \| 'capsule' \| 'enclosed' \| 'outline'`                                                                                                                                      | `'default'`  |
| size                  | Group segment size; inherits form when omitted                                                            | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                                                                                                                   | undefined    |
| status                | Semantic status color for checked items                                                                   | `SemanticStatus`                                                                                                                                                                         | undefined    |
| options               | Options; replaces default slot when supplied                                                              | Array<string \| number \| boolean \| CheckboxOption \| Record<string, unknown>> / `(query, { signal }) => Array / Promise`                                                               | `undefined`  |
| orientation           | Horizontal/vertical arrangement of checkbox-group options, default horizontal; not text reading direction | Orientation<br>`'horizontal' \| 'vertical'`                                                                                                                                              | 'horizontal' |
| block                 | Whether to stretch to the parent width; equal-width items in horizontal segmented variants                | boolean                                                                                                                                                                                  | false        |
| disabled              | Disabled state; inherits from the form/group when omitted                                                 | boolean                                                                                                                                                                                  | undefined    |
| readonly              | Readonly state; inherits from the form/group when omitted                                                 | boolean                                                                                                                                                                                  | undefined    |
| error                 | Error state; inherits from the form/group when omitted                                                    | boolean                                                                                                                                                                                  | undefined    |
| field-names           | Option field mapping                                                                                      | ChoiceFieldNames                                                                                                                                                                         | undefined    |
| name                  | Native input name within the group                                                                        | string                                                                                                                                                                                   | undefined    |
| aria-label            | Accessible group name                                                                                     | string                                                                                                                                                                                   | undefined    |
| edit-mode             | Editing mode, inherited from FormItem and Form                                                            | `'direct' \| 'click' \| 'dblclick'`                                                                                                                                                      | `'direct'`   |
| read-pretty           | Independent read presentation; explicit false overrides the parent                                        | `boolean`                                                                                                                                                                                | `false`      |
| clearable             | Deferred editor clearing; does not change native deselection                                              | `boolean`                                                                                                                                                                                | `false`      |
| empty-value           | Explicit presentation clear output; does not control native unchecking                                    | `(string \| number \| boolean)[] \| null \| (() => (string \| number \| boolean)[] \| null)`                                                                                             | `[]`         |
| empty-values          | Empty-value recognition; field takes precedence over FormItem and Form                                    | `readonly unknown[]`                                                                                                                                                                     | `-`          |
| empty-text            | Read empty text; an explicit empty string is valid                                                        | `string`                                                                                                                                                                                 | `'-'`        |
| before-commit         | Guard before saving a deferred edit; return a boolean or Promise, or complete via done                    | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-`          |
| open                  | Controlled editor visibility, separate from native input focus                                            | `boolean`                                                                                                                                                                                | `-`          |
| default-open          | Initial visibility of an uncontrolled editor                                                              | `boolean`                                                                                                                                                                                | `false`      |
| popup-container       | Editor mount container                                                                                    | `string \| HTMLElement \| false`                                                                                                                                                         | `-`          |

### CheckboxGroup Methods

| Method     | Arguments | Returns                         |
| ---------- | --------- | ------------------------------- |
| checkAll   | -         | (string \| number \| boolean)[] |
| inverseAll | -         | (string \| number \| boolean)[] |

### CheckboxGroup Events

| Event             | Description                                               | Arguments                                                     |
| ----------------- | --------------------------------------------------------- | ------------------------------------------------------------- |
| update:modelValue | Proposes a new value                                      | value: (string \| number \| boolean)[] \| null                |
| change            | Value change proposal                                     | value: (string \| number \| boolean)[] \| null, event?: Event |
| update:open       | Controlled editor visibility update                       | open: boolean                                                 |
| open-change       | Actual editor visibility change                           | open: boolean                                                 |
| load-error        | Explicit option loading failed; does not change the model | error: unknown                                                |

### CheckboxGroup Slots

| Slot     | Description                                            | Prop                                                              |
| -------- | ------------------------------------------------------ | ----------------------------------------------------------------- |
| checkbox | Custom checkbox                                        | checked: boolean<br/>disabled: boolean<br/>indeterminate: boolean |
| label    | Checkbox label content                                 | data: CheckboxOption, checked: boolean                            |
| read     | Custom read content, taking precedence over empty-text | value: (string \| number \| boolean)[] \| null, text: string      |
| default  | Native child options when options is omitted           | -                                                                 |

## Types

```ts
import {
  Checkbox,
  CheckboxGroup,
  type CheckboxGroupInstance,
  type CheckboxGroupProps,
  type CheckboxInstance,
  type CheckboxProps,
} from '@cedar-design/ui-vue'
```

### CheckboxOption

| Field         | Description                      | Type                                                                 |
| ------------- | -------------------------------- | -------------------------------------------------------------------- |
| value         | Option identity                  | string \| number \| boolean                                          |
| label         | Label or render function         | VNodeChild \| (data: CheckboxOption, checked: boolean) => VNodeChild |
| disabled      | Disable interaction              | boolean                                                              |
| readonly      | Read-only interaction            | boolean                                                              |
| indeterminate | Display-only indeterminate state | boolean                                                              |

The component exports the following types

```ts
import type { CheckboxProps } from '@cedar-design/ui-vue'
```

### ChoiceFieldNames

`{ label?: string; value?: string; disabled?: string; readonly?: string; indeterminate?: string }`

Public types: `CheckboxOption`, `ChoiceFieldNames`, `CheckboxSlots` and `CheckboxGroupSlots`, consistently exported from root and subentries.

Public method type：`CheckboxGroupMethods`；`CheckboxGroupInstance` includes these methods.

## CSS Variables

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                   | Default / condition                                                                                          | Affected styles             |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `--c-checkbox-action-padding`              | `5px`                                                                                                        | `padding`                   |
| `--c-checkbox-animation-duration`          | `var(--c-transition-duration-3)`                                                                             | `transition`                |
| `--c-checkbox-control-border-radius`       | `2px`                                                                                                        | `border-radius`             |
| `--c-checkbox-control-color`               | `var(--c-sys-color-border-default)`                                                                          | `color`                     |
| `--c-checkbox-control-color-checked`       | `var(--c-sys-color-action-primary)`                                                                          | `color`                     |
| `--c-checkbox-control-color-disabled`      | `var(--c-sys-color-content-disabled)`                                                                        | `color`                     |
| `--c-checkbox-control-color-error`         | `var(--c-sys-color-content-danger)`                                                                          | `box-shadow`, `color`       |
| `--c-checkbox-control-size`                | `14px`                                                                                                       | `height`, `width`           |
| `--c-checkbox-group-gap`                   | `var(--c-spacing-7)`                                                                                         | `gap`                       |
| `--c-checkbox-label-font-size`             | `var(--c-font-size-body-3)`                                                                                  | `font-size`                 |
| `--c-checkbox-label-gap`                   | `var(--c-spacing-4)`                                                                                         | `margin-inline-start`       |
| `--c-checkbox-label-text-color`            | `var(--c-sys-color-content-primary)`                                                                         | `color`                     |
| `--c-checkbox-label-text-color-disabled`   | `var(--c-sys-color-content-disabled)`                                                                        | `color`                     |
| `--c-checkbox-mark-color`                  | `var(--c-sys-color-surface-default)`                                                                         | `background-color`, `color` |
| `--c-checkbox-status-danger-color`         | `var(--c-sys-color-status-danger)`                                                                           | `background`, `color`       |
| `--c-checkbox-status-danger-text-color`    | `var(--c-sys-color-content-on-dark)`                                                                         | `background-color`, `color` |
| `--c-checkbox-status-default-color`        | `var(--c-color-black)`<br>`rgb(var(--c-gray-9))` (`:root[cedar-theme="dark"]`)                               | `background`, `color`       |
| `--c-checkbox-status-default-text-color`   | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme="dark"]`) | `background-color`, `color` |
| `--c-checkbox-status-info-color`           | `var(--c-sys-color-status-info)`                                                                             | `background`, `color`       |
| `--c-checkbox-status-info-text-color`      | `var(--c-sys-color-content-on-dark)`                                                                         | `background-color`, `color` |
| `--c-checkbox-status-primary-color`        | `var(--c-sys-color-action-primary)`                                                                          | `background`, `color`       |
| `--c-checkbox-status-primary-text-color`   | `var(--c-sys-color-content-on-dark)`                                                                         | `background-color`, `color` |
| `--c-checkbox-status-secondary-color`      | `rgb(var(--c-gray-7))`<br>`rgb(var(--c-gray-4))` (`:root[cedar-theme="dark"]`)                               | `background`, `color`       |
| `--c-checkbox-status-secondary-text-color` | `var(--c-sys-color-content-on-dark)`                                                                         | `background-color`, `color` |
| `--c-checkbox-status-success-color`        | `var(--c-sys-color-status-success)`                                                                          | `background`, `color`       |
| `--c-checkbox-status-success-text-color`   | `var(--c-sys-color-content-on-dark)`                                                                         | `background-color`, `color` |
| `--c-checkbox-status-tertiary-color`       | `rgb(var(--c-gray-6))`<br>`rgb(var(--c-gray-2))` (`:root[cedar-theme="dark"]`)                               | `background`, `color`       |
| `--c-checkbox-status-tertiary-text-color`  | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-primary)` (`:root[cedar-theme="dark"]`)   | `background-color`, `color` |
| `--c-checkbox-status-warning-color`        | `var(--c-sys-color-status-warning)`                                                                          | `background`, `color`       |
| `--c-checkbox-status-warning-text-color`   | `var(--c-sys-color-content-on-dark)`                                                                         | `background-color`, `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-checkbox-action-padding: 5px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
