# @cedar-design/shared-vue

## 1.13.0

No changes in this release.

## 1.12.0

No changes in this release.

## 1.11.0

No changes in this release.

## 1.10.2

No changes in this release.

## 1.10.1

No changes in this release.

## 1.10.0

No changes in this release.

## 1.9.0

No changes in this release.

## 1.8.0

No changes in this release.

## 1.7.5

No changes in this release.

## 1.7.4

No changes in this release.

## 1.7.3

No changes in this release.

## 1.7.2

No changes in this release.

## 1.7.1

No changes in this release.

## 1.7.0

No changes in this release.

## 1.6.0

### Patch Changes

- [#70](https://github.com/sparknest-team/cedar-design-web/pull/70) [`152e6cc`](https://github.com/sparknest-team/cedar-design-web/commit/152e6cc2745f627fb6653f9ac80c06613722f995) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Remove the trigger/server subpath and its runtime HTML parser. Trigger, Tooltip, Popover, Menu and Popconfirm support an explicit reference slot for nested or multi-root reference content during server rendering and hydration.

  Pass authored attributes to the anchor and native field attributes directly to single-input components. FormItem accepts for directly. The UI, icons, shared and use packages compile optional chaining and nullish coalescing to ES2019. Icon subpaths also resolve with Webpack 4. The UI CommonJS entry can load on Node 16.

  DateRange and TimeRange accept separate start and end placeholders and remove the per-input attribute bag. FormItem removes `label-attrs`; use `for` for label association and the label slot for custom content.

## 1.5.0

No changes in this release.

## 1.4.12

### Patch Changes

- [#64](https://github.com/sparknest-team/cedar-design-web/pull/64) [`66ebf96`](https://github.com/sparknest-team/cedar-design-web/commit/66ebf96d89dacd2364c61102ce655f9b63ffc8b7) Thanks [@sparknest-team](https://github.com/sparknest-team)! - perf: 还原 shared 里的紧凑实现（camelize / kebabCase / pascalCase / predicates / namespace.n / classes），修复 Maple 图标入口 bundle 超出体积预算；与 Maple 侧源码保持一致

## 1.4.11

No changes in this release.

## 1.4.10

No changes in this release.

## 1.4.9

No changes in this release.

## 1.4.8

No changes in this release.

## 1.4.7

No changes in this release.

## 1.4.6

## 1.4.5

## 1.4.4

## 1.4.3

## 1.4.2

## 1.2.0

### Minor Changes

- [#6](https://github.com/sparknest-team/cedar-design-web/pull/6) [`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.
