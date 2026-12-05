<template>
  <div style="height: 520px">
    <c-transfer
      v-model="value"
      :data="data"
      :target-actions="targetActions"
      source-filterable
      target-draggable
      target-operation="menu"
      source-filter-placeholder="Enter a search term"
      @target-action="handleTargetAction"
    />
  </div>
  <c-dialog v-model:open="customVisible" title="Custom action" :width="420">
    Current action: {{ activeLabel }}
  </c-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const data = [
  { value: 'gunId', label: 'Connector ID', group: 'Information', disabled: true, tip: 'Required system field' },
  { value: 'gunName', label: 'Connector name', group: 'Information' },
  { value: 'company', label: 'Regional company regional company', group: 'Information', tip: 'Regional company' },
  { value: 'deviceId', label: 'Device ID', group: 'Device information' },
  { value: 'deviceName', label: 'Device name', group: 'Device information' },
  { value: 'lock', label: 'Parking lock', group: 'Device information' },
  { value: 'workStatus', label: 'Operating status', group: 'Device information' },
  { value: 'connectStatus', label: 'Connection status', group: 'Device information' },
]

const value = ref([{ value: 'gunId' }, { value: 'gunName' }, { value: 'deviceName' }])
const customVisible = ref(false)
const activeLabel = ref('')
const targetActions = [{ key: 'custom', label: 'Custom dialog' }]

const handleTargetAction = (_key: string, item: (typeof data)[number]) => {
  activeLabel.value = item.label
  customVisible.value = true
}
</script>
