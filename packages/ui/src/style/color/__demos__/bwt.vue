<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { columns } from './columns'

const data = reactive([
  {
    properties: 'var(--c-sys-color-content-on-dark)',
    description: '已确认深色表面上的反差浅色文字与图标',
    class: 'c-content-on-dark',
    previewBg: '#232324',
  },
  {
    properties: 'var(--c-sys-color-content-on-bright)',
    description: '已确认亮色表面上的深色文字与图标（暗色模式下亦保持深色）',
    class: 'c-content-on-bright',
    previewBg: '#ffffff',
  },
  {
    properties: 'transparent',
    description: '透明背景重置',
    class: 'c-bg-transparent',
  },
])
</script>
<style lang="less">
@import '../index.less';
</style>
