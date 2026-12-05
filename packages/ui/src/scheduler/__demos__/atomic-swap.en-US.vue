<template>
  <c-space direction="column" block>
    <c-alert
      >Room bookings cannot overlap. Swap two events in a single transaction. Both changes apply only if the final
      schedule is valid.</c-alert
    >
    <c-button @click="swap">Swap meeting times</c-button>
    <c-scheduler
      ref="scheduler"
      v-model="events"
      default-date="2026-09-09"
      default-mode="resource-day"
      :resources="[{ id: 'room', label: 'Meeting room A' }]"
      :allow-overlap="false"
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerInstance } from '@cedar-design/ui-vue/scheduler'
import type { SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'

const scheduler = ref<SchedulerInstance>()
const events = ref<SchedulerEvent[]>([
  {
    id: 'a',
    title: 'Product review',
    start: '2026-09-09T09:00:00',
    end: '2026-09-09T10:00:00',
    resourceIds: ['room'],
  },
  {
    id: 'b',
    title: 'Technical review',
    start: '2026-09-09T10:00:00',
    end: '2026-09-09T11:00:00',
    resourceIds: ['room'],
  },
])
async function swap() {
  const [a, b] = events.value
  await scheduler.value?.transaction([
    { type: 'move', event: { ...a, start: b.start, end: b.end } },
    { type: 'move', event: { ...b, start: a.start, end: a.end } },
  ])
}
</script>
