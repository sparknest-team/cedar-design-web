# 构建命令

Cedar 与 Maple 使用相同的命令名称。在各自仓库根目录执行，使用 pnpm 10.23.0。首次开发依次执行 `pnpm install --frozen-lockfile`、`pnpm build:lib` 和 `pnpm dev`。日常启动直接执行 `pnpm dev`。共享构建与文档插件由 pnpm 安装。

| 命令             | 用途                                                    |
| ---------------- | ------------------------------------------------------- |
| `pnpm build:lib` | 构建 npm 组件包及构建链中的依赖包，不构建文档、不发布   |
| `pnpm build:doc` | 仅构建文档站点                                          |
| `pnpm build`     | 先构建 npm 包，再构建文档；包构建失败时不会继续构建文档 |
| `pnpm dev`       | 启动文档开发服务                                        |

在 `packages/ui` 内同样支持这三个构建命令，但包构建仅处理当前 UI 包，不预先构建工作区依赖；首次构建优先使用根目录命令。没有额外的构建别名。

文档继续使用 VuePress，产物位于 `packages/ui/dist`。npm 包继续使用 Cedar CLI。命令统一不代表两端共用构建实现。辅助包的专用构建、发布命令保持原有职责。

## 文档开发与性能

> 测量勘误（2026-10-24）：此前浏览器脚本漏注册 VuePress CLI 的 `user-config` 插件，未加载站点自定义客户端入口。下方历史启动／首访数字及 `docs-first-use`、`docs-scheduler-sub10` 记录仅保留审计，不能作为完整站点性能结论。后续以 `cli-equivalent-v2` 测量为准：注册真实客户端、CLI 页面／配置监听和 `onWatched`，并等待主题菜单与全部 Scheduler 示例可用。既有生产 CLI 构建结果不受此脚本遗漏影响。

- `pnpm preview` 使用独立 Vite preview 配置预览 VuePress 的 `dist`，不加载库构建配置或启动 Histoire。先执行 `pnpm build:doc`；子路径部署时使用与构建一致的 `FX_BASE`。
- dev/build 默认不写自动导入的 ESLint 配置和声明文件。确需重新生成时，以 `CEDAR_DOCS_GENERATE_TYPES=1 pnpm dev` 显式开启。
- 示例映射在初始化完成时汇总一次，开发期页面变化才刷新；HMR 按源页面去重。
- 示例源码高亮按内容及语言复用，缓存字符串估算容量最多 32 MiB，按最近使用顺序淘汰。源码修改会自然失效，不复用旧高亮。
- 示例源码使用 Prism 一次分词，亮暗配色由 CSS 应用到同一份 token，不重复运行语法匹配或在后台预先高亮。正文 Markdown 也改用主题支持的 Prism，保留行号、指定行高亮及代码标签页，不再初始化全语言 Shiki 语法。
- 开发模式下，示例源码仅在展开或复制时按需高亮；启动阶段仍读取源码内容来生成哈希，编辑示例或它直接引用的源码文件时刷新页面与资源地址。缓存只在内存中保留，重新启动不读取持久化高亮缓存；已打开的源码面板会跟随新地址更新。生产构建仍预先输出完整高亮资源。
- 示例源码及高亮 HTML 不再内嵌在 demo 页面的 Vue 模板属性中，改为按内容哈希生成 `__demo-sources/*.json`；展开或复制源码时读取，中文与英文复用同一资源。dev 使用内存资源路由，build 输出静态 JSON，不开放任意本地文件读取。
- 生产构建使用 `.temp-build`，与 dev 的 `.temp` 隔离，避免同时运行时互相覆盖页面文件。
- 非 iframe 交互示例通过 VuePress `ClientOnly` 在浏览器挂载，不在静态生成时执行交互组件；说明正文保持静态输出。这不是组件库通用 SSR 能力的验证。
- 中英文页面仍完整生成。根目录只收录 README 和 CHANGELOG，不将 AGENTS 工作指令作为网站页面。
- 针对性回归：`pnpm --filter @cedar-design/ui-vue exec vitest run --config vitest.docs.config.ts`。

上述优化不等于已证明所有内存溢出问题解决；完整文档构建的结果需单独验证。

### 本轮验证（2026-09-10）

