<template>
  <p>
    Shared equipment hours: drag a task from the left and confirm. Maintenance blocks new assignments. Conflicting times
    prevent saving.
  </p>
  <c-scheduler
    v-model="events"
    :resources="devices"
    resource-label="Device"
    default-mode="resource-day"
    default-date="2026-09-09"
    :allow-overlap="false"
  >
    <template #sidebar-extra="{ startDrag, cancelDrag, disabled }">
      <strong>Unscheduled ticket</strong>
      <c-button
        v-for="task in tasks"
        :key="String(task.metadata?.taskId)"
        :draggable="!disabled"
        :disabled="disabled"
        @dragstart="startDrag(task, $event)"
        @dragend="cancelDrag"
      >
        {{ task.title }} · {{ task.duration }} minutes
      </c-button>
    </template>
    <template #resource-header="{ resource, date }">
      <strong>{{ resource?.label ?? date.toLocaleDateString(getLocale()) }}</strong>
      <small v-if="resource"> · {{ resource.disabled ? 'Under maintenance' : 'Available to book' }}</small>
    </template>
    <template #event="{ event }">
      <strong>{{ event.title }}</strong><span v-if="event.metadata?.taskId"> · {{ event.metadata?.taskId }}</span>
    </template>
  </c-scheduler>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { getLocale } from '@cedar-design/ui-vue'
import type { SchedulerEvent, SchedulerEventTemplate, SchedulerResource } from '@cedar-design/ui-vue'

const devices: SchedulerResource[] = [
  { id: 'laser-01', label: 'Laser cutter 01' },
  { id: 'printer-02', label: '3D Printer 02' },
  { id: 'scanner-03', label: 'Scanner 03', disabled: true },
]
const tasks: SchedulerEventTemplate[] = [
  {
    title: 'Machine sample',
    duration: 90,
    metadata: { taskId: 'JOB-201' },
    description: 'Schedule machining equipment and confirm materials.',
  },
  {
    title: 'Device calibration',
    duration: 30,
    metadata: { taskId: 'JOB-202' },
    description: 'Record the results after calibration.',
  },
]
const events = ref<SchedulerEvent[]>([
  {
    id: 'run-1',
    title: 'Batch A Machining',
    start: '2026-09-09T09:00:00',
    end: '2026-09-09T11:00:00',
    resourceIds: ['laser-01'],
    metadata: { taskId: 'JOB-100' },
  },
  {
    id: 'run-2',
    title: 'Joint acceptance (two shared devices)',
    start: '2026-09-09T14:00:00',
    end: '2026-09-09T15:00:00',
    resourceIds: ['laser-01', 'printer-02'],
    metadata: { taskId: 'JOB-101' },
  },
  {
    id: 'maintenance',
    title: 'Scheduled downtime',
    start: '2026-09-09',
    end: '2026-09-10',
    allDay: true,
    resourceIds: ['scanner-03'],
    readonly: true,
  },
])
</script>
