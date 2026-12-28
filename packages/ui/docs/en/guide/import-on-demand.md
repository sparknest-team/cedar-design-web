---
lang: en-US
permalink: /en/guide/import-on-demand/
---

# Import on demand

This guide covers automatic on-demand imports, manual subpath imports, and full imports across **Vite**, **Rsbuild**, **Rspack**, **Webpack 5 / Vue CLI 5**, and **Rollup / Rolldown**, along with icons, directives, function APIs, TypeScript types, and stylesheets. Read [Quick start](/en/guide/quickstart/) first if you have not installed the package yet; for legacy Webpack 4 / Vue CLI 4 setups, see [Platforms and compatibility](/en/guide/platform/).

## Automatic On-Demand Imports (Recommended)

Cedar maintains `@cedar-design/resolver-vue`. Combined with `unplugin-vue-components` and `unplugin-auto-import`, components, standalone SVG icons, directives, function APIs, and component styles used in your templates and scripts are resolved automatically at build time.

```shell
pnpm add -D @cedar-design/resolver-vue unplugin-auto-import unplugin-vue-components
```

### Vite

```ts
// vite.config.ts
import { CedarResolver } from '@cedar-design/resolver-vue'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [CedarResolver()],
    }),
    Components({
      resolvers: [CedarResolver()],
    }),
  ],
})
```

### Rsbuild

Rsbuild is powered by Rspack under the hood. Register the `/rspack` plugins via `tools.rspack.plugins` in `rsbuild.config.ts`:

```ts
// rsbuild.config.ts
import { CedarResolver } from '@cedar-design/resolver-vue'
import { defineConfig } from '@rsbuild/core'
import { pluginVue } from '@rsbuild/plugin-vue'
import AutoImport from 'unplugin-auto-import/rspack'
import Components from 'unplugin-vue-components/rspack'

export default defineConfig({
  plugins: [pluginVue()],
  tools: {
    rspack: {
      plugins: [
        AutoImport({
          resolvers: [CedarResolver()],
        }),
        Components({
          resolvers: [CedarResolver()],
        }),
      ],
    },
  },
})
```

### Rspack CLI

When using `@rspack/cli` directly, add the `/rspack` plugins in `rspack.config.mjs` (or `rspack.config.ts`):

```js
// rspack.config.mjs
import { CedarResolver } from '@cedar-design/resolver-vue'
import { defineConfig } from '@rspack/cli'
import AutoImport from 'unplugin-auto-import/rspack'
import Components from 'unplugin-vue-components/rspack'
import { VueLoaderPlugin } from 'vue-loader'

export default defineConfig({
  plugins: [
    new VueLoaderPlugin(),
    AutoImport({
      resolvers: [CedarResolver()],
    }),
    Components({
      resolvers: [CedarResolver()],
    }),
  ],
})
```

### Webpack 5 / Vue CLI 5

Webpack 5 and Vue CLI 5 (`@vue/cli-service@^5`) natively support `package.json` `exports` conditions and dual-package resolution. Use the `/webpack` plugin entries:

```js
// webpack.config.js (Webpack 5)
const AutoImport = require('unplugin-auto-import/webpack')
const Components = require('unplugin-vue-components/webpack')
const { CedarResolver } = require('@cedar-design/resolver-vue')

module.exports = {
  plugins: [
    AutoImport.default({
      resolvers: [CedarResolver()],
    }),
    Components.default({
      resolvers: [CedarResolver()],
    }),
  ],
}
```

For Vue CLI 5, register the same plugins under `configureWebpack.plugins` in `vue.config.js`:

```js
// vue.config.js (Vue CLI 5)
const AutoImport = require('unplugin-auto-import/webpack')
const Components = require('unplugin-vue-components/webpack')
const { CedarResolver } = require('@cedar-design/resolver-vue')

module.exports = {
  configureWebpack: {
    plugins: [
      AutoImport.default({
        resolvers: [CedarResolver()],
      }),
      Components.default({
        resolvers: [CedarResolver()],
      }),
    ],
  },
}
```

### Rollup / Rolldown

When bundling sub-packages or micro-frontend modules, use the `/rollup` plugin entries (and mark host-shared `vue` as `external`):

```js
// rollup.config.mjs
import { CedarResolver } from '@cedar-design/resolver-vue'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/rollup'
import Components from 'unplugin-vue-components/rollup'

export default {
  external: ['vue'],
  plugins: [
    vue(),
    AutoImport({
      resolvers: [CedarResolver()],
    }),
    Components({
      resolvers: [CedarResolver()],
    }),
  ],
}
```

### Template Usage and Generated Imports

Once configured in any of the bundlers above, use components and icons directly in templates without manual imports:

```vue
<template>
  <c-button status="primary">Confirm</c-button>
  <c-icon :size="24">
    <c-icon-check-circle-fill />
  </c-icon>
</template>
```

The resolver emits canonical public subpath imports at compile time:

```ts
import { IconCheckCircleFill } from '@cedar-design/icons-vue/icon-check-circle-fill'
import { Button, Icon } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/button/style'
import '@cedar-design/ui-vue/icon/style'
```

