<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-surface-page)',
    description: '页面底层画布背景',
    class: 'c-surface-page',
  },
  {
    properties: 'var(--c-sys-color-surface-default)',
    description: '卡片、表格与常规容器底色',
    class: 'c-surface-default',
  },
  {
    properties: 'var(--c-sys-color-surface-raised)',
    description: 'Dialog、Drawer 等抬升容器底色',
    class: 'c-surface-raised',
  },
  {
    properties: 'var(--c-sys-color-surface-elevated)',
    description: '更高层级嵌套容器底色',
    class: 'c-surface-elevated',
  },
  {
    properties: 'var(--c-sys-color-surface-overlay)',
    description: '下拉菜单、Popover 浮层底色',
    class: 'c-surface-overlay',
  },
  {
    properties: 'var(--c-sys-color-surface-muted)',
    description: '弱化区块与 filled 控件浅底',
    class: 'c-surface-muted',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
