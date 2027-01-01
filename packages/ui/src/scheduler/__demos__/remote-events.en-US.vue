<template>
  <c-space direction="column" block>
    <c-alert
      >Page changes request the visible range. Previously visited dates use 30 second cache. Simulate a failure and
      retry, or switch dates quickly to check that the latest response wins.</c-alert
    >
    <c-space wrap>
      <c-button @click="refresh()">Refresh / Retry</c-button>
      <c-button @click="jump(1)">Next day</c-button>
      <c-button @click="jump(-1)">Previous day</c-button>
      <c-checkbox v-model="fail">Simulate load failure</c-checkbox>
      <c-checkbox v-model="outOfOrder">Simulate out-of-order responses</c-checkbox>
    </c-space>
    <c-space wrap>
      <c-tag>Request {{ requests }} times</c-tag>
      <c-tag>{{ loading ? 'Loading' : error ? 'Could not load. Try again.' : `Loaded ${events.length} items` }}</c-tag>
      <c-tag>{{ status }}</c-tag>
    </c-space>
    <c-scheduler
      v-model="events"
      v-model:date="date"
      default-mode="day"
      :readonly="loading || !!error"
      :before-transaction="persist"
      @range-change="range = $event"
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useSchedulerDataSource } from '@cedar-design/ui-vue/scheduler'
import type { SchedulerProps } from '@cedar-design/ui-vue/scheduler'
import {
  applySchedulerTransaction,
  cloneSchedulerEvent,
  isSchedulerEventInRange,
  schedulerDate,
} from '@cedar-design/ui-vue/scheduler/core'
import type { SchedulerDate, SchedulerEvent, SchedulerRange } from '@cedar-design/ui-vue/scheduler/core'

const date = ref<SchedulerDate>('2026-09-09')
const range = ref<SchedulerRange>()
const fail = ref(false)
const outOfOrder = ref(false)
const requests = ref(0)
const status = ref('Edited events are saved to the simulated server.')
let database: SchedulerEvent[] = Array.from({ length: 90 }, (_, index) => ({
  id: `remote-${index}`,
  title: `Remote plan ${index + 1}`,
  start: new Date(2026, 7, 15 + index, 9),
  end: new Date(2026, 7, 15 + index, 10),
}))
const { events, loading, error, refresh } = useSchedulerDataSource({
  range,
  requestEvents: async (query) => {
    const sequence = ++requests.value
    const shouldFail = fail.value
    const ignoreAbort = outOfOrder.value
    const result = database.filter((event) => isSchedulerEventInRange(event, query)).map(cloneSchedulerEvent)
    await new Promise<void>((resolve, reject) => {
      const abort = () => {
        clearTimeout(timer)
        reject(new Error('Aborted'))
      }
      const timer = setTimeout(
        () => {
          query.signal.removeEventListener('abort', abort)
          resolve()
        },
        ignoreAbort ? (sequence % 2 ? 1800 : 200) : 450,
      )
      if (!ignoreAbort) query.signal.addEventListener('abort', abort, { once: true })
    })
    if (shouldFail) throw new Error('Simulate API failure')
    return result
  },
})
function jump(offset: number) {
  const next = schedulerDate(date.value)
  next.setDate(next.getDate() + offset)
  date.value = next
}
const persist: NonNullable<SchedulerProps['beforeTransaction']> = async (context) => {
  // Send the delta to the backend, never replace the full database with a loaded window.
  database = applySchedulerTransaction(database, context.changes)
  status.value = `Saved ${context.changes.length} changes. Query cache follows v-model Update invalidated`
}
</script>
