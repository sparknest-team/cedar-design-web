---
permalink: /en/practices/result/
lang: en-US
title: Results and recovery
---

# Results and recovery

## When to use

Use a result page when an operation has ended and the user needs a clear next action. Offer a retry for a temporary failure, link to the list for a missing record, or start a request when there are no projects.

## Try the workflow

Create a project in the form first. In the result selector, try a service error and retry, then try restricted access, a missing project and the empty state. On success, open the latest saved project. These states simulate responses locally.

<demo src="../../practices/__demos__/result/basic.en-US.vue"></demo>

## Use this example in a project

Copy the demo source into a Vue 3 single-file component with `@cedar-design/ui-vue` installed. It includes its component imports, styles, sample records and interaction logic. Data is local to this browser tab and survives a refresh when session storage is available.

To connect the six examples, mount them at their corresponding `/en/practices/<scenario>/` paths or adapt the navigation helper to your routes. Replace the sample persistence with your application's data service when integrating real records.

[Multi-step project form](/en/practices/form/)
