<template>
  <c-space direction="column" block>
    <c-alert
      >The device can handle two tasks at once. The 09:00–11:00 and 10:00–12:00 bookings fill its capacity between 10:00
      and 11:00. Try adding a third booking, then raise the capacity and retry. Reducing capacity keeps existing
      bookings and highlights overbooked times below.</c-alert
    >
    <c-space wrap>
      <c-button @click="capacity = 1">Set capacity to 1</c-button>
      <c-button @click="capacity = 2">Set capacity to 2</c-button>
      <c-button @click="capacity = 3">Set capacity to 3</c-button>
      <c-button status="primary" @click="addThird">Try adding a third order</c-button>
      <c-button @click="reset">Reset capacity example</c-button>
      <c-tag>Current capacity: {{ capacity }}</c-tag>
      <c-tag v-if="result">{{ result }}</c-tag>
    </c-space>
    <c-space direction="column" block>
      <c-tag v-for="span in load" :key="+span.start" :status="span.exceeded ? 'danger' : 'success'">
        {{ format(span.start) }}–{{ format(span.end) }}：{{ span.load }}/{{ span.capacity }}
        {{ span.exceeded ? 'Over capacity' : 'Within capacity' }}
      </c-tag>
      <c-tag v-if="!load.length">No occupancy in the visible range</c-tag>
    </c-space>
    <c-scheduler
      key="resource-capacity"
      ref="scheduler"
      v-model="events"
      default-date="2026-09-15"
      default-mode="resource-timeline"
      default-scale="hour"
      :resources="resources"
      history
      @range-change="range = $event"
    >
      <template #resource-header="{ resource }">
        <c-space
          ><span>{{ resource?.label }}</span
          ><c-tag>Capacity {{ resource?.capacity }}</c-tag></c-space
        >
      </template>
    </c-scheduler>
  </c-space>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SchedulerInstance } from '@cedar-design/ui-vue/scheduler'
import type { SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'
import { getSchedulerRange, getSchedulerResourceLoad, schedulerDateKey } from '@cedar-design/ui-vue/scheduler/core'

const scheduler = ref<SchedulerInstance>()
const capacity = ref(2)
const resources = computed(() => [{ id: 'lab', label: 'Testing equipment', capacity: capacity.value }])
const initial: SchedulerEvent[] = [
  {
    id: 'sample-a',
    title: 'Sample A',
    start: '2026-09-15T09:00:00',
    end: '2026-09-15T11:00:00',
    resourceIds: ['lab'],
  },
  {
    id: 'sample-b',
    title: 'Sample B',
    start: '2026-09-15T10:00:00',
    end: '2026-09-15T12:00:00',
    resourceIds: ['lab'],
  },
]
const events = ref<SchedulerEvent[]>([...initial])
const range = ref(getSchedulerRange('2026-09-15', 'day'))
const load = computed(() => getSchedulerResourceLoad(events.value, resources.value[0], range.value))
const result = ref('')
const format = (date: Date) =>
  `${schedulerDateKey(date)} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
async function addThird() {
  if (events.value.some((event) => event.id === 'sample-c')) {
    result.value = 'Third order already exists. Undo or reset to try again.'
    return
  }
  const saved = await scheduler.value?.change({
    type: 'create',
    event: {
      id: 'sample-c',
      title: 'Sample C',
      start: '2026-09-15T10:30:00',
      end: '2026-09-15T11:00:00',
      resourceIds: ['lab'],
    },
  })
  result.value = saved ? 'Third order saved' : 'Third order exceeds capacity and was not saved.'
}
function reset() {
  events.value = [...initial]
  capacity.value = 2
  result.value = ''
  scheduler.value?.goToDate(new Date(2026, 8, 15))
}
</script>
