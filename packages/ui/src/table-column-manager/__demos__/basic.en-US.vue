<template>
  <c-space>
    <c-button @click="openDrawer = true">Manage columns in drawer</c-button>
    <c-button @click="openDialog = true">Manage columns in a dialog</c-button>
  </c-space>

  <c-table-column-manager
    v-model:open="openDrawer"
    v-model="items"
    :columns="columns"
    :options="columnDefinitions"
    :fallback-item="fallbackItem"
    @confirm="applyResult"
  />

  <c-dialog v-model:open="openDialog" title="Manage columns" :width="720" :body-padding="false" unmount-on-close>
    <div style="height: 480px">
      <c-table-column-manager inline v-model="items" :columns="columns" :options="columnDefinitions" />
    </div>
  </c-dialog>

  <pre style="margin-top: 16px; font-size: 12px">
items: {{ items }}
columns: {{ columns.map((c) => c.dataIndex).join(', ') }}</pre>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type {
  ColumnDefinition,
  ColumnDefinitions,
  ColumnManagerItem,
  ColumnManagerResult,
  TableColumnData,
} from '@cedar-design/ui-vue'

const openDrawer = ref(false)
const openDialog = ref(false)

const items = ref<ColumnManagerItem[]>([
  { dataIndex: 'connectorId', fixed: 'left' },
  { dataIndex: 'connectorName' },
  { dataIndex: 'deviceName' },
])

const columns = ref<TableColumnData[]>([
  { dataIndex: 'connectorId', title: 'Connector ID', width: 100, fixed: 'left' },
  { dataIndex: 'connectorName', title: 'Connector name', width: 120 },
  { dataIndex: 'deviceName', title: 'Device name', width: 120 },
])

const columnDefinitions = ref<ColumnDefinitions>([
  {
    title: 'Information',
    key: 'basic',
    children: [
      {
        dataIndex: 'connectorId',
        title: 'Connector ID',
        required: true,
        tip: 'Required columns',
      },
      {
        dataIndex: 'connectorName',
        title: 'Connector name',
      },
      {
        dataIndex: 'areaCompany',
        title: 'Regional company regional company regional company regional company',
        tip: 'Regional company description',
      },
    ],
  },
  {
    title: 'Device information',
    key: 'device',
    children: [
      { dataIndex: 'deviceId', title: 'Device ID' },
      { dataIndex: 'deviceName', title: 'Device name' },
      { dataIndex: 'lockStatus', title: 'Parking lock' },
    ],
  },
  { dataIndex: 'workingStatus', title: 'Operating status' },
  { dataIndex: 'connectStatus', title: 'Connection status' },
])

const fallbackItem = (dataIndex: string): ColumnDefinition => {
  return { dataIndex, title: dataIndex }
}

const applyResult = (result: ColumnManagerResult) => {
  columns.value = result.columns
  items.value = result.items
}
</script>
