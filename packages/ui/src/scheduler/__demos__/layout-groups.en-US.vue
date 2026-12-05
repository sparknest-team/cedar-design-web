<template>
  <c-space direction="column" block>
    <c-alert
      >Groups share a layout position. Business links are stored in metadata, Changing one block leaves the rest of the
      group unchanged.</c-alert
    >
    <c-space>
      <c-checkbox v-model="grouped">Consecutive events form a layout group.</c-checkbox>
      <c-checkbox v-model="custom">Custom horizontal spacing</c-checkbox>
    </c-space>
    <c-scheduler
      v-model="displayEvents"
      :default-date="today"
      default-mode="day"
      :event-layout="custom ? layout : 'stack'"
      :show-sidebar="false"
      :start-hour="8"
      :end-hour="17"
    >
      <template #event="{ event }">
        <strong>{{ event.title }}</strong>
        <div v-if="event.metadata?.reference">Link: {{ event.metadata.reference }}</div>
      </template>
    </c-scheduler>
  </c-space>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SchedulerEvent, SchedulerEventLayout } from '@cedar-design/ui-vue/scheduler/core'

const today = new Date()
const grouped = ref(true)
const custom = ref(false)
const at = (hour: number) => {
  const date = new Date(today)
  date.setHours(hour, 0, 0, 0)
  return date
}
const events = ref<SchedulerEvent[]>([
  {
    id: 'a',
    title: 'Stage one',
    start: at(9),
    end: at(11),
    metadata: { reference: 'A' },
  },
  {
    id: 'b',
    title: 'Stage two',
    start: at(11),
    end: at(13),
    metadata: { reference: 'A' },
  },
  { id: 'c', title: 'Standalone event', start: at(10), end: at(12) },
  {
    id: 'd',
    title: 'Stage after interval',
    start: at(15),
    end: at(16),
    metadata: { reference: 'A' },
  },
])
// Only the application interprets metadata and chooses which blocks share layout.
const displayEvents = computed({
  get: () =>
    events.value.map((event) => ({
      ...event,
      layoutGroupId:
        grouped.value && typeof event.metadata?.reference === 'string' ? event.metadata.reference : undefined,
    })),
  set: (value: SchedulerEvent[]) => {
    events.value = value
  },
})
// Product-specific percentages stay in the demo. Fractions are relative to one date/resource column.
const layout: SchedulerEventLayout = ({ column, columns }) => {
  const left = (column * 0.9) / columns
  return {
    left,
    width: Math.min(Math.max(0.45, 1 - 0.1 * columns), 0.9 - left),
  }
}
</script>
