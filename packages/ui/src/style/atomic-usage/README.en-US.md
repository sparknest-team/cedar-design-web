---
lang: en-US
permalink: /en/guide/style/atomic-usage/
---

# Common Patterns

Daily `c-*` atomic class cheat sheet. For UnoCSS / Tailwind preset setup and token mappings, see [Atomic CSS](/en/guide/style/atomic-css/).

- **Always prefixed**: Every class carries the `c-` prefix; no unprefixed aliases
- **Pixel scale**: Numeric spacing and sizing follow `1 = 1px`, e.g. `c-p-8` = `8px`, `c-h-40` = `40px`
- **State variants**: Write variants first, such as `hover:c-opacity-80` and `focus:c-border-primary`
- **Breakpoints**: Breakpoints themselves remain unprefixed (`sm:c-flex`, `md:c-p-24`)
- **Static scanning**: Do not dynamically interpolate class names like `` `c-bg-${status}` ``; UnoCSS and Tailwind only extract complete literal class strings

UnoCSS and Tailwind share the **exact same class names**; enable one generator per app.

### Layout

| Kind           | Common classes                                                           |
| -------------- | ------------------------------------------------------------------------ |
| Display        | `c-block` `c-inline-block` `c-inline-flex` `c-flex` `c-grid` `c-hidden`  |
| Flex direction | `c-flex-row` `c-flex-col` `c-flex-wrap`                                  |
| Main axis      | `c-justify-start` `c-justify-center` `c-justify-between` `c-justify-end` |
| Cross axis     | `c-items-start` `c-items-center` `c-items-stretch` `c-items-end`         |
| Flex sizing    | `c-flex-1` `c-flex-none` `c-shrink-0` `c-grow`                           |
| Grid           | `c-grid-cols-2` `c-grid-cols-3` `c-grid-cols-4` `c-col-span-2`           |

```html
<div class="c-flex c-items-center c-justify-between c-gap-8">
  <span>Left title</span>
  <span>Right action</span>
</div>
```

### Position

| Kind     | Common classes                                            |
| -------- | --------------------------------------------------------- |
| Mode     | `c-relative` `c-absolute` `c-fixed` `c-sticky` `c-static` |
| Edges    | `c-inset-0` `c-top-0` `c-right-0` `c-bottom-0` `c-left-0` |
| Stacking | `c-z-0` `c-z-10` `c-z-20` `c-z-50`                        |

Edge offsets follow the pixel scale: `c-top-8` equals `8px`.

### Spacing

| Kind      | Common classes                                                      |
| --------- | ------------------------------------------------------------------- |
| `margin`  | `c-m-0` `c-m-16` `c-mt-8` `c-mx-16` `c-my-8` `c-m-auto` `c-ml-auto` |
| `padding` | `c-p-16` `c-px-12` `c-py-8` `c-pt-24`                               |
| `gap`     | `c-gap-8` `c-gap-12` `c-gap-x-16` `c-gap-y-12`                      |

Directions: `t` top / `r` right / `b` bottom / `l` left / `x` horizontal / `y` vertical.

### Size

| Kind                 | Common classes                                                |
| -------------------- | ------------------------------------------------------------- |
| Pixel width / height | `c-w-40` `c-h-40` `c-w-full` `c-h-full` `c-w-auto` `c-h-auto` |
| Fractions            | `c-w-1/2` `c-w-1/3` `c-h-1/2`                                 |
| Viewport             | `c-w-screen` `c-h-screen` `c-min-h-screen`                    |
| Constraints          | `c-min-w-0` `c-max-w-md` `c-min-h-0` `c-max-h-full`           |

`c-h-10` is **`10px`**, not `10%`. Use `c-h-full` or `c-h-1/2` for percentages.

### Overflow

| Kind        | Common classes                                                                 |
| ----------- | ------------------------------------------------------------------------------ |
| `overflow`  | `c-overflow-hidden` `c-overflow-auto` `c-overflow-scroll` `c-overflow-visible` |
| Single axis | `c-overflow-x-auto` `c-overflow-y-auto` `c-overflow-x-hidden`                  |
| Single-line | `c-truncate` (pair with `c-min-w-0` on shrinking flex items)                   |
| Multi-line  | `c-line-clamp-1` `c-line-clamp-2` `c-line-clamp-3`                             |

