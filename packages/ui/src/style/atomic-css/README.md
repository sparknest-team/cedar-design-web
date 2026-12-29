---
permalink: /guide/style/atomic-css/
---

# 原子化 CSS

Cedar 提供官方的 **UnoCSS** 与 **Tailwind CSS** 预设（Preset），将通用布局、数值间距（`1 = 1px`）、圆角、字号和响应式断点统一挂载到 `c-` 前缀与 `--c-*` 主题 CSS 变量上。

- **二选一接入**：UnoCSS 与 Tailwind CSS 生成相同的类名（如 `c-flex`、`c-p-16`、`c-gap-8`、`c-bg-primary`），项目中任选其一即可。
- **自动跟随主题**：暗色模式与 `ThemeProvider` 切换只改 `--c-*` CSS 变量，模板类名无需变动。
- **与内置语义工具类的分工**：若项目不接入 UnoCSS / Tailwind，组件库基础样式已内置语义文字、容器表面、填充、描边、排版与海拔等固定语义工具类（如 `c-content-primary`、`c-surface-muted`、`c-elevation--2`），详见 [Utilities 工具类总览](/guide/style/utilities/)。

日常类名分类速查见 [常用写法](/guide/style/atomic-usage/)。

> 下方 Demo 用与 Preset 等价的 CSS（`var(--c-*)`）做视觉预览；真实项目中这些布局与原子类由 UnoCSS / Tailwind 在构建期生成。

## UnoCSS（Vite 项目推荐）

### 1. 安装依赖

```shell
pnpm add -D unocss @cedar-design/preset-unocss-vue
```

### 2. 构建配置

新建 `uno.config.ts` 并在 `vite.config.ts` 中注册插件：

```ts
// uno.config.ts
import { presetCedar } from '@cedar-design/preset-unocss-vue'
import { defineConfig } from 'unocss'

export default defineConfig({
  presets: [presetCedar()],
})
```

```ts
// vite.config.ts
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), UnoCSS()],
})
```

可选参数：`presetCedar({ colors, fontSize, breakpoints })`，设为 `false` 可关闭对应映射。

### 3. 入口引入样式

在 `main.ts` 中确保已加载 Cedar 主题变量，并引入 UnoCSS 虚拟样式表：

```ts
// main.ts
// 1. 加载 --c-* 主题变量与内置语义工具类
//    （若使用 CedarResolver 按需引入且页面已渲染 Cedar 组件，组件样式也会自动带入基础变量）
import '@cedar-design/ui-vue/style'
// 2. 加载 UnoCSS 生成的原子类样式（c-flex / c-p-16 等由此生效）
import 'virtual:uno.css'
```

---

## Tailwind CSS

### 1. 安装依赖

```shell
pnpm add -D tailwindcss @cedar-design/preset-tailwindcss-vue
```

### 2. 配置与样式入口（Tailwind v3）

```js
// tailwind.config.js
import { presetCedar } from '@cedar-design/preset-tailwindcss-vue'

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  presets: [presetCedar()],
}
```

在全局样式文件（如 `src/style.css`）中添加 Tailwind 指令，并在 `main.ts` 中与 Cedar 样式一同引入：

```css
/* src/style.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```ts
// main.ts
import '@cedar-design/ui-vue/style'
import './style.css'
```

### 2. 配置与样式入口（Tailwind v4）

```js
// tailwind.config.js
import { presetCedar } from '@cedar-design/preset-tailwindcss-vue'

export default {
  presets: [presetCedar({ tailwindVersion: 4 })],
}
```

```css
/* src/style.css */
@import 'tailwindcss';
@config '../tailwind.config.js';
```

在 `main.ts` 中同样引入 `@cedar-design/ui-vue/style` 与 `./style.css`。Tailwind v4 的前缀为变体写法，如 `c:p-4`、`c:bg-primary` 和 `c:sm:p-4`。

---

## 基础示例

### 新手示例

UnoCSS 和 Tailwind **二选一配置**，但组件里的类名完全相同。可以先复制下面这张卡片，再逐个调整类名观察效果：

```vue
<template>
  <div
    class="c-flex c-max-w-md c-flex-col c-gap-12 c-rounded-lg c-border c-border-solid c-border-gray-200 c-bg-body c-p-16"
  >
    <h3 class="c-m-0 c-text-lg c-text-primary">第一张原子化卡片</h3>
    <p class="c-m-0 c-text-sm">组合小类完成布局，不需要另外写组件样式。</p>

    <div class="c-flex c-items-center c-justify-between c-gap-8 c-rounded-md c-bg-gray-100 c-p-12">
      <code>c-flex c-items-center c-gap-8</code>
      <span class="c-text-success">Success</span>
    </div>

    <c-button class="c-rounded-md c-border-0 c-bg-primary c-px-16 c-py-8 c-text-white hover:c-opacity-80">
      保存
    </c-button>
  </div>
