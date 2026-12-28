---
title: Design Tokens and CSS Variables
permalink: /en/guide/design-tokens/
lang: en-US
---

# Design Tokens and CSS Variables

Cedar organizes colors, typography, spacing, border radius, motion, and z-index layering through a four-layer CSS custom property (Design Token) architecture, sharing logical token semantics with the mobile library Maple (`--c-` in Cedar, `--mp-` in Maple).

- For exact per-component variable names, default expressions / selector conditions, and affected CSS properties, see the **`CSS Variables`** section at the bottom of each component page (generated from `style/token.less` alongside scoped override examples).
- For built-in theme presets and `ThemeProvider` usage, see [Theme Customization](/en/themes/).

## Four-Layer Model

| Layer | Naming pattern | Responsibility | Application guidance |
| --- | --- | --- | --- |
| Foundation / Reference | `--c-gray-*`, `--c-primary-*`, etc. | Raw palettes, neutral ramps, and base scales ("what the raw value is") | Reserved for theme foundations; avoid referencing directly in business CSS |
| System | `--c-sys-{category}-{role}` | Cross-component semantic roles ("where and why it is used") | Override when customizing global or scoped themes |
| Component | `--c-{component}-...` | Public customization entry points for a single component | **Preferred entry point for component-level styling** |
| Internal | `--c-internal-{component}-...` | Private node coordination, runtime measurements, and implementation details | Private implementation details; external reliance is unsupported |

Beyond static `:root` defaults, two runtime patterns appear in components:

- **Instance prop channels**: Variables written inline from component props (for example `--c-divider-opacity`) pass runtime values to styles and do not have a global `:root` theme default.
- **Optional overrides with `initial` fallback**: Tokens such as `--c-sys-font-family` and `--c-verification-code-cell-height` default to `initial` at `:root`, activating the `var()` fallback at the consumption site (for example following the instance `size` scale or inherited page font). Set the variable back to `initial` on an instance to restore default fallback behavior (avoid `unset`, which inherits custom properties from ancestors).

## Selection & Override Guidelines

1. **Customize a single component or local section**: Override the public **Component Token** (such as `--c-dialog-background-color` or `--c-button-border-radius`) for a well-bounded change.
2. **Customize a shared structural family (all floating popups, dropdown options, or internal editing panels)**: Override the corresponding **System Archetype Token** (such as `--c-sys-popup-border-radius`, `--c-sys-option-border-radius`, or `--c-sys-color-accent`) or shared `--c-field-*` token so public components and shared internal sub-panels update together in a single line.
3. **Switch brand presets or light/dark mode**: Wrap the app or subtree with `ThemeProvider`, or override **System Tokens** (such as `--c-sys-color-surface-raised`) at the theme level.
4. **Respect internal implementation boundaries & paired contrast**: Never override `--c-internal-*` state registers, parent–child layout math, or JS measurement channels (rejected by both `StyleVars` TypeScript types and theme contract gates). Whenever you customize a surface background, verify text, icon, border, and hover/focus state contrast together.

```css
/* Customize a single dialog without affecting other floating surfaces */
.custom-dialog {
  --c-dialog-background-color: #fff8ef;
}

/* Update floating panels and option corners globally in a custom theme scope */
[data-theme='warm'] {
  --c-sys-color-surface-raised: #fff8ef;
  --c-sys-popup-border-radius: 12px;
  --c-sys-option-border-radius: 6px;
}
```

## System Token Catalog

### Color Roles

