<template>
  <c-space direction="column" size="md">
    <c-alert type="info" :show-icon="false">
      <code>c-table-column-manager</code> contains a drawer. For a dialog, pass <code>inline</code> to place the inline
      panel in a custom container.
    </c-alert>

    <c-space wrap size="8px" justify="flex-end">
      <c-button variant="outline" @click="openAs('drawer')">Column management drawer</c-button>
      <c-button variant="outline" @click="openAs('dialog')">Dialog column management</c-button>
    </c-space>

    <c-table v-model:columns="columns" :data="data" :pagination="false" size="xs" />

    <!-- Drawer mode: built-in drawer -->
    <c-table-column-manager
      v-if="container === 'drawer'"
      v-model:open="visible"
      v-model="items"
      :columns="columns"
      :options="columnDefinitions"
      drawer-title="Manage columns"
      @confirm="handleConfirm"
    />

    <!-- Dialog mode: inline Place the inline panel in c-dialog -->
    <c-dialog v-else v-model:open="visible" title="Manage columns" :width="720" :body-padding="false" unmount-on-close>
      <div style="height: 480px">
        <c-table-column-manager
          inline
          v-model:open="visible"
          v-model="items"
          :columns="columns"
          :options="columnDefinitions"
          @confirm="handleConfirm"
        />
      </div>
    </c-dialog>
  </c-space>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { stateFromColumns } from '@cedar-design/ui-vue'
import type { ColumnDefinitions, ColumnManagerResult, TableColumnData } from '@cedar-design/ui-vue'

const visible = ref(false)
const container = ref<'drawer' | 'dialog'>('drawer')
const items = ref([])

const columns = ref<TableColumnData[]>([
  { dataIndex: 'name', title: 'Name', width: 120, fixed: 'left' },
  { dataIndex: 'salary', title: 'Salary', width: 100 },
  { dataIndex: 'address', title: 'Address' },
])

const columnDefinitions: ColumnDefinitions = [
  {
    title: 'Basic information',
    key: 'basic',
    children: [
      { dataIndex: 'name', title: 'Name', required: true, tip: 'Required columns' },
      { dataIndex: 'salary', title: 'Salary' },
      { dataIndex: 'email', title: 'Email' },
    ],
  },
  {
    title: 'Additional information',
    key: 'extra',
    children: [
      { dataIndex: 'address', title: 'Address' },
      { dataIndex: 'department', title: 'Department' },
      {
        dataIndex: 'action',
        title: 'Action',
      },
    ],
  },
]

const syncManagerState = () => {
  const state = stateFromColumns(columns.value, columnDefinitions)
  items.value = state.items
}

watch(visible, (val) => {
  if (val) syncManagerState()
})

const openAs = (type: 'drawer' | 'dialog') => {
  container.value = type
  visible.value = true
}

const handleConfirm = (result: ColumnManagerResult) => {
  columns.value = result.columns
}
</script>
