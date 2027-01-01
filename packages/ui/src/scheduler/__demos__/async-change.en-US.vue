<template>
  <section class="scheduler-async-demo">
    <c-space direction="column" block>
      <c-space>
        <c-checkbox v-model="reject">Simulate failure on the next save</c-checkbox>
        <c-checkbox v-model="accept">Parent accepts updates</c-checkbox>
        <c-button @click="reset">Reset events</c-button>
      </c-space>
      <p>
        Local simulation 600ms to save. The failure toggle resets after one failed attempt. Canceling or rejecting the
        change preserves the saved value.
      </p>
      <c-scheduler
        :model-value="events"
        default-date="2026-09-09"
        default-mode="resource-day"
        :resources="resources"
        :before-change="beforeChange"
        @update:model-value="update"
        @change="outcome = accept ? 'Parent accepted' : 'Parent declined the proposal'"
        @change-error="outcome = 'Save failed. Original value retained.'"
      />
      <p role="status">{{ outcome }}; Active requests: {{ pendingCount }}</p>
      <ul aria-label="Asynchronously submitted event">
        <li v-for="event in events" :key="event.id" :data-demo-event="event.id">
          {{ event.title }}: {{ event.start ?? 'Unscheduled' }} → {{ event.end ?? 'Unscheduled' }}; Resource:
          {{ event.resourceIds?.join(',') }}
        </li>
      </ul>
    </c-space>
  </section>
</template>
<script setup lang="ts">
import { onBeforeUnmount, onDeactivated, ref } from 'vue'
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
const reject = ref(false)
const accept = ref(true)
const outcome = ref('No action yet')
const pendingCount = ref(0)
const pending = new Map<ReturnType<typeof setTimeout>, () => void>()
const beforeChange: NonNullable<SchedulerProps['beforeChange']> = () =>
  new Promise<boolean>((resolve, rejectRequest) => {
    const fail = reject.value
    const timer = setTimeout(() => {
      pending.delete(timer)
      pendingCount.value = pending.size
      if (fail) {
        reject.value = false
        rejectRequest(new Error('Simulate API failure'))
      } else resolve(true)
    }, 600)
    pending.set(timer, () => resolve(false))
    pendingCount.value = pending.size
  })
function update(value: SchedulerEvent[]) {
  if (accept.value) events.value = value
}
function cancelPending() {
  pending.forEach((cancel, timer) => {
    clearTimeout(timer)
    cancel()
  })
  pending.clear()
  pendingCount.value = 0
}
function reset() {
  cancelPending()
  events.value = createEvents()
  outcome.value = 'Reset'
}
onBeforeUnmount(cancelPending)
onDeactivated(cancelPending)
</script>
