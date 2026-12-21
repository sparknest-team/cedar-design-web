---
permalink: /en/practices/form/
lang: en-US
title: Multi-step project form
---

# Multi-step project form

## When to use

Use a multi-step form when a project request needs draft recovery, owner and schedule assignment (`PeopleSelect`, `DateRange`), and a final budget review before submission.

## Best practices

- Validate required fields and domain rules before advancing to the next step.
- Support explicit draft saving and draft recovery across refreshes, and keep inputs intact for in-place retry if submission fails.

<demo src="../../practices/__demos__/form/basic.en-US.vue"></demo>

## Implementation boundaries

Standalone Vue 3 SFC built exclusively with `@cedar-design/ui-vue`.
