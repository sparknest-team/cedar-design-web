<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-surface-page)',
    description: 'Base page canvas background',
    class: 'c-surface-page',
  },
  {
    properties: 'var(--c-sys-color-surface-default)',
    description: 'Cards, tables, and default containers',
    class: 'c-surface-default',
  },
  {
    properties: 'var(--c-sys-color-surface-raised)',
    description: 'Raised containers such as Dialog and Drawer',
    class: 'c-surface-raised',
  },
  {
    properties: 'var(--c-sys-color-surface-elevated)',
    description: 'Higher-elevation nested containers',
    class: 'c-surface-elevated',
  },
  {
    properties: 'var(--c-sys-color-surface-overlay)',
    description: 'Floating dropdowns and popovers',
    class: 'c-surface-overlay',
  },
  {
    properties: 'var(--c-sys-color-surface-muted)',
    description: 'Muted sections and filled inputs',
    class: 'c-surface-muted',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