- 9 项文档插件回归测试通过，覆盖初始化批处理、高亮缓存、应用隔离、HMR、源码资源输出与访问边界、请求复用和失败重试，以及页面模板不再内嵌源码。
- 新增源码资源工具的独立 TypeScript 检查通过；生产预览中的 Scheduler 正常挂载，展开源码后成功读取并显示源码，无加载错误。
- 完整 `pnpm build:doc` 在 Node 23.9.0 默认堆上限下通过，耗时约 109 秒，生成 254 个页面；未提高内存上限，未再出现本轮 OOM 或示例 SSR 的 `_push2` 异常。未单独测量峰值内存。
- 表格页面生成的 Vue 文件由约 1.8 MB 降至 74 KB；产物包含 713 个有效源码 JSON 资源，总计约 11 MB，源码展示与复制功能保留。
- 仍有非阻断警告：`practices/ai-collaboration.md` 中指向仓库 AGENTS 和 Copilot 指令的链接无法作为站内页面解析。

### 启动优化验证（2026-10-24）

- 独立临时目录、新进程、274 页，测量与 CLI 相同的 `app.init()` + `app.prepare()`：本轮修改前约 47.7 秒，按需高亮后约 8.8 秒；含配置加载分别约 49.7 秒和 10.7 秒。测量不包含浏览器首次编译组件或打开源码面板的耗时，机器负载会影响结果。
- 实际开发服务器在独立临时目录、`127.0.0.1:19991` 启动约 13.9 秒，首页 HTTP 200；验证后已关闭，没有覆盖已有开发服务。
- 文档回归 24 项通过，覆盖源文件和直接引用文件修改后地址、复制文本及高亮更新，移除引用后的资源清理、HMR 页面去重、源码面板更新和异步请求乱序，以及生产资源输出。

### 首次页面与源码展开实测（2026-10-24）

使用 `scripts/browser/docs-startup-performance.mjs` 启动独立服务与无头 Chromium。每页使用独立空 Vite 缓存和新浏览器上下文；屏蔽外部图片/字体请求，Playwright routing 同时禁用了浏览器 HTTP 缓存。首访从导航发起计时，到首个真实组件显示并完成两帧绘制；源码从点击展开到高亮可见并绘制。每项为单次实测，机器负载会造成波动；以下首访不包含服务启动。

| 页面      | 服务监听 | 首次页面可用 | 服务预热后再次访问 | 首个源码展开 | 最大示例源码展开   | 最大示例再次展开 |
| --------- | -------- | ------------ | ------------------ | ------------ | ------------------ | ---------------- |
| Button    | 10.3 s   | 16.1 s       | 3.1 s              | 177 ms       | 307 ms（7.8 KB）   | 34 ms            |
| Table     | 12.6 s   | 29.4 s       | 4.1 s              | 173 ms       | 477 ms（4.3 KB）   | 52 ms            |
| Scheduler | 14.3 s   | 21.4 s       | 4.0 s              | 155 ms       | 1368 ms（39.4 KB） | 78 ms            |

- 三页首次可用前均无源码 JSON 请求；冷访问仍包含 Vite 依赖发现、预构建引发的自动重载，以及页面组件挂载。Scheduler 首次挂载还观测到约 1.6 s 浏览器主线程长任务。服务监听时间不能代表页面可用时间。
- 源码展开确实承担了部分延后的计算，最大示例首次约 1.37 s，服务端源码响应约 1.3 s；再次展开约 78 ms。所测源码展开阶段均未记录到浏览器主线程 50 ms 以上长任务，但大示例的首次等待仍可感知。
- 复现：仓库根目录执行 `CEDAR_PERF_PAGE=scheduler CEDAR_PERF_OUTPUT=/private/tmp/cedar-perf-scheduler.json node scripts/browser/docs-startup-performance.mjs`，可将页面换为 `button` 或 `table`。脚本会自动关闭自己创建的服务和浏览器，不覆盖现有开发服务。

### 冷访问与大源码进一步优化（2026-10-24）

本轮保留相同测量条件：独立空 Vite 缓存、新 Chromium 上下文、1440×1000，屏蔽外部请求并禁用浏览器 HTTP 缓存。首访仍测到真实组件显示和两帧绘制；源码仍测到完整语法着色显示，未改用“先显示占位再着色”的计时方式。单次样本会随机器负载波动。