| Variable | Default mapping | Intended use |
| --- | --- | --- |
| `--c-sys-color-surface-page` | `#ffffff / dark: #17171a` | Application page background; not used for modal panels. |
| `--c-sys-color-surface-default` | `#ffffff / dark: #232324` | Cards, standard containers, and ordinary content surfaces. |
| `--c-sys-color-surface-raised` | `#ffffff / dark: #2a2a2b` | Elevated panels above page content, such as Dialog and Drawer. |
| `--c-sys-color-surface-elevated` | `#ffffff / dark: #313132` | Higher-elevation surface tier above raised containers for nested panels and dark-mode depth. |
| `--c-sys-color-surface-overlay` | `#ffffff / dark: #373739` | Floating dropdown menus and Popover surfaces (not backdrops). |
| `--c-sys-color-surface-muted` | `var(--c-gray-1) / dark: rgba(255, 255, 255, 0.04)` | Subtle filled containers and default `filled` form controls. |
| `--c-sys-color-surface-disabled` | `var(--c-gray-3) / dark: rgba(255, 255, 255, 0.08)` | Background surface for disabled controls and non-interactive regions. |
| `--c-sys-color-fill-subtle` | `var(--c-gray-2) / dark: rgba(255, 255, 255, 0.08)` | Subtle neutral fill for light hover states, secondary chips, and soft blocks. |
| `--c-sys-color-fill-default` | `var(--c-gray-3) / dark: rgba(255, 255, 255, 0.12)` | Standard neutral fill for tracks, skeleton blocks, and default interactive fills. |
| `--c-sys-color-fill-strong` | `var(--c-gray-4) / dark: rgba(255, 255, 255, 0.16)` | Strong neutral fill for high-emphasis neutral badges and avatar placeholders. |
| `--c-sys-color-surface-tooltip` | `#373739` | Dark compact tooltip surface across both light and dark modes; pair with `content-on-dark`. |
| `--c-sys-color-scrim` | `rgba(0, 0, 0, 0.6)` | Translucent backdrop behind Dialog, Drawer, and other modals. |
| `--c-sys-color-content-primary` | `var(--c-gray-10) / dark: rgba(255, 255, 255, 0.9)` | Headings, primary body text, and primary icons on ordinary surfaces. |
| `--c-sys-color-content-secondary` | `var(--c-gray-8) / dark: rgba(255, 255, 255, 0.7)` | Supporting descriptions, secondary actions, and Divider labels. |
| `--c-sys-color-content-tertiary` | `var(--c-gray-6) / dark: rgba(255, 255, 255, 0.5)` | Placeholders and low-emphasis helper copy. |
| `--c-sys-color-content-decorative` | `var(--c-gray-4) / dark: rgba(255, 255, 255, 0.3)` | Non-text decorative graphics such as Empty illustrations; never for readable copy. |
| `--c-sys-color-content-disabled` | `var(--c-gray-5) / dark: rgba(255, 255, 255, 0.3)` | Disabled text and icons. |
| `--c-sys-color-content-on-dark` | `var(--c-color-white)` | High-contrast light foreground on **known dark surfaces**. |
| `--c-sys-color-content-on-bright` | `var(--c-color-black)` | Dark foreground on **known bright surfaces**, remaining dark in dark mode. |
| `--c-sys-color-content-brand` | `var(--c-sys-color-action-primary)` | Brand-colored text, icons, and matching outlines on neutral surfaces. |
| `--c-sys-color-content-info` | `var(--c-sys-color-status-info)` | Info text, icons, and matching outlines on neutral surfaces. |
| `--c-sys-color-content-success` | `var(--c-sys-color-status-success)` | Success text, icons, and matching outlines on neutral surfaces. |
| `--c-sys-color-content-warning` | `var(--c-sys-color-status-warning)` | Warning text, icons, and matching outlines on neutral surfaces. |
| `--c-sys-color-content-danger` | `var(--c-sys-color-status-danger)` | Danger text, icons, and matching outlines on neutral surfaces. |
| `--c-sys-color-border-subtle` | `var(--c-gray-2) / dark: rgba(255, 255, 255, 0.08)` | Subtle dividers and low-emphasis boundaries. |
| `--c-sys-color-border-default` | `var(--c-gray-3) / dark: rgba(255, 255, 255, 0.12)` | Standard control borders and dividers. |
| `--c-sys-color-border-emphasis` | `var(--c-gray-4) / dark: rgba(255, 255, 255, 0.2)` | Emphasized border color for hovered controls and medium-contrast boundaries. |
| `--c-sys-color-border-strong` | `var(--c-gray-6) / dark: rgba(255, 255, 255, 0.3)` | Hover or emphasized control borders. |
| `--c-sys-color-action-primary` | `var(--c-primary-6)` | Primary action button fills and primary CTA surfaces. |
| `--c-sys-color-accent` | `var(--c-sys-color-action-primary)` | Shared interactive selection, checkbox/radio, slider, focus-ring, and temporal active accent (can be decoupled from primary CTA fills). |
| `--c-sys-color-content-accent` | `var(--c-sys-color-accent)` | Accent-colored foreground text, active items, and matching borders on neutral surfaces. |
| `--c-sys-color-content-on-action` | `var(--c-sys-color-content-on-dark)` | Contrasting foreground on `action-primary` solid surfaces. |
| `--c-sys-color-content-on-accent` | `var(--c-sys-color-content-on-dark)` | Contrasting foreground on `accent` solid surfaces. |
| `--c-sys-color-status-info` | `var(--c-info-6)` | Info solid fills and status emphasis. |
| `--c-sys-color-status-success` | `var(--c-success-6)` | Success solid fills and status emphasis. |
| `--c-sys-color-status-warning` | `var(--c-warning-6)` | Warning solid fills and status emphasis. |
| `--c-sys-color-status-danger` | `var(--c-danger-6)` | Danger solid fills and status emphasis. |
| `--c-sys-color-state-hover` | `var(--c-sys-color-fill-subtle)` | Neutral control hover feedback surface. |
| `--c-sys-color-state-selected` | `var(--c-color-primary-light-1)` | Brand-tinted selected item surface. |

