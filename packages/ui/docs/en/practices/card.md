---
permalink: /en/practices/card/
lang: en-US
title: Resource cards
---

# Resource cards

## When to use

Use resource cards when users visually scan device load bars, online status tags, and capability labels across gateways or stations rather than comparing dense tabular numbers.

## Best practices

- Fix card visual slots (header status, load indicator, controlled `OverflowList` tags, and at most two footer actions) so grid rows maintain uniform height.

<demo src="../../practices/__demos__/card/basic.en-US.vue"></demo>

## Implementation boundaries

Standalone Vue 3 SFC built exclusively with `@cedar-design/ui-vue`.