```html
<div class="c-flex c-items-center c-justify-between c-gap-12">
  <span class="c-min-w-0 c-flex-1 c-truncate"
    >A long title that truncates with an ellipsis without pushing out trailing actions</span
  >
  <span class="c-shrink-0">Active</span>
</div>
```

### Typography

| Kind            | Common classes                                                  |
| --------------- | --------------------------------------------------------------- |
| Align           | `c-text-left` `c-text-center` `c-text-right`                    |
| Theme font size | `c-text-xs` `c-text-sm` `c-text-md` `c-text-lg`                 |
| Weight          | `c-font-normal` `c-font-medium` `c-font-semibold` `c-font-bold` |
| Line height     | `c-leading-none` `c-leading-tight` `c-leading-normal`           |
| Whitespace      | `c-whitespace-nowrap` `c-whitespace-pre-wrap`                   |
| Wrap            | `c-break-words` `c-break-all`                                   |

Do not confuse font-size classes with built-in semantic text colors (`c-content-primary` … `c-content-decorative`).

### Color

Theme color classes set only the matching property. Pair border colors with border width and style classes.

| Use          | Common classes                                                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Background   | `c-bg-body` `c-bg-surface` `c-bg-surface-raised` `c-bg-surface-muted` `c-bg-primary` `c-bg-success` `c-bg-warning` `c-bg-danger` `c-bg-info` `c-bg-disabled` |
| Text         | `c-text-primary` `c-text-success` `c-text-white`                                                                                                             |
| Border color | `c-border-primary` `c-border-danger`                                                                                                                         |

Built-in semantic tiers (`c-content-primary`, `c-fill-subtle`, `c-border-default`, `c-surface-page`) live on [Style Color](/en/guide/style/color/). Raw scales live on [Palette](/en/guide/style/palette/).

```html
<div class="c-border c-border-solid c-border-primary">primary border</div>
<c-button class="c-bg-primary c-text-white hover:c-opacity-80">Save</c-button>
```

### Border

| Kind  | Common classes                                                 |
| ----- | -------------------------------------------------------------- |
| Width | `c-border` `c-border-0` `c-border-2` `c-border-t` `c-border-b` |
| Style | `c-border-solid` `c-border-dashed` `c-border-none`             |

### Rounded

| Common classes                                                                                | Note                                                             |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `c-rounded-none` `c-rounded-sm` `c-rounded-md` `c-rounded-lg` `c-rounded-xl` `c-rounded-full` | Standard radius scale (`sm / md / lg` map to `--c-sys-radius-*`) |
| `c-rounded-pill` `c-rounded-card` `c-rounded-control` `c-rounded-popup`                       | Design-system archetype radii                                    |
| `c-rounded-t-md` `c-rounded-l-lg`                                                             | Single-side corner radius                                        |

### Variants

| Kind        | Syntax                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------- |
| Interaction | `hover:c-opacity-80` `focus:c-border-primary` `active:c-opacity-70` `disabled:c-opacity-40` |
| Breakpoints | `sm:c-flex` `md:c-p-24` `lg:c-grid-cols-3` `xl:c-max-w-screen`                              |

Breakpoints: `sm` 768px / `md` 992px / `lg` 1200px / `xl` 1920px.

### Related Guides

| Topic                | Where to look                                                                 |
| -------------------- | ----------------------------------------------------------------------------- |
| Shadow elevation     | [Elevation](/en/guide/style/elevation/) (`c-shadow-*` is excluded by presets) |
| Semantic color tiers | [Style Color](/en/guide/style/color/)                                         |
| 1–10 palette ramps   | [Palette](/en/guide/style/palette/)                                           |
| Desktop type scales  | [Typography](/en/guide/style/typography/)                                     |
| Preset setup         | [Atomic CSS](/en/guide/style/atomic-css/)                                     |

## Basic examples

### Combined

<demo src="../atomic-css/__demos__/combined.en-US.vue"></demo>

### Spacing

<demo src="../atomic-css/__demos__/spacing.en-US.vue"></demo>

### Breakpoints

Preview configuration: `:columns="columns"`, `:data="rows"`, `:pagination="false"`.

<demo src="../atomic-css/__demos__/breakpoints.en-US.vue"></demo>
