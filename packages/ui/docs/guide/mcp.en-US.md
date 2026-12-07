---
title: MCP setup and troubleshooting
permalink: /en/guide/mcp/
lang: en-US
---

# MCP setup and troubleshooting

## Local setup

Use a Cedar Vue checkout containing `scripts/mcp` and the Node.js version specified by the project. Install the MCP dependencies and verify the connection from the repository root.

```sh
npm ci --prefix scripts/mcp
node --test scripts/mcp/server.test.mjs
```

Add a stdio server to your coding assistant. For clients using the `mcpServers` format, replace the script path below with its absolute path on your machine. In a setup form, enter the command and argument separately. If your desktop app cannot find Node, use the absolute path to the Node executable.

```json
{
  "mcpServers": {
    "cedar-vue": {
      "command": "node",
      "args": ["/absolute/path/to/cedar-design-web/scripts/mcp/server.mjs"]
    }
  }
}
```

Enable the server and ask “Use the Cedar Vue MCP to read the English Select documentation and return its basic Vue example.” Inspect the results of `get_component` and `get_demo`. Use `search_components` to find a component id. All three tools default to Chinese. Pass `locale: "en-US"` for English.

## Updates and team access

Each call reads the current checkout. Save an existing demo and call `get_demo` again to see the edit. For a new demo, add a reference in the component Markdown for the corresponding language. Removing the reference removes access through that page. Earlier tool results retain the content returned at the time.

Teammates can obtain a checkout containing the server, install the dependencies and configure their own local path. Sync changes into each checkout to receive shared updates. Choose a revision matching the component library used by the consuming project. The test command verifies discovery, both languages and file updates over an existing client connection.