| 页面      | 启动＋首访，优化前 → 后 | 其中首次页面加载，前 → 后 | 最大源码首次展开，前 → 后 |
| --------- | ----------------------- | ------------------------- | ------------------------- |
| Button    | 26.4 → 17.8 s           | 16.1 → 7.5 s              | 307 → 60 ms               |
| Table     | 42.0 → 18.4 s           | 29.4 → 8.3 s              | 477 → 110 ms              |
| Scheduler | 35.7 → 23.2 s           | 21.4 → 10.7 s             | 1368 → 106 ms             |

“启动＋首访”为配置加载/数据准备/服务监听时间与首次导航时间之和，不含测试工具启动 Chromium 的耗时；同时记录启动阶段，避免只把首次导航的工作挪到启动阶段。最终三页的服务监听约 10.3 / 10.1 / 12.5 s，没有因新增依赖预构建而增加上述合计等待。

- 将已知共享依赖及 Day.js 的两种子路径拼写纳入 Vite 初始预构建，三页冷访问均未再触发依赖发现造成的整页重载。具名图标导入按公开的单图标入口重写，保留别名、namespace 和完整图标目录的行为；一次独立 Scheduler 诊断中图标请求由 758 个降至 62 个。
- 源码的语法分析从双主题 TextMate 匹配改为一次 Prism 分词，亮暗主题纯 CSS 切换。Scheduler 最大源码服务端响应约 26.6 ms，完整展开约 106 ms；不是靠预热或后台补算得到的值。源码原文、Vue 内嵌 TypeScript/CSS 着色、HTML 转义和两套主题已检查。
- 浏览器临时文件 HMR 实测：打开的源码面板在示例修改后约 94 ms 更新，直接引用的文件修改后约 148 ms 更新。两次内容地址均变化，复制用的原文与修改后文件完全一致，运行中的示例同步更新。修复了符号链接路径与 Vite 真实路径不一致时依赖匹配遗漏的问题，缓存仍按当前内容而非修改时间或过期时间判断。
- 31 项文档回归通过，包括生产资源生命周期、移除引用、失败重试、过时异步响应保护及符号链接。浏览器源码文本、主题切换不重新请求高亮、本地资源无 HTTP 失败均通过；未重跑完整生产站点构建。
- 可复跑：`CEDAR_PERF_PAGE=scheduler CEDAR_PERF_HMR=1 CEDAR_PERF_OUTPUT=/private/tmp/cedar-perf-scheduler.json node scripts/browser/docs-startup-performance.mjs`。HMR 探针只在临时目录创建文件，并在性能采样完成后执行，不预热采样页面，也不编辑工作区组件。
- 结构化对比记录：`scripts/browser/evidence/docs-first-use-2026-10-24.json`。

### Scheduler 10 秒目标专项复测（2026-10-24）

**启动＋冷首访低于 10 秒的目标未达成，也未证明当前版本有稳定的整体加速。** 保留相同空 Vite 缓存、新 Chromium 上下文和禁用 HTTP 缓存的条件；首访进一步明确等待全部 43 个示例挂载与两帧绘制，未预热、未延迟挂载示例。

| 最终配置样本              | 启动    | 冷首访  | 合计    | 39.4 KB 源码首次展开 |
| ------------------------- | ------- | ------- | ------- | -------------------- |
| 1                         | 11.63 s | 17.36 s | 28.99 s | 172 ms               |
| 2                         | 25.03 s | 33.38 s | 58.40 s | 156 ms               |
| 3                         | 8.84 s  | 16.72 s | 25.56 s | 122 ms               |
| 4（额外等待主题淡入结束） | 10.75 s | 9.03 s  | 19.77 s | 107 ms               |

上一轮合计约 23.2 s。前三次均未优于该历史样本，第四次为 19.77 s，仍未达到 10 s，不能宣称已稳定明显下降。期间机器负载升高，第三次开始的 load average 为 32.3 / 19.1 / 14.8。独立 CPU 诊断样本为 5.96＋9.55＝15.52 s，但启用了采样，不作为最终成绩；浏览器约 7.23 s 在等待，日期标签自身仅约 63 ms。第四次补充检查组件祖先元素的透明度，避免把尚未淡入的挂载节点算作可用，截图确认日程已显示。完整保留实验样本，避免挑选最快值。

