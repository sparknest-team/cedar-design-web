<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-content-primary)',
    description: '标题、主要正文及主图标',
    class: 'c-content-primary',
  },
  {
    properties: 'var(--c-sys-color-content-secondary)',
    description: '次要正文、表单标签与辅助说明',
    class: 'c-content-secondary',
  },
  {
    properties: 'var(--c-sys-color-content-tertiary)',
    description: '弱提示、时间戳与占位说明',
    class: 'c-content-tertiary',
  },
  {
    properties: 'var(--c-sys-color-content-decorative)',
    description: '非阅读类装饰图形元素',
    class: 'c-content-decorative',
  },
  {
    properties: 'var(--c-sys-color-content-disabled)',
    description: '禁用态文字与图标',
    class: 'c-content-disabled',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
