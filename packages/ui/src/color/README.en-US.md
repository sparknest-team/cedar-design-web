---
lang: en-US
permalink: /en/components/color/
---

# Color

When disabled or readonly is omitted, Color inherits the corresponding FormItem and Form state. Explicit false overrides that inherited state. Disabled and readonly controls cannot open the color panel or change the color.

The default trigger is a native button and supports Tab, Enter and Space. A supplied `id` belongs to that button and can be targeted by a FormItem label’s `for`. When the label has no explicit `for`, or its `for` matches the button `id`, the button name combines the label with the localized “Choose color” action. A supplied `aria-label` or `aria-labelledby` takes precedence; without a FormItem label the localized action is used. Custom trigger slots must provide their own accessible name and keyboard interaction.

## Basic examples

### Basic usage

- `show-text`: Show color value

<demo src="./__demos__/basic.vue"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/appearance-lab.en-US.vue"></demo>

### Size

- `size`: ComponentSize
- `show-text`: Show color value

<demo src="./__demos__/size.vue"></demo>

## API

### Color Props

| Prop                 | Description                                                                                                                                                                    | Type                                       | Default     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ | ----------- |
| `model-value`        | Bound value                                                                                                                                                                    | `string`                                   | `-`         |
| `default-value`      | Initial uncontrolled value                                                                                                                                                     | `string`                                   | `undefined` |
| `format`             | Color format                                                                                                                                                                   | `hex \| rgb`                               | `-`         |
| `size`               | Size; inherits FormItem / Form when omitted                                                                                                                                    | `xs \| sm \| md \| lg \| xl`               | `md`        |
| `variant`            | Visual variant; inherits InputGroup when omitted                                                                                                                               | `'filled' \| 'outline' \| 'standard'`      | `'outline'` |
| `show-text`          | Show color value                                                                                                                                                               | `boolean`                                  | `false`     |
| `show-history`       | Show history colors                                                                                                                                                            | `boolean`                                  | `false`     |
| `show-preset`        | Show preset colors                                                                                                                                                             | `boolean`                                  | `false`     |
| `disabled`           | Disabled; inherits Form when omitted                                                                                                                                           | `boolean`                                  | `undefined` |
| `status`             | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance                                                                                  | `SemanticStatus`                           | `undefined` |
| `error`              | Whether the field is in an error state; inherits FormItem when omitted                                                                                                         | `boolean`                                  | `false`     |
| `readonly`           | Readonly; inherits Form when omitted                                                                                                                                           | `boolean`                                  | `undefined` |
| `disabled-alpha`     | Disable alpha                                                                                                                                                                  | `boolean`                                  | `false`     |
| `history-colors`     | History colors                                                                                                                                                                 | `string[]`                                 | `undefined` |
| `preset-colors`      | Preset colors                                                                                                                                                                  | `string[]`                                 | `undefined` |
| `empty-value`        | Clear value or factory                                                                                                                                                         | `string \| null \| (() => string \| null)` | `undefined` |
| `color-picker-props` | Forwarded to ColorPicker                                                                                                                                                       | `Partial<ColorPickerProps>`                | `{}`        |
| `empty-values`       | Values treated as empty. The field overrides FormItem and Form with the entire list. Built-in required validation uses this list. [Empty-value rules](/en/guide/empty-values/) | `readonly unknown[]`                       | Inherited   |
| `empty-text`         | Placeholder for empty values in read-pretty mode. Field settings override FormItem and Form. The read slot takes precedence. An empty string is valid.                         | `string`                                   | `'-'`       |

### Color Events

| Event                         | Description                                  | Arguments         |
| ----------------------------- | -------------------------------------------- | ----------------- |
| `update:modelValue`           | Update the field value                       | `(value)`         |
| `change`                      | Notify a color change                        | `(value: string)` |
| `update:open` / `open-change` | Update or notify the field editor open state | `(open: boolean)` |

### Color Slots

| Slot      | Description                 | Arguments         |
| --------- | --------------------------- | ----------------- |
| `default` | Custom color picker trigger | —                 |
| `read`    | Custom reading content      | `{ value, text }` |

### Editing and confirmation

This component supports `edit-mode` with field > FormItem > Form precedence. When unset, it defaults to `direct` and preserves `direct` editing. Supported values: `direct / click / dblclick`. Non-direct modes open the editor through the field value trigger and keep one draft; v-model updates only after confirmation. Cancel, reset or enabling readPretty discards the draft.

Cedar uses edit-mode="click" / "dblclick" to open an editor popup near the field. Enter/F2 also opens it; cancel/Escape discards the draft, and confirmation commits it. readPretty is an independent reading setting, separate from readonly and disabled.

`before-commit(value, { previousValue, signal })` can reject an overlay save. FormItem validates the candidate first and keeps the editor open on failure. `open / default-open / update:open` control the editor. Use `#read="{ value, text }"` to customize display. See the full field comparison in Form.

`read-pretty` is an independent boolean alongside `readonly` and `disabled`. It inherits from field to FormItem to Form; explicit `false` overrides the parent. The default is `false`. Reading mode renders no editor.

Drag listeners belong to the control's own view. KeepAlive deactivation or unmount ends the current gesture and releases listeners. Reactivation requires a new gesture; callbacks from the old gesture cannot change values.

## Types

```ts
import { Color, type ColorInstance, type ColorProps } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page. The appearance of composed controls follows the public variables of `color-picker`; a shared variable can affect other controls in the same DOM subtree.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
