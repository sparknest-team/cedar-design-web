---
title: MCP setup
permalink: /en/guide/mcp/
lang: en-US
---

# MCP setup

Add a remote MCP server to your coding assistant with the URL `https://cedar.show/vue/mcp` and the **Streamable HTTP** transport. One endpoint serves component APIs, Vue examples and 11 business scenarios in Chinese and English for available releases. You can also browse [LLM documentation](/en/guide/llms/) and [business scenarios](/en/practices/).

## Configure your client

**Cursor** uses the project's `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "cedar-vue": { "url": "https://cedar.show/vue/mcp" }
  }
}
```

**VS Code** uses the project's `.vscode/mcp.json`:

```json
{
  "servers": {
    "cedar-vue": { "type": "http", "url": "https://cedar.show/vue/mcp" }
  }
}
```

Other remote MCP clients can use the same URL. Enable the server and call `list_versions` to see which releases are available.

## Query your project's version

Ask your assistant to read the exact installed version of `@cedar-design/ui-vue` from the consuming project or its lockfile. The remote server receives that value in the `version` argument. For example:

> Use Cedar Vue MCP to read the English Select documentation for my installed version. Fetch the multiple-selection demo referenced on that page and return the Vue source and version.

## Find components and business examples

| Tool | Purpose |
| --- | --- |
| `list_versions` | List releases synced to the website |
| `search_practices` | Find official business practices by scenario or keyword; omit the query to list them |
| `get_practice` | Read the workflow, routes, Vue entry and its local dependency sources |
| `search_components` | Find component ids by name or documentation keyword |
| `get_component` | Read the component Markdown, API tables and demo references |
| `get_demo` | Read the complete Vue source using the page's exact `src` |
| `generate_theme_from_seed` | Generate a contrast-safe W3C DTCG / OKLCH `StyleVars` theme object from brand and visual seeds |

Pass the same `version` and `locale` to all versioned lookup tools. The default locale is `zh-CN`; pass `en-US` for English. Results identify the snapshot version. Website links open the current documentation site.

Older snapshots still serve component queries. Practice tools return authored scenarios in the requested release and language. Pass `locale: "en-US"` for the 11 English business scenario guides and complete Vue sources in releases that include them. See [AI quick start](/en/guide/ai/) for project instructions.

## Verify the connection and version

- **No tools or an HTML response**: Check that the client uses remote HTTP (Streamable HTTP) and the URL ends in `/vue/mcp`. A connected client lists the tools above.
- **Unavailable version**: Call `list_versions`. A missing snapshot returns an error. Maintainers can backfill a release from its original tag.
- **A recently edited demo still shows old code**: Query the new release after publication and sync. Library contributors can use the repository's local stdio server to read working-tree edits immediately.
