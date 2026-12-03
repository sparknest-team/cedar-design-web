## MODIFIED Requirements

### Requirement: Native field attributes

Input, Textarea, InputNumber, Radio, AutoComplete and Search SHALL accept native attributes directly on the component. Range fields SHALL support separate start and end placeholders. FormItem SHALL generate its label ID and accept an explicit control target through for.

#### Scenario: Native form submission

- WHEN a caller sets name and form on Search
- THEN its keyword input submits one successful form value.

#### Scenario: Label target

- WHEN a caller sets for on FormItem
- THEN the rendered label uses that control ID in SSR and after mounting.
