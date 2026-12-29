---
permalink: /guide/style/utilities/
---

# Utilities 工具类总览

Cedar 与 Maple 遵循统一的工具类设计规范：**所有类名均带库前缀**（Cedar 为 `c-`，Maple 为 `mp-`），分别消费 `--c-*` 与 `--mp-*` CSS 变量，避免与其他样式库冲突，不提供无前缀别名。

按项目是否接入原子化引擎，分两层使用：

| 层级                         | 包 / 样式入口                                                                           | 包含内容                                                                                                                                                              | 适用场景                                                                    |
| ---------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **内置语义工具类**           | `@cedar-design/ui-vue/style`（使用 `CedarResolver` 按需加载任意组件样式时也会自动带入） | 语义文字前景（`c-content-*`）、容器表面（`c-surface-*`）、中性填充（`c-fill-*`）、语义描边（`c-border-*`）、排版字阶、海拔阴影（`c-elevation--*`）及 `--c-*` 主题变量 | 不接 UnoCSS / Tailwind 时直接使用，也可与原子化引擎配合使用                 |
| **UnoCSS / Tailwind Preset** | `@cedar-design/preset-unocss-vue` 或 `@cedar-design/preset-tailwindcss-vue`             | 完整布局（`c-flex` / `c-grid`）、数值间距与尺寸（`c-p-16`、`1 = 1px`）、圆角、字号与响应式断点                                                                        | 需要完整原子化布局体系的项目（详见 [原子化 CSS](/guide/style/atomic-css/)） |

色阶变量（`--c-red-1…10` 等）见 [色板 Palette](/guide/style/palette/)，不进入默认工具包；间距、尺寸与溢出省略由 UnoCSS / Tailwind Preset 在构建期按需生成。

## 圆角与组件几何职责边界

- **布局容器与自定义节点**：使用原子圆角工具类或 System 圆角变量（`--c-sys-radius-sm / md / lg / pill`）。
- **交互组件默认圆角**：由主题与组件公开圆角变量（如 `--c-button-border-radius`、`--c-tag-border-radius`、`--c-search-field-border-radius`）统一驱动，详见 [主题定制](/themes/) 与 [Design Token 分层](/guide/design-tokens/)。
- **单实例几何形态**：优先使用组件的 `shape` 属性（`'default' | 'rounded' | 'pill' | 'circle'`）做双向几何覆写，不要用外层圆角工具类硬改组件内部结构；`variant` 属性仅负责填充与描边层级。

## 基础示例

### 快速预览

<demo src="./__demos__/overview.vue"></demo>

### 分册

| 页面                                            | 内容                                               |
| ----------------------------------------------- | -------------------------------------------------- |
| [颜色 Color](/guide/style/color/)               | 内置语义文字、填充、边框与容器表面层级             |
| [原子化 CSS](/guide/style/atomic-css/)          | UnoCSS / Tailwind CSS 标准三步安装、配置与入口引入 |
| [常用写法](/guide/style/atomic-usage/)          | Flex / 间距 / 尺寸 / 溢出 / 圆角等日常原子类速查   |
| [海拔 Elevation](/guide/style/elevation/)       | 海拔阴影 `c-elevation--0` … `c-elevation--24`      |
| [字体排版 Typography](/guide/style/typography/) | PC 端内置排版字阶工具类                            |
