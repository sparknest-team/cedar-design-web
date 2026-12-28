<template>
  <c-space direction="column" size="md">
    <c-alert type="info" :show-icon="false">
      Ungrouped columns use a flat array. Employee ID is required and pinned on the left. Notes and start date are
      hidden initially. Search, show, reorder, pin, delete or rename columns and retain their widths.
    </c-alert>

    <div class="demo-toolbar">
      <c-button status="secondary" size="sm" @click="open">Manage columns</c-button>
      <c-link @click="resetToDefault">Restore defaults</c-link>
      <span class="demo-summary">Displayed {{ leafColumns.length }} / {{ columnDefinitions.length }} Column</span>
    </div>

    <c-table
      v-model:columns="columns"
      extra-column
      column-resizable
      :data="data"
      :pagination="false"
      :bordered="{ cell: true, headerCell: true }"
      size="xs"
      @column-resize="handleColumnResize"
    >
      <template #extra-column-header>
        <c-button variant="text" size="xs" aria-label="Manage columns" @click="open"><c-icon-settings /></c-button>
      </template>
      <template #extra-column-cell />

      <template #header-cell-actions="{ column, dataIndex }">
        <HeaderAction :data-index="dataIndex" :column="column" />
      </template>

      <template #status="{ record }">
        <c-tag :color="record.status === 'Active employee' ? 'green' : 'gray'" size="sm">{{ record.status }}</c-tag>
      </template>
    </c-table>

    <c-table-column-manager v-bind="managerProps" />
  </c-space>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTableColumnManager } from '@cedar-design/ui-vue'
import type { ColumnDefinitions, ManagedTableColumn } from '@cedar-design/ui-vue'

const defaultColumns: ManagedTableColumn[] = [
  {
    dataIndex: 'employeeId',
    title: 'Employee ID',
    manager: { required: true },
    fixed: 'left',
    width: 110,
  },
  { dataIndex: 'name', title: 'Name', minWidth: 140 },
  { dataIndex: 'department', title: 'Department', width: 140 },
  { dataIndex: 'position', title: 'Job title', minWidth: 160 },
  { dataIndex: 'phone', title: 'Phone number', width: 150 },
  { dataIndex: 'status', title: 'Status', width: 100, slotName: 'status' },
]

const columnDefinitions: ColumnDefinitions = [
  {
    dataIndex: 'employeeId',
    title: 'Employee ID',
    tip: 'Required rule from defaultColumns',
  },
  { dataIndex: 'name', title: 'Name' },
  { dataIndex: 'department', title: 'Department' },
  { dataIndex: 'position', title: 'Job title' },
  { dataIndex: 'phone', title: 'Phone number' },
  { dataIndex: 'status', title: 'Status' },
  { dataIndex: 'joinedAt', title: 'Start date' },
  { dataIndex: 'remark', title: 'Notes', tip: 'Add this optional column from the dialog.' },
]

const { columns, managerProps, leafColumns, open, handleColumnResize, HeaderAction, resetToDefault } =
  useTableColumnManager({
    defaultColumns,
    columnDefinitions,
    columnDefaults: { width: 130, ellipsis: true },
    createColumn: (definition) =>
      definition.dataIndex === 'remark'
        ? {
            dataIndex: definition.dataIndex,
            title: definition.title,
            minWidth: 220,
            width: undefined,
          }
        : { dataIndex: definition.dataIndex, title: definition.title },
  })

const data = ref([
  {
    employeeId: 'E-1001',
    name: 'Alex Zhang',
    department: 'Product engineering',
    position: 'Frontend engineer',
    phone: '138****1024',
    status: 'Active employee',
    joinedAt: '2023-04-18',
    remark: 'Maintains the component library and application infrastructure.',
  },
  {
    employeeId: 'E-1002',
    name: 'Sam Lee',
    department: 'Quality assurance',
    position: 'Test engineer',
    phone: '139****3072',
    status: 'Active employee',
    joinedAt: '2022-11-07',
    remark: 'Maintains the automated testing platform.',
  },
  {
    employeeId: 'E-1003',
    name: 'Chris Wang',
    department: 'Data platform department',
    position: 'Data analyst',
    phone: '136****8841',
    status: 'Former employee',
    joinedAt: '2021-08-23',
    remark: 'Former project member',
  },
])
</script>

<style scoped>
.demo-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.demo-summary {
  margin-left: auto;
  color: var(--c-sys-color-content-tertiary);
}
</style>
