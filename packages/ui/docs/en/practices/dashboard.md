---
permalink: /en/practices/dashboard/
lang: en-US
title: Operations dashboard
---

# Operations dashboard

## When to use

Use an operations dashboard when supervisors review regional KPIs, status breakdowns, and high-priority shift tasks under one shared scope switcher.

## Best practices

- Drive KPI cards (`Statistic`), composition bars (`ProgressGroup`), and pending queues (`List`) from the same top-level scope (`RadioGroup`).
- Keep the first screen focused on triage; push multi-field editing into list drawers or dedicated forms.

<demo src="../../practices/__demos__/dashboard/basic.en-US.vue"></demo>

## Implementation boundaries

Standalone Vue 3 SFC built exclusively with `@cedar-design/ui-vue`.
