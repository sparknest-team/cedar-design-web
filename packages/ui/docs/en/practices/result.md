---
permalink: /en/practices/result/
lang: en-US
title: Results and recovery
---

# Results and recovery

## When to use

Use standardized result and recovery views after form submissions, 403 permission blocks, 404 missing routes, 500 upstream timeouts, and empty filter queries.

## Best practices

- Every terminal or error screen must offer a concrete next action (retry request, apply for role permission, or clear active filters).

<demo src="../../practices/__demos__/result/basic.en-US.vue"></demo>

## Implementation boundaries

Standalone Vue 3 SFC built exclusively with `@cedar-design/ui-vue`.
