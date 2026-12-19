# Theme token contract

Cedar and Maple use the same token model. Only the namespace (`c` / `mp`) and
platform defaults may differ.

## Layers

1. `ref`: raw palette and dimension values. Component styles must not consume
   this layer directly.
2. `sys`: stable product semantics such as `color-content-primary` and
   `control-height-md`. Brand, color-mode and density themes override this
   layer first.
3. Component: stable customization points using
   `--{namespace}-{component}-{part}-{property}-{state?}`.
4. `internal`: measurements and implementation details. These are not public
   API and must not appear in component documentation or theme packages.

## Rules

- A Cedar and Maple component with the same name exposes the same public token
  suffixes with the same meaning.
- Use full semantic words: `background`, `horizontal`, `disabled`; do not use
  `bg`, `x`, or `disable` in new public names.
- State is the final segment: `item-background-selected`.
- Size starts with `size-{xs|sm|md|lg|xl}`.
- Component defaults reference `sys` tokens. A literal is allowed only for a
  component-specific geometry that has no reusable semantic role.
- Platform differences belong in token values, never in token names.
- New or renamed contracts must be added to the cross-repository checker in
  `checks/style-vars-contract.mjs`.

Run `pnpm check:style-vars` before submitting changes.

品牌字体入口：`--c-sys-font-family`（默认 `initial`，未设置时保留原字体回退）。字体文件由业务通过 `@font-face` 配置，组件库不隐式请求品牌 CDN。

## Shape and corner radius

Corner roundness and control geometry follow three orthogonal layers:

1. **Theme & Design Tokens (`sys-radius-*` + component `*-radius`)**: Global brand and platform default corners belong in CSS tokens (`--c-sys-radius-sm | md | lg | pill` and component tokens such as `--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius`). Switching between rectangular and capsule-default brand skins only changes token values without changing component templates.
2. **Component `shape` prop**: Controls local geometric intent on an instance (`'default' | 'rounded' | 'pill' | 'circle'` on `Button`, `'default' | 'rounded' | 'pill'` on `ButtonGroup`, `Tag`, and `Search`). `'default'` inherits the active theme's component radius token; explicit `'rounded'`, `'pill'`, and `'circle'` support bidirectional overrides (including opting back into `'rounded'` inside a capsule-default theme).
3. **Component `variant` prop**: Strictly expresses visual surface hierarchy (fill, outline, tonal, text) and never controls outer corner roundness.

## Semantic content colors

Colored content uses the corresponding action or status color by default.
`content-brand` follows `action-primary`; `content-info`, `content-success`,
`content-warning` and `content-danger` follow their `status-*` roles. Button
text, outline and tonal foregrounds follow the matching solid fill. Named Tag
colors use palette step 6. Neutral body text and disabled text keep their own roles.
