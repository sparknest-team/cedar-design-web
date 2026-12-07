---
lang: en-US
permalink: /en/guide/quickstart/
---

# Quick start

Start with an existing Vue 3 + Vite project and render a button with explicit imports. See [Import on demand](/en/guide/import-on-demand/) for automatic imports and other integration options.

## 1. Install

```shell
# npm
npm i @cedar-design/ui-vue @cedar-design/icons-vue

# pnpm
pnpm add @cedar-design/ui-vue @cedar-design/icons-vue
```

## 2. Render a component

Import the button and its styles in `App.vue`:

```vue
<script setup lang="ts">
import { Button } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/button/style'
</script>

<template>
  <Button status="primary">Confirm</Button>
</template>
```

The component style entry includes the required foundation styles. Run your project’s development command to see the button.

## Use a CDN

Save the following as `index.html` and open it in a browser. Click the button to increment the counter.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cedar CDN</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@cedar-design/ui-vue@1.7.1/umd/cedar.css">
</head>
<body>
  <div id="app">
    <c-button status="primary" @click="count++">Clicks {{ count }}</c-button>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/vue@3.5.46/dist/vue.global.prod.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@cedar-design/ui-vue@1.7.1/umd/cedar.js"></script>
  <script>
    Vue.createApp({ data: () => ({ count: 0 }) }).use(Cedar.default).mount('#app')
  </script>
</body>
</html>
```

UNPKG mirror · [JS](https://unpkg.com/@cedar-design/ui-vue@1.7.1/umd/cedar.js) · [CSS](https://unpkg.com/@cedar-design/ui-vue@1.7.1/umd/cedar.css)

## Next steps

- [Import on demand](/en/guide/import-on-demand/): configure automatic imports, manual imports or full registration.
- [Defaults and global configuration](/en/guide/configuration/): configure component defaults, overlay z-index and ripple behavior.
