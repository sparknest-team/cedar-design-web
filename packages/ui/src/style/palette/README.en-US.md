---
lang: en-US
permalink: /en/guide/style/palette/
---

# Palette

Cedar exposes color scales as `--c-*` CSS variables (isomorphic with `--mp-*` on Maple).
In application views, prefer semantic utilities from [Style Color](/en/guide/style/color/) (such as `c-content-primary` and `c-fill-subtle`); reference palette step tokens directly only when fine-grained steps or theme overrides are required. For token hierarchy details, see [Design Tokens](/en/guide/design-tokens/).

Dark mode automatically inverts palette steps under `:root[cedar-theme=dark]` or `<c-theme-provider>`.

### Functional Scales (1–10)

Palette tokens resolve to complete CSS color values (not raw RGB channels) and can be assigned directly or mixed via `color-mix()`:

```css
color: var(--c-primary-6);
background: color-mix(in srgb, var(--c-primary-6) 12%, transparent);
```

```html
<div style="background: var(--c-primary-6); color: #fff">primary-6</div>
<div style="background: var(--c-success-6); color: #fff">success-6</div>
```

To customize the brand primary ramp coherently across light and dark modes, generate a theme via `Themes.fromSeed` (see [Theme Customization](/en/themes/)):

```ts
import { Themes } from '@cedar-design/ui-vue'

const customTheme = Themes.fromSeed({ primary: '#00bebe' })
```

## Basic examples

### Colors

<demo src="./__demos__/colors.en-US.vue"></demo>
