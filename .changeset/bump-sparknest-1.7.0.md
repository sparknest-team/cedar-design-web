---
'@cedar-design/cli-vue': patch
---

`@sparknest/ui-build-vue` 运行时依赖下限由 `^1.6.1` 提升到 `^1.7.0`（对齐已发布版本）。

同时修正 `checks/style-vars-contract.mjs` 的日志：`@sparknest/theme-contract-vue@1.7.0` 移除了值级校验，`checkThemeContract()` 不再返回 `systemValueCount` / `componentValueCount` / `platform*ValueCount`，原日志会打印 `undefined`。现在只输出 `systemCount` 与 `componentCount`。

其余 `@sparknest/*`（`ui-doc-preview-vue`、`vuepress-plugins-vue`）为开发依赖，一并升到 `^1.7.0`，不改变发布产物。