保留的改动：正文使用 Prism，诊断中的高亮初始化由约 2.6–3 s 降到约 17 ms；SlimSearch 初次完整建索引每批由默认 10 条改为 1000 条，减少细碎计时器等待，并使用 Cheerio 的 HTML 模式解析器；英文回退页最多 8 路并行创建，保持页序和人工英文优先；临时文件目录创建复用，但每次仍核对实际文件内容，支持运行中清空目录后的恢复。Vite 用明确的依赖清单替代扫描全站 iframe 示例图；最终三次均无整页依赖重载，新增依赖仍允许正常发现。四个样式 worker 和主题打包实验均未显示收益，已撤销。

验证：36 项文档回归及补丁重放通过，覆盖 2001 个搜索章节、英文及表格/嵌套 HTML 内容、正文代码行高亮、临时文件外部变更。实际 Scheduler 月/周切换、前后翻页、编辑日程并保存通过。实际 HMR：示例约 1438 ms、引用文件约 288 ms 后更新；内容 URL 改变，复制原文和运行示例均为新内容。最终三次首访前无源码请求，本地资源无 HTTP 失败；屏蔽外部字体/图标脚本仍产生与基线相同的空栈 Event，记录中保留。未重跑完整生产构建。

复跑：`CEDAR_PERF_PAGE=scheduler CEDAR_PERF_INTERACTIONS=1 CEDAR_PERF_HMR=1 CEDAR_PERF_OUTPUT=/private/tmp/cedar-perf-scheduler.json node scripts/browser/docs-startup-performance.mjs`。交互和 HMR 探针在计时后执行。完整摘要见 `scripts/browser/evidence/docs-scheduler-sub10-2026-10-24.json`。

### Vite 冷编译与模块瀑布复测：CLI 等价流程 v2（2026-10-24）

**10 秒目标仍未达到。** 已修正浏览器脚本漏注册 `user-config` 的问题，真实加载 `.vuepress/client.ts`，启动 CLI 页面／配置监听及 `onWatched`，并在首访可用条件中检查主题菜单。历史 v1 结果不再用于完整站点性能判断。

本轮在每次开测前等待连续 8 秒低负载窗口：CPU 平均占用不超过 25%，标准差不超过 8 个百分点；未满足条件就等待，保留所有等待记录和已完成样本。两种配置交替执行，每次新 Node 进程、独立空 Vite 缓存、新 Chromium 上下文、1440×1000，禁用 HTTP 缓存并屏蔽外部请求。首访等待全部 43 个示例挂载、组件祖先透明度恢复及两帧绘制。没有预热或延迟挂载示例。

| 配置                      | 三次启动＋首访          | 中位数  |
| ------------------------- | ----------------------- | ------- |
| 关闭本轮主题 CSS／JS 合并 | 12.50 / 12.87 / 12.44 s | 12.50 s |
| 开启合并                  | 11.04 / 10.55 / 10.63 s | 10.63 s |

中位数约下降 15%。这个对照隔离主题模块合并的影响：初始化源码读取复用和导出目录复用在两边均启用，并非切回整个旧实现。计时仍从配置加载开始，包含 init、prepare、dev 及监听注册，再加首次导航；不包含测试工具模块导入、目录准备和 Chromium 启动。

期间后台任务将最大示例从 39385 B 改为 39421 B，全部数据均保留。另补一组内容指纹对照：生成页面内容（包含所有示例及直接引用源码的内容地址）SHA-256 完全一致，关闭合并为 13.15 s，开启为 10.77 s，约下降 18.1%。四次正式优化后样本范围为 10.55–11.04 s，不能宣称已达到 10 s。

