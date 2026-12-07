---
permalink: /en/practices/detail/
lang: en-US
title: Project details
---

# Project details

## When to use

Use one detail page to manage information, delivery tasks and history for a single project. Address it by project ID so links from list and card views open the same record.

## Try the workflow

Open a project, edit its details and cancel to confirm that the original values are retained. Save an edit, complete a task and add an update. Check progress and activity in the dashboard. Archived records can be restored from the list.

<demo src="../../practices/__demos__/detail/basic.en-US.vue"></demo>

## Use this example in a project

Copy the demo source into a Vue 3 single-file component with `@cedar-design/ui-vue` installed. It includes its component imports, styles, sample records and interaction logic. Data is local to this browser tab and survives a refresh when session storage is available.

To connect the six examples, mount them at their corresponding `/en/practices/<scenario>/` paths or adapt the navigation helper to your routes. Replace the sample persistence with your application's data service when integrating real records.

[Team dashboard](/en/practices/dashboard/)
