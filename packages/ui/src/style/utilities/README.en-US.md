---
lang: en-US
permalink: /en/guide/style/utilities/
---

# Style Utilities

Cedar and Maple share consistent utility semantics with library-prefixed classes (`c-*` / `mp-*`) and CSS variables (`--c-*` / `--mp-*`).

## Corner Radius and Component Shape Boundaries

- **Custom layout containers**: Use atomic radius utilities or System radius tokens (`--c-sys-radius-sm / md / lg / pill`).
- **Interactive component defaults**: Driven by theme presets and public component radius tokens (`--c-button-border-radius`, `--c-tag-border-radius`, `--c-search-field-border-radius`); see [Theme Customization](/en/themes/).
- **Per-instance geometry**: Pass the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than forcing utility classes onto component internals; `variant` controls visual surface hierarchy only.

## Basic examples

### Overview

<demo src="./__demos__/overview.vue"></demo>
