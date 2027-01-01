# @cedar-design/cli-vue

## 1.13.0

No changes in this release.

## 1.12.0

No changes in this release.

## 1.11.0

### Patch Changes

- [#119](https://github.com/sparknest-team/cedar-design-web/pull/119) [`1df5505`](https://github.com/sparknest-team/cedar-design-web/commit/1df5505fbf9900b7d7e27f2b994e6496145ac6ef) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-vue` to `^1.18.0`, remove legacy `--c-color-*` pseudo-semantic CSS variable aliases in favor of canonical `--c-sys-color-*` tokens, standardize component & internal CSS variables to zero-abbreviation and property-before-state suffix ordering, emit W3C DTCG `$description` comments in `system.less`, and reorganize documentation sidebar navigation into "Themes and Foundations" and "Utilities and Atomic CSS".

## 1.10.2

### Patch Changes

- [#118](https://github.com/sparknest-team/cedar-design-web/pull/118) [`1f3ee24`](https://github.com/sparknest-team/cedar-design-web/commit/1f3ee24632a58ec3bbcb4670820d2ad65a6ae7ae) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align temporal picker presentations, canonical component token CSS variables, alignment & token documentation, MCP snapshot tooling, and upgrade `@sparknest/*-vue` to `^1.17.3`.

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

No changes in this release.

## 1.5.0

No changes in this release.

## 1.4.12

No changes in this release.

## 1.4.11

### Patch Changes

- [#59](https://github.com/sparknest-team/cedar-design-web/pull/59) [`c8b7098`](https://github.com/sparknest-team/cedar-design-web/commit/c8b7098d335d637bdfe921b003dffa7cd9ee7147) Thanks [@sparknest-team](https://github.com/sparknest-team)! - `@sparknest/ui-build-vue` 运行时依赖下限由 `^1.6.1` 提升到 `^1.7.0`（对齐已发布版本）。

  同时修正 `checks/style-vars-contract.mjs` 的日志：`@sparknest/theme-contract-vue@1.7.0` 移除了值级校验，`checkThemeContract()` 不再返回 `systemValueCount` / `componentValueCount` / `platform*ValueCount`，原日志会打印 `undefined`。现在只输出 `systemCount` 与 `componentCount`。

  其余 `@sparknest/*`（`ui-doc-preview-vue`、`vuepress-plugins-vue`）为开发依赖，一并升到 `^1.7.0`，不改变发布产物。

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

## 1.4.0

### Minor Changes

- [`3fdee8b`](https://github.com/sparknest-team/cedar-design-web/commit/3fdee8b656ca0f6ba0feadb722b56f4de82d4ac0) - 构建工具链统一到 Node 26 / pnpm 10，与 Maple、design-ui 保持同一套运行时：

  - `engines.node` 下限 20 → `>=26.13.1`，`.nvmrc` / `.node-version` / `.npmrc use-node-version` / Volta 全部固定 26.13.1
  - pnpm `9.6.0` → `10.23.0`：pnpm 10 不再读 `package.json` 的 `pnpm` 字段，`pnpm.overrides` 与 `patchedDependencies` 全部迁到 `pnpm-workspace.yaml`；否则 `@sparknest/*` 的 `link:` 覆盖会静默失效、VuePress 补丁不再应用
  - 新增 `onlyBuiltDependencies`（`@parcel/watcher` / `core-js` / `esbuild` / `loca-boot-*`）：pnpm 10 默认拦截依赖的安装脚本，需显式放行
  - `pnpm-lock.yaml` 按 pnpm 10 重新归一化：`overrides` 段补齐工作区级覆盖、`patchedDependencies` 哈希改为 sha256；解析结果与版本号不变

## 1.2.0

### Minor Changes

- [#6](https://github.com/sparknest-team/cedar-design-web/pull/6) [`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.
