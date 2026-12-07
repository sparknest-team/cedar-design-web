<template>
  <c-space direction="column" size="md">
    <c-alert type="info" :show-icon="false">
      Grouped columns: left <code>Priority</code> frozen, right <code>Status</code> Frozen; <code>Name</code>,
      <code>Updated at</code> Set only <code>min-width</code> as a flexible column. The table fills its container.:
      <code>fit</code> When enabled, distribute remaining space by min-width to flexible columns. Otherwise, expand in
      proportion to column widths.; extra-column Fixed 28px Exclude from allocation.<code>table-layout="auto"</code>
      hour colgroup Skip rendering <code>col</code>, The browser sizes columns to fit content. Resize handles appear
      only in <code>fixed</code> Layout available).
    </c-alert>

    <c-space wrap size="16px" align="center">
      <c-button status="secondary" size="sm" @click="open">Manage columns</c-button>
      <c-link @click="resetToDefault">Reset</c-link>
      <c-switch v-model="fit" checked-text="fit" unchecked-text="fit" size="sm" />
      <c-switch v-model="isFixedLayout" checked-text="fixed" unchecked-text="auto" size="sm" />
      <span style="color: var(--c-color-text-3); margin-left: 8px"> Active {{ leafColumns.length }} Column </span>
    </c-space>

    <c-space wrap size="8px" align="center">
      <c-tag v-for="col in leafColumns" :key="col.dataIndex" size="sm" color="gray">
        {{ col.title }}
        <template v-if="col.width"> · {{ col.width }}px</template>
        <template v-if="col.fixed"> ({{ col.fixed === 'left' ? 'Pinned left' : 'Pinned right' }})</template>
      </c-tag>
    </c-space>

    <c-table
      v-model:columns="columns"
      extra-column
      column-resizable
      :data="data"
      :pagination="false"
      :bordered="{ cell: true, headerCell: true }"
      :fit="fit"
      :table-layout="tableLayout"
      size="xs"
      @column-resize="handleColumnResize"
    >
      <template #extra-column-header>
        <c-button variant="text" size="xs" aria-label="Manage columns" @click="open">
          <c-icon-settings />
        </c-button>
      </template>
      <template #extra-column-cell />

      <template #header-cell-actions="{ column, dataIndex }">
        <HeaderAction :data-index="dataIndex" :column="column" />
      </template>

      <template #priority="{ record }">
        <c-tag :color="priorityColor(record.priority)" size="sm">{{ record.priority }}</c-tag>
      </template>
      <template #status="{ record }">
        <c-tag :color="statusColor(record.status)" size="sm">{{ record.status }}</c-tag>
      </template>
    </c-table>

    <!-- Column management drawer + Insert/Edit dialog -->
    <c-table-column-manager v-bind="managerProps" />
  </c-space>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useTableColumnManager } from '@cedar-design/ui-vue'
import type { ColumnDefinitions, ManagedTableColumn } from '@cedar-design/ui-vue'

const STORAGE_KEY = 'cedar-demo:table-column-manager:with-table-header-menu'
let storage: Storage | undefined
const storageReady = ref(false)

const fit = ref(true)
// fixed: Column widths are computed by the layout engine and written to col, Prevent content overflow; auto: Skip rendering col, Let the browser size columns to their content.
const tableLayout = ref<'fixed' | 'auto'>('fixed')
const isFixedLayout = computed({
  get: () => tableLayout.value === 'fixed',
  set: (val: boolean) => {
    tableLayout.value = val ? 'fixed' : 'auto'
  },
})

