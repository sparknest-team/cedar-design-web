<template>
  <c-space direction="column" block>
    <c-alert
      >This task has two independent assignments: Lin at North Station 09:00–10:00, Chen at South Station
      13:00–15:00.They share metadata.taskId, have independent time and occupancy. Changing one allocation leaves the
      other in place.</c-alert
    >
    <c-scheduler
      v-model="events"
      :resources="resources"
      :resource-dimensions="dimensions"
      :resource-group-dimensions="['station', 'person']"
      default-date="2026-09-22"
      default-mode="resource-timeline"
      default-scale="hour"
      show-assignment-details
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { cloneSchedulerEvent, validateSchedulerEvent, type SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'

interface SchedulerTask {
  id: string
  title: string
  description?: string
}

interface SchedulerTaskAssignment extends Pick<
  SchedulerEvent,
  'start' | 'end' | 'allDay' | 'resourceIds' | 'resourceDetails' | 'color'
> {
  id: string
}

function createSchedulerTaskEvents(
  task: SchedulerTask,
  assignments: readonly SchedulerTaskAssignment[],
): SchedulerEvent[] {
  if (!task.id || !task.title.trim()) throw new RangeError('Task id and title are required')
  const ids = new Set<string>()
  return assignments.map((assignment) => {
    if (!assignment.id || ids.has(assignment.id)) throw new RangeError('Assignment ids must be unique')
    ids.add(assignment.id)
    const event = cloneSchedulerEvent({
      ...assignment,
      id: JSON.stringify([task.id, assignment.id]),
      metadata: { taskId: task.id },
      title: task.title,
      description: task.description,
    })
    validateSchedulerEvent(event)
    return event
  })
}

const dimensions = [
  { id: 'station', label: 'Station' },
  { id: 'person', label: 'people' },
]
const resources = [
  { id: 'north', label: 'North Station', dimensionId: 'station' },
  { id: 'south', label: 'South Station', dimensionId: 'station' },
  { id: 'lin', label: 'Lin', dimensionId: 'person', capacity: 1 },
  { id: 'chen', label: 'Chen', dimensionId: 'person', capacity: 1 },
]
const events = ref(
  createSchedulerTaskEvents({ id: 'inspection', title: 'Joint inspection' }, [
    {
      id: 'north-lin',
      start: '2026-09-22T09:00:00',
      end: '2026-09-22T10:00:00',
      resourceIds: ['north', 'lin'],
      resourceDetails: { lin: { units: 1, role: 'Owner' } },
    },
    {
      id: 'south-chen',
      start: '2026-09-22T13:00:00',
      end: '2026-09-22T15:00:00',
      resourceIds: ['south', 'chen'],
      resourceDetails: { chen: { units: 0.5, role: 'Owner' } },
    },
  ]),
)
</script>
