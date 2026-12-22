---
lang: en-US
permalink: /en/guide/style/alignment/
---

# Container and Form Alignment

Cedar (desktop) and Maple (mobile) share a unified cross-platform **container inset scale, three-tier spacing ownership model, and explicit `flush` container contract**. Whether rendering standalone cards and lists or nesting borderless `List`, read-only fields, and in-place click-edit fields inside `Card`, `Section`, `Collapse`, `Tabs`, `Drawer`, or `Dialog`, headings, labels, body copy, and dividers stay locked to a single vertical keyline with **zero cross-component DOM coupling**.

---

## Core Principle: Three-Tier Spacing Ownership

Never stack horizontal padding across flow wrappers and surface containers at the same time:

| Tier | Representative Components | Default Horizontal Inset (`md`) | Responsibility |
| --- | --- | --- | --- |
| **1. Surface Container** | `Card`, `Section(outline \| tonal)`, `List`, `Collapse`, Maple `Cell` | **`16px`** (`--{p}-sys-space-6`) | Owns background, border, or full-row hit targets across the five-step scale: `xs: 8px`, `sm: 12px`, `md: 16px`, `lg: 20px`, `xl: 24px` |
| **2. Pure Flow Wrapper** | `Form`, `Section(plain \| heading-line)`, `PageHeader` | **`0px`** | Has no card border or fill; uses `padding-inline: 0` symmetrically so children align directly to the parent content box |
| **3. Field Control** | `readPretty`, `edit-mode="click \| dblclick \| popup"`, borderless inputs | **`0px`** text keyline | Read-only text and deferred-edit triggers start at `0px`; hover capsules expand outward internally |

---

## Scenario 1: Unified `16px` Keyline Across Standalone Containers

When `Card`, `Section(variant="outline" | "tonal")`, `List`, and `Collapse` stack vertically on a page, their default `md` headings, list item copy, and collapse header icons align at **`16px`** (`--c-sys-space-6` / `--mp-sys-space-6`), eliminating the jagged edges previously caused by mixing `12px`, `13px`, `16px`, and `20px`.

<img src="../../../assets/alignment/06-cedar-containers-and-nested-list.png" alt="Before and after comparison of Cedar standalone container alignment and Card flush with borderless List" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

<img src="../../../assets/alignment/03-maple-standalone-containers.png" alt="Before and after comparison unifying standalone Maple containers to a 16px horizontal keyline" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## Scenario 2: Symmetric `0px` Edges on `Section(plain)`

`Section(variant="plain" | "heading-line")` is a pure flow grouping wrapper rather than a card surface. Both its header and `.c-section__surface` / `.mp-section__surface` keep `0px` horizontal padding on both sides so trailing header actions (`extra`) align flush with form controls below.

<img src="../../../assets/alignment/04-maple-section-plain-asymmetry.png" alt="Before and after comparison fixing Section plain trailing padding asymmetry" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## Scenario 3: In-Place Deferred Editing & Form Cell Mode Keylines

### Desktop (Cedar): Internal Hover Capsule Expansion for `edit-mode="click" | "dblclick"`

In mixed detail/edit forms, `edit-mode="click"` or `"dblclick"` rows frequently sit directly above or below `read-pretty` fields. To keep a comfortable hover capsule and trailing edit icon while locking the value text to the exact `0px` keyline of read-only rows, `.c-field-presentation__reference` applies **`margin-inline: -8px; padding: 0 8px`** inside `.c-field-presentation__reference-group`, preserving overlay anchor geometry with zero layout jump on edit activation.

<img src="../../../assets/alignment/05-cedar-click-edit-vs-readpretty.png" alt="Before and after comparison aligning Cedar click-edit hover capsule with readPretty fields" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

### Mobile (Maple): Form Cell Mode & Zero-Inset `edit-mode="popup"`

Mobile `Form` (`layout="horizontal"` + `item-divider`) adds no outer inline padding of its own, sharing the `16px` keyline with `Cell` inside a `16px` page container or `Card`. Meanwhile, `edit-mode="popup"` sets `.mp-field-presentation__reference` horizontal padding to `0`, matching `Input(variant="standard")` and `read-pretty`.

<img src="../../../assets/alignment/02-maple-form-cell-mode-mismatch.png" alt="Before and after comparison aligning Maple Form Cell mode and popup edit triggers" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## Scenario 4: Explicit `flush` Containers for Borderless `List` and `Cell`

When a borderless `List(:bordered="false")`, mobile `Cell`, or full-width `Table` is placed inside a padded outer container:

1. **Without `flush`**: Parent `16px` + child `16px` compound into a `32px` double indent;
2. **Setting `padding-inline: 0` on the child row (anti-pattern)**: Full-row hover backgrounds, dividers, and touch ripples get clipped at the parent's `16px` padding boundary;
3. **Cross-component negative-margin CSS selectors (anti-pattern)**: Breaks across intermediate wrapper divs and tightly couples components to private DOM structures.

### Unified Solution: Enable `flush` on the Outer Container

Every padded container exposes a unified **`flush`** prop that **clears padding on the container body while preserving `16px` insets on headers and footers**. Nested `List` and `Cell` items keep their native `16px` padding—giving full-bleed hover/ripple feedback, edge-to-edge dividers, and a locked `16px` text keyline regardless of intermediate DOM wrappers:

<img src="../../../assets/alignment/01-maple-cell-in-card-solution.png" alt="Comparison of double indent, padding: 0 clipped ripple, and explicit Card flush for full-row items" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

### Container `flush` Support Matrix

| Container | `flush` Behavior | Group Inheritance & Per-Item Override |
| --- | --- | --- |
| `Card` | Clears body padding and leading/trailing gaps when header/footer is absent; preserves header & footer insets | — |
| `Section` | Clears body padding while preserving header insets (`plain` / `heading-line` are already `0` and remain `0`) | — |
| `Collapse` / `CollapseItem` | Clears expanded panel content padding while preserving collapse header insets | `CollapseItem` inherits `Collapse` `flush` by default and accepts `:flush="true \| false"` per item |
| `Tabs` / `TabPane` / `TabItem` | Clears default panel content block padding (and inline-start offset in vertical tabs) | `TabPane` / `TabItem` inherits `Tabs` `flush` by default and accepts `:flush="true \| false"` per panel |
| `Drawer` | Clears drawer body padding while preserving header and footer `16px` insets | Supported on component and `Drawer.open({ flush: true })` |
| `Dialog` | Clears body padding in standard (non-`simple`) mode while preserving header and footer insets | Supported on component and `Dialog.open({ simple: false, flush: true })` |

*(Note: `Paper`, `Form`, `Layout`, `Split`, `ResizeBox`, and `Scrollbar` already have `0` body padding by default and require no `flush` prop.)*

### Practical Examples

```html
<!-- 1. Card / Section hosting a borderless List -->
<c-card title="Node Inspection Checklist" top-divider flush>
  <c-list :bordered="false" split>
    <c-list-item>Core gateway node us-east-1</c-list-item>
    <c-list-item>Edge cache cluster ap-tokyo-2</c-list-item>
  </c-list>
</c-card>

<!-- 2. Collapse: group-level flush with per-item :flush="false" override -->
<c-collapse v-model="activeKeys" flush>
  <c-collapse-item name="clusters" title="Active Clusters (Full-Bleed List)">
    <c-list :bordered="false" split>
      <c-list-item>East production cluster prod-sh-01</c-list-item>
      <c-list-item>North DR cluster dr-bj-02</c-list-item>
    </c-list>
  </c-collapse-item>
  <c-collapse-item name="policy" title="Maintenance Window (Padded Copy)" :flush="false">
    Rolling kernel patch upgrades run every Thursday between 02:00 and 04:00.
  </c-collapse-item>
</c-collapse>

<!-- 3. Drawer + Tabs composition -->
<c-drawer v-model:open="drawerOpen" title="Instance Details" top-divider flush>
  <c-tabs default-value="events">
    <c-tab-pane name="events" title="Event Stream" flush>
      <c-list :bordered="false" split>
        <c-list-item>00:12 Auto-scaling completed</c-list-item>
        <c-list-item>00:08 Health check passed</c-list-item>
      </c-list>
    </c-tab-pane>
    <c-tab-pane name="notes" title="Notes">
      <div style="padding: 0 16px;">Padded tabs keep their default vertical rhythm.</div>
    </c-tab-pane>
  </c-tabs>
</c-drawer>
```

---

## Mandatory Checklist for Future Component Changes

Every future addition or modification to containers, lists, and form components must satisfy these rules:

1. **Five-step inset scale**: Any bordered or filled surface container must follow `xs(8px) / sm(12px) / md(16px) / lg(20px) / xl(24px)` horizontal insets.
2. **Zero-coupling `flush` contract**: Any container with default body padding must expose `flush?: boolean` to zero out body padding (compound containers such as `Collapse` and `Tabs` must support group inheritance plus per-item boolean overrides); **never write cross-component negative-margin selectors to cancel parent padding**.
3. **Zero horizontal padding on flow wrappers**: Unbordered layout wrappers must never add asymmetric or implicit inline padding.
4. **Outward hit-target expansion**: Hover capsules on deferred-edit controls must use negative `margin-inline` paired with equal `padding-inline` inside the anchor wrapper so text stays anchored at `0px` without shifting popup coordinates.