### Spacing, Radius, Typography, Motion, Layering & Control Height

| Category | Variables and defaults | Purpose |
| --- | --- | --- |
| Spacing | `--c-sys-space-1…8`: `2 / 4 / 6 / 8 / 12 / 16 / 20 / 24px` | Shared padding, icon gaps, and Space layout rhythm. |
| Radius | `--c-sys-radius-sm / md / lg / pill`: `2 / 4 / 8 / 999px` | Standard control, popup panel, and pill corner radii. |
| Font family | `--c-sys-font-family`: `initial` | Global font hook; falls back to the host font stack when unset. Load custom webfont files in the application. |
| Font size | `--c-sys-font-size-xs / sm / md / lg / xl`: `12 / 13 / 14 / 16 / 18px` | Reusable text scale across components. |
| Font weight | `--c-sys-font-weight-regular / medium / semibold`: `400 / 500 / 600` | Regular, medium, and semibold weights. |
| Motion | `--c-sys-motion-duration-fast / standard / slow`: `120 / 180 / 240ms`<br>`--c-sys-motion-easing-standard`: `cubic-bezier(0.4, 0, 0.2, 1)` | Baseline state and surface transitions; non-essential transitions and decorative loops are suppressed under `prefers-reduced-motion: reduce`. |
| Layering | `--c-sys-layer-behind / base / raised`: `-1 / 0 / 1`<br>`--c-sys-layer-popup`: `var(--c-z-index-popup)`<br>`--c-sys-layer-modal`: `var(--c-z-index-modal)` | Relative stacking order and popup/modal z-index layers. |
| Border & shadow | `--c-sys-border-width`: `1px`<br>`--c-sys-shadow-sm / md / lg`: three elevation shadow steps<br>`--c-sys-backdrop-filter-popup`: `none` | Shared border width, popup elevation shadows, and optional popup backdrop filter. |
| Focus ring | `--c-sys-focus-ring-width / offset`: `2px / 2px`<br>`--c-sys-focus-ring-color`: `color-mix(in srgb, var(--c-sys-color-accent) 45%, transparent)` | Keyboard `:focus-visible` ring thickness, offset, and color. |
| Control height | `--c-sys-control-height-xs / sm / md / lg / xl`: `28 / 32 / 36 / 40 / 44px`<br>`--c-sys-control-touch-target`: `44px` | Desktop five-step control heights and minimum touch target reference. |

### Shared Component Archetypes

In addition to raw scales and color roles, the System layer defines **shared anatomical archetype tokens** consumed across both public dropdown/popup components and internal shared sub-panels (such as multi-select selected-option popups and field presentation/editing popups).

Override a single archetype token on `ThemeProvider` to restyle an entire structural family globally without repeating overrides on every component:

| Variable | Default mapping | Linked surfaces & purpose |
| --- | --- | --- |
| `--c-sys-control-border-radius` | `var(--c-sys-radius-md)` | Base corner radius for inputs, field triggers, and selection tags. |
| `--c-sys-control-border-width` | `var(--c-sys-border-width)` | Default border thickness for form controls and triggers. |
| `--c-sys-popup-border-radius` | `var(--c-sys-radius-md)` | Shared corner radius for dropdown panels, Popover, multi-select selected-options popups, and field presentation panels. |
| `--c-sys-popup-border-color` | `var(--c-sys-color-border-subtle)` | Shared border color for floating popups and internal editing panels. |
| `--c-sys-popup-border-width` | `var(--c-sys-border-width)` | Shared border width for popup panels. |
| `--c-sys-popup-shadow` | `var(--c-sys-shadow-md)` | Shared box-shadow for dropdown panels, popups, and expanded editing panels. |
| `--c-sys-option-border-radius` | `var(--c-sys-radius-sm)` | Shared corner radius for dropdown items, select options, selected-option rows, and calendar cells. |
| `--c-sys-option-background-color-hover` | `var(--c-sys-color-state-hover)` | Shared hover feedback background for list options and internal action buttons. |
| `--c-sys-option-background-color-selected` | `var(--c-sys-color-state-selected)` | Shared selected fill for active list options and items. |
| `--c-sys-surface-card-border-radius` | `var(--c-sys-radius-md)` | Shared corner radius for Card, Collapse, and card-like containers. |
| `--c-sys-surface-card-border-color` | `var(--c-sys-color-border-default)` | Default border color for card containers. |
| `--c-sys-surface-card-border-width` | `var(--c-sys-border-width)` | Default border width for card containers. |
| `--c-sys-surface-card-shadow` | `none` | Default shadow for card containers. |

### Corner Radius, `shape` Props & Theme Layering

Control corner radii follow three orthogonal layers—themes own global defaults, `shape` owns local geometry, and `variant` owns surface hierarchy:

