<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-surface-muted)',
    description: 'Softest muted fill',
    class: 'c-surface-muted',
  },
  {
    properties: 'var(--c-sys-color-fill-subtle)',
    description: 'Subtle neutral fill / hover feedback',
    class: 'c-fill-subtle',
  },
  {
    properties: 'var(--c-sys-color-fill-default)',
    description: 'Default neutral fill / tracks',
    class: 'c-fill-default',
  },
  {
    properties: 'var(--c-sys-color-fill-strong)',
    description: 'Strong neutral fill / avatar placeholders',
    class: 'c-fill-strong',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
