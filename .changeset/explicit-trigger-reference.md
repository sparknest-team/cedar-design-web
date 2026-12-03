---
'@cedar-design/ui-vue': minor
'@cedar-design/icons-vue': patch
'@cedar-design/shared-vue': patch
'@cedar-design/use-vue': patch
---

Remove the trigger/server subpath and its runtime HTML parser. Trigger, Tooltip, Popover, Menu and Popconfirm support an explicit reference slot for nested or multi-root reference content during server rendering and hydration.

Pass authored attributes to the anchor and native field attributes directly to single-input components. FormItem accepts for directly. The UI, icons, shared and use packages compile optional chaining and nullish coalescing to ES2019. Icon subpaths also resolve with Webpack 4. The UI CommonJS entry can load on Node 16.

DateRange and TimeRange accept separate start and end placeholders and remove the per-input attribute bag. FormItem removes `label-attrs`; use `for` for label association and the label slot for custom content.
