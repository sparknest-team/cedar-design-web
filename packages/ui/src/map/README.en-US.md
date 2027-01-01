---
permalink: /en/components/map/
---

# Map

Multi-vendor map picker components powered by `@sparknest/map-core`, supporting AMap, QQMap (2D), QQMap GL (WebGL `TMap`), Google Maps, and Baidu MapGL. Zero embedded secrets and zero hardcoded endpoints—keys, search loaders, and reverse geocoders are explicitly injected via `setPropsDefaults` or instance props.

## Global Defaults & Local Overrides

```ts
import {
  createAdcodeResolver,
  Map,
  MapSelect,
  type MapEmits,
  type MapExpose,
  type MapFieldNames,
  type MapInstance,
  type MapLoadErrorSource,
  type MapPhase,
  type MapPoiKey,
  type MapProps,
  type MapSelectEmits,
  type MapSelectExpose,
  type MapSelectInstance,
  type MapSelectPopupProps,
  type MapSelectProps,
  type MapSelectReadSlotProps,
  type MapSelectSlots,
  type MapStatus,
  type MapSuggestion,
  type MapValue,
} from '@cedar-design/ui-vue'

// Access single-prop callback/union types via indexed access (e.g. MapProps['vendor'] / MapProps['geocoder'] / MapProps['search'])
// Import underlying engine types (MapProvider / ControlsPluginOptions / LocateResult / MapError, etc.) directly from @sparknest/map-core (or /controls)

type MapPoiKey =
  'longitude' | 'latitude' | 'address' | 'name' | 'province' | 'city' | 'adcode' | 'countryCode' | 'country'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                        | Default / condition                                                       | Affected styles    |
| ----------------------------------------------- | ------------------------------------------------------------------------- | ------------------ |
| `--c-map-border-radius`                         | `var(--c-sys-radius-lg)`                                                  | `border-radius`    |
| `--c-map-canvas-background-color`               | `var(--c-sys-color-surface-muted)`                                        | `background-color` |
| `--c-map-glass-backdrop-filter`                 | `saturate(180%) blur(14px)`                                               | `backdrop-filter`  |
| `--c-map-glass-background-color`                | `color-mix(in srgb, var(--c-sys-color-surface-overlay) 88%, transparent)` | `background-color` |
| `--c-map-glass-border-color`                    | `color-mix(in srgb, var(--c-sys-color-border-default) 80%, transparent)`  | `border-color`     |
| `--c-map-glass-shadow`                          | `var(--c-sys-shadow-md)`                                                  | `box-shadow`       |
| `--c-map-min-height`                            | `280px`                                                                   | `min-height`       |
| `--c-map-poi-address-color`                     | `color-mix(in srgb, var(--c-sys-color-content-on-dark) 66%, transparent)` | `color`            |
| `--c-map-poi-address-font-size`                 | `var(--c-sys-font-size-sm)`                                               | `font-size`        |
| `--c-map-poi-background-color`                  | `var(--c-sys-color-surface-tooltip)`                                      | `background-color` |
| `--c-map-poi-border-radius`                     | `var(--c-sys-radius-pill)`                                                | `border-radius`    |
| `--c-map-poi-edit-color`                        | `color-mix(in srgb, var(--c-sys-color-content-on-dark) 68%, transparent)` | `color`            |
| `--c-map-poi-max-width`                         | `380px`                                                                   | `max-width`        |
| `--c-map-poi-name-color`                        | `var(--c-sys-color-content-on-dark)`                                      | `color`            |
| `--c-map-poi-name-font-size`                    | `var(--c-sys-font-size-md)`                                               | `font-size`        |
| `--c-map-poi-name-font-weight`                  | `var(--c-sys-font-weight-medium)`                                         | `font-weight`      |
| `--c-map-poi-padding-horizontal`                | `var(--c-sys-space-7)`                                                    | `padding`          |
| `--c-map-poi-padding-vertical`                  | `var(--c-sys-space-4)`                                                    | `padding`          |
| `--c-map-poi-shadow`                            | `var(--c-sys-shadow-lg)`                                                  | `box-shadow`       |
| `--c-map-poi-translate-y`                       | `-12px`                                                                   | `transform`        |
| `--c-map-position-dot-color`                    | `var(--c-sys-color-surface-tooltip)`                                      | `color`            |
| `--c-map-position-dot-size`                     | `10px`                                                                    | `width`, `height`  |
| `--c-map-search-border-radius`                  | `var(--c-sys-radius-lg)`                                                  | `border-radius`    |
| `--c-map-search-box-padding-horizontal`         | `var(--c-sys-space-2)`                                                    | `padding`          |
| `--c-map-search-box-padding-vertical`           | `var(--c-sys-space-2)`                                                    | `padding`          |
| `--c-map-search-empty-color`                    | `var(--c-sys-color-content-tertiary)`                                     | `color`            |
| `--c-map-search-empty-padding`                  | `var(--c-sys-space-6)`                                                    | `padding`          |
| `--c-map-search-item-address-color`             | `var(--c-sys-color-content-tertiary)`                                     | `color`            |
| `--c-map-search-item-address-font-size`         | `var(--c-sys-font-size-xs)`                                               | `font-size`        |
| `--c-map-search-item-background-color-hover`    | `var(--c-sys-option-background-color-hover)`                              | `background-color` |
| `--c-map-search-item-background-color-selected` | `var(--c-sys-option-background-color-selected)`                           | `background-color` |
| `--c-map-search-item-border-radius`             | `var(--c-sys-radius-md)`                                                  | `border-radius`    |
| `--c-map-search-item-name-color`                | `var(--c-sys-color-content-primary)`                                      | `color`            |
| `--c-map-search-item-name-font-size`            | `var(--c-sys-font-size-sm)`                                               | `font-size`        |
| `--c-map-search-item-padding-horizontal`        | `var(--c-sys-space-4)`                                                    | `padding`          |
| `--c-map-search-item-padding-vertical`          | `var(--c-sys-space-3)`                                                    | `padding`          |
| `--c-map-search-margin`                         | `var(--c-sys-space-5)`                                                    | `margin`           |
| `--c-map-search-width`                          | `300px`                                                                   | `width`            |
| `--c-map-sheet-border-radius`                   | `var(--c-sys-radius-lg)`                                                  | `border-radius`    |
| `--c-map-sheet-header-padding-horizontal`       | `var(--c-sys-space-6)`                                                    | `padding`          |
| `--c-map-sheet-header-padding-vertical`         | `var(--c-sys-space-4)`                                                    | `padding`          |
| `--c-map-tips-background-color`                 | `color-mix(in srgb, var(--c-sys-color-surface-overlay) 82%, transparent)` | `background-color` |
| `--c-map-tips-border-radius`                    | `var(--c-sys-radius-pill)`                                                | `border-radius`    |
| `--c-map-tips-color`                            | `var(--c-sys-color-content-secondary)`                                    | `color`            |
| `--c-map-tips-font-size`                        | `var(--c-sys-font-size-xs)`                                               | `font-size`        |
| `--c-map-tips-padding-horizontal`               | `var(--c-sys-space-5)`                                                    | `padding`          |
| `--c-map-tips-padding-vertical`                 | `var(--c-sys-space-2)`                                                    | `padding`          |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-map-search-width: 320px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. The controls plugin bridges neutral `--sparknest-map-control-*` variables to `--c-sys-*` inside `&__viewport`; override `--sparknest-map-control-*` to customize controls independently. Internal variables are not public APIs.

<!-- component-css-variables:end -->
