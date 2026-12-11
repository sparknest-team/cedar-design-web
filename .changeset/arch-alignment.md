---
'@cedar-design/ui-vue': patch
---

Upgrade `@sparknest/*-vue` tooling to `1.12.0`:

- Remove `patches/ui-build-js-target.patch` and `patchedDependencies` now that `jsTarget` and `minifyUmd` are built into `@sparknest/ui-build-vue`.
- Switch docs search in `DocsShell` to lazy `searchIndexUrl` (`/__docs-search.json`), trimming the docs entry bundle.
