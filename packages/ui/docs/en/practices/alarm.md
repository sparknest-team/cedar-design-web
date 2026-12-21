---
permalink: /en/practices/alarm/
lang: en-US
title: Alarms and tickets
---

# Alarms and tickets

## When to use

Use an alarm and ticket console when operators monitor severity-graded device alerts, dispatch field engineers in a context drawer, and track troubleshooting timelines without leaving the live table.

## Recommended components

- **Severity banner and filter**: `Alert` + `RadioGroup` (`P0`, `P1`, `P2`)
- **Live queue**: `Table` + `Tag`
- **Contextual dispatch drawer**: `Drawer` + `Descriptions` + `PeopleSelect` + `Timeline`

<demo src="../../practices/__demos__/alarm/basic.en-US.vue"></demo>

## Implementation boundaries

Copy this standalone Vue 3 SFC into any project with `@cedar-design/ui-vue` installed. Replace the in-memory ticket list with your alert stream or ticketing API.
