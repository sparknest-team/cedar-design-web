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

Cedar's business scenarios are its official best practices, covering 6 core base patterns (operations dashboard, query list, resource cards, business detail, step form, and results & recovery) plus 5 domain workflows (alarms & incident ops, approvals & workflow, warehouse & asset flow, hierarchy & strategy, and inspection scheduling). [Browse all 11 business scenarios](/en/practices/)

For a creation flow with draft recovery and retryable submission, call `search_practices` with a short workflow keyword or the id `form`, then call `get_practice` for that id ([view Step Form](/en/practices/form/)). Read the workflow, Vue entry and local data and navigation modules. Preserve the paths and use the project's Cedar registration and Vue Router setup. For post-submission receipts or detail views, retrieve `result` or `detail` from the same release.

Pass `locale: "en-US"` for English scenario guides and complete single-file Vue examples across all 11 business scenarios.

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
