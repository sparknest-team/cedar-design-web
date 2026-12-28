---
permalink: /en/themes/
lang: en-US
---

# Theme Customization

Use ThemeProvider at application roots and in subtrees. theme accepts light/dark or a brand preset; style-vars accepts custom overrides. Providers do not mutate html.

One theme boundary for the entire application or a subtree. A provider around the application is its global theme; nesting creates local overrides with the same rules. Providers never mutate html or other application roots.

## Built-in presets

| Brand        | Light                | Dark                |
| ------------ | -------------------- | ------------------- |
| Default teal | Themes.default.light | Themes.default.dark |

## Basic examples

### Switching presets

<demo src="./__demos__/toggle.en-US.vue"></demo>

### Variable overrides

<demo src="../theme-provider/__demos__/basic.en-US.vue"></demo>

## Local themes

### Application roots and nesting

<demo src="../theme-provider/__demos__/local-theme.en-US.vue"></demo>

```vue
<c-theme-provider :theme="mode">
  <App />
  <c-theme-provider theme="light"><Preview /></c-theme-provider>
</c-theme-provider>
```

Omit theme to inherit. Use light/dark or a Themes preset object for an explicit boundary. Explicit themes replace inherited presets while style-vars overrides continue to inherit. style-vars overrides defaults, inner keys win, and null clears this layer. Explicit boundaries re-evaluate loaded component aliases. tag changes the wrapper; use a suitable layout host or display: contents where necessary.

Library declarative popups inherit their owning Vue provider with body, custom popup-container and inline targets. Services created outside a provider need a popup-container inside the themed region. Third-party Teleports need an explicit theme host; foreign documents must load the library styles.

## Theme presets

```vue
<script setup lang="ts">
import { Themes } from '@cedar-design/ui-vue'
</script>

<c-theme-provider :theme="Themes.default.dark">
  <App />
</c-theme-provider>
```

Import Themes from the library root. Update presets and custom variables through reactive props; no static method mutates the document root. Explicit style-vars take precedence over theme defaults, and fixed color overrides are inherited by descendants.

## Corner Radius and Shape Hierarchy

Cedar separates control corner geometry into three orthogonal layers so brand themes and local component shapes compose cleanly:

| Layer                    | Control                                                                                                                                                       | Design intent & when to use                                                                                                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Theme default radius     | `--c-sys-radius-sm / md / lg / pill` and `--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius`                                | Defines the default corner baseline for an application or scoped `ThemeProvider`. Adjust tokens in a theme preset or `style-vars` to shift an entire surface between sharp and rounded aesthetics.                  |
| Local geometric intent   | Component `shape` prop (`'default' \| 'rounded' \| 'pill' \| 'circle'` on `Button`; `'default' \| 'rounded' \| 'pill'` on `ButtonGroup`, `Tag`, and `Search`) | `'default'` follows the active theme radius token; pass `shape="pill"`, `shape="circle"`, or `shape="rounded"` for local pill actions, circular icon buttons, or rectangular overrides inside a pill-default theme. |
| Visual surface hierarchy | Component `variant` prop (`default`, `outline`, `tonal`, `text`, etc.)                                                                                        | Controls fill, border, and foreground emphasis only, never outer corner roundness, and composes freely with any `shape`.                                                                                            |

## Token Layers and Override Boundaries

| Layer                          | Example                                                                                                                                                      | Responsibility & boundary                                                                                                                                               |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Palette & semantic roles       | `--c-primary-1…10`, `--c-sys-color-content-primary`, `--c-sys-color-accent`                                                                                  | Brand ramps, text/surface roles, and shared interactive selection accent                                                                                                |
| Shared component archetypes    | `--c-sys-popup-border-radius`, `--c-sys-popup-shadow`, `--c-sys-option-border-radius`, `--c-sys-control-border-radius`, `--c-sys-surface-card-border-radius` | **Single-line global overrides** across all popups, dropdown options, cards, and shared internal presentation sub-panels                                                |
| Public component tokens        | `--c-button-border-radius`, `--c-dialog-background-color`, `--c-field-border-radius`                                                                         | Targeted customization for a single component or form field shell                                                                                                       |
| Internal implementation tokens | `--c-internal-*` and private `_components/*` registers                                                                                                       | **Never override**: reserved for internal state registers, parent–child layout math, and JS runtime measurements; blocked by `StyleVars` types and theme contract gates |

See [Design Tokens and CSS Variables](/en/guide/design-tokens/) for the complete System archetype catalog, and the `CSS Variables` section at the bottom of each component page for public per-component variables.

## Installation and defaults

```ts
import { ThemeProvider } from '@cedar-design/ui-vue'

app.use(ThemeProvider)
ThemeProvider.setPropsDefaults({ theme: 'light', tag: 'section', styleVars: () => ({}) })
```

Defaults apply to subsequently created instances; explicit props take precedence. Variable objects are copied for each instance. SSR renders the same theme boundary as the client, without retaining theme state across requests.

## API

### ThemeProvider Props

| Prop       | Description                                                | Type                 | Default |
| ---------- | ---------------------------------------------------------- | -------------------- | ------- |
| theme      | Light/dark mode or preset; inherit when omitted            | `ThemeProviderTheme` | —       |
| style-vars | CSS variables for this boundary; null clears the overrides | `StyleVars \| null`  | `{}`    |
| tag        | Wrapper element tag                                        | `string`             | `'div'` |

The default slot supplies component content. No events.

## Types

```ts
import { Themes } from '@cedar-design/ui-vue'
```

Exports ThemeProvider, themeProviderProps, ThemeProviderProps, ThemeProviderInstance, ThemeProviderDefaults, ThemeProviderTheme, ThemeProviderMode, StyleVarName and StyleVars. Variables accept full --c- names or camelCase names with the library prefix; values are CSS strings and dimensions require units.

## CSS Variables

| Variable                                                                            | Description                                                   |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `--c-primary-1` … `--c-primary-10`                                                  | Primary palette (mapped to brand)                             |
| `--c-brand-1` … `--c-brand-10`                                                      | Brand palette                                                 |
| `--c-success-*` / `--c-danger-*` / `--c-warning-*` / `--c-link-*`                   | Semantic palettes                                             |
| `--c-gray-1` … `--c-gray-10`                                                        | Neutral palette                                               |
| `--c-sys-color-content-primary` … `--c-sys-color-content-decorative`                | Text semantics (`c-content-primary` … `c-content-decorative`) |
| `--c-sys-color-surface-page` … `--c-sys-color-surface-overlay`                      | Background semantics                                          |
| `--c-sys-color-surface-muted` … `--c-sys-color-fill-strong`                         | Fill semantics                                                |
| `--c-sys-color-border-subtle` … `--c-sys-color-border-strong`                       | Border semantics                                              |
| `--c-color-scheme` / `--c-sys-color-surface-page` / `--c-sys-color-content-primary` | Theme switching / body                                        |

See [Palette](/en/guide/style/palette/) for the complete palettes and [Color](/en/guide/style/color/) for semantic utility classes.

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
