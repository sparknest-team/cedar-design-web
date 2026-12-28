<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-border-subtle)',
    description: 'Subtle dividers and popup hairlines',
    class: 'c-border-subtle',
  },
  {
    properties: 'var(--c-sys-color-border-default)',
    description: 'Default control and card borders',
    class: 'c-border-default',
  },
  {
    properties: 'var(--c-sys-color-border-emphasis)',
    description: 'Hovered or emphasized borders',
    class: 'c-border-emphasis',
  },
  {
    properties: 'var(--c-sys-color-border-strong)',
    description: 'High-contrast strong borders',
    class: 'c-border-strong',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
