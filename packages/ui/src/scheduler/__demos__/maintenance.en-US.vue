<template>
  <c-space direction="column" block>
    <c-alert
      >Device A in 10:00–12:00 maintenance, equipment B is unaffected. Toggle maintenance to compare availability and
      drag-to-save results.</c-alert
    >
    <c-checkbox v-model="maintenance">Enable equipment A Maintenance window</c-checkbox>
    <c-scheduler
      v-model="events"
      default-date="2026-09-09"
      default-mode="resource-timeline"
      default-scale="hour"
      resource-label="Device"
      :resources="equipment"
      :disabled-ranges="maintenance ? ranges : []"
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerDisabledRange, SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'

const maintenance = ref(true)
const equipment = [
  { id: 'a', label: 'Device A' },
  { id: 'b', label: 'Device B' },
]
const ranges: SchedulerDisabledRange[] = [
  {
    id: 'maintenance-a',
    start: '2026-09-09T10:00:00',
    end: '2026-09-09T12:00:00',
    resourceIds: ['a'],
    label: 'Device A Regular maintenance',
  },
]
const events = ref<SchedulerEvent[]>([
  {
    id: 'inspection',
    title: 'Sample inspection',
    start: '2026-09-09T09:00:00',
    end: '2026-09-09T10:00:00',
    resourceIds: ['a'],
  },
])
</script>
