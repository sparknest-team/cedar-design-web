<template>
  <c-space direction="column" block>
    <c-alert
      >Enable multiple selection and click event cards to move them one day forward, add resources or delete them.
      Shared events count once across resources. Undo and redo use the save API.</c-alert
    >
    <c-checkbox v-model="reject">Fail entire batch save</c-checkbox>
    <c-scheduler
      v-model="events"
      v-model:selected-keys="selected"
      default-date="2026-09-09"
      default-mode="resource-timeline"
      :resources="resources"
      selectable
      history
      :before-transaction="persist"
    />
    <c-tag>{{ status }}</c-tag>
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerProps } from '@cedar-design/ui-vue/scheduler'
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
const selected = ref<string[]>([])
const reject = ref(false)
const status = ref('Not submitted')
const persist: NonNullable<SchedulerProps['beforeTransaction']> = async (context) => {
  status.value = `Submitting ${context.changes.length} changes…`
  await new Promise((resolve) => setTimeout(resolve, 350))
  if (reject.value) {
    status.value = 'Batch save failed. Events and history are retained.'
    throw new Error('Demo rejected')
  }
  status.value = `Committed value ${context.changes.length} changes (${context.action === 'undo' ? 'Undo' : context.action === 'redo' ? 'Redo' : 'Edit'})`
}
</script>
