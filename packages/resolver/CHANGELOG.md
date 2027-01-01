# @cedar-design/resolver-vue

## 1.13.0

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.13.0

## 1.12.0

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.12.0

## 1.11.0

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.11.0

## 1.10.2

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.10.2

## 1.10.1

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.10.1

## 1.10.0

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.10.0

## 1.9.0

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.9.0

## 1.8.0

### Minor Changes

- [#101](https://github.com/sparknest-team/cedar-design-web/pull/101) [`da564ac`](https://github.com/sparknest-team/cedar-design-web/commit/da564ac3e0b3967b50d69d4d03c48c0426120282) Thanks [@sparknest-team](https://github.com/sparknest-team)! - **Breaking Change:** 移除 `Segmented`（`c-segmented`）组件及相关类型、样式与自动导入解析项。

  `Segmented` 的单选分段能力已由 `RadioGroup` 的分段变体完全覆盖，同时为 `RadioGroup` 与 `CheckboxGroup` 新增 `block` 属性以支持撑满父容器宽度（分段外观水平排列时各选项等宽分布）。

  ### 迁移指南
  - 将 `<c-segmented v-model="val" :options="options" />` 替换为 `<c-radio-group v-model="val" variant="enclosed" :options="options" />`（如需胶囊圆角外观，使用 `variant="capsule"`）。
  - 如原用法设置了 `block`，直接在 `<c-radio-group variant="enclosed" block ... />` 上保留 `block` 属性即可。
  - 如原用法使用了 `#label="{ data }"` 插槽，可直接沿用 `RadioGroup` 的 `#label="{ data, checked }"` 插槽。
  - 移除按需引入路径 `@cedar-design/ui-vue/segmented` 与 `@cedar-design/ui-vue/segmented/style`，改用 `@cedar-design/ui-vue/radio` 与 `@cedar-design/ui-vue/radio/style`。

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.8.0

## 1.7.5

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.7.5

## 1.7.4

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.7.4

## 1.7.3

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.7.3

## 1.7.2

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.7.2

## 1.7.1

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.7.1

## 1.7.0

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.7.0

## 1.6.0

### Patch Changes

- Updated dependencies [[`152e6cc`](https://github.com/sparknest-team/cedar-design-web/commit/152e6cc2745f627fb6653f9ac80c06613722f995)]:
  - @cedar-design/shared-vue@1.6.0

## 1.5.0

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.5.0

## 1.4.12

### Patch Changes

- Updated dependencies [[`66ebf96`](https://github.com/sparknest-team/cedar-design-web/commit/66ebf96d89dacd2364c61102ce655f9b63ffc8b7)]:
  - @cedar-design/shared-vue@1.4.12

## 1.4.11

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.11

## 1.4.10

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.10

## 1.4.9

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.9

## 1.4.8

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.8

## 1.4.7

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.7

## 1.4.6

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.6

## 1.4.5

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.5

## 1.4.4

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.4

## 1.4.3

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.3

## 1.4.2

### Patch Changes

- Updated dependencies []:
  - @cedar-design/shared-vue@1.4.2

## 1.2.0

### Minor Changes

- [#6](https://github.com/sparknest-team/cedar-design-web/pull/6) [`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.

- [#1](https://github.com/sparknest-team/cedar-design-web/pull/1) [`38eb17b`](https://github.com/sparknest-team/cedar-design-web/commit/38eb17b7aeb14ce04638b3e51c8286d7dab5787d) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Replace CFormSection and Form.Section with CSection. Import Section and its types from the Section entry and rename c-form-section CSS overrides to c-section. Inside Form, Section retains the previous field layout and appearance.

### Patch Changes

- Updated dependencies [[`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14)]:
  - @cedar-design/shared-vue@1.2.0
