---
lang: en-US
permalink: /en/guide/style/atomic-css/
---

# Atomic CSS

Cedar provides official **UnoCSS** and **Tailwind CSS** presets that map layout, numeric spacing (`1 = 1px`), border radius, font sizes, and responsive breakpoints to the `c-` prefix and `--c-*` theme CSS variables.

- **Choose one generator**: UnoCSS and Tailwind CSS generate identical class names (such as `c-flex`, `c-p-16`, `c-gap-8`, `c-bg-primary`). Enable one per app.
- **Automatic theme sync**: Dark mode and `ThemeProvider` updates only switch `--c-*` CSS variables; class names stay unchanged.
- **Division with built-in semantic utilities**: Without UnoCSS or Tailwind, Cedar's foundation stylesheet already bundles built-in semantic utilities for text hierarchy, surface levels, fills, borders, typography, and elevation (such as `c-content-primary`, `c-surface-muted`, `c-elevation--2`); see [Style Utilities](/en/guide/style/utilities/).

Daily class cheat sheet: [Common patterns](/en/guide/style/atomic-usage/).

## UnoCSS (Recommended for Vite)

### 1. Install

```shell
pnpm add -D unocss @cedar-design/preset-unocss-vue
```

### 2. Configure

Create `uno.config.ts` and register the Vite plugin in `vite.config.ts`:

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

Optional `presetCedar({ colors, fontSize, breakpoints })`; `false` disables a section.

### 3. Import Styles in App Entry

Ensure Cedar's theme variables are loaded and import UnoCSS's virtual stylesheet in `main.ts`:

```ts
// main.ts
// 1. Load --c-* theme variables and built-in semantic utilities
//    (On-demand CedarResolver setups also load foundation variables automatically when rendering Cedar components)
import '@cedar-design/ui-vue/style'
// 2. Load UnoCSS generated atomic utilities (enables c-flex, c-p-16, etc.)
import 'virtual:uno.css'
```

---

## Tailwind CSS

### 1. Install

```shell
pnpm add -D tailwindcss @cedar-design/preset-tailwindcss-vue
```

### 2. Configure & Import (Tailwind v3)

```js
// tailwind.config.js
import { presetCedar } from '@cedar-design/preset-tailwindcss-vue'

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  presets: [presetCedar()],
}
```

Add Tailwind directives to your global stylesheet (e.g. `src/style.css`) and import it alongside Cedar styles in `main.ts`:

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

### 2. Configure & Import (Tailwind v4)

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

Import `@cedar-design/ui-vue/style` and `./style.css` in `main.ts`. In Tailwind v4, write `c:p-4`, `c:bg-primary`, and `c:sm:p-4`.

---

## Basic examples

### Starter

<demo src="./__demos__/starter.en-US.vue"></demo>

### Overview

Preview configuration: `:columns="columns"`, `:data="data"`, `:pagination="false"`.

<demo src="./__demos__/overview.en-US.vue"></demo>

## Colors, typography and spacing

See [Common patterns](/en/guide/style/atomic-usage/) for all Flex/spacing/sizing/overflow/radius classes. Utilities mapped to Cedar tokens are demonstrated below.

### Colors

<demo src="./__demos__/colors.en-US.vue"></demo>

### Font Size

<demo src="./__demos__/font-size.vue"></demo>

### Spacing

<demo src="./__demos__/spacing.en-US.vue"></demo>

## Responsive layout and composition

### Breakpoints

Preview configuration: `:columns="columns"`, `:data="rows"`, `:pagination="false"`.

<demo src="./__demos__/breakpoints.en-US.vue"></demo>

### Combined

<demo src="./__demos__/combined.en-US.vue"></demo>

## Optional configuration

```js
presetCedar({
  colors: true, // or false / partial key overrides
  fontSize: true, // false disables it; custom fontSize maps are accepted
  // Uno:
  breakpoints: true,
  // TW:
  // screens: true,
})
```

### Custom theme mapping

`colors`/`fontSize` may override part of the defaults; omitted keys retain default mappings:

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

`false` disables the corresponding Cedar theme mapping. Generator-native utilities may still exist but are independent of Cedar variables.

---

## Notes & Cross-Platform Usage

- **Prefixed utilities**: All preset utilities carry the `c-` prefix (e.g. `c-flex`, `c-p-16`, `c-bg-primary`) without unprefixed aliases.
- **Single generator**: Choose either UnoCSS or Tailwind CSS; do not enable both generators in one app.
- **Maple (Mobile)**: Maple provides `@maple-design/preset-unocss-vue` and `@maple-design/preset-tailwindcss-vue` (prefix `mp-`). Because Tailwind's `prefix` is global and both presets share theme key names, load only the preset for the target app rather than merging Cedar and Maple presets in one generator instance.
