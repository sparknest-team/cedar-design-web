---
permalink: /guide/style/utilities/
---

# Utilities 工具类总览

Cedar / Maple 语义与结构一致，**类名必须带库前缀**（`c-` / `mp-`），变量分别为 `--c-*` / `--mp-*`，避免两端混用撞名。\
不做无前缀别名，不做向后兼容。

|               | Cedar                                                                      | Maple                                                                      |
| ------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 类名          | `c-content-primary`、`c-mt-16`                                             | `mp-content-primary`、`mp-mt-16`                                           |
| 形态          | 固定 Utilities + Uno/TW preset                                             | 独立 Utilities + Uno/TW preset                                             |
| Token         | `--c-*`                                                                    | `--mp-*`                                                                   |
| 暗色          | 只改 token，类名不变                                                       | 同左                                                                       |
| 原子化 preset | `@cedar-design/preset-unocss-vue` / `@cedar-design/preset-tailwindcss-vue` | `@maple-design/preset-unocss-vue` / `@maple-design/preset-tailwindcss-vue` |

色阶变量（`--c-red-1…10` 等）见 [色板 Palette](/guide/style/palette/)，不进默认工具包；间距、尺寸与溢出省略仅由 UnoCSS / Tailwind preset 生成，禁止无前缀工具类与无前缀变量。

## 圆角与组件几何职责边界

- **布局容器与自定义节点**：使用原子圆角工具类或 System 圆角变量（`--c-sys-radius-sm / md / lg / pill`）。
- **交互组件默认圆角**：由主题与组件公开圆角变量（如 `--c-button-border-radius`、`--c-tag-border-radius`、`--c-search-field-border-radius`）统一驱动，详见 [主题定制](/themes/) 与 [Design Token 分层](/guide/design-tokens/)。
- **单实例几何形态**：优先使用组件的 `shape` 属性（`'default' | 'rounded' | 'pill' | 'circle'`）做双向几何覆写，不要用外层圆角工具类硬改组件内部结构；`variant` 属性仅负责填充与描边层级。

## 基础示例

### 快速预览

<demo src="./__demos__/overview.vue"></demo>

### 分册

| 页面                                            | 内容                                         |
| ----------------------------------------------- | -------------------------------------------- |
| [颜色 Color](/guide/style/color/)               | 文字 / 填充 / 边框 / 背景层级                |
| [常用写法](/guide/style/atomic-usage/)          | Flex / 间距 / 尺寸 / 溢出 / 圆角等日常原子类 |
| [海拔 Elevation](/guide/style/elevation/)       | `c-elevation--0` … `--24`                    |
| [字体排版 Typography](/guide/style/typography/) | PC 排版工具包                                |
| [原子化 CSS](/guide/style/atomic-css/)          | Uno / TW 安装与配置                          |
