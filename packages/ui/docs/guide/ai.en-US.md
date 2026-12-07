---
title: AI quick start
permalink: /en/guide/ai/
lang: en-US
---

# AI quick start

Ask your coding assistant to look up the API for the Cedar Vue version installed in your project and read a Vue example in your preferred language.

**For assistants with MCP support**, connect to the Cedar website and call `list_versions` to see available releases. [Connect to Cedar Vue MCP](/en/guide/mcp/)

**For assistants with web access**, start with the site's documentation index and open the component Markdown as needed. [Use the LLM documentation index](/en/guide/llms/)

Try this request:

> Check which version of @cedar-design/ui-vue this project has installed. Read its English Select documentation and basic example, then implement a clearable device selector. Include the version you used.

## Find a best practice for a business page

Cedar's business scenarios are its official best practices. For a creation flow with draft recovery, call `search_practices` with a short workflow keyword or the id `form`, then call `get_practice` for that id. Read the workflow, Vue entry and local data and navigation modules. Preserve the paths and use the project's Cedar registration and Vue Router setup. For navigation after submission, retrieve the linked `detail` scenario from the same release.

Pass `locale: "en-US"` for the English dashboard, list, cards, details, multi-step form and results examples. Each English demo can be copied as a single Vue file. For example, search for “draft recovery”, then retrieve the [multi-step project form](/en/practices/form/).

### Instructions for a project's AGENTS.md

For assistants that read repository instructions, copy this section into the consuming project's `AGENTS.md`:

```markdown
## Cedar Vue

- Resolve the installed @cedar-design/ui-vue version from the project or lockfile. Pass that exact version and the requested locale to Cedar MCP.
- For business pages, call search_practices with a scenario or workflow keyword, then get_practice to read its intended use, workflow, entry and dependencies. Follow the returned routes for cross-page flows.
- For individual APIs use get_component, then get_demo to read the referenced Vue example.
- Name the scenario and version used and identify project-specific adaptations. Report missing versions or languages explicitly before choosing an alternative.
```

## Maintain official examples

Use a component example to explain a specific API or interaction. Use a business practice to explain the user's task, recommended component composition and integration points for data, routing and services. Reuse existing examples where possible. If multiple implementations fit a workflow, describe when to choose each under “When to use”. Each release collects the authored practice pages, their referenced examples and local modules.
