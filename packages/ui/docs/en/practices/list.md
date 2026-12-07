---
permalink: /en/practices/list/
lang: en-US
title: Project list
---

# Project list

## When to use

Use a searchable list when operators need to find records by several criteria and act on the results. Keep the draft filters, applied filters and selected rows separate so that each batch action has a clear scope.

## Try the workflow

Search by project name, owner or ID and combine category and status filters. Edit a project, select multiple rows and archive them. Turn on “Show archived projects”, search again and restore a record. CSV export includes the filtered results across all pages.

<demo src="../../practices/__demos__/list/basic.en-US.vue"></demo>

## Use this example in a project

Copy the demo source into a Vue 3 single-file component with `@cedar-design/ui-vue` installed. It includes its component imports, styles, sample records and interaction logic. Data is local to this browser tab and survives a refresh when session storage is available.

To connect the six examples, mount them at their corresponding `/en/practices/<scenario>/` paths or adapt the navigation helper to your routes. Replace the sample persistence with your application's data service when integrating real records.

[Project details](/en/practices/detail/)
