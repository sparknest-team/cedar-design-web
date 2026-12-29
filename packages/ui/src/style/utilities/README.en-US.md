---
lang: en-US
permalink: /en/guide/style/utilities/
---

# Style Utilities

Cedar and Maple share a unified utility convention: **all class names carry the library prefix** (`c-` on Cedar, `mp-` on Maple) and consume `--c-*` / `--mp-*` CSS variables, with no unprefixed aliases.

Utilities are organized in two layers depending on whether your app uses an atomic CSS generator:

| Layer                           | Package / Entry                                                                                        | Included Capabilities                                                                                                                                                                                                     | When to Use                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Built-in Semantic Utilities** | `@cedar-design/ui-vue/style` (also loaded automatically by on-demand `CedarResolver` component styles) | Semantic text foregrounds (`c-content-*`), container surfaces (`c-surface-*`), neutral fills (`c-fill-*`), semantic borders (`c-border-*`), typography scales, elevation (`c-elevation--*`), plus `--c-*` theme variables | Apps without UnoCSS / Tailwind, or alongside an atomic CSS generator                     |
| **UnoCSS / Tailwind Preset**    | `@cedar-design/preset-unocss-vue` or `@cedar-design/preset-tailwindcss-vue`                            | Full layout (`c-flex` / `c-grid`), numeric spacing & sizing (`c-p-16`, `1 = 1px`), border radius, font sizes, and breakpoints                                                                                             | Apps needing a full atomic layout system (see [Atomic CSS](/en/guide/style/atomic-css/)) |

## Corner Radius and Component Shape Boundaries

- **Custom layout containers**: Use atomic radius utilities or System radius tokens (`--c-sys-radius-sm / md / lg / pill`).
- **Interactive component defaults**: Driven by theme presets and public component radius tokens (`--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius`); see [Theme Customization](/en/themes/).
- **Per-instance geometry**: Pass the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than forcing utility classes onto component internals; `variant` controls visual surface hierarchy only.

## Basic examples

### Overview

<demo src="./__demos__/overview.vue"></demo>
