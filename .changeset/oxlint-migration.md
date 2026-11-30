---
---

lint 工具从 ESLint 迁移到 OXLint，并移除仓库内最后一处 TypeScript 6。

- `packages/ui` 新增 `oxlint`（`^` 范围）与 `.oxlintrc.json`（plugins：`eslint` / `typescript` / `oxc` / `vue` / `import`，`correctness` 类别为 error）；`lint`、`lint:check` 与 `nano-staged` 钩子全部切到 oxlint，删除 `eslint.config.mjs` 及 5 个 ESLint 依赖。
- 顺带修掉 2 处 correctness 问题：`typography/utils/measure.tsx` 的 `lastSuccessLoc` 参数只在递归里传递、从未被读取；`components.ts` 末尾多余的 `export {}`。
- 移除 `@vue/compiler-sfc` 强制安装的 `typescript@6.0.3` 与 `patches/vue-compiler-sfc-register-typescript.patch`。替代方案是 compiler-sfc 的官方扩展点 `vue({ script: { fs } })`：SFC 解析导入类型需要读文件，原实现走 `typescript.sys`，现在由 `scripts/testing/sfc-fs.mjs` 直接提供 Node `fs`，不再需要 TypeScript。构建产物与单测均已验证。
- `tests/vue-compat/*` 补上 `typescript: catalog:`，并在 `pnpm-workspace.yaml` 用 `overrides` 把 typescript 收敛到 catalog 单版本，锁文件中 `typescript@6.0.3` 引用清零。

不改变任何组件运行时行为，不涉及发布产物。
