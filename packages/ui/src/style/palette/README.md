---
permalink: /guide/style/palette/
---

# 色板 Palette

Cedar 色阶以标准 CSS 颜色变量形式提供，前缀统一为 `--c-*`（与 Maple 的 `--mp-*` 同构）。
业务页优先使用 [颜色 Color](/guide/style/color/) 中的语义工具类（如 `c-content-primary`、`c-fill-subtle`）；需要精细色阶或自定义品牌覆盖时再直接引用色阶变量，完整分层说明见 [Design Token 分层](/guide/design-tokens/)。

暗色模式下色阶会随 `:root[cedar-theme=dark]` 或 `<c-theme-provider>` 自动翻转映射。

### 功能色阶（1–10）

每个色阶变量均保存完整的 CSS 颜色值（非裸 RGB 通道），可直接赋给 CSS 属性或配合 `color-mix()` 计算半透明态：

```css
color: var(--c-primary-6);
background: color-mix(in srgb, var(--c-primary-6) 12%, transparent);
```

```html
<div style="background: var(--c-primary-6); color: #fff">primary-6</div>
<div style="background: var(--c-success-6); color: #fff">success-6</div>
```

定制品牌主色建议通过 `Themes.fromSeed` 生成亮暗色阶并注入 `ThemeProvider`（`--c-primary-*` 映射自 `--c-brand-*`，详见 [主题定制](/themes/)）：

```ts
import { Themes } from '@cedar-design/ui-vue'

const customTheme = Themes.fromSeed({ primary: '#00bebe' })
```

## 基础示例

### 色阶预览

<demo src="./__demos__/colors.vue"></demo>
