<template>
  <c-space direction="column" block>
    <c-alert
      >Duplicate an event from its details or the buttons below. The copy uses saved data and receives a new ID. Adjust
      its time and people before saving. Cancel discards it. Room capacity: 2, Try a third simultaneous booking to see
      it blocked.</c-alert
    >
    <c-space wrap>
      <c-button @click="scheduler?.duplicateEvent('review')">Duplicate review meeting</c-button>
      <c-button @click="scheduler?.duplicateEvent('all-day')">Duplicate all-day task</c-button>
      <c-button @click="scheduler?.duplicateEvent('backlog')">Duplicate unscheduled task</c-button>
      <c-checkbox v-model="reject">Fail the next duplicate save</c-checkbox>
      <c-tag>Saved {{ events.length }} events</c-tag>
    </c-space>
    <c-scheduler
      key="duplicate-events"
      ref="scheduler"
      v-model="events"
      default-date="2026-09-16"
      default-mode="week"
      :resources="resources"
      :before-transaction="persist"
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerInstance, SchedulerProps } from '@cedar-design/ui-vue/scheduler'
import type { SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'

const scheduler = ref<SchedulerInstance>()
const reject = ref(false)
const resources = [{ id: 'room', label: 'Collaboration room', capacity: 2 }]
const events = ref<SchedulerEvent[]>([
  {
    id: 'review',
    title: 'Design review',
    start: '2026-09-16T10:00:00',
    end: '2026-09-16T11:00:00',
    resourceIds: ['room'],
    description: 'Discuss the proposal and assign tasks.',
    metadata: { taskId: 'design' },
  },
  {
    id: 'all-day',
    title: 'Documentation day',
    start: '2026-09-17',
    end: '2026-09-18',
    allDay: true,
  },
  {
    id: 'backlog',
    title: 'Pending user interview',
    description: 'Confirm participants before scheduling.',
  },
])
const persist: NonNullable<SchedulerProps['beforeTransaction']> = async () => {
  const shouldReject = reject.value
  if (shouldReject) reject.value = false
  await new Promise((resolve) => setTimeout(resolve, 200))
  if (shouldReject) throw new Error('Simulated save failure')
}
</script>
