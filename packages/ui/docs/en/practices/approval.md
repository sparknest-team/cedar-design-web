---
permalink: /en/practices/approval/
lang: en-US
title: Approvals and workflows
---

# Approvals and workflows

## When to use

Use a master-detail approval workspace when reviewers process a queue of tariff, permission, or spare-part requests side by side with workflow steps, structured request summaries, and mandatory rejection reasons.

## Recommended components

- **Queue tabs and master-detail pane**: `Tabs` + `Split` + `List`
- **Workflow steps and fields**: `Steps` + `Descriptions`
- **Decision controls**: `Textarea` + `Button`

<demo src="../../practices/__demos__/approval/basic.en-US.vue"></demo>

## Implementation boundaries

Standalone Vue 3 SFC built exclusively with `@cedar-design/ui-vue`. Connect decision actions to your BPM or approval service.
