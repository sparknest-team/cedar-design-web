---
permalink: /guide/style/color/
---

# 颜色 Color

内置语义色工具类带库前缀 `c-*`（Maple 为 `mp-*`），与 `--c-sys-color-*` 语义变量一一对应，无需接入 UnoCSS / Tailwind 即可使用。完整色阶与语义变量见 [色板 Palette](/guide/style/palette/)。

- **自动随基础样式加载**：全量引入 `@cedar-design/ui-vue/style` 或通过 `CedarResolver` 按需加载任意组件样式时均已自动包含，无需额外导入独立样式包
- **职责分工**：业务模板直接写语义类名（`c-content-primary`）；主题覆盖或组件定制使用 CSS 变量（`--c-sys-color-content-primary`）
- 点击下方表格中的 Class 可快捷复制；不提供无前缀别名

### 类名规则

| 类名                                                        | 变量                                                                                                           |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `c-content-primary` … `c-content-decorative`                | `var(--c-sys-color-content-primary)` … `var(--c-sys-color-content-decorative)`                                 |
| `c-surface-muted` … `c-fill-strong`                         | `var(--c-sys-color-surface-muted)` … `var(--c-sys-color-fill-strong)`                                          |
| `c-border-subtle` … `c-border-strong`                       | `var(--c-sys-color-border-subtle)` … `var(--c-sys-color-border-strong)`                                        |
| `c-surface-default` / `c-surface-page` / `c-surface-raised` | `var(--c-sys-color-surface-default)` / `var(--c-sys-color-surface-page)` / `var(--c-sys-color-surface-raised)` |

## 基础示例

### 填充颜色 Fill

<demo src="./__demos__/fill.vue"></demo>

## 颜色应用

### 边框颜色 Border

<demo src="./__demos__/border.vue"></demo>

### 文字颜色 Text

<demo src="./__demos__/text.vue"></demo>

### 背景颜色 Background

<demo src="./__demos__/background.vue"></demo>
