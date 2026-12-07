<template>
  <c-space wrap size="12px" justify="flex-end" style="margin-bottom: 8px">
    <c-link @click="open">Manage columns</c-link>
    <c-link @click="resetColumns">Reset columns</c-link>
  </c-space>

  <c-table v-model:columns="columns" :data="data" :pagination="false" size="xs" />

  <c-table-column-manager v-bind="managerProps" />
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue'
import { useTableColumnManager } from '@cedar-design/ui-vue'
import type { ColumnDefinitions, ManagedTableColumn } from '@cedar-design/ui-vue'

const STORAGE_KEY = 'cedar-demo-table-columns'
let storage: Storage | undefined
const storageReady = ref(false)

const defaultColumns: ManagedTableColumn[] = [
  {
    dataIndex: 'connectorId',
    title: 'Connector ID',
    width: 100,
    fixed: 'left',
    manager: { required: true },
  },
  { dataIndex: 'connectorName', title: 'Connector name', width: 120 },
  {
    dataIndex: 'deviceName',
    title: 'Device name',
    width: 140,
    manager: { required: true },
  },
]

const columnDefinitions: ColumnDefinitions = [
  {
    title: 'Connector details',
    key: 'connectorBasicInfo',
    children: [
      {
        dataIndex: 'connectorId',
        title: 'Connector ID',
        tip: 'Required columns',
      },
      { dataIndex: 'connectorName', title: 'Connector name' },
      { dataIndex: 'connectorNo', title: 'Connector ID' },
      { dataIndex: 'workingStatus', title: 'Operating status' },
      { dataIndex: 'connectStatus', title: 'Connection status' },
      { dataIndex: 'parkNo', title: 'Parking space' },
    ],
  },
  {
    title: 'Charger details',
    key: 'chargerBasicInfo',
    children: [
      { dataIndex: 'deviceId', title: 'Device ID' },
      {
        dataIndex: 'deviceName',
        title: 'Device name',
        tip: 'Required rule from defaultColumns',
      },
      { dataIndex: 'lockStatus', title: 'Parking lock' },
      { dataIndex: 'ratedVoltage', title: 'Rated voltage' },
    ],
  },
  {
    title: 'Other information',
    key: 'other',
    children: [
      { dataIndex: 'batteryStatus', title: 'Battery status' },
      { dataIndex: 'temperature', title: 'Temperature' },
      { dataIndex: 'current', title: 'Current' },
      { dataIndex: 'power', title: 'Power' },
      { dataIndex: 'action', title: 'Action' },
    ],
  },
]

const { columns, state, restore, managerProps, open, resetToDefault } = useTableColumnManager({
  defaultColumns,
  columnDefinitions,
  columnDefaults: { width: 110, ellipsis: true },
  createColumn: (definition) => ({
    dataIndex: definition.dataIndex,
    title: definition.title,
    ...(definition.dataIndex === 'action' ? { width: 100, fixed: 'right' } : {}),
  }),
})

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

const resetColumns = () => {
  try {
    storage?.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
  resetToDefault()
}

const data = ref([
  {
    connectorId: '1',
    connectorName: 'Jane Doe',
    connectorNo: '001',
    workingStatus: 'Normal',
    connectStatus: 'Connecting',
    parkNo: 'A1',
    deviceId: 'D001',
    deviceName: 'Device A',
    lockStatus: 'Unlock',
    ratedVoltage: '220V',
    batteryStatus: 'Good',
    temperature: '36',
    current: '10A',
    power: '2kW',
    action: 'Details',
  },
])
</script>