- 将 46 个已被文档壳引用的主题 Sass 入口合并编译，共享调色板及 mixin。自定义 Sass importer 对每个模块保留原有的配置注入作用域和真实 file URL 依赖，CSS module 仍独立编译；可选主题功能保留原有导入。
- 仅在首次真实请求时打包第三方主题的展示组件，应用内复用结果；VuePress 状态、主题 composable／utility、本地组件源码和 CSS 仍是原生模块，保留共享状态身份及本地 HMR。构建在该次首访计时内，不持久化到磁盘，也不预热。两种配置的资源请求由 1024 降至 918。
- 原文与英文回退页在初始化期间共享已读源码，命中前检查 inode、大小及纳秒级 mtime／ctime，并有容量上限；初始化结束即释放并停止使用这层缓存，HMR 直接读盘。三个解析入口共用一次公开导出目录扫描，避免配置加载时重复读取。
- 40 项文档回归通过；新增 Node 工具单独 TypeScript 检查通过。覆盖初始化复用、恢复 mtime 后的编辑、原子替换、同一 Sass compiler 修改调色板后重新编译、真实依赖 URL、主题 JS 缓存失效及 `?v`／`?raw`／`?url` 行为。
- 浏览器验证：Scheduler 月／周切换、翻页、编辑保存、真实主题菜单亮暗切换及英文路由往返均通过。内容指纹对照中示例 HMR 约 198 ms、直接引用文件约 132 ms；源码地址、复制原文和运行示例同步更新。无首访前源码 JSON 请求、无本地 HTTP 失败、无 Vite 整页依赖重载、无测量中配置变化。外部脚本被屏蔽产生的空栈 Event 仍完整记录，不当作零浏览器错误。
- 剩余耗时仍包括本地组件的冷编译／模块链和约 1.6–1.7 s 的首次挂载主线程长任务。未重跑完整生产构建；主题两项合并只用于 dev，生产保留原流程。

复跑低负载对照：`CEDAR_SERIES_VARIANT=combined CEDAR_SERIES_BUSY_MAX=25 CEDAR_SERIES_STDDEV_MAX=8 CEDAR_SERIES_DIR=/private/tmp/cedar-cold-series node scripts/browser/docs-cold-series.mjs`。因负载等待超时可用相同参数加 `CEDAR_SERIES_RESUME=1` 继续，已完成样本不覆盖。单次性能采样后才执行交互和 HMR 验证。完整指标、内容指纹、等待窗口和错误记录：`scripts/browser/evidence/docs-vite-waterfall-cli-v2-2026-10-24.json`。

### Scheduler 首挂载与剩余冷模块优化（2026-10-24，本轮未证明 10 秒达标）

本轮保留修正后的完整客户端口径：CLI 等价初始化和监听、真实主题菜单、全部 43 个示例挂载、透明度恢复与两帧绘制；每次新进程、空 Vite 缓存、新浏览器上下文，固定 Node 23.9.0。没有预热或延迟挂载。

- 禁用 Ripple 的按钮跳过无效监听，启用实例共享文档释放监听；重新启用同步绑定，最后一个实例卸载时释放共享监听。相关实现已同步 Maple，未放宽同源检查。
- Scheduler 复用日期格式器，locale 变化立即失效；相关交互和 locale 更新回归通过。
- 开发环境在真实请求的转换阶段展开只含副作用导入的样式入口，CSS 仍走原 Vite 编译／HMR。单次转换内复用展开结果，跨转换不保存源码；读取前登记依赖，循环、可执行、命名和 raw 导入保留原流程。
- 第三方组件插件生成的 `components/config.js` 使用绝对 VueUse 路径，绕过了已有预构建。仅将指向同一已安装包的该生成文件导入归一化，其他版本及用户源码不改写。

相同生成页面内容指纹 `dd147804b949f8278a901386b7cfe886945c99c3b6c6954fc0cc8f3c449c82cf` 下，首访请求 **918 → 883**；其中样式 TS 入口 **33 → 0**，原生 VueUse 请求 **2 → 0**。这是工作量减少的证据，不能替代稳定的端到端耗时对照。

正式对照计划按 ABBAAB 顺序，每轮开测前连续 8 秒 CPU 平均占用 ≤25%、标准差 ≤8，并保留所有等待记录；新增运行期 CPU 平均占用 ≤65% 的筛选，超限样本保留并重测同一配置。多次等待 180 秒超时，Defender／文件监控持续占用 CPU；最终仅有一个符合 CPU 门槛的基线样本（20.15 s），优化后两次为 39.91 / 15.50 s，运行期 CPU 78.0% / 88.6%，均不作为稳定对照。CPU 门槛也无法排除文件系统扫描造成的 I/O 阻塞，因此本轮不发布最终时间中位数或加速比例，**不能宣称稳定低于 10 秒**。

一次将主题初始化提前到挂载前的实验发现暗色刷新持久性回归，已撤回，`client.ts` 恢复原先 onMounted 初始化。最终完整客户端验证通过：43 个示例、月／周、翻页、编辑保存、主题切换、暗色刷新保持和英文路由往返；源码及直接引用修改约 110 / 99 ms 更新，内容地址、复制原文、运行示例均同步。样式入口和 CSS 的真实浏览器 HMR 检查通过。42 项文档回归、新工具类型检查、Ripple 及 Scheduler 定向回归通过；本轮不声称全组件生产浏览器矩阵已签收。

