---
permalink: /en/practices/card/
lang: en-US
title: Project cards
---

# Project cards

## When to use

Choose cards when people recognize a project by its name, owner and schedule. Use a consistent summary on each card and keep favorites separate from project status.

## Try the workflow

Favorite a project, select “Favorites only” and run the search. Change its owner or budget, then open the detail page to check the saved values. Clear the filters to see all active projects again.

<demo src="../../practices/__demos__/card/basic.en-US.vue"></demo>

## Use this example in a project

Copy the demo source into a Vue 3 single-file component with `@cedar-design/ui-vue` installed. It includes its component imports, styles, sample records and interaction logic. Data is local to this browser tab and survives a refresh when session storage is available.

To connect the six examples, mount them at their corresponding `/en/practices/<scenario>/` paths or adapt the navigation helper to your routes. Replace the sample persistence with your application's data service when integrating real records.

[Project details](/en/practices/detail/)