Standalone SVG icons inherit `currentColor` and require no extra icon CSS; the `c-icon` container loads `@cedar-design/ui-vue/icon/style` on demand.

### Dynamic Icon Names and Explicit Registration

`<c-icon name="check-circle-fill" />` only looks up icons explicitly registered on the Vue application so it never pulls the full icon catalog automatically. Register only the icons needed dynamically:

```ts
// main.ts
import { createApp } from 'vue'
import { IconCheckCircleFill, IconWarning } from '@cedar-design/icons-vue'
import App from './App.vue'

const app = createApp(App)
app.component('IconCheckCircleFill', IconCheckCircleFill)
app.component('IconWarning', IconWarning)
app.mount('#app')
```

If your application truly needs arbitrary dynamic icon names, you can register the entire catalog explicitly (note that this bundles all icons):

```ts
import * as Icons from '@cedar-design/icons-vue'

for (const [name, component] of Object.entries(Icons)) {
  if (name.startsWith('Icon')) app.component(name, component)
}
```

### Using SVG Icons Directly

Every SVG icon in `@cedar-design/icons-vue` is a standalone tree-shakeable Vue component:

```vue
<script setup lang="ts">
import { IconDelete, IconEdit, IconSearch, IconShareExternal } from '@cedar-design/icons-vue'
</script>

<template>
  <IconEdit style="width: 1em; height: 1em; margin-right: 8px" />
  <IconShareExternal style="width: 1em; height: 1em; margin-right: 8px" />
  <IconDelete style="width: 1em; height: 1em; margin-right: 8px" />
  <IconSearch style="width: 1em; height: 1em; margin-right: 8px" />
</template>
```

Standalone SVG icons support `size`, `color`, `rotate`, and `spin` directly; wrap them with `c-icon` when you want unified container alignment or hit-area sizing.

### Function APIs and Directives

The same `CedarResolver()` instance resolves imperative APIs such as `Message`, `Dialog`, and `Notification` for `unplugin-auto-import` and injects their stylesheets automatically:

```ts
Message.success('Saved successfully')
```

It also resolves `v-c-loading` and `v-tooltip` automatically (the loading directive uses the `c-` prefix to avoid collisions with other libraries). Pass `CedarResolver({ autoImport: false })` or `CedarResolver({ directives: false })` if you need to disable either behavior.

## Manual On-Demand Imports

Without auto-import plugins, import named components from the root entry or public subpaths alongside their component styles. Modern bundlers tree-shake unused ESM exports automatically:

```vue
<script setup lang="ts">
import { IconCheckCircleFill } from '@cedar-design/icons-vue/icon-check-circle-fill'
import { Button } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/button/style'
</script>

<template>
  <Button status="primary">Confirm</Button>
  <IconCheckCircleFill :size="24" />
</template>
```

> **Avoid `babel-plugin-import` internal directory concatenation**: Legacy plugins such as `babel-plugin-import` rewrite imports into hardcoded physical directories like `@cedar-design/ui-vue/lib/button` or `@cedar-design/ui-vue/es/button`. Bypassing `package.json` `exports` causes `ERR_PACKAGE_PATH_NOT_EXPORTED` in modern bundlers (Webpack 5, Rspack, Rsbuild, Vite) or pulls CommonJS files that disable ESM tree-shaking. Always use official public subpaths (`@cedar-design/ui-vue/button` and `@cedar-design/ui-vue/button/style`) or `CedarResolver()`.

## Full Import

Full import registers all Cedar UI components and directives with the complete stylesheet, suitable for rapid prototypes or internal apps insensitive to bundle size:

```ts
// main.ts
import { createApp } from 'vue'
import Cedar from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'
import App from './App.vue'

createApp(App).use(Cedar).mount('#app')
```

Standalone SVG icons are not globally registered by the UI package; continue importing them explicitly or through `CedarResolver()`.

## TypeScript Configuration

Include the generated declaration files from `unplugin-vue-components` and `unplugin-auto-import` in `tsconfig.json`:

```json
{
  "include": ["src", "components.d.ts", "auto-imports.d.ts"]
}
```

`@cedar-design/ui-vue` ships paired `.d.ts` (ESM) and `.d.cts` (CommonJS) declarations, resolving out of the box under `"moduleResolution": "bundler"`, `"node16"`, and `"nodenext"`.

## Style Control

- **Disable duplicate per-component styles**: When `@cedar-design/ui-vue/style` is already loaded globally, set `CedarResolver({ importStyle: false })`.
- **Design tokens and semantic utilities in on-demand projects**: To use `--c-*` CSS variables or built-in color utilities (such as `c-content-primary` and `c-surface-raised`) without loading the full component stylesheet, import the lightweight foundation entry once:
  ```ts
  import '@cedar-design/ui-vue/utilities/style'
  ```
- **Optional CSS reset**: Component styles do not reset global HTML elements or `body` typography. Import `reset.css` explicitly if your application needs normalize rules:
  ```ts
  import '@cedar-design/ui-vue/reset.css'
  ```
