---
permalink: /en/practices/dashboard/
lang: en-US
title: Team dashboard
---

# Team dashboard

## When to use

Use the dashboard when a team needs to review its budget and outstanding work, then open the records behind those numbers. Apply one category filter to the metrics, task queue and recent activity.

## Try the workflow

Choose a category and note the number of projects in scope. Deliver a pending project, then check the completion rate and activity log. Open the project list or details to see the same change.

<demo src="../../practices/__demos__/dashboard/basic.en-US.vue"></demo>

## Use this example in a project

Copy the demo source into a Vue 3 single-file component with `@cedar-design/ui-vue` installed. It includes its component imports, styles, sample records and interaction logic. Data is local to this browser tab and survives a refresh when session storage is available.

To connect the six examples, mount them at their corresponding `/en/practices/<scenario>/` paths or adapt the navigation helper to your routes. Replace the sample persistence with your application's data service when integrating real records.

[Project list](/en/practices/list/)
