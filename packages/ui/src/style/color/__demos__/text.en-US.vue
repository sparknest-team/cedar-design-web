<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-content-primary)',
    description: 'Headings, primary body text, and icons',
    class: 'c-content-primary',
  },
  {
    properties: 'var(--c-sys-color-content-secondary)',
    description: 'Secondary text, labels, and descriptions',
    class: 'c-content-secondary',
  },
  {
    properties: 'var(--c-sys-color-content-tertiary)',
    description: 'Muted captions, timestamps, and placeholders',
    class: 'c-content-tertiary',
  },
  {
    properties: 'var(--c-sys-color-content-decorative)',
    description: 'Decorative non-reading elements',
    class: 'c-content-decorative',
  },
  {
    properties: 'var(--c-sys-color-content-disabled)',
    description: 'Disabled text and icons',
    class: 'c-content-disabled',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
