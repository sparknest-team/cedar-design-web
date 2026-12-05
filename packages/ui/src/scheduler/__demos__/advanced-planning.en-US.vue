<template>
  <c-space direction="column" block>
    <c-alert
      >Ready → Run → Dependencies appear on the timeline. A dependent task cannot start before preparation finishes.
      Milestones start and end together and consume no capacity. Zoom keeps the viewport center fixed.</c-alert
    >
    <c-scheduler
      v-model="events"
      default-date="2026-09-22"
      default-mode="resource-timeline"
      default-scale="hour"
      :resources="resources"
      :dependencies="dependencies"
      show-resource-load
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerDependency, SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'

const resources = [{ id: 'team', label: 'Assigned team', capacity: 1 }]
const dependencies: SchedulerDependency[] = [
  { id: 'prepare-run', fromId: 'prepare', toId: 'run' },
  { id: 'run-accept', fromId: 'run', toId: 'accept' },
]
const events = ref<SchedulerEvent[]>([
  {
    id: 'prepare',
    title: 'Ready',
    start: '2026-09-22T09:00:00',
    end: '2026-09-22T10:00:00',
    resourceIds: ['team'],
  },
  {
    id: 'run',
    title: 'Run',
    start: '2026-09-22T10:00:00',
    end: '2026-09-22T12:00:00',
    resourceIds: ['team'],
  },
  {
    id: 'accept',
    title: 'Acceptance milestone',
    start: '2026-09-22T12:00:00',
    end: '2026-09-22T12:00:00',
    milestone: true,
    resourceIds: ['team'],
  },
])
</script>