| Layer | Entry point | Responsibility & when to use |
| --- | --- | --- |
| Theme default radius | `--c-sys-radius-sm / md / lg / pill` and `--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius` | Defines the default corner baseline for a brand or scoped section without modifying application templates. |
| Local geometric override | Component `shape` prop (`'default' \| 'rounded' \| 'pill' \| 'circle'` on `Button`; `'default' \| 'rounded' \| 'pill'` on `ButtonGroup`, `Tag`, and `Search`) | `'default'` inherits the active theme's component radius token; explicit `'rounded'`, `'pill'`, or `'circle'` provides bidirectional local overrides (for example opting back into `shape="rounded"` inside a pill theme). |
| Surface hierarchy | Component `variant` prop (`default`, `standard`, `outline`, `tonal`, `text`, etc.) | Controls fill, border, and foreground emphasis independently of outer corner roundness. |

## Component Token Naming & Lookup

Public customizable variables for each component are documented in the **`CSS Variables`** section at the bottom of that component's page (excluding `--c-internal-*` and private `_components/*` tokens; each variable applies only in its matching `size`, `variant`, `status`, and interaction state).

Public component tokens follow the segment order `component → part → variant/status/size → state → CSS property`:

```text
--c-{component}-{part?}-{variant/status/size?}-{state?}-{property}
```

| Dimension | When used | Example |
| --- | --- | --- |
| `part` | Independently customizable sub-elements | `--c-dialog-title-text-color`, `--c-card-close-button-background-color` |
| `variant` | Mutually exclusive visual styles (`outline`, `filled`, `standard`, `tonal`) | `--c-field-variant-filled-background-color` |
| `status` | Semantic status branches (`primary`, `info`, `success`, `warning`, `danger`) | `--c-dialog-status-danger-color` |
| `size` | Size scale overrides (`xs`, `sm`, `md`, `lg`, `xl`) | `--c-card-size-sm-title-font-size` |
| `state` | Interaction or availability state (`hover`, `focus-visible`, `active`, `disabled`, `selected`, `error`) | `--c-field-variant-filled-background-color-hover` |
| `property` | Target CSS responsibility | `background`, `border-color`, `text-color`, `padding` |

State precedence rules:

- **Disabled and readonly win over interaction**: `disabled` overrides `error`, `selected`, `focus`, and `hover`, suppressing hover or press highlights.
- **Filled field progression**: `filled` controls progress from default `fill-1` → hover `fill-2` → focus `fill-3`, with focus winning when hovered and focused simultaneously.
- **Focus vs. keyboard focus**: `focus` represents active input/container focus, whereas `focus-visible` targets keyboard-visible focus rings.

## Scoping, Local Themes & Teleported Popups

Keep two CSS and DOM rules in mind when scoping overrides:

1. **Aliases resolve where declared**: CSS `var()` references resolve on the **declaring element** before inheriting to descendants. Because default component aliases are declared on `:root` (for example `--c-drawer-background-color: var(--c-sys-color-surface-raised)`), overriding `--c-sys-color-surface-raised` alone on a plain child `div` does not recompute `:root` component aliases.
2. **Teleport follows actual DOM ancestors**: Dialog, Drawer, Tooltip, Popover, and Select mount to `body` by default, so native CSS cascade follows the **mounted destination DOM tree** rather than the Vue template call site.

| Scenario | Recommended approach |
| --- | --- |
| Switch global brand or light/dark theme | Wrap the application root in `ThemeProvider` and update `theme` reactively. |
| Scoped light/dark subtree | Nest `<c-theme-provider theme="dark">`; explicit `theme` boundaries re-declare System and component aliases within that subtree. |
| Override specific component variables locally | Pass `style-vars` to `ThemeProvider` or override the **public Component Token** on the target container. |
| Drive local components from a local System override | Use `ThemeProvider` with an explicit `theme`, or re-declare the dependent Component Token on the same local container. |
| Style popups teleported to `body` | Declarative library popups inherit their owning `ThemeProvider` via Vue context; for plain CSS class overrides, mount into a custom `popup-container` host or pass variables via `popup-style`, `drawer-style`, or `dialog-style`. |
| Style panel content and backdrop separately | Panels and backdrops are sibling nodes, so panel variables do not inherit to the backdrop; place shared variables on their common host or pass backdrop tokens via `overlay-style`. |
| Mount into a same-origin `iframe` element | When passing an `HTMLElement` from another document to `popup-container`, load Cedar stylesheets and theme variables inside that target document. |

```css
/* Customize paired Drawer panel and foreground tokens on a custom portal host */
.portal-host {
  --c-drawer-background-color: #182230;
  --c-drawer-header-text-color: #f8f9fc;
  --c-drawer-content-text-color: #f8f9fc;
}
```
