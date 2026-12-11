---
'@cedar-design/ui-vue': patch
---

Optimize Cedar Vue documentation site architecture:

- Upgrade `@sparknest/*-vue` to `^1.13.0` to enable built-in SSG route pre-rendering (`<title>`, `<meta name="description">`, and semantic pre-rendered Markdown HTML per route).
- Load `component-catalog.json` lazily as a static hashed JSON asset (`?url` + `fetch`) instead of bundling 2.3 MB JSON into JS chunks.
- Configure Rolldown `codeSplitting` vendor groups (`vendor-vue`, `vendor-docs-shell`, `vendor-highlight`) for better caching and smaller entry chunks.
