---
lang: en-US
permalink: /en/components/radio/
---

# Radio

Select one option from a group.

## Basic examples

### Basic usage

- `disabled`: Prevents user interaction.

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

## Groups and layout

### Radio group declarations

Compare child and options declarations, then select items to inspect the group model.

<demo src="./__demos__/group-declaration-comparison.en-US.vue"></demo>

### Group Direction

Radio groups inherit source dir. Horizontal keys follow visible direction in RTL and skip disabled options; vertical keys and Home/End keep logical order. Radio and button variants retain one Tab entry. Changing direction does not change the selected value.

Preview configuration: `orientation="vertical"`, `value="A"`, `value="B"`, `value="C"`.

<demo src="./__demos__/group-direction.vue"></demo>

### Segment Variants

Preview configuration: `variant="enclosed"`, `variant="capsule"`, `value="Beijing"`, `value="Shanghai"`, `value="Guangzhou"`.

<demo src="./__demos__/button-type.vue"></demo>

### Grid Layout

- `disabled`: Prevents user interaction.

<demo src="./__demos__/grid-layout.vue"></demo>

### Group State

Preview configuration: `:default-value="'a'"`, `:options="options"`, `:readonly="readonly"`, `:model-value="''"`.

<demo src="./__demos__/group-state.en-US.vue"></demo>

### Segment Sizes

Preview configuration: `variant="capsule"`, `variant="enclosed"`, `:size="size"`, `default-value="week"`, `:options="options"`.

<demo src="./__demos__/button-sizes.en-US.vue"></demo>

## Options and value model

### Control Value

- `readonly`: Displays the current value without allowing edits.
- `disabled`: Prevents user interaction.

<demo src="./__demos__/control-value.en-US.vue"></demo>

### Option Data

Preview configuration: `:options="options"`, `:field-names="fields"`, `orientation="vertical"`, `:options="renderOptions"`.

<demo src="./__demos__/option-data.en-US.vue"></demo>

### Controlled

Preview configuration: `:model-value="true"`, `:model-value="checked2"`, `:default-value="true"`.

<demo src="./__demos__/controlled.vue"></demo>

## Interaction and keyboard

### State Lab

Preview configuration: `value="design"`.

This component supports `edit-mode` with field > FormItem > Form precedence. When unset, it defaults to `direct` and preserves `direct` editing. Supported values: `direct / click / dblclick`. Non-direct modes open the editor through the field value trigger and keep one draft; v-model updates only after confirmation. Cancel, reset or enabling readPretty discards the draft.

Cedar uses edit-mode="click" / "dblclick" to open an editor popup near the field. Enter/F2 also opens it; cancel/Escape discards the draft, and confirmation commits it. readPretty is an independent reading setting, separate from readonly and disabled.

`before-commit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / default-open / update:open` control the editor. `#read="{ value, text }"` customizes read content. See the unified field presentation examples in Form.

`read-pretty` is an independent boolean alongside `readonly` and `disabled`. It inherits from field to FormItem to Form; explicit `false` overrides the parent. The default is `false`. Reading mode renders no editor.

`empty-value` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged; omitted values preserve the existing default. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing changes the draft; confirm commits it and cancel preserves the original model.

The `options` prop accepts an array or `(query, { signal }) => array/Promise`. The component manages loading, cancellation and stale-result isolation; failures emit load-error. Single/multiple groups initialize with an empty-string query, searchable fields reload when the query changes, and root loading for tree fields remains independent of existing load-more child loading.

Public focus/blur methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

<demo src="./__demos__/state-lab.en-US.vue"></demo>

### Keyboard Navigation

Preview configuration: `:options="options"`, `aria-label="通知方式"`.

<demo src="./__demos__/keyboard-navigation.en-US.vue"></demo>

## Control and content customization

### Native Control

- `readonly`: Displays the current value without allowing edits.

<demo src="./__demos__/native-control.en-US.vue"></demo>

### Custom Radio

Preview configuration: `default-value="1"`, `value="1"`, `:model-value="checked"`, `checkable`.

<demo src="./__demos__/custom-radio.vue"></demo>

## Async options

### Async Options

Preview configuration: `edit-mode="direct"`, `:options="options"`.

<demo src="./__demos__/async-options.en-US.vue"></demo>

## Native input attributes and keyboard cancellation

