---
permalink: /guide/import-on-demand/
---

# 按需引入

本页集中说明在 **Vite**、**Rsbuild**、**Rspack**、**Webpack 5 / Vue CLI 5**、**Rollup / Rolldown** 等主流构建工具下的自动按需引入、手动按需引入和完整引入，以及图标、指令、函数 API 与样式的配置。尚未安装组件库时，请先阅读[快速开始](/guide/quickstart/)；涉及旧版 Webpack 4 / Vue CLI 4 存量工程接入时，请参阅[平台选择与兼容性](/guide/platform/)。

## 自动按需引入（推荐）

Cedar 提供官方维护的 `@cedar-design/resolver-vue`。配合 `unplugin-vue-components` 与 `unplugin-auto-import`，模板中使用到的组件、独立 SVG 图标、指令、函数 API 及对应组件样式会在编译时自动按需引入。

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

Rsbuild 底层基于 Rspack，在 `rsbuild.config.ts` 中通过 `tools.rspack.plugins` 挂载 `/rspack` 子路径插件即可：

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

直接使用 `@rspack/cli` 时，在 `rspack.config.mjs`（或 `rspack.config.ts`）中注册 `/rspack` 插件：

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

Webpack 5 与 Vue CLI 5（`@vue/cli-service@^5`）原生支持 `package.json` 的 `exports` 条件导出与双格式包解析，使用 `/webpack` 子路径插件即可：

```js
// webpack.config.js（Webpack 5）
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

如果使用 Vue CLI 5，在 `vue.config.js` 的 `configureWebpack.plugins` 中配置相同插件：

```js
// vue.config.js（Vue CLI 5）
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

构建业务子包或微前端模块时，可使用 `/rollup` 子路径插件（请将外部宿主共享的 `vue` 声明为 `external`）：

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

### 模板写法与编译产物

完成上述任一构建工具配置后，可直接在模板中使用组件与图标，无需手动导入：

```vue
<template>
  <c-button status="primary">确认</c-button>
  <c-icon :size="24">
    <c-icon-check-circle-fill />
  </c-icon>
</template>
```

Resolver 会在编译期自动生成标准的公开子路径导入：

```ts
import { IconCheckCircleFill } from '@cedar-design/icons-vue/icon-check-circle-fill'
import { Button, Icon } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/button/style'
import '@cedar-design/ui-vue/icon/style'
```

独立 SVG 图标通过 `currentColor` 继承容器颜色，因此图标子包不需要额外 CSS；`c-icon` 容器自身会按需加载 `@cedar-design/ui-vue/icon/style`。

### 动态名称与显式注册

`<c-icon name="check-circle-fill" />` 只查询显式注册到 Vue 应用的图标，组件内部不会导入图标全集。建议只注册动态场景实际需要的图标：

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

如果业务确实需要通过动态字符串渲染任意图标，可主动批量注册（注意该写法会将完整图标集打入产物）：

```ts
import * as Icons from '@cedar-design/icons-vue'

for (const [name, component] of Object.entries(Icons)) {
  if (name.startsWith('Icon')) app.component(name, component)
}
```

### 直接使用 SVG 图标

`@cedar-design/icons-vue` 中的每个 SVG 图标都是独立的 Vue 组件，支持直接导入并享受 Tree Shaking：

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

直接使用 SVG 图标时不会自动附带外层业务间距，组件自身仍支持 `size`、`color`、`rotate` 和 `spin`。需要统一控制容器对齐、字号继承或点击热区时，推荐使用 `c-icon` 包裹。

### 自动引入函数 API 与指令

同一个 `CedarResolver()` 会同时为 `unplugin-auto-import` 解析 `Message`、`Dialog`、`Notification` 等命令式函数 API，并自动注入对应样式：

```ts
Message.success('保存成功')
```

同时 `CedarResolver()` 也自动解析 `v-c-loading` 和 `v-tooltip` 指令，无需挂载第二个 Resolver（加载指令带 `c-` 前缀以避免与其他库冲突）。如需单独关闭，可传入 `CedarResolver({ autoImport: false })` 或 `CedarResolver({ directives: false })`。

## 手动按需引入

不使用自动导入插件时，可通过根入口具名导入或官方公开子路径导入组件与样式，现代打包器均会自动完成 ESM Tree Shaking：

```vue
<script setup lang="ts">
import { IconCheckCircleFill } from '@cedar-design/icons-vue/icon-check-circle-fill'
import { Button } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/button/style'
</script>

<template>
  <Button status="primary">确认</Button>
  <IconCheckCircleFill :size="24" />
</template>
```

> **不要使用 `babel-plugin-import` 硬拼接内部目录**：部分老项目曾使用 `babel-plugin-import` 将导入路径改写为 `@cedar-design/ui-vue/lib/button` 或 `@cedar-design/ui-vue/es/button`。这种跳过 `package.json` `exports` 直接拼接内部物理目录的做法在启用 `exports` 封装的现代构建工具（Webpack 5、Rspack、Rsbuild、Vite）下会触发 `ERR_PACKAGE_PATH_NOT_EXPORTED`，或落入 CommonJS 产物导致 Tree Shaking 失效。请始终使用官方公开子路径（如 `@cedar-design/ui-vue/button` 与 `@cedar-design/ui-vue/button/style`）或官方 `CedarResolver()`。

## 完整引入

完整引入会注册全部 Cedar UI 组件与指令并加载全量样式，适合快速原型或对首屏体积不敏感的后台应用：

```ts
// main.ts
import { createApp } from 'vue'
import Cedar from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'
import App from './App.vue'

createApp(App).use(Cedar).mount('#app')
```

独立 SVG 图标不会随 UI 包全量全局注册；请继续显式导入或配合 `CedarResolver()` 按需引入。

## TypeScript 配置

确保 `unplugin-vue-components` 与 `unplugin-auto-import` 生成的声明文件包含在 `tsconfig.json` 的 `include` 中：

```json
{
  "include": ["src", "components.d.ts", "auto-imports.d.ts"]
}
```

`@cedar-design/ui-vue` 同时提供 `.d.ts`（ESM）与 `.d.cts`（CommonJS）双格式类型声明，在 `"moduleResolution": "bundler"`、`"node16"` 与 `"nodenext"` 下均可零配置精确解析。

## 样式控制

- **关闭重复按需样式**：如果应用入口已引入全量 `@cedar-design/ui-vue/style`，可将 Resolver 设为 `CedarResolver({ importStyle: false })` 避免重复导入单组件 CSS。
- **按需项目加载设计变量与语义工具类**：按需引入组件时若需在业务样式中直接使用 `--c-*` 语义变量或内置颜色工具类（如 `c-content-primary`、`c-surface-raised`），可在入口单独引入轻量级基础样式：
  ```ts
  import '@cedar-design/ui-vue/utilities/style'
  ```
- **可选的全局重置**：组件样式默认不污染全局标签或 `body` 字体。如需基础 normalize 重置，可在应用入口显式引入：
  ```ts
  import '@cedar-design/ui-vue/reset.css'
  ```