所有样本、负载门槛、拒绝原因、源文件指纹、被撤回实验和最终功能证据见 `scripts/browser/evidence/docs-scheduler-mount-2026-10-24.json`。本机源快照仍在 `/private/tmp/cedar-mount-baseline`；源码保持本轮版本时，可使用以下命令继续未完成的低负载对照，已完成样本不会被覆盖：

```sh
CEDAR_SERIES_VARIANT=mount CEDAR_SERIES_RESUME=1 \
CEDAR_SERIES_BASELINE_DIR=/private/tmp/cedar-mount-baseline \
CEDAR_SERIES_BUSY_MAX=25 CEDAR_SERIES_STDDEV_MAX=8 \
CEDAR_SERIES_DIR=/private/tmp/cedar-scheduler-final-scope-series-20261024 \
/opt/homebrew/bin/node scripts/browser/docs-cold-series.mjs
```

## 官网 MCP 部署

官网机器使用 Linux、systemd 和 Nginx。拉取包含部署脚本的 Cedar Vue 代码后，以部署账号在仓库根目录运行：

```sh
bash scripts/mcp/deploy.sh
```

准备项目指定版本的 Node（见 `.nvmrc`）、npm、GitHub CLI、Python 3.8+ 和 `flock`，部署账号需要 sudo 权限。Nginx 的 `cedar.show` HTTPS 虚拟主机应已启用。同步任务以部署账号（通过 sudo 调用时为原账号）的身份访问 GitHub Releases，可使用该账号的持久化 `gh` 登录，或以 root 权限在 `/etc/cedar-mcp-sync.env` 中配置只读 `GH_TOKEN` 并设置权限为 0600。仅用于 Git 拉代码的 SSH 密钥不能用于下载 GitHub API 附件。

脚本将服务安装到 `/opt/cedar-mcp`，使用独立的 systemd 用户监听 `127.0.0.1:4319`。它会立即同步一次，启用开机自启和五分钟同步定时器，随后为 Cedar 的 HTTPS 虚拟主机添加精确匹配的 `/vue/mcp` 路由。Nginx 校验或重载失败时会恢复原配置。脚本验证本机及公网入口的工具列表和版本列表；已有快照时，还会从选定版本读取中英文 Select 示例。首次部署时若 Release 还没有快照，验证输出会显示等待首次发布。

如果同一机器存在多个 Cedar HTTPS 配置，可显式指定 `nginx -T` 列出的活动文件，例如：

```sh
bash scripts/mcp/deploy.sh --nginx-site /etc/nginx/sites-enabled/cedar.show
```

脚本要求目标 server 块专用于 `cedar.show`（可包含 `www.cedar.show`）。如果与 Maple 等其他域名共用一个 server 块，请先为 Cedar 单独配置 HTTPS 虚拟主机。若该块已有 `/vue/mcp` 路由，脚本会保留它并通过公网请求验证。

### 发版与运维

Cedar Vue 的发布工作流从精确的 `@cedar-design/ui-vue@<version>` tag 生成中英文组件文档与 demo，上传 `<version>.json.gz` 到对应的 GitHub Release。定时器下载尚缺的附件，校验通过后移入 `/srv/cedar/mcp-data`。运行中的服务在下次查询时即可使用新版本。更新 MCP 服务代码后，拉取代码并重跑部署脚本即可。若需要补录旧版，由具有 Release 写权限的发布账号执行 `bash scripts/mcp/publish-snapshot.sh 1.7.0`。

```sh
systemctl status cedar-mcp.service cedar-mcp-sync.timer
systemctl list-timers cedar-mcp-sync.timer
journalctl -u cedar-mcp-sync.service -n 50
sudo systemctl start cedar-mcp-sync.service
/opt/cedar-mcp/current/bin/node /opt/cedar-mcp/current/verify-http.mjs https://cedar.show/vue/mcp
```

确认公网探针通过后，按现有流程发布“AI 与工具”的静态文档。开发机测试使用 `npm ci --prefix scripts/mcp` 和 `npm test --prefix scripts/mcp`；要实时读取工作区，可将 stdio 客户端的命令设为 `node`，参数设为 `scripts/mcp/server.mjs` 的绝对路径。
