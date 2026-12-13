---
'@cedar-design/ui-vue': minor
'@cedar-design/resolver-vue': minor
---

**Breaking Change:** 移除 `Segmented`（`c-segmented`）组件及相关类型、样式与自动导入解析项。

`Segmented` 的单选分段能力已由 `RadioGroup` 的分段变体完全覆盖，同时为 `RadioGroup` 与 `CheckboxGroup` 新增 `block` 属性以支持撑满父容器宽度（分段外观水平排列时各选项等宽分布）。

### 迁移指南

- 将 `<c-segmented v-model="val" :options="options" />` 替换为 `<c-radio-group v-model="val" variant="enclosed" :options="options" />`（如需胶囊圆角外观，使用 `variant="capsule"`）。
- 如原用法设置了 `block`，直接在 `<c-radio-group variant="enclosed" block ... />` 上保留 `block` 属性即可。
- 如原用法使用了 `#label="{ data }"` 插槽，可直接沿用 `RadioGroup` 的 `#label="{ data, checked }"` 插槽。
- 移除按需引入路径 `@cedar-design/ui-vue/segmented` 与 `@cedar-design/ui-vue/segmented/style`，改用 `@cedar-design/ui-vue/radio` 与 `@cedar-design/ui-vue/radio/style`。