Native `id`, `form`, `required`, constraints, aria/data attributes and keyboard listeners belong to the actual input. Class/`style` and other shell attributes remain on the label. Generated native IDs are stable and unique, and an external label can target an explicit `id`. HTML `required` participates in native browser `form` validation, separately from Form business rules.

Once / Capture / Passive native listener modifiers stay on the input rather than firing from interactive slot children. Native preventDefault can veto Enter / Space activation and RadioGroup arrow navigation; canceled Space leaves no delayed release action. Checked, disabled, input type and group Tab navigation remain component-managed.

Pass native attributes directly to Radio. Radio's checked state is managed through native `checked`; supplied `aria-checked` does not override it. The component still manages tabindex, retaining one Tab entry per RadioGroup.

## API

### Radio Props

`string | number | boolean = string | number | boolean`；`boolean | (string | number | boolean)[] | null = boolean | (string | number | boolean)[] | null`；`string | number | boolean | null = string | number | boolean | null`。

| Prop                   | Description                                                                                                                                                                    | Type                                                                                                                                                                                     | Default     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| model-value (v-model)  | Controlled value                                                                                                                                                               | string \| number \| boolean \| null                                                                                                                                                      | undefined   |
| default-value          | Initial uncontrolled value                                                                                                                                                     | string \| number \| boolean \| null                                                                                                                                                      | null        |
| value                  | Option `value`                                                                                                                                                                 | `string\|number\|boolean`                                                                                                                                                                | `true`      |
| variant                | Radio variant                                                                                                                                                                  | `'default'\|'capsule'\|'enclosed'\|'outline'`                                                                                                                                            | `'default'` |
| size                   | Segment control size; inherits group or form when omitted                                                                                                                      | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                                                                                                                   | undefined   |
| status                 | Semantic status color; inherits group when omitted                                                                                                                             | `SemanticStatus`                                                                                                                                                                         | undefined   |
| disabled               | Disabled state; inherits from the form/group when omitted                                                                                                                      | boolean                                                                                                                                                                                  | undefined   |
| readonly               | Readonly state; inherits from the form/group when omitted                                                                                                                      | boolean                                                                                                                                                                                  | undefined   |
| edit-mode              | Editing mode, inherited from FormItem and Form                                                                                                                                 | `'direct' \| 'click' \| 'dblclick'`                                                                                                                                                      | `'direct'`  |
| read-pretty            | Independent read presentation; explicit false overrides the parent                                                                                                             | `boolean`                                                                                                                                                                                | `false`     |
| clearable              | Deferred editor clearing; does not change native deselection                                                                                                                   | `boolean`                                                                                                                                                                                | `false`     |
| empty-value            | Explicit presentation clear output; does not control native unchecking                                                                                                         | `string \| number \| boolean \| null \| (() => string \| number \| boolean \| null)`                                                                                                     | `null`      |
| empty-values           | Values treated as empty. The field overrides FormItem and Form with the entire list. Built-in required validation uses this list. [Empty-value rules](/en/guide/empty-values/) | `readonly unknown[]`                                                                                                                                                                     | `-`         |
| empty-text             | Placeholder for empty values in read-pretty mode. Field settings override FormItem and Form. The read slot takes precedence. An empty string is valid.                         | `string`                                                                                                                                                                                 | `'-'`       |
| before-commit          | Guard before saving a deferred edit; return a boolean or Promise, or complete via done                                                                                         | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-`         |
| open                   | Controlled editor visibility, separate from native input focus                                                                                                                 | `boolean`                                                                                                                                                                                | `-`         |
| default-open           | Initial visibility of an uncontrolled editor                                                                                                                                   | `boolean`                                                                                                                                                                                | `false`     |
| popup-container        | Editor mount container                                                                                                                                                         | `string \| HTMLElement \| false`                                                                                                                                                         | `-`         |
| checked-color          | Instance checked color; error and disabled take precedence                                                                                                                     | string                                                                                                                                                                                   | undefined   |
| unchecked-color        | Instance unchecked color                                                                                                                                                       | string                                                                                                                                                                                   | undefined   |
| icon-size              | Positive length; invalid values diagnose and fall back to the theme Numbers are pixels, including positive fractions.                                                          | number \| string                                                                                                                                                                         | undefined   |
| ripple                 | Whether to enable ripple feedback                                                                                                                                              | boolean                                                                                                                                                                                  | true        |
| name                   | Native field name; inherits from Group when omitted                                                                                                                            | string                                                                                                                                                                                   | undefined   |
| aria-label             | Accessible name when no visible label exists                                                                                                                                   | string                                                                                                                                                                                   | undefined   |
| uninject-group-context | Choose group isolation at mount while retaining Form participation Read on mount. Remount the field to change its group membership.                                            | boolean                                                                                                                                                                                  | false       |

| Component          | Prop            | Description                                                       | Type             | Default   |
| ------------------ | --------------- | ----------------------------------------------------------------- | ---------------- | --------- |
| Radio / RadioGroup | name            | Native field name; child overrides group                          | string           | undefined |
| Radio              | aria-label      | Native control accessible name                                    | string           | undefined |
| Radio              | checked-color   | Instance checked color; error / disabled state takes precedence   | string           | undefined |
| Radio              | unchecked-color | Instance unchecked color; error / disabled state takes precedence | string           | undefined |
| Radio              | icon-size       | Icon dimension; numbers are px, strings are CSS lengths           | number \| string | undefined |
| Radio              | ripple          | Touch ripple feedback                                             | boolean          | true      |

### Radio Events

| Event             | Description                         | Arguments                                                 |
| ----------------- | ----------------------------------- | --------------------------------------------------------- |
| update:modelValue | Proposes a new value                | value: string \| number \| boolean \| null                |
| change            | Value change proposal               | value: string \| number \| boolean \| null, event?: Event |
| focus             | Focus                               | event: FocusEvent                                         |
| blur              | Blur                                | event: FocusEvent                                         |
| update:open       | Controlled editor visibility update | open: boolean                                             |
| open-change       | Actual editor visibility change     | open: boolean                                             |
| click             | Click; not emitted while disabled   | event: MouseEvent                                         |

### Radio Methods

| Method | Arguments              | Returns |
| ------ | ---------------------- | ------- |
| select | -                      | void    |
| focus  | options?: FocusOptions | void    |
| blur   | -                      | void    |

### Radio Slots

| Slot           | Description                                                                                                                  | Prop                                                     |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| radio          | Custom radio control Replaces the circular indicator and retains the native input. Button-style radios use the default slot. | `checked:boolean`<br/>`disabled:boolean`                 |
| read           | Custom read content, taking precedence over empty-text                                                                       | value: string \| number \| boolean \| null, text: string |
| default        | Button label or default circular label                                                                                       | checked: boolean, disabled: boolean                      |
| checked-icon   | Default circular checked icon                                                                                                | -                                                        |
| unchecked-icon | Default circular unchecked icon                                                                                              | -                                                        |

checked-icon and unchecked-icon are supported on both platforms. default and radio slots receive { checked, disabled }. click emits the original MouseEvent once. Disabled emits no click; readonly may emit click without changing the value.

### RadioGroup Props

During an explicit options request both group roots announce aria-busy and emit one load-error on failure. No loading prop or extra graphic is added, and loading/failure never proposes a new model.

| Prop                  | Description                                                                                            | Type                                                                                                                                                                                     | Default        |
| --------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| model-value (v-model) | Controlled value                                                                                       | string \| number \| boolean \| null                                                                                                                                                      | undefined      |
| default-value         | Initial uncontrolled value                                                                             | string \| number \| boolean \| null                                                                                                                                                      | null           |
| variant               | Radio-group variant                                                                                    | `'default'\|'capsule'\|'enclosed'\|'outline'`                                                                                                                                            | `'default'`    |
| size                  | Radio-group size                                                                                       | `'xs'\|'sm'\|'md'\|'lg'\|'xl'`                                                                                                                                                           | `-`            |
| status                | Semantic status color for checked items                                                                | `SemanticStatus`                                                                                                                                                                         | undefined      |
| options               | Options; replaces default slot when supplied                                                           | Array<string \| number \| boolean \| RadioOption \| Record<string, unknown>> / `(query, { signal }) => Array / Promise`                                                                  | `undefined`    |
| orientation           | Horizontal/vertical arrangement of radio-group options, default horizontal; not text reading direction | `'horizontal'\|'vertical'`                                                                                                                                                               | `'horizontal'` |
| block                 | Whether to stretch to the parent width; equal-width items in horizontal segmented variants             | boolean                                                                                                                                                                                  | false          |
| disabled              | Disabled state; inherits from the form/group when omitted                                              | boolean                                                                                                                                                                                  | undefined      |
| readonly              | Readonly state; inherits from the form/group when omitted                                              | boolean                                                                                                                                                                                  | undefined      |
| field-names           | Option field mapping                                                                                   | ChoiceFieldNames                                                                                                                                                                         | undefined      |
| aria-label            | Accessible group name                                                                                  | string                                                                                                                                                                                   | ''             |
| edit-mode             | Editing mode, inherited from FormItem and Form                                                         | `'direct' \| 'click' \| 'dblclick'`                                                                                                                                                      | `'direct'`     |
| read-pretty           | Independent read presentation; explicit false overrides the parent                                     | `boolean`                                                                                                                                                                                | `false`        |
| clearable             | Deferred editor clearing; does not change native deselection                                           | `boolean`                                                                                                                                                                                | `false`        |
| empty-value           | Explicit presentation clear output; does not control native unchecking                                 | `string \| number \| boolean \| null \| (() => string \| number \| boolean \| null)`                                                                                                     | `null`         |
| empty-values          | Empty-value recognition; field takes precedence over FormItem and Form                                 | `readonly unknown[]`                                                                                                                                                                     | `-`            |
| empty-text            | Read empty text; an explicit empty string is valid                                                     | `string`                                                                                                                                                                                 | `'-'`          |
| before-commit         | Guard before saving a deferred edit; return a boolean or Promise, or complete via done                 | `(payload: { value: unknown; previousValue: unknown }, done: (allow?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | `-`            |
| open                  | Controlled editor visibility, separate from native input focus                                         | `boolean`                                                                                                                                                                                | `-`            |
| default-open          | Initial visibility of an uncontrolled editor                                                           | `boolean`                                                                                                                                                                                | `false`        |
| popup-container       | Editor mount container                                                                                 | `string \| HTMLElement \| false`                                                                                                                                                         | `-`            |
| name                  | Native input name within the group                                                                     | string                                                                                                                                                                                   | undefined      |

### RadioGroup Events

| Event             | Description                                               | Arguments                                                 |
| ----------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| update:modelValue | Proposes a new value                                      | value: string \| number \| boolean \| null                |
| change            | Value change proposal                                     | value: string \| number \| boolean \| null, event?: Event |
| update:open       | Controlled editor visibility update                       | open: boolean                                             |
| open-change       | Actual editor visibility change                           | open: boolean                                             |
| load-error        | Explicit option loading failed; does not change the model | error: unknown                                            |

### RadioGroup Slots

| Slot    | Description                                            | Prop                                                     |
| ------- | ------------------------------------------------------ | -------------------------------------------------------- |
| radio   | Custom radio control                                   | `checked:boolean`<br/>`disabled:boolean`                 |
| label   | Radio label content                                    | `data: RadioOption, checked: boolean`                    |
| read    | Custom read content, taking precedence over empty-text | value: string \| number \| boolean \| null, text: string |
| default | Native child options when options is omitted           | -                                                        |

## Types

```ts
import {
  Radio,
  RadioGroup,
  type RadioGroupInstance,
  type RadioGroupProps,
  type RadioInstance,
  type RadioProps,
} from '@cedar-design/ui-vue'
```

### RadioOption

| Field    | Description              | Type                                                              |
| -------- | ------------------------ | ----------------------------------------------------------------- |
| value    | Option identity          | string \| number \| boolean                                       |
| label    | Label or render function | VNodeChild \| (data: RadioOption, checked: boolean) => VNodeChild |
| disabled | Disable interaction      | boolean                                                           |
| readonly | Read-only interaction    | boolean                                                           |

The component exports the following types

```ts
import type {
  RadioEmits,
  RadioGroupEmits,
  RadioGroupProps,
  RadioGroupSlots,
  RadioProps,
  RadioSlots,
} from '@cedar-design/ui-vue'
```

### ChoiceFieldNames

`{ label?: string; value?: string; disabled?: string; readonly?: string; indeterminate?: string }`

Exported types：`RadioOption`、`ChoiceFieldNames`。

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition                                                                   | Affected styles                                                                                                                                                                                                                             |
| --------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--c-radio-action-padding`                    | `calc((var(--c-internal-radio-mask-height) / 2) - (var(--c-radio-control-size) / 2))` | `padding`                                                                                                                                                                                                                                   |
| `--c-radio-animation-duration`                | `var(--c-sys-motion-duration-slow)`                                                   | `transition`                                                                                                                                                                                                                                |
| `--c-radio-control-background-color`          | `var(--c-sys-color-surface-default)`                                                  | `background`                                                                                                                                                                                                                                |
| `--c-radio-control-border-width`              | `2px`                                                                                 | `border`                                                                                                                                                                                                                                    |
| `--c-radio-control-color`                     | `var(--c-sys-color-border-default)`                                                   | `border-color`, `color`                                                                                                                                                                                                                     |
| `--c-radio-control-color-checked`             | `var(--c-sys-color-accent)`                                                           | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-control-color-disabled`            | `var(--c-sys-color-content-disabled)`                                                 | `color`                                                                                                                                                                                                                                     |
| `--c-radio-control-color-error`               | `var(--c-sys-color-content-danger)`                                                   | Component styling                                                                                                                                                                                                                           |
| `--c-radio-control-size`                      | `14px`                                                                                | `font-size`, `height`, `padding`, `width`                                                                                                                                                                                                   |
| `--c-radio-group-gap`                         | `var(--c-sys-space-7)`                                                                | `gap`                                                                                                                                                                                                                                       |
| `--c-radio-label-font-size`                   | `var(--c-sys-font-size-md)`                                                           | `font-size`                                                                                                                                                                                                                                 |
| `--c-radio-label-gap`                         | `var(--c-sys-space-4)`                                                                | `margin-inline-start`                                                                                                                                                                                                                       |
| `--c-radio-label-text-color`                  | `var(--c-sys-color-content-primary)`                                                  | `color`                                                                                                                                                                                                                                     |
| `--c-radio-label-text-color-disabled`         | `var(--c-sys-color-content-disabled)`                                                 | `color`                                                                                                                                                                                                                                     |
| `--c-radio-outline-border-radius`             | `var(--c-sys-control-radius)`                                                         | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-radio-segment-border-radius`             | `var(--c-sys-control-radius)`                                                         | `border-radius`                                                                                                                                                                                                                             |
| `--c-radio-status-danger-background-color`    | `var(--c-radio-status-danger-color)`                                                  | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-danger-color`               | `var(--c-sys-color-status-danger)`                                                    | `background`, `border-color`, `box-shadow`, `color`                                                                                                                                                                                         |
| `--c-radio-status-danger-text-color`          | `var(--c-sys-color-content-on-danger)`                                                | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-default-background-color`   | `var(--c-radio-status-default-color)`                                                 | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-default-color`              | `var(--c-sys-color-status-default)`                                                   | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-default-text-color`         | `var(--c-sys-color-content-on-default)`                                               | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-info-background-color`      | `var(--c-radio-status-info-color)`                                                    | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-info-color`                 | `var(--c-sys-color-status-info)`                                                      | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-info-text-color`            | `var(--c-sys-color-content-on-info)`                                                  | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-primary-background-color`   | `var(--c-radio-status-primary-color)`                                                 | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-primary-color`              | `var(--c-sys-color-action-primary)`                                                   | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-primary-text-color`         | `var(--c-sys-color-content-on-action)`                                                | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-secondary-background-color` | `var(--c-radio-status-secondary-color)`                                               | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-secondary-color`            | `var(--c-sys-color-status-secondary)`                                                 | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-secondary-text-color`       | `var(--c-sys-color-content-on-secondary)`                                             | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-success-background-color`   | `var(--c-radio-status-success-color)`                                                 | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-success-color`              | `var(--c-sys-color-status-success)`                                                   | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-success-text-color`         | `var(--c-sys-color-content-on-success)`                                               | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-tertiary-background-color`  | `var(--c-radio-status-tertiary-color)`                                                | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-tertiary-color`             | `var(--c-sys-color-status-tertiary)`                                                  | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-tertiary-text-color`        | `var(--c-sys-color-content-on-tertiary)`                                              | `color`                                                                                                                                                                                                                                     |
| `--c-radio-status-warning-background-color`   | `var(--c-radio-status-warning-color)`                                                 | `background`                                                                                                                                                                                                                                |
| `--c-radio-status-warning-color`              | `var(--c-sys-color-status-warning)`                                                   | `background`, `border-color`, `color`                                                                                                                                                                                                       |
| `--c-radio-status-warning-text-color`         | `var(--c-sys-color-content-on-warning)`                                               | `color`                                                                                                                                                                                                                                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-radio-action-padding: calc((var(--c-internal-radio-mask-height) / 2) - (var(--c-radio-control-size) / 2));
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
