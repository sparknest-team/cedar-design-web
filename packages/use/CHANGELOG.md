# @cedar-design/use-vue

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

- [#119](https://github.com/sparknest-team/cedar-design-web/pull/119) [`1df5505`](https://github.com/sparknest-team/cedar-design-web/commit/1df5505fbf9900b7d7e27f2b994e6496145ac6ef) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-vue` to `^1.18.0`, remove legacy `--c-color-*` pseudo-semantic CSS variable aliases in favor of canonical `--c-sys-color-*` tokens, standardize component & internal CSS variables to zero-abbreviation and property-before-state suffix ordering, emit W3C DTCG `$description` comments in `system.less`, and reorganize documentation sidebar navigation into "Themes and Foundations" and "Utilities and Atomic CSS".
- Updated dependencies []:
  - @cedar-design/shared-vue@1.11.0

## 1.10.2

### Patch Changes

- [#118](https://github.com/sparknest-team/cedar-design-web/pull/118) [`1f3ee24`](https://github.com/sparknest-team/cedar-design-web/commit/1f3ee24632a58ec3bbcb4670820d2ad65a6ae7ae) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align temporal picker presentations, canonical component token CSS variables, alignment & token documentation, MCP snapshot tooling, and upgrade `@sparknest/*-vue` to `^1.17.3`.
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

- [#70](https://github.com/sparknest-team/cedar-design-web/pull/70) [`152e6cc`](https://github.com/sparknest-team/cedar-design-web/commit/152e6cc2745f627fb6653f9ac80c06613722f995) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Remove the trigger/server subpath and its runtime HTML parser. Trigger, Tooltip, Popover, Menu and Popconfirm support an explicit reference slot for nested or multi-root reference content during server rendering and hydration.

  Pass authored attributes to the anchor and native field attributes directly to single-input components. FormItem accepts for directly. The UI, icons, shared and use packages compile optional chaining and nullish coalescing to ES2019. Icon subpaths also resolve with Webpack 4. The UI CommonJS entry can load on Node 16.

  DateRange and TimeRange accept separate start and end placeholders and remove the per-input attribute bag. FormItem removes `label-attrs`; use `for` for label association and the label slot for custom content.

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

## 1.2.2

### Patch Changes

- [#8](https://github.com/loca-spirit/cedar-design-web/pull/8) [`059ce60`](https://github.com/loca-spirit/cedar-design-web/commit/059ce60c8f5aafb2f913a5ffd246ef114c6e9d69) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Fix native form label targeting and nested field feedback, Cascader keyboard and search ownership, popup reference motion tracking, and inherited reading direction. Align Checkbox and Radio theme tokens and refresh their documentation.

## 1.2.0

### Minor Changes

- [#6](https://github.com/sparknest-team/cedar-design-web/pull/6) [`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.

- [`c3b76e0`](https://github.com/sparknest-team/cedar-design-web/commit/c3b76e0d3578aecf4b446e527400d2ce12a78618) - Develop with Vue 3.5.45 while supporting consumers on Vue 3.2.47 and later Vue 3 releases. Preserve compatible component IDs and public declarations, and gate releases on packed runtime and type compatibility checks.

  The peer minimum is explicitly Vue 3.2.47. Consumers on Vue 3.2.0–3.2.46 must update to 3.2.47 or later in the Vue 3 line. No release is performed by this change.

### Patch Changes

- Updated dependencies [[`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14)]:
  - @cedar-design/shared-vue@1.2.0

- [#5](https://github.com/sparknest-team/cedar-design-web/pull/5) [`60c9c1a`](https://github.com/sparknest-team/cedar-design-web/commit/60c9c1a504108fde2acfde47e84554770e57835b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix native form label targeting and nested field feedback, Cascader keyboard and search ownership, popup reference motion tracking, and inherited reading direction. Align Checkbox and Radio theme tokens and refresh their documentation.
