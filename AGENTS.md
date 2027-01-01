# AGENTS.md — Cedar Design Web

> 此文件是 AI 编码代理（GitHub Copilot / Claude / Cursor / Codex 等）在本仓库工作的统一入口。
> 仓库定位：基于 Vue 3 + TypeScript + Less 的桌面端组件库（pnpm monorepo），注册前缀 `C`，CSS 前缀 `c-`。

## 四库全量一致性设计与新增评估铁律（最高优先级）

本仓库与同级工作区下的 `maple-design-mobile`（移动端 Vue）、`cedar-design-web-react`（桌面端 React）、`maple-design-mobile-react`（移动端 React）属于**同一套设计系统的四端同构实现**，**组件库内的所有内容（组件、子包、API 与类型命名、Design Token、内置工具类与 UnoCSS/Tailwind Preset、示例场景、全部指南与组件双语文档大纲）都必须四库对齐**。

1. **任何新增或变更必须先做四库一致性评估**：
   - 新增或修改任何组件、Props/事件/类型、Token、工具类、Preset、构建接入方式、指南页（`guide/*` / `style/*`）、实践页或组件文档前，**必须先核对四个仓库的现状，并向开发者明确说明四库一致性评估结论**（哪些应四库同步、哪些属于桌面/移动或 Vue/React 的合理平台边界；存在不确定性时主动请开发者确认，**严禁默认只改本仓库或只改单一语言**）。
2. **公共内容一次改齐 4 库 × 中英双语（8 份）**：
   - 修改公共指南或组件文档时，章节层级（`## / ###`）、表格结构、配置步骤与示例代码必须在四库双语间保持 1:1 同构，禁止英文页只放 `<demo>` 漏翻正文表格，也禁止单库自行改写章节结构。
   - 四库文件路径映射见工作区根 `../AGENTS.md`：
     - 样式与原子化专题：本库 `packages/ui/src/style/<topic>/README{,.en-US}.md` ↔ Maple Vue `packages/ui/src/<topic>/docs/{zh-CN,en-US}.md` ↔ Cedar/Maple React `packages/ui/docs/style-topics/<topic>.{zh-CN,en-US}.md`。
3. **构建与 CI 物理隔离**：
   - 内容与契约四库严格对齐，但构建和 CI 运行时保持独立；React 侧 `.less/.css` 由 React 仓库执行 `pnpm sync:styles` 从本仓库同步，禁止在构建或测试运行时跨仓库直接读取兄弟仓库文件。

## 必读文档（按优先级）

1. **[packages/ui/docs/practices/component-spec.md](packages/ui/docs/practices/component-spec.md)** —— 组件开发规范，所有 `packages/ui/src/<component>/` 下的修改必须先读。
2. **[packages/ui/AGENTS.md](packages/ui/AGENTS.md)** —— UI 包级细则、高频踩坑与历史教训。
3. **同级 `design-ui/standards/`** —— 跨端共享 API 命名、Token、样式 BEM、对齐与文档规范。
4. **[PR_WORKFLOW.md](PR_WORKFLOW.md)** —— 分支、Changeset、提交钩子与 PR 合并流程。

## 关键约束（高频踩坑）

- 组件注册名统一用 `createNamespace('<kebab>').name`，不要写死 `'CXxx'`，更不要裸 `'Xxx'`（会触发 Vue 自递归 `RangeError: Invalid string length`）。
- BEM 修饰符必须显式带 `--`：`n('--ghost')` → `c-button--ghost`（禁止写成 `--c-ghost`）。
- `classes([cond, truthy, falsy])` **不会自动 unwrap Vue Ref**，条件位写 `block.value`。
- CSS 变量必须以 `--c-` 开头；主样式只消费 CSS 变量，颜色/间距常量必须定义在 `token.less`。
- **容器与表单对齐硬约束**：遵守跨端 `16px`（`md`）基准线、流式分组 `0px` 对称边距、原位编辑组件内负边距胶囊（`-8px/+8px`）及外层容器显式 `flush` 零耦合贴边契约（禁止跨组件负外边距选择器），详见同级 `design-ui/standards/layout-alignment.md`。
- `index.ts` 必须导出：`default`、`CompInstance`、`CompProps`、`compProps`、`_CompComponent`。
- **核心 API 统一准则（详见根 `../AGENTS.md` §4）**：① 除 `Pagination` 从 `1` 开始外，其余位置型组件（`ImagePreviewGroup`、`Carousel`、`Steps` 等）一律 0-based、参数叫 `index`；② 异步拦截/自定义接管统一用 `before*` Prop（含 `Upload` 的 `beforeChoose`，支持 `Promise<boolean | void>` 与自动防重锁，不使用 `requestChoose`）+ 事后纯通知 `emits` 事件（供无损埋点），禁止混入同一 `onXxx`；③ 私有存储动态签名地址统一通过 `resolveUrl` Prop 按需获取与 403 单次刷新，保持 `src` / `file.url` 为纯字符串；④ 单属性专属回调/守卫/谓词/简单联合类型直接内联在 `<Component>Props` 中并通过 `XxxProps['propName']` 取型，禁止单独导出单属性顶层类型名；⑤ 受控状态四库严格以 `prop !== undefined` 判定，主值 Vue `modelValue` (`v-model`) + `@change` 唯一映射 React `value` + `onChange`（无双回调），具名副属性（`open`、`pageSize`、`inputValue` 等）四库 100% 同名；⑥ 托管异步请求统一命名为 Promise + `AbortSignal` 契约的 `request`（`Upload` 不设裸 XHR `action` 属性簇或 `customRequest`）；⑦ 复合组件内部拼装一律遵循 React 友好的单向数据流与草稿下沉自治（草稿子组件通过局部 state 或 `defaultValue` + 单向回调/非响应式句柄收集，禁用内部 `v-model` / 可写 `computed` 父子双向受控回环）。
- 公开双语 Demo 直接使用 `<c-button>`、`<c-icon-* />` 等带前缀 kebab-case 标签；中文文档引 `name.vue`，英文有翻译文案时引 `name.en-US.vue`，保证网页复制出的完整代码可直接运行。

## 常用校验命令（仓库根目录执行）

| 用途                                           | 命令                                                     |
| ---------------------------------------------- | -------------------------------------------------------- |
| 文档与站点流水线检查（含公共指南双语对称检查） | `pnpm check:doc-pipeline`                                |
| Demo 双语规范检查                              | `pnpm check:demo-i18n`                                   |
| API 方位与命名契约检查                         | `pnpm check:api-naming`                                  |
| 包边界与依赖检查                               | `pnpm check:packages`                                    |
| 跑指定组件单测                                 | `pnpm --dir packages/ui exec vitest run src/<component>` |
| 完整质量门禁                                   | `pnpm quality`                                           |
