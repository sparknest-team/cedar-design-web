<template>
  <c-space direction="column" block size="md">
    <c-alert status="info">
      Preset injects the theme at build time. Fixed utility classes provide CSS.Both can be used together.
    </c-alert>
    <c-table :columns="columns" :data="data" :pagination="false" />
  </c-space>
</template>

<script lang="ts" setup>
const columns = [
  { title: 'Capability', dataIndex: 'kind' },
  { title: 'Example', dataIndex: 'example' },
  { title: 'Description', dataIndex: 'note' },
]

const data = [
  {
    kind: 'Preset color',
    example: 'c-bg-primary / c-text-success',
    note: 'Requires configuration @cedar-design/preset-*',
  },
  {
    kind: 'Preset font size',
    example: 'c-text-xs / c-text-lg',
    note: 'Mount --c-font-size-*',
  },
  {
    kind: 'Preset Breakpoint',
    example: 'sm: / md: / lg: / xl:',
    note: 'Match design values',
  },
  {
    kind: 'Fixed Utilities',
    example: 'c-content-primary / c-surface-muted',
    note: 'utilities Semantic color without Uno/TW',
  },
]
</script>
