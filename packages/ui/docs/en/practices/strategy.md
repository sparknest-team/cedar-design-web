---
permalink: /en/practices/strategy/
lang: en-US
title: Category tree and policy config
---

# Category tree and policy config

## When to use

Use a resizable left-tree / right-table configuration page when operational policies, protection thresholds, or pricing rules are scoped to a hierarchy of regions, station clusters, or device models.

## Recommended components

- **Resizable master-detail container**: `Split` + `Tree`
- **Scoped policy table**: `Section` + `Table` + `Switch`
- **Threshold editor**: `Drawer` + `Form`

<demo src="../../practices/__demos__/strategy/basic.en-US.vue"></demo>

## Implementation boundaries

Standalone Vue 3 SFC built exclusively with `@cedar-design/ui-vue`.
