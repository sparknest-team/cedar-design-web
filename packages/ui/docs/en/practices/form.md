---
permalink: /en/practices/form/
lang: en-US
title: Multi-step project form
---

# Multi-step project form

## When to use

Use a multi-step form when a project request needs draft recovery and a budget review before submission. Validate required fields before advancing and allow a retry from the review step.

## Try the workflow

Continue with an empty name to see validation. Enter a name and owner, set the schedule and budget, and save a draft. Refresh this tab and restore it. At review, simulate a failed submission and retry. Open the new project from the success screen.

<demo src="../../practices/__demos__/form/basic.en-US.vue"></demo>

## Use this example in a project

Copy the demo source into a Vue 3 single-file component with `@cedar-design/ui-vue` installed. It includes its component imports, styles, sample records and interaction logic. Data is local to this browser tab and survives a refresh when session storage is available.

To connect the six examples, mount them at their corresponding `/en/practices/<scenario>/` paths or adapt the navigation helper to your routes. Replace the sample persistence with your application's data service when integrating real records.

[Project details](/en/practices/detail/)
