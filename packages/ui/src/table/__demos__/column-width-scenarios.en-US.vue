<script setup lang="ts">
import { ref } from 'vue'
import type { TableColumnData } from '@cedar-design/ui-vue'

const tableWidth = ref('100%')
const data = [{ key: '1', name: 'Equipment inspection', owner: 'Alex Zhang', status: 'Active' }]
const base: TableColumnData[] = [
  { title: 'Task', dataIndex: 'name' },
  { title: 'Owner', dataIndex: 'owner' },
  { title: 'Status', dataIndex: 'status' },
]
const scenarios = [
  {
    title: 'Automatic column width',
    description: 'Each column starts at 80px as the basis for dividing the remaining space evenly.',
    columns: base,
  },
  {
    title: 'Use for all minWidth',
    description: 'Press 160 : 80 : 80 base widths to distribute the remaining space.',
    columns: base.map((column, index) => ({ ...column, minWidth: index === 0 ? 160 : 80 })),
  },
  {
    title: 'Mix fixed and flexible columns',
    description: 'Owner and status each retain 120px, The task column fills remaining space.',
    columns: base.map((column, index) => ({ ...column, ...(index === 0 ? { minWidth: 160 } : { width: 120 }) })),
  },
  {
    title: 'Specify all width',
    description:
      'When combined column widths are smaller than the container, Cedar Expand data columns proportionally to fill the container.',
    columns: base.map((column, index) => ({ ...column, width: index === 0 ? 160 : 80 })),
  },
  {
    title: 'Combined column widths exceed the container',
    description: 'Each of the three columns 280px, retains column widths and scrolls horizontally without scroll.x.',
    columns: base.map((column) => ({ ...column, width: 280 })),
  },
  {
    title: 'Pinned columns and mixed widths',
    description:
      'Pinned on both sides 140px, 120px, Middle column minWidth is 440px; No need for scroll.x, A sticky bottom scrollbar follows the table.',
    columns: [
      { ...base[0], width: 140, fixed: 'left' as const },
      { ...base[1], minWidth: 440 },
      { ...base[2], width: 120, fixed: 'right' as const },
    ],
    sticky: true,
  },
  {
    title: 'Selection, flexible and extra columns',
    description: 'Selection column retains 40px, Extra columns retain 28px, The task column gets the remaining space.',
    columns: base.map((column, index) => ({ ...column, ...(index === 0 ? { minWidth: 160 } : { width: 120 }) })),
    operations: true,
  },
]
</script>

<template>
  <div class="column-width-scenarios">
    <c-radio-group v-model="tableWidth" type="button" aria-label="Table width">
      <c-radio value="480px">Fixed width 480px</c-radio>
      <c-radio value="100%">100% Width</c-radio>
      <c-radio value="360px">Narrow screen 360px</c-radio>
    </c-radio-group>
    <section v-for="scenario in scenarios" :key="scenario.title">
      <h4>{{ scenario.title }}</h4>
      <p>{{ scenario.description }}</p>
      <c-table
        :columns="scenario.columns"
        :data="data"
        :style="{ width: tableWidth }"
        :pagination="scenario.sticky ? { pageSize: 5 } : false"
        :sticky-pagination="scenario.sticky ? 0 : false"
        :row-selection="scenario.operations ? { width: 40 } : undefined"
        :extra-column="scenario.operations"
      />
    </section>
  </div>
</template>

<style scoped>
.column-width-scenarios {
  width: 640px;
  max-width: 100%;
}
.column-width-scenarios > section {
  margin-top: 24px;
}
h4 {
  margin: 0 0 8px;
}
p {
  margin: 0 0 12px;
}
</style>
