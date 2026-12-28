<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-surface-muted)',
    description: '最浅弱化填充底',
    class: 'c-surface-muted',
  },
  {
    properties: 'var(--c-sys-color-fill-subtle)',
    description: '浅填充 / 轻悬停底色',
    class: 'c-fill-subtle',
  },
  {
    properties: 'var(--c-sys-color-fill-default)',
    description: '常规中性填充 / 轨道底槽',
    class: 'c-fill-default',
  },
  {
    properties: 'var(--c-sys-color-fill-strong)',
    description: '强中性填充 / 占位头像底',
    class: 'c-fill-strong',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
