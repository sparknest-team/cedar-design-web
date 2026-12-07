---
permalink: /guide/quickstart/
---

# 快速开始

本页以已有的 Vue 3 + Vite 项目为起点，先通过显式导入运行一个按钮。自动按需引入等完整配置统一放在[按需引入](/guide/import-on-demand/)。

## 1. 安装

```shell
# npm
npm i @cedar-design/ui-vue @cedar-design/icons-vue

# pnpm
pnpm add @cedar-design/ui-vue @cedar-design/icons-vue
```

## 2. 使用第一个组件

在 `App.vue` 中导入按钮及其样式：

```vue
<script setup lang="ts">
import { Button } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/button/style'
</script>

<template>
  <Button status="primary">确认</Button>
</template>
```

组件样式入口会带入所需的基础样式。启动项目已有的开发命令，即可看到按钮。

## 通过 CDN 使用

将下面的代码保存为 `index.html`，用浏览器打开。点击按钮即可看到计数增加。

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cedar CDN</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@cedar-design/ui-vue@1.7.1/umd/cedar.css">
</head>
<body>
  <div id="app">
    <c-button status="primary" @click="count++">点击次数 {{ count }}</c-button>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/vue@3.5.46/dist/vue.global.prod.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@cedar-design/ui-vue@1.7.1/umd/cedar.js"></script>
  <script>
    Vue.createApp({ data: () => ({ count: 0 }) }).use(Cedar.default).mount('#app')
  </script>
</body>
</html>
```

UNPKG 备用地址 · [JS](https://unpkg.com/@cedar-design/ui-vue@1.7.1/umd/cedar.js) · [CSS](https://unpkg.com/@cedar-design/ui-vue@1.7.1/umd/cedar.css)

## 下一步

- [按需引入](/guide/import-on-demand/)：配置推荐的自动导入，或选择手动、完整引入。
- [默认值与全局配置](/guide/configuration/)：统一组件默认值、浮层起始层级和波纹开关。
