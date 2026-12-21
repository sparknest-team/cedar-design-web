---
permalink: /en/practices/schedule/
lang: en-US
title: Inspection scheduling
---

# Inspection scheduling

## When to use

Use a visual scheduling calendar when dispatchers plan field inspections, firmware maintenance windows, and engineer shifts across days or weeks without slot collisions.

## Recommended components

- **Calendar timeline canvas**: `Scheduler`
- **Layer filter**: `PageHeader` + `RadioGroup`
- **Quick assignment dialog**: `Dialog` + `Form` + `PeopleSelect`

<demo src="../../practices/__demos__/schedule/basic.en-US.vue"></demo>

## Implementation boundaries

Standalone Vue 3 SFC built exclusively with `@cedar-design/ui-vue`.
