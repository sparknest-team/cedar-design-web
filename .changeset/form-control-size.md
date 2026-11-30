---
'@cedar-design/ui-vue': patch
---

表单控件统一 `xs | sm | md | lg | xl` 五档尺寸：`Input`、`Select` 透传 `mergedSize`，`FieldPresentation` 的展示态文本按同档位对齐高度与字号，避免「展示态 → 编辑态」切换时控件高度跳动。
