# @cedar-design/ui-vue

## 1.13.0

### Minor Changes

- [#125](https://github.com/sparknest-team/cedar-design-web/pull/125) [`80a31de`](https://github.com/sparknest-team/cedar-design-web/commit/80a31de74fce36180e717f66255ff231425960cf) Thanks [@sparknest-team](https://github.com/sparknest-team)! - feat(ui): integrate `@sparknest/map-core` Map engine, add 6 built-in locales, align `Themes.firefly` & 16-option `Themes.fromSeed`, and standardize `0`-based `index`, `before*` async guards, `resolveUrl`, and `Upload` `request` contracts

### Patch Changes

- Updated dependencies []:
  - @cedar-design/icons-vue@1.13.0
  - @cedar-design/shared-vue@1.13.0
  - @cedar-design/use-vue@1.13.0

## 1.12.0

### Minor Changes

- [#122](https://github.com/sparknest-team/cedar-design-web/pull/122) [`4329e17`](https://github.com/sparknest-team/cedar-design-web/commit/4329e17015ef5f02bc791ce37a66a15994afb470) Thanks [@sparknest-team](https://github.com/sparknest-team)! - feat(ui): standardize package on `"type": "module"` ESM-first dual format (`es/**/*.js` + `lib/**/*.cjs` + paired `.d.ts`/`.d.cts`) and expand bundler on-demand & platform compatibility docs (Vite, Rsbuild, Rspack, Webpack 5 / Vue CLI 5, Rollup, and clean Webpack 4 / Vue CLI 4 integration)

### Patch Changes

- Updated dependencies []:
  - @cedar-design/icons-vue@1.12.0
  - @cedar-design/shared-vue@1.12.0
  - @cedar-design/use-vue@1.12.0

## 1.11.0

### Minor Changes

- [#119](https://github.com/sparknest-team/cedar-design-web/pull/119) [`1df5505`](https://github.com/sparknest-team/cedar-design-web/commit/1df5505fbf9900b7d7e27f2b994e6496145ac6ef) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-vue` to `^1.18.0`, remove legacy `--c-color-*` pseudo-semantic CSS variable aliases in favor of canonical `--c-sys-color-*` tokens, standardize component & internal CSS variables to zero-abbreviation and property-before-state suffix ordering, emit W3C DTCG `$description` comments in `system.less`, and reorganize documentation sidebar navigation into "Themes and Foundations" and "Utilities and Atomic CSS".

### Patch Changes

- Updated dependencies [[`1df5505`](https://github.com/sparknest-team/cedar-design-web/commit/1df5505fbf9900b7d7e27f2b994e6496145ac6ef)]:
  - @cedar-design/icons-vue@1.11.0
  - @cedar-design/use-vue@1.11.0
  - @cedar-design/shared-vue@1.11.0

## 1.10.2

### Patch Changes

- [#116](https://github.com/sparknest-team/cedar-design-web/pull/116) [`82f48c6`](https://github.com/sparknest-team/cedar-design-web/commit/82f48c68c227c4599208877b216a06f5ee4180f9) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align Steps vertical layout and expand 11-scenario web practice demos with `@sparknest/*-vue` 1.17.1.

- [#118](https://github.com/sparknest-team/cedar-design-web/pull/118) [`1f3ee24`](https://github.com/sparknest-team/cedar-design-web/commit/1f3ee24632a58ec3bbcb4670820d2ad65a6ae7ae) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align temporal picker presentations, canonical component token CSS variables, alignment & token documentation, MCP snapshot tooling, and upgrade `@sparknest/*-vue` to `^1.17.3`.
- Updated dependencies [[`1f3ee24`](https://github.com/sparknest-team/cedar-design-web/commit/1f3ee24632a58ec3bbcb4670820d2ad65a6ae7ae)]:
  - @cedar-design/icons-vue@1.10.2
  - @cedar-design/use-vue@1.10.2
  - @cedar-design/shared-vue@1.10.2

## 1.10.1

### Patch Changes

- [#113](https://github.com/sparknest-team/cedar-design-web/pull/113) [`8432b10`](https://github.com/sparknest-team/cedar-design-web/commit/8432b10d330247031ddaa68f2cf66c6db5c80eef) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Pre-reserve root scrollbar padding before applying overflow hidden to prevent scroll position jumps.
- Updated dependencies []:
  - @cedar-design/icons-vue@1.10.1
  - @cedar-design/shared-vue@1.10.1
  - @cedar-design/use-vue@1.10.1

## 1.10.0

### Minor Changes

- [#108](https://github.com/sparknest-team/cedar-design-web/pull/108) [`154b357`](https://github.com/sparknest-team/cedar-design-web/commit/154b357352bac33bfbf422d290461172debb20c6) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade CSS tokens to W3C DTCG 2025.10 with OKLCH `Themes.fromSeed()`, retire bare RGB channel tokens, and refactor multi-axis components (`Button`, `Alert`, `Tag`, `Badge`, `Message`, `Switch`, `Section`, `Progress`, `ProgressGroup`, `NavMenu`, `InputFeedback`) to explicit prefixed BEM modifiers and orthogonal internal custom property registers.

- [#110](https://github.com/sparknest-team/cedar-design-web/pull/110) [`dcde89f`](https://github.com/sparknest-team/cedar-design-web/commit/dcde89fcf9c2e90cfe28a0e5c3e5c12d57d8b38d) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Enforce strict zero-abbreviation CSS variable naming across all component tokens and internal registers (`-background-color`, `-border-radius`, `-padding-horizontal`/`-padding-vertical`, property-suffix ordering, full-word internal registers) and bump `@sparknest/*` tooling dependencies to `^1.17.0`.

### Patch Changes

- Updated dependencies []:
  - @cedar-design/icons-vue@1.10.0
  - @cedar-design/shared-vue@1.10.0
  - @cedar-design/use-vue@1.10.0

## 1.9.0

### Minor Changes

- [#103](https://github.com/sparknest-team/cedar-design-web/pull/103) [`cc30149`](https://github.com/sparknest-team/cedar-design-web/commit/cc301492368c141d132db4dbeea95a5de37d9efd) Thanks [@sparknest-team](https://github.com/sparknest-team)! - **Breaking Change:** Remove legacy boolean `error` prop and `'error'` validation status across form and field components in favor of semantic `status="danger"`, remove deprecated `FeedbackIcon`, and align component styles.

### Patch Changes

- [#105](https://github.com/sparknest-team/cedar-design-web/pull/105) [`201c890`](https://github.com/sparknest-team/cedar-design-web/commit/201c890f7ec530989d7732b560d87670dce88e2f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix docs homepage quickstart/redirect links, `/vue/` base prefix for markdown links, English sidebar translation, and homepage sidebar visibility.
- Updated dependencies []:
  - @cedar-design/icons-vue@1.9.0
  - @cedar-design/shared-vue@1.9.0
  - @cedar-design/use-vue@1.9.0

## 1.8.0

### Minor Changes

- [#101](https://github.com/sparknest-team/cedar-design-web/pull/101) [`da564ac`](https://github.com/sparknest-team/cedar-design-web/commit/da564ac3e0b3967b50d69d4d03c48c0426120282) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Unify `shape` geometry props, Naive UI-style dual-border-overlay collapsing across `Button` / `ButtonGroup` / `SplitButton` / `InputGroup` / `FieldDecorator` / `VerificationCode` / `Tabs` / `Collapse` / `Transfer` / `Table`, add `variant="outline"` to `Radio` and `Checkbox`, retire legacy brand skin presets, isolate popup draft form status, and upgrade `@sparknest/*-vue` to `^1.16.0`.

- [#101](https://github.com/sparknest-team/cedar-design-web/pull/101) [`da564ac`](https://github.com/sparknest-team/cedar-design-web/commit/da564ac3e0b3967b50d69d4d03c48c0426120282) Thanks [@sparknest-team](https://github.com/sparknest-team)! - **Breaking Change:** 移除 `Segmented`（`c-segmented`）组件及相关类型、样式与自动导入解析项。

  `Segmented` 的单选分段能力已由 `RadioGroup` 的分段变体完全覆盖，同时为 `RadioGroup` 与 `CheckboxGroup` 新增 `block` 属性以支持撑满父容器宽度（分段外观水平排列时各选项等宽分布）。

  ### 迁移指南
  - 将 `<c-segmented v-model="val" :options="options" />` 替换为 `<c-radio-group v-model="val" variant="enclosed" :options="options" />`（如需胶囊圆角外观，使用 `variant="capsule"`）。
  - 如原用法设置了 `block`，直接在 `<c-radio-group variant="enclosed" block ... />` 上保留 `block` 属性即可。
  - 如原用法使用了 `#label="{ data }"` 插槽，可直接沿用 `RadioGroup` 的 `#label="{ data, checked }"` 插槽。
  - 移除按需引入路径 `@cedar-design/ui-vue/segmented` 与 `@cedar-design/ui-vue/segmented/style`，改用 `@cedar-design/ui-vue/radio` 与 `@cedar-design/ui-vue/radio/style`。

### Patch Changes

- [#98](https://github.com/sparknest-team/cedar-design-web/pull/98) [`6627aa8`](https://github.com/sparknest-team/cedar-design-web/commit/6627aa864cd910020889096cdf9b69eeb0a22da1) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-vue` tooling to `1.12.0`:

  - Remove `patches/ui-build-js-target.patch` and `patchedDependencies` now that `jsTarget` and `minifyUmd` are built into `@sparknest/ui-build-vue`.
  - Switch docs search in `DocsShell` to lazy `searchIndexUrl` (`/__docs-search.json`), trimming the docs entry bundle.

- [#100](https://github.com/sparknest-team/cedar-design-web/pull/100) [`6bc3823`](https://github.com/sparknest-team/cedar-design-web/commit/6bc382375ee8265315e767f9b32bcd613d806bc8) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Optimize Cedar Vue documentation site architecture:

  - Upgrade `@sparknest/*-vue` to `^1.13.0` to enable built-in SSG route pre-rendering (`<title>`, `<meta name="description">`, and semantic pre-rendered Markdown HTML per route).
  - Load `component-catalog.json` lazily as a static hashed JSON asset (`?url` + `fetch`) instead of bundling 2.3 MB JSON into JS chunks.
  - Configure Rolldown `codeSplitting` vendor groups (`vendor-vue`, `vendor-docs-shell`, `vendor-highlight`) for better caching and smaller entry chunks.

- Updated dependencies []:
  - @cedar-design/icons-vue@1.8.0
  - @cedar-design/shared-vue@1.8.0
  - @cedar-design/use-vue@1.8.0

## 1.7.5

### Patch Changes

- [#96](https://github.com/sparknest-team/cedar-design-web/pull/96) [`161198b`](https://github.com/sparknest-team/cedar-design-web/commit/161198b07dbd2bfd7faa33eac508fc65476cdc7c) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Migrate Cedar Vue documentation site off VuePress to native Vite powered by `@sparknest/ui-doc-preview-vue@1.11.0`.
- Updated dependencies []:
  - @cedar-design/icons-vue@1.7.5
  - @cedar-design/shared-vue@1.7.5
  - @cedar-design/use-vue@1.7.5

## 1.7.4

### Patch Changes

- [#89](https://github.com/sparknest-team/cedar-design-web/pull/89) [`896bdfb`](https://github.com/sparknest-team/cedar-design-web/commit/896bdfb85d5338efd523a2340a307cb33551fa89) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 新增文档站部署脚本，支持通过本地环境变量文件配置 SSH 部署和 rsync 预演。

- [#88](https://github.com/sparknest-team/cedar-design-web/pull/88) [`aa9b7ae`](https://github.com/sparknest-team/cedar-design-web/commit/aa9b7ae81a7732f36ba3edf3bb9bba2dc4b29602) Thanks [@sparknest-team](https://github.com/sparknest-team)! - The root `pnpm build:doc` command always builds the documentation site with the `/vue/` deployment prefix.

- [#92](https://github.com/sparknest-team/cedar-design-web/pull/92) [`170cc86`](https://github.com/sparknest-team/cedar-design-web/commit/170cc86e6d0ff8c75df6b9fea32bcce30535c173) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 macOS 自带的 openrsync 不支持 `-s` 导致文档站部署失败的问题。

- [#93](https://github.com/sparknest-team/cedar-design-web/pull/93) [`02a38b9`](https://github.com/sparknest-team/cedar-design-web/commit/02a38b95ba551f522f3ba944ad3bc8d8fa37ce24) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Remove the SelectValue type export. Use SelectProps['modelValue'] for the selection value type.
- Updated dependencies []:
  - @cedar-design/icons-vue@1.7.4
  - @cedar-design/shared-vue@1.7.4
  - @cedar-design/use-vue@1.7.4

## 1.7.3

### Patch Changes

- [#83](https://github.com/sparknest-team/cedar-design-web/pull/83) [`5e3c6d1`](https://github.com/sparknest-team/cedar-design-web/commit/5e3c6d12a721eaede512a172a39938f38019994b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Show both selected times on the date range footer button in part mode. In endpoint mode, show the active time on the footer button and only the dates in the endpoint headings. When viewing time wheels, the return button shows the corresponding dates.

- [#82](https://github.com/sparknest-team/cedar-design-web/pull/82) [`b3ccbd6`](https://github.com/sparknest-team/cedar-design-web/commit/b3ccbd65d689373daa476f2e62409724893fc8d5) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 为每个 Cedar Vue 发布版本生成中英文组件文档与 Vue 示例快照，支持通过官网 MCP 按版本查询。 业务场景可按工作流检索，并返回官方实践、入口示例及其依赖。
- Updated dependencies []:
  - @cedar-design/icons-vue@1.7.3
  - @cedar-design/shared-vue@1.7.3
  - @cedar-design/use-vue@1.7.3

## 1.7.2

### Patch Changes

- [#79](https://github.com/sparknest-team/cedar-design-web/pull/79) [`b753f8f`](https://github.com/sparknest-team/cedar-design-web/commit/b753f8f80bac9557f63f9da11f5bedeee72f9946) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Use the grouped calendar and time views for date ranges when grouping is omitted. The shared footer switches between the calendars and time columns. Time columns use overlay scrollbars to keep their width stable on hover.

  DateRange and TimeRange share the time columns, overlay scrollbars and endpoint headings. Each heading displays its selected time in the configured format. Select an endpoint by its heading or a time option. Only the active heading is highlighted. Remove the obsolete four-cell range footer and its view-tab styles.

  In endpoint mode, DateRange and TimeRange use an underlined two-button switch with the value under each label. The single wheel panel displays the columns directly below the switch.

  In two-calendar mode, Now orders a reversed editable range using the configured exchange-time policy before confirmation.

  Show the localized Select time or Select date label beside the view switch icon.

- [#81](https://github.com/sparknest-team/cedar-design-web/pull/81) [`37888ad`](https://github.com/sparknest-team/cedar-design-web/commit/37888ad524f8e1efbdede3c047dbddaf0d95cd88) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Use the primary tonal button for switching between date and time selection.
- Updated dependencies []:
  - @cedar-design/icons-vue@1.7.2
  - @cedar-design/shared-vue@1.7.2
  - @cedar-design/use-vue@1.7.2

## 1.7.1

### Patch Changes

- [#75](https://github.com/sparknest-team/cedar-design-web/pull/75) [`eadb9f2`](https://github.com/sparknest-team/cedar-design-web/commit/eadb9f2de5a38672002c0c2d7a2844d98fa55557) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Use the grouped calendar and time views for date ranges when grouping is omitted. The shared footer switches between the calendars and time columns. Time columns use overlay scrollbars to keep their width stable on hover.

  DateRange and TimeRange share the time columns, overlay scrollbars and endpoint headings. Each heading displays its selected time in the configured format. Select an endpoint by its heading or a time option. Only the active heading is highlighted. Remove the obsolete four-cell range footer and its view-tab styles.

  In endpoint mode, DateRange and TimeRange use an underlined two-button switch with the value under each label. The single wheel panel displays the columns directly below the switch.

  In two-calendar mode, Now orders a reversed editable range using the configured exchange-time policy before confirmation.

- Updated dependencies []:
  - @cedar-design/icons-vue@1.7.1
  - @cedar-design/shared-vue@1.7.1
  - @cedar-design/use-vue@1.7.1

## 1.7.0

### Minor Changes

- [#72](https://github.com/sparknest-team/cedar-design-web/pull/72) [`6bd0b8e`](https://github.com/sparknest-team/cedar-design-web/commit/6bd0b8ed322f1e0785cab64b77039dcd040d10ca) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align Button, Alert and Message appearances across five variants. Message supports independent loading and overlay controls. This 1.x release removes three previously supported Message values. Migrate variant `solid` to `default`, variant `neutral` to `text`, and status `loading` to the boolean `loading` option. Omitting the Message variant now selects the filled appearance. Notification also supports the five appearances and the default notification type.

### Patch Changes

- Updated dependencies []:
  - @cedar-design/icons-vue@1.7.0
  - @cedar-design/shared-vue@1.7.0
  - @cedar-design/use-vue@1.7.0

## 1.6.0

### Minor Changes

- [#70](https://github.com/sparknest-team/cedar-design-web/pull/70) [`152e6cc`](https://github.com/sparknest-team/cedar-design-web/commit/152e6cc2745f627fb6653f9ac80c06613722f995) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Remove the trigger/server subpath and its runtime HTML parser. Trigger, Tooltip, Popover, Menu and Popconfirm support an explicit reference slot for nested or multi-root reference content during server rendering and hydration.

  Pass authored attributes to the anchor and native field attributes directly to single-input components. FormItem accepts for directly. The UI, icons, shared and use packages compile optional chaining and nullish coalescing to ES2019. Icon subpaths also resolve with Webpack 4. The UI CommonJS entry can load on Node 16.

  DateRange and TimeRange accept separate start and end placeholders and remove the per-input attribute bag. FormItem removes `label-attrs`; use `for` for label association and the label slot for custom content.

### Patch Changes

- Updated dependencies [[`152e6cc`](https://github.com/sparknest-team/cedar-design-web/commit/152e6cc2745f627fb6653f9ac80c06613722f995)]:
  - @cedar-design/icons-vue@1.6.0
  - @cedar-design/shared-vue@1.6.0
  - @cedar-design/use-vue@1.6.0

## 1.5.0

### Minor Changes

- [`e9f9578`](https://github.com/sparknest-team/cedar-design-web/commit/e9f9578face6e8ff58223213429b4d155b39b005) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Add endpoint and part grouping for range editors and update date, quarter, and time range panels. DateRange now accepts picker options such as shortcuts and pickerValue directly. Migrate values previously passed in dateRangePickerProps to field props.

### Patch Changes

- Updated dependencies []:
  - @cedar-design/icons-vue@1.5.0
  - @cedar-design/shared-vue@1.5.0
  - @cedar-design/use-vue@1.5.0

## 1.4.12

### Patch Changes

- [#63](https://github.com/sparknest-team/cedar-design-web/pull/63) [`159af73`](https://github.com/sparknest-team/cedar-design-web/commit/159af73a21700c09ddfaa267f1e3fe699d85ca38) Thanks [@sparknest-team](https://github.com/sparknest-team)! - docs: 同步 slider 与 config-provider 的行为说明段落位置，修复 public-docs-check 文档漂移
- Updated dependencies [[`66ebf96`](https://github.com/sparknest-team/cedar-design-web/commit/66ebf96d89dacd2364c61102ce655f9b63ffc8b7)]:
  - @cedar-design/shared-vue@1.4.12
  - @cedar-design/use-vue@1.4.12
  - @cedar-design/icons-vue@1.4.12

## 1.4.11

### Patch Changes

- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.11
  - @cedar-design/shared-vue@1.4.11
  - @cedar-design/use-vue@1.4.11

## 1.4.10

### Patch Changes

- [#50](https://github.com/sparknest-team/cedar-design-web/pull/50) [`79ecfd6`](https://github.com/sparknest-team/cedar-design-web/commit/79ecfd6793162a76ce0880e9c8562f55b515b65f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复键盘焦点不可见的问题：组件此前统一 `outline: none` 且缺少替代视觉，键盘用户在表单与按钮上无法判断焦点位置（不满足 WCAG 2.4.7）。

  现在按标准区分两种交互：鼠标点击不显示焦点指示，键盘操作显示。实现分两类——

  - `Button`、`Tabs`：使用已有状态遮罩层（`hover-overlay` 的 0.12 focusing 透明度 / tabs 的 12% 主色 state layer），不占布局、带过渡。
  - 其余组件：使用 2px 内缩焦点环（`outline-offset: -2px`），画在元素内部，不溢出、不撑开布局。

  同时修正 `Switch` 上的 `:focus { outline: none }`，它此前会吃掉键盘焦点样式。

- [#50](https://github.com/sparknest-team/cedar-design-web/pull/50) [`79ecfd6`](https://github.com/sparknest-team/cedar-design-web/commit/79ecfd6793162a76ce0880e9c8562f55b515b65f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 表单控件统一 `xs | sm | md | lg | xl` 五档尺寸：`Input`、`Select` 透传 `mergedSize`，`FieldPresentation` 的展示态文本按同档位对齐高度与字号，避免「展示态 → 编辑态」切换时控件高度跳动。

- [#50](https://github.com/sparknest-team/cedar-design-web/pull/50) [`79ecfd6`](https://github.com/sparknest-team/cedar-design-web/commit/79ecfd6793162a76ce0880e9c8562f55b515b65f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Form 新增 `item-divider` 属性：开启后在相邻表单项之间渲染分隔线。分隔线使用相邻兄弟选择器实现，首尾项不加线；间距随 `size` 档位缩放（xs/sm/md/lg/xl 对应 space-2/3/4/5/6）。动态增删表单项时自动重算。
- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.10
  - @cedar-design/shared-vue@1.4.10
  - @cedar-design/use-vue@1.4.10

## 1.4.9

### Patch Changes

- [#48](https://github.com/sparknest-team/cedar-design-web/pull/48) [`21c6c49`](https://github.com/sparknest-team/cedar-design-web/commit/21c6c492d2c4beac1b361a219edd3c795009db64) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 Anchor 依赖 compute-scroll-into-view v4 与 scroll-into-view-if-needed（需 v3）的主版本冲突，导致下游构建报 "./middleware" is not exported。回退为 v3 的 boundary 选项写法。
- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.9
  - @cedar-design/shared-vue@1.4.9
  - @cedar-design/use-vue@1.4.9

## 1.4.8

### Patch Changes

- [#46](https://github.com/sparknest-team/cedar-design-web/pull/46) [`1cb4034`](https://github.com/sparknest-team/cedar-design-web/commit/1cb40342f1921d6bd8900f94175a75dfe78b4ce1) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 jsdom 31 升级后失效的单元测试：未挂载元素的尺寸测量改用 `attachTo`、指针事件改用真 `PointerEvent` 并共用显式 `pointerId`、CSS 序列化断言语义化，并补齐 `@cedar-design/ui-vue` 子路径别名使 scheduler/core 等 demo 可被收集。
- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.8
  - @cedar-design/shared-vue@1.4.8
  - @cedar-design/use-vue@1.4.8

## 1.4.7

### Patch Changes

- [#43](https://github.com/sparknest-team/cedar-design-web/pull/43) [`21c67ea`](https://github.com/sparknest-team/cedar-design-web/commit/21c67eab0e29ea11b22aece23269101242718d95) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 Table 的选择、展开或拖拽列随右侧固定列自动冻结时，表格左边缘多显示一道阴影的问题。
- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.7
  - @cedar-design/shared-vue@1.4.7
  - @cedar-design/use-vue@1.4.7

## 1.4.6

### Patch Changes

- [#37](https://github.com/sparknest-team/cedar-design-web/pull/37) [`d14560b`](https://github.com/sparknest-team/cedar-design-web/commit/d14560b3999b220424403b64414333232c333661) Thanks [@sparknest-team](https://github.com/sparknest-team)! - PC 端弹层移除触摸监听，改用 overscroll-behavior 拦截边界链式滚动：modal-focus 不再在 document 上注册 touchstart/touchmove，dialog/drawer 的可滚动容器补 overscroll-behavior: contain。

- [#40](https://github.com/sparknest-team/cedar-design-web/pull/40) [`827c050`](https://github.com/sparknest-team/cedar-design-web/commit/827c050336e6fa18a51b3c7a153f719908952902) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Section 标题默认使用 h4，调整正文间距、状态底色和整段色条圆角。Card 的长标题示例支持悬停或键盘聚焦查看全文。

- [#34](https://github.com/sparknest-team/cedar-design-web/pull/34) [`3bd00a7`](https://github.com/sparknest-team/cedar-design-web/commit/3bd00a7070694e29e90e031e35132f88210169fa) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 同步 Maple 的共享基础模块（trigger 定位、弹层栈、焦点管理、滚动锁、树/级联数据、输入合成等），消除 design-ui 共享基础漂移检查失败。

- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.6
  - @cedar-design/shared-vue@1.4.6
  - @cedar-design/use-vue@1.4.6

## 1.4.5

### Patch Changes

- [#27](https://github.com/sparknest-team/cedar-design-web/pull/27) [`9120382`](https://github.com/sparknest-team/cedar-design-web/commit/912038251152f8585603b2f15a52d559eef6de5a) Thanks [@sparknest-team](https://github.com/sparknest-team)! - section: `show-marker` 改为显式默认 `false`，去掉按表单上下文推断

  `Section` 原来在未传 `show-marker` 时，会根据祖先是否存在 `Form` 自行决定是否显示标题色条
  （`props.showMarker ?? !!form`），使同一份调用代码在表单内外视觉不同。现改为
  `default: false`，需要色条时显式传入。`form` 上下文仍用于 `--form` 类名与 inline 布局。

- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.5
  - @cedar-design/shared-vue@1.4.5
  - @cedar-design/use-vue@1.4.5

## 1.4.4

### Patch Changes

- [#24](https://github.com/sparknest-team/cedar-design-web/pull/24) [`5e7c655`](https://github.com/sparknest-team/cedar-design-web/commit/5e7c655526feb53ac6cf0531ed977935e39b4405) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Section 标题默认使用 h4，调整正文间距、状态底色和整段色条圆角。Card 的长标题示例支持悬停或键盘聚焦查看全文。

- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.4
  - @cedar-design/shared-vue@1.4.4
  - @cedar-design/use-vue@1.4.4

## 1.4.3

### Patch Changes

- [#19](https://github.com/sparknest-team/cedar-design-web/pull/19) [`7c39ab7`](https://github.com/sparknest-team/cedar-design-web/commit/7c39ab7c78e54506a9b088a57bd26fd5dbb7abac) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 验证 npm Trusted Publishing（OIDC）配置：通过 GitHub Actions 真实发布一次以完成 trusted publisher 绑定验证，无功能性变更。
  （注意：该仓库 .changeset/config.json 的 fixed 分组会把全部 8 个 @cedar-design/* 包一起抬到同一 patch 版本，这是预期行为。）
- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.3
  - @cedar-design/shared-vue@1.4.3
  - @cedar-design/use-vue@1.4.3

## 1.4.2

### Patch Changes

- chore(release): 全仓版本号统一（fixed 组），未变更包同步升版

- Updated dependencies []:
  - @cedar-design/icons-vue@1.4.2
  - @cedar-design/shared-vue@1.4.2
  - @cedar-design/use-vue@1.4.2

## 1.4.1

### Patch Changes

- [#12](https://github.com/sparknest-team/cedar-design-web/pull/12) [`c631d6b`](https://github.com/sparknest-team/cedar-design-web/commit/c631d6be8846674e0bf220358b6c436945ad65cb) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 重生成 token 参考表，并按 demo 控制项策略规范化 3 个示例。

  - `docs/guide/design-token-reference.md` 由 `renderCatalog` 编译生成，此前落后于当前 token 声明；
    design-ui 的 `check:token-reference` 会断言生成物与声明一致。
  - `field-decorator/control-sizes.en-US`、`theme-provider/local-theme`（中英）的 Select
    作为配置项必须包在 `form-item` 内，此前未规范化。

## 1.4.0

### Minor Changes

- [`3fdee8b`](https://github.com/sparknest-team/cedar-design-web/commit/3fdee8b656ca0f6ba0feadb722b56f4de82d4ac0) - 构建工具链统一到 Node 26 / pnpm 10，与 Maple、design-ui 保持同一套运行时：

  - `engines.node` 下限 20 → `>=26.13.1`，`.nvmrc` / `.node-version` / `.npmrc use-node-version` / Volta 全部固定 26.13.1
  - pnpm `9.6.0` → `10.23.0`：pnpm 10 不再读 `package.json` 的 `pnpm` 字段，`pnpm.overrides` 与 `patchedDependencies` 全部迁到 `pnpm-workspace.yaml`；否则 `@sparknest/*` 的 `link:` 覆盖会静默失效、VuePress 补丁不再应用
  - 新增 `onlyBuiltDependencies`（`@parcel/watcher` / `core-js` / `esbuild` / `loca-boot-*`）：pnpm 10 默认拦截依赖的安装脚本，需显式放行
  - `pnpm-lock.yaml` 按 pnpm 10 重新归一化：`overrides` 段补齐工作区级覆盖、`patchedDependencies` 哈希改为 sha256；解析结果与版本号不变

## 1.3.0

### Minor Changes

- [#8](https://github.com/loca-spirit/cedar-design-web/pull/8) [`059ce60`](https://github.com/loca-spirit/cedar-design-web/commit/059ce60c8f5aafb2f913a5ffd246ef114c6e9d69) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Add opt-in TableCore JS, types and styles for native flat-data rendering, adaptive widths and frozen columns. Provide separate headless filter/sort state and explicit client processing entries. Extract shared rendering and private capability modules while preserving the complete Table API, default behavior and desktop interactions.

- [#8](https://github.com/loca-spirit/cedar-design-web/pull/8) [`059ce60`](https://github.com/loca-spirit/cedar-design-web/commit/059ce60c8f5aafb2f913a5ffd246ef114c6e9d69) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Support logical start and end alignment through the Table pagination configuration.

  Table now renders its pagination bar below the rows. Replace the former `page-position` option with `pagination.align` when selecting the start or end edge.

### Patch Changes

- [#8](https://github.com/loca-spirit/cedar-design-web/pull/8) [`059ce60`](https://github.com/loca-spirit/cedar-design-web/commit/059ce60c8f5aafb2f913a5ffd246ef114c6e9d69) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Extract Table column-width allocation and frozen-column offsets into dependency-free layout modules while preserving the existing Table API and behavior. Add compatibility and production-consumer bundle baselines for the refactor.

- [#8](https://github.com/loca-spirit/cedar-design-web/pull/8) [`059ce60`](https://github.com/loca-spirit/cedar-design-web/commit/059ce60c8f5aafb2f913a5ffd246ef114c6e9d69) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Extract Table summary data, span/render orchestration and virtual row planning/list adaptation into private feature modules. Preserve the public API, default pipeline, slots, events, refs and lazy detail evaluation, and add published-format compatibility and bundle regressions.

- [#8](https://github.com/loca-spirit/cedar-design-web/pull/8) [`059ce60`](https://github.com/loca-spirit/cedar-design-web/commit/059ce60c8f5aafb2f913a5ffd246ef114c6e9d69) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Fix native form label targeting and nested field feedback, Cascader keyboard and search ownership, popup reference motion tracking, and inherited reading direction. Align Checkbox and Radio theme tokens and refresh their documentation.

- [#8](https://github.com/loca-spirit/cedar-design-web/pull/8) [`059ce60`](https://github.com/loca-spirit/cedar-design-web/commit/059ce60c8f5aafb2f913a5ffd246ef114c6e9d69) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Remove the FilterForm padding, border, corner radius and background tokens. FilterForm has zero outer margin and padding and no border across themes. Wrap it in Card for a bordered panel.

- Updated dependencies [[`059ce60`](https://github.com/loca-spirit/cedar-design-web/commit/059ce60c8f5aafb2f913a5ffd246ef114c6e9d69)]:
  - @cedar-design/use-vue@1.2.2

## 1.2.0

### Minor Changes

- [#6](https://github.com/sparknest-team/cedar-design-web/pull/6) [`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.

- [#1](https://github.com/sparknest-team/cedar-design-web/pull/1) [`38eb17b`](https://github.com/sparknest-team/cedar-design-web/commit/38eb17b7aeb14ce04638b3e51c8286d7dab5787d) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Replace CFormSection and Form.Section with CSection. Import Section and its types from the Section entry and rename c-form-section CSS overrides to c-section. Inside Form, Section retains the previous field layout and appearance.

- [`c3b76e0`](https://github.com/sparknest-team/cedar-design-web/commit/c3b76e0d3578aecf4b446e527400d2ce12a78618) - Develop with Vue 3.5.45 while supporting consumers on Vue 3.2.47 and later Vue 3 releases. Preserve compatible component IDs and public declarations, and gate releases on packed runtime and type compatibility checks.

  The peer minimum is explicitly Vue 3.2.47. Consumers on Vue 3.2.0–3.2.46 must update to 3.2.47 or later in the Vue 3 line. No release is performed by this change.

### Patch Changes

- [#6](https://github.com/sparknest-team/cedar-design-web/pull/6) [`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Keep a standard Textarea without a suffix within the field's width.

- [#6](https://github.com/sparknest-team/cedar-design-web/pull/6) [`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix keyboard listener types in Trigger while preserving Escape handling and listener cleanup across document windows.

- Updated dependencies [[`6620155`](https://github.com/sparknest-team/cedar-design-web/commit/6620155abe7d3bb91703996e62a3fe8eeb518b14)]:
  - @cedar-design/icons-vue@1.2.0
  - @cedar-design/shared-vue@1.2.0
  - @cedar-design/use-vue@1.2.0

- [#5](https://github.com/sparknest-team/cedar-design-web/pull/5) [`60c9c1a`](https://github.com/sparknest-team/cedar-design-web/commit/60c9c1a504108fde2acfde47e84554770e57835b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix native form label targeting and nested field feedback, Cascader keyboard and search ownership, popup reference motion tracking, and inherited reading direction. Align Checkbox and Radio theme tokens and refresh their documentation.

- [#1](https://github.com/sparknest-team/cedar-design-web/pull/1) [`38eb17b`](https://github.com/sparknest-team/cedar-design-web/commit/38eb17b7aeb14ce04638b3e51c8286d7dab5787d) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Close an open menu branch when another menu is opened from the keyboard.

- [#1](https://github.com/sparknest-team/cedar-design-web/pull/1) [`38eb17b`](https://github.com/sparknest-team/cedar-design-web/commit/38eb17b7aeb14ce04638b3e51c8286d7dab5787d) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Remove patch-package from the published component library's runtime dependencies. Documentation-only dependency patches are managed by pnpm during development installation.

- Updated dependencies [[`60c9c1a`](https://github.com/sparknest-team/cedar-design-web/commit/60c9c1a504108fde2acfde47e84554770e57835b), [`c3b76e0`](https://github.com/sparknest-team/cedar-design-web/commit/c3b76e0d3578aecf4b446e527400d2ce12a78618)]:
  - @cedar-design/use-vue@1.2.0
  - @cedar-design/icons-vue@1.2.0
    permalink: /changelog/

---

[//]: # 'template'
[//]: # '## 1.1.2'
[//]: # '#### Feature'
[//]: # '#### Fix'
[//]: # '#### Style'
[//]: # '#### Breaking Change'
[//]: # '#### Remove'

## Unreleased

#### Breaking Change

- **List / InfiniteScroll** 与移动端 (`maple-design-mobile`) 完成分层：
  - `List` 收口为纯展示组件，移除 `bottomOffset`、`reach-bottom` 与 `scroll-loading`
  - `size` 仅保留 `sm | md | lg`
  - 无限加载改用独立 `InfiniteScroll`，以 `v-model:status` 管理 `idle | loading | error | finished`
- **Steps** 与移动端 (`maple-design-mobile`) 完成 API 对齐：
  - 事件改为 listener prop：`onChange` / `onUpdate:current`（模板 `@change` / `v-model:current` 仍可用）
  - 抽出 `props.ts`，补齐 `StepsProps` / `StepProps` / `StepStatus` / `StepsType` 等类型导出
- **Alert** 与移动端 (`maple-design-mobile`) 完成 API 对齐：
  - `type="error"` → `type="danger"`（与 `Status` 枚举统一）
  - `type="normal"` → `type="default"`
  - `closeable` → `closable`（拼写修正）
  - `#close-element` slot → `#close-icon` slot

#### Feature

- 新增 **InfiniteScroll**：支持 `bottomOffset`、`immediate`、`disabled`、`target`、`load` / `retry`、`check()` / `retry()` 与同步防重。
- **Steps** 修 `vertical` demo（`direction="vertical"`）、`changeable` demo（`setCurrent` 参数遮蔽）
- **Alert** 新增 `variant`（`standard` / `tonal` / `outlined`）、`color`、`elevation` 属性；新增 `default` 类型；新增 `after-close` 事件。
- **Alert** 样式重构为完全 CSS 变量驱动（`style/token.less`），覆盖 5 类型 × 3 变体颜色矩阵。

## 1.2.82

#### Feature

**Tabs 组件**

- `Tabs`组件样式优化

**Upload 组件**

- `Upload`组件样式优化

## 1.2.76

#### Feature

**FilterForm 组件**

- `FilterForm`组件Input类型输入框防抖优化、多选框动画优化。

**Dialog 组件**

- `Dialog`组件空内容样式优化

## 1.2.75

#### Feature

**Table 组件**

- 新增`Table`组件分页条底部吸底支持数字传入。
- 优化`InputNumber`、`Button`组件的边框，`Card`、`Tabs`组件的圆角。

#### Bug Fix

**Upload 组件**

- 修复`Upload`组件超出限制后，上传按钮仍显示的问题。

## 1.2.74

#### Feature

**Button 组件**

- 修改`Button`组件默认按钮的颜色为白色。

**SassPage 组件**

- 新增`SassPage`组件。

## 1.2.72

#### Feature

**Class UI 库**

- `border-radius` 补充demo。

#### Fix

**People 组件**

- 修复`People`组件fetch组件引用类型问题。

## 1.2.71

#### Fix

**Drawer 组件**

- 修复`drawer`组件背景滚动锁定失效问题。

**Table 组件**

- 修复`table`组件在滚动状态时，border阴影显示异常的问题。

**Class UI 库**

- 调整 `.text-number-1-bold`、`.text-number-2-bold`、`.text-number-3-bold`、`.text-number-4-bold` 的 `line-height`为`24px`、`29px`、`38px`、`48px`。

## 1.2.70

#### Feature

**Typography 组件**

- 新增 `line-height` 变量， 新增 `line-height-default` 变量默认行高、新增 `line-height-1` 变量一倍行高。同时调整 `text-number-4-bold`、`text-number-3-bold`、`text-number-2-bold`、`text-number-1-bold` 行高为 `line-height-1`。
- 调整 `saas-header-nav`的`left-prefix`插槽的布局。
- 修复 `table` 在通过 `title` 函数自定义表头搜索时，无法搜索到 `title` 的问题。

## 1.2.67

#### Feature

**MapSelect 组件**

- 新增 `popupContainer` 属性，支持自定义弹窗容器。

#### Fix

**Map 组件**

- 修复 `geocoderHandler` 在 `google` 地图中无法正常使用的问题。
- 修复 `google` 地图根据ID获取地址详情失败的问题。

## 1.2.65

#### Feature

**样式**

- 新增 完善数字类型的字体样式，增加regular字体。

#### Fix

**Table 组件**

- 修改 TableColumn `v-if`无效的问题。
- 修改 Dropdown 按钮的样式问题。
- 调整 Button 次要按钮的禁用样式的清晰度。

**Collapse 组件**

- 修复 Collapse 组件 `key` 无法传入的问题。

## 1.2.64

#### Feature

**主题**

- 新增 全面适配所有组件的暗黑模式。
- 修改 将`成功色`映射关系统一调整为 green。green的色板调整为冷色调。

**Table 组件**

- 优化 针对 Table 组件自定义表头弹窗，进行文字溢出优化。当表头内容较长时，会出现tooltip进行提示。

#### Fix

**Map 组件**

- 修改 地图组件初始化无法打开弹窗的问题。

## 1.2.61

#### Feature

**Card 组件**

- 新增 `title-ellipsis` 属性，实现标题文本溢出时自动省略。
- 新增 `title-tooltip` 属性，实现标题文本溢出时，鼠标悬停时是否显示完整标题内容的提示。
- 新增 `description-ellipsis` 属性，实现描述文本溢出时自动省略。
- 新增 `description-tooltip` 实现描述文本溢出时，鼠标悬停时是否显示完整描述内容的提示。

**Dialog 组件**

- 新增 `size` 属性，支持自定义弹窗尺寸 (small, medium, large)，提供更多布局选择。
- 新增最大高度限制，当弹窗内容高度超过视窗高度时，弹窗内容区域可滚动。

**Drawer 组件**

- 新增 `size` 属性，支持自定义弹窗尺寸 (small, medium, large)，提供更多布局选择。

**Tree 组件**

- 优化 `block-node` 样式，提升节点展示的视觉效果和用户体验。

**Breadcrumb 面包屑组件**

- 新增固定（sticky）功能，启用后背景色由透明自动切换为白色，确保导航栏在滚动时保持清晰可见。

**Class UI 库**

- 新增样式库示例（Demo），帮助开发者更直观地了解和使用各类样式。

**指令**

- 新增 `v-loading` 指令，方便在组件中集成加载状态显示。
- 新增 `v-tooltip` 指令，简化悬浮提示信息的添加与管理。

#### Fix

**MapSelect 组件**

- 修复初始化时 `modelValue` 仅包含经纬度导致回显失败的问题。
- 修复 `v-model` 绑定值为 `undefined` 时，偶尔不触发更新的问题。

**Breadcrumb 组件**

- 修复面包屑在特定情况下文本换行的问题。

#### Breaking Change

**CardHeader 组件**

- 插槽和属性 `subtitle` 重命名为 `description`。

---

## 1.2.54

#### Feature

- 新增 `Spacing` --- 增加 1~64 所有尺寸的边距。

---

## 1.2.50

#### Feature

- **Empty 组件**
  - 新增默认图标尺寸属性。
  - 修复图标尺寸不可调整的问题。
  - 调整默认 SVG 样式以移除边框。

---

## 1.2.47

#### Feature

**Card 组件**

- 新增 `bodyPadding` 属性，增加标准化适配。
- 新增 `header` 和 `actions` 属性。
- 新增 `loading` 属性。
- `header` 新增 `subtitle` 属性。

**Tabs 组件**

- 新增 `bodyPadding` 属性。

**Dialog 组件**

- 新增 `bodyPadding` 属性。
- 修复组件弹出后页面出现双层滚动条的问题。

**Descriptions 组件**

- 自动减少底部边距。

---

## 1.2.41

#### Feature

**FilterForm 组件**

- 表单的默认背景色设置为白色。

**Table 组件**

- 优化表格自带分页条底部多余间距问题。

**Card 组件**

- 自动减少未包含头部或顶部分割线情况下的间距。

**Descriptions 组件**

- 优化不同尺寸下的间距问题。

**Breadcrumb 面包屑组件**

- 优化默认样式。

**样式库**

- 新增工具类样式，包括边距设置等。

#### Fix

**FilterForm 组件**

- 修复记忆选项导致表单底部间距异常的问题。

**Search 组件**

- 修复搜索组件重置后无法重置搜索类型的问题。

---

## 1.2.3

#### Breaking Change

**Search 和 FilterForm 组件**

- `model` 属性需通过 `v-model:model` 设置，才能同步 `model` 属性。

**FilterForm 组件**

- 重构，需参考 `demo` 和 `API` 进行调整。

---

## 1.1.3

#### Breaking Change

**Map 和 MapSelect 组件**

- 事件 `init` 参数由 `{value: object, fixedValue: object}` 调整为 `scopeValue`，其中 `scopeValue` 为全量数据。
- 属性 `value` 调整为 `modelValue`，支持 `v-model` 双向绑定且类型不丢失。
- 移除属性 `style`，调整为 `mapStyle`。
- 事件 `init` 和 `change` 的参数限制在 `scopeValue` 范围内。

#### Feature

- 新增 `valueKeyAlias` 和 `valueKeyScope` 属性。
- 新增 `enableGisSearch` 属性。
