<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-border-subtle)',
    description: '弱分割线与浮层轻描边',
    class: 'c-border-subtle',
  },
  {
    properties: 'var(--c-sys-color-border-default)',
    description: '常规控件与卡片边框',
    class: 'c-border-default',
  },
  {
    properties: 'var(--c-sys-color-border-emphasis)',
    description: '悬停或中等强调边框',
    class: 'c-border-emphasis',
  },
  {
    properties: 'var(--c-sys-color-border-strong)',
    description: '强对比强调边框',
    class: 'c-border-strong',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