const defaultColumns: ManagedTableColumn[] = [
  {
    title: 'Information',
    children: [
      {
        dataIndex: 'priority',
        title: 'Priority',
        manager: { required: true },
        fixed: 'left',
        width: 120,
        slotName: 'priority',
      },
      {
        dataIndex: 'name',
        title: 'Name',
        minWidth: 200,
      },
      {
        dataIndex: 'bizLine',
        title: 'Business line',
        width: 120,
      },
    ],
  },
  {
    title: 'People and status',
    children: [
      {
        dataIndex: 'owner',
        title: 'Owner',
        width: 100,
      },
      {
        dataIndex: 'updatedAt',
        title: 'Updated at',
        minWidth: 140,
      },
      {
        dataIndex: 'status',
        title: 'Status',
        fixed: 'right',
        width: 120,
        slotName: 'status',
      },
    ],
  },
]

// The candidate list supplies dialog labels and search options. Specify each setting once. Table width, slots or required rules.
const columnDefinitions: ColumnDefinitions = [
  {
    key: 'base',
    title: 'Information',
    children: [
      {
        dataIndex: 'priority',
        title: 'Priority',
        tip: 'Required rule from defaultColumns',
      },
      { dataIndex: 'name', title: 'Name' },
      { dataIndex: 'bizLine', title: 'Business line' },
      {
        dataIndex: 'description',
        title: 'Task description',
        tip: 'new candidate columns, via createColumn Set custom width',
      },
    ],
  },
  {
    key: 'people',
    title: 'People and status',
    children: [
      { dataIndex: 'owner', title: 'Owner' },
      { dataIndex: 'updatedAt', title: 'Updated at' },
      { dataIndex: 'status', title: 'Status' },
      { dataIndex: 'deadline', title: 'Deadline' },
    ],
  },
]

// ---------- Enable column management in one line ----------

const manager = useTableColumnManager({
  defaultColumns,
  columnDefinitions,
  // New columns use this default Table Configuration.
  columnDefaults: { width: 140, ellipsis: true },
  // Add local render settings here for special candidate columns.
  createColumn: (definition) =>
    definition.dataIndex === 'description'
      ? {
          dataIndex: definition.dataIndex,
          title: definition.title,
          minWidth: 240,
          width: undefined,
        }
      : { dataIndex: definition.dataIndex, title: definition.title },
})
const {
  columns,
  state,
  restore,
  managerProps,
  leafColumns,
  open,
  handleColumnResize,
  HeaderAction,
  resetToDefault: resetManagerToDefault,
} = manager

// Your application handles persistence. The component and useTableColumnManager does not access localStorage.
onMounted(async () => {
  storage = window.localStorage
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (raw) await restore(JSON.parse(raw))
  } catch {
    storage.removeItem(STORAGE_KEY)
  } finally {
    storageReady.value = true
  }
})

watch(
  state,
  (value) => {
    if (!storageReady.value) return
    storage?.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true },
)

const resetToDefault = () => {
  storage?.removeItem(STORAGE_KEY)
  resetManagerToDefault()
}

// ---------- Rendering helper ----------

const priorityColor = (value: string) => {
  if (value === 'P0') return 'red'
  if (value === 'P1') return 'orange'
  return 'gray'
}

const statusColor = (value: string) => {
  if (value === 'Active') return 'blue'
  if (value === 'Completed') return 'green'
  if (value === 'Blocked') return 'red'
  return 'gray'
}

const data = ref([
  {
    priority: 'P0',
    name: 'Task A',
    bizLine: 'Trade',
    description: 'Repair the payment flow and add error monitoring.',
    owner: 'Alex Zhang',
    updatedAt: '2026-07-21 10:30',
    status: 'Active',
    deadline: '2026-08-10',
  },
  {
    priority: 'P1',
    name: 'Task B',
    bizLine: 'Logistics',
    description: 'Improve inventory synchronization across warehouses.',
    owner: 'Sam Lee',
    updatedAt: '2026-07-22 14:00',
    status: 'Completed',
    deadline: '2026-08-05',
  },
  {
    priority: 'P0',
    name: 'Task C',
    bizLine: 'Trade',
    description: 'Investigate duplicate order submissions during peak hours.',
    owner: 'Chris Wang',
    updatedAt: '2026-07-25 09:15',
    status: 'Blocked',
    deadline: '2026-08-12',
  },
])
</script>
