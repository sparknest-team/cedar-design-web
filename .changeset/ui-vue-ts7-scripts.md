---
---

脚本与开发依赖迁移到 TypeScript 7 原生 API：`scripts/quality/*`、`packages/ui/docs/.vuepress/site-imports.ts`、`packages/icons/scripts/build.mjs` 等改为 `typescript/ast` / `typescript/sync`，并从 `packages/ui`、`packages/icons` 移除 `typescript-js`（`npm:typescript@6.0.3`，devDependency，不进产物）。同时在根 `package.json` 声明 `typescript: catalog:`，让根上下文的 `vue` 与 `packages/ui` 解析到同一份 Vue 运行时实例，修复 `SSR tests resolve the same Vue runtime`。

发布产物无变化（依赖与脚本均在 devDependency / 仓库内脚本层面），故为空 changeset。
