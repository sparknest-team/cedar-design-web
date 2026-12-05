<template>
  <c-scheduler
    v-model="events"
    default-date="2026-09-09"
    default-mode="resource-day"
    :resources="resources"
    :start-hour="8"
    :end-hour="18"
  />
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerEvent, SchedulerResource } from '@cedar-design/ui-vue/scheduler/core'

const resources: SchedulerResource[] = [
  { id: 'design', label: 'Xia Lin · Design' },
  { id: 'frontend', label: 'Zhou Chen · Frontend' },
  { id: 'backend', label: 'Ran Xu · Backend' },
]

function createEvents(): SchedulerEvent[] {
  return [
    {
      id: 'review',
      title: 'Home page design review',
      start: '2026-09-09T09:00:00',
      end: '2026-09-09T10:30:00',
      resourceIds: ['design', 'frontend'],
      description: 'Shared event. Moving it changes the time for all participants.',
    },
    {
      id: 'api',
      title: 'API integration',
      start: '2026-09-09T10:00:00',
      end: '2026-09-09T12:00:00',
      resourceIds: ['frontend', 'backend'],
    },
    {
      id: 'research',
      title: 'User interview',
      start: '2026-09-10T14:00:00',
      end: '2026-09-10T16:00:00',
      resourceIds: ['design'],
    },
    {
      id: 'release',
      title: 'Release window',
      start: '2026-09-11',
      end: '2026-09-12',
      allDay: true,
      resourceIds: ['frontend', 'backend'],
    },
    { id: 'todo', title: 'Improve empty-state interactions', resourceIds: ['design'] },
  ]
}

const events = ref(createEvents())
</script>