</template>
```

读法很简单：`c-` 是 Cedar 前缀；`flex` 是布局；`p/px/py/gap` 是间距；`bg/text/border` 是颜色；`rounded` 是圆角；`hover:` 是交互状态。

<demo src="./__demos__/starter.vue"></demo>

### 与固定工具类的分工

<demo src="./__demos__/overview.vue"></demo>

---

## 颜色、文字与间距

完整分类（Flex / 间距 / 尺寸 / 溢出 / 圆角等）见 [常用写法](/guide/style/atomic-usage/)。下面列出 Preset 挂载到 Cedar Token 的部分。

### 颜色 Color

主题色 key 使用无前缀语义名，最终生成的 utility 统一带 `c-` 前缀。

| Theme key  | CSS 变量                         | 背景            | 文字              | 边框颜色           |
| ---------- | -------------------------------- | --------------- | ----------------- | ------------------ |
| `body`     | `--c-sys-color-surface-page`     | `c-bg-body`     | —                 | —                  |
| `primary`  | `--c-sys-color-action-primary`   | `c-bg-primary`  | `c-text-primary`  | `c-border-primary` |
| `info`     | `--c-sys-color-status-info`      | `c-bg-info`     | `c-text-info`     | `c-border-info`    |
| `success`  | `--c-sys-color-status-success`   | `c-bg-success`  | `c-text-success`  | `c-border-success` |
| `warning`  | `--c-sys-color-status-warning`   | `c-bg-warning`  | `c-text-warning`  | `c-border-warning` |
| `danger`   | `--c-sys-color-status-danger`    | `c-bg-danger`   | `c-text-danger`   | `c-border-danger`  |
| `disabled` | `--c-sys-color-surface-disabled` | `c-bg-disabled` | `c-text-disabled` | —                  |

颜色类只设置对应的颜色属性。比如 `c-border-primary` 只设置 `border-color`，需要和边框宽度类一起使用：

```html
<div class="c-border c-border-primary">primary border</div>
<div class="c-border-2 c-border-danger">danger border</div>
```

常见组合方式：

```html
<!-- 静态颜色 -->
<div class="c-bg-body c-text-primary">primary</div>

<!-- 状态变体 -->
<c-button class="c-border c-border-primary hover:c-bg-primary">hover</c-button>

<!-- 响应式变体；断点本身不加 c- 前缀 -->
<div class="c-bg-primary sm:c-bg-info md:c-bg-warning">responsive</div>
```

UnoCSS / Tailwind 只扫描源码中完整出现的类名。不要用 `c-bg-${status}` 动态拼接；必须动态选择时，使用完整类名映射或生成器的 safelist。

<demo src="./__demos__/colors.vue"></demo>

### 字号 Font size

| 档位 | CSS 变量           | Uno / Tailwind 类名 |
| ---- | ------------------ | ------------------- |
| xs   | `--c-font-size-xs` | `c-text-xs`         |
| sm   | `--c-font-size-sm` | `c-text-sm`         |
| md   | `--c-font-size-md` | `c-text-md`         |
| lg   | `--c-font-size-lg` | `c-text-lg`         |

> 两套引擎使用同一套类名。不要与内置语义文字前景类（`c-content-primary` … `c-content-decorative`）混淆。

<demo src="./__demos__/font-size.vue"></demo>

### 间距 Spacing

间距与宽高数值直接对应像素：`1 = 1px`。例如 `c-p-8` 为 8px、`c-mt-16` 为 16px、`c-h-10` 为 10px；
百分比用 `c-w-full` / `c-h-full` 或 `c-w-1/2`。方向写法与 Uno / Tailwind 一致。

| 类型           | 示例                                              |
| -------------- | ------------------------------------------------- |
| margin         | `c-m-16` `c-mt-16` `c-mx-8` `c-my-24`             |
| padding        | `c-p-16` `c-pt-16` `c-px-8` `c-py-24`             |
| gap            | `c-gap-8` `c-gap-x-16` `c-gap-y-24`               |
| auto           | `c-m-auto` `c-ml-auto`                            |
| width / height | `c-w-10` `c-h-10` `c-w-full` `c-h-auto` `c-w-1/2` |

<demo src="./__demos__/spacing.vue"></demo>

## 响应式与组合

### 断点 Breakpoints / Screens

两边数值一致（框架惯例，**不加** `c-` 前缀）：

| 断点 | 宽度   |
| ---- | ------ |
| `sm` | 768px  |
| `md` | 992px  |
| `lg` | 1200px |
| `xl` | 1920px |

写法示例：`sm:c-bg-info` `md:c-bg-warning` `lg:c-bg-danger` `xl:c-bg-success`

<demo src="./__demos__/breakpoints.vue"></demo>

### 组合示例

```html
<template>
  <div class="c-bg-body c-text-md">
    <span class="c-text-primary">primary</span>
    <div class="c-bg-primary c-text-lg sm:c-bg-info md:c-bg-warning">responsive</div>
  </div>
</template>
```

<demo src="./__demos__/combined.vue"></demo>

---

## 可选配置

```js
presetCedar({
  colors: true, // 或 false / 覆盖部分 key
  fontSize: true, // 设为 false 可关闭，也可传自定义 fontSize map
  // Uno:
  breakpoints: true,
  // TW:
  // screens: true,
})
```

### 自定义主题映射

`colors` 和 `fontSize` 可覆盖部分默认值，未传入的 key 保持默认映射：

```js
presetCedar({
  colors: {
    primary: 'var(--app-color-brand)',
    danger: 'var(--app-color-error)',
  },
  fontSize: {
    md: '15px',
  },
})
```

设为 `false` 会关闭 Cedar 对应的主题映射。生成器自身的默认 utility 仍可能存在，但与 Cedar CSS 变量相互独立。

---

## 注意事项与跨端说明

- **统一前缀**：Preset 包含的完整原子类全部使用 `c-` 前缀（如 `c-flex`、`c-p-16`、`c-bg-primary`），不提供无前缀别名。
- **单一生成器**：UnoCSS 与 Tailwind CSS 二选一，不要在同一应用中同时启用两套生成器。
- **与 Maple（移动端）的关系**：Maple 对应预设包为 `@maple-design/preset-unocss-vue` 与 `@maple-design/preset-tailwindcss-vue`（前缀 `mp-`）。由于 Tailwind 的 `prefix` 是全局配置且两端共用同名 theme key，请按当前应用只加载对应端的一个 Preset，不要在同一个 UnoCSS / Tailwind 实例中混装两套 Preset。
