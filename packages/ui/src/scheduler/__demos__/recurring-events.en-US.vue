<template>
  <c-space direction="column" block>
    <c-alert
      >Recurring meetings appear within the visible range. Editing, moving or deleting a card affects one occurrence.
      New events are independent. Changing the rule rebuilds the series and clears its exceptions.</c-alert
    >
    <c-space wrap>
      <c-select v-model="frequency" :options="frequencies" aria-label="Frequency" />
      <c-input-number v-model="interval" :min="1" :max="12" aria-label="Repeat interval" />
      <c-tag>{{ frequency === 'daily' ? 'days' : 'weeks (Monday, Wednesday and Friday)' }}</c-tag>
      <c-input-number v-model="count" :min="1" :max="60" aria-label="Occurrences" />
      <c-tag>occurrences</c-tag>
      <c-button :disabled="!exceptions.length" @click="exceptions = []">Restore all exceptions</c-button>
    </c-space>
    <c-tag>{{ exceptions.length }} occurrence exceptions · {{ standalone.length }} independent events</c-tag>
    <c-scheduler
      v-model="events"
      default-date="2026-09-09"
      default-mode="week"
      :resources="resources"
      :before-transaction="validateChange"
      @range-change="range = $event"
    >
      <template #event="{ event }">
        {{ event.title }}
        <c-tag v-if="occurrenceIds.has(event.id)" size="small">Repeat · This occurrence</c-tag>
      </template>
    </c-scheduler>
  </c-space>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SchedulerProps } from '@cedar-design/ui-vue/scheduler'
import {
  applySchedulerChange,
  diffSchedulerEvents,
  expandSchedulerRecurrences,
  getSchedulerRange,
  SchedulerError,
  setSchedulerRecurrenceException,
} from '@cedar-design/ui-vue/scheduler/core'
import type {
  SchedulerEvent,
  SchedulerRecurrenceException,
  SchedulerRecurrenceRule,
  SchedulerRecurringEvent,
} from '@cedar-design/ui-vue/scheduler/core'

const validateChange: NonNullable<SchedulerProps['beforeTransaction']> = ({ changes }) => {
  if (
    changes.some(
      (change) => occurrenceIds.value.has(change.event.id) && change.type !== 'remove' && change.event.start == null,
    )
  ) {
    throw new SchedulerError(
      'invalid-event',
      'Recurring occurrences need a scheduled time. Delete to cancel this occurrence.',
    )
  }
}
const frequencies = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
]
const frequency = ref<SchedulerRecurrenceRule['frequency']>('weekly')
const interval = ref(1)
const count = ref(12)
const range = ref(getSchedulerRange('2026-09-09', 'week'))
const resources = [
  { id: 'design', label: 'Xia Lin · Design' },
  { id: 'dev', label: 'Zhou Chen · Frontend' },
]
const exceptions = ref<SchedulerRecurrenceException[]>([])
const standalone = ref<SchedulerEvent[]>([])
const series = computed<SchedulerRecurringEvent[]>(() => [
  {
    event: {
      id: 'weekly-review',
      title: 'Project sync meeting',
      start: '2026-09-07T09:00:00',
      end: '2026-09-07T10:00:00',
      resourceIds: ['design', 'dev'],
    },
    rule: {
      frequency: frequency.value,
      interval: interval.value || 1,
      count: count.value || 1,
      daysOfWeek: frequency.value === 'weekly' ? [1, 3, 5] : undefined,
    },
  },
])
watch([frequency, interval, count], () => {
  exceptions.value = []
})
const occurrences = computed(() =>
  expandSchedulerRecurrences(series.value, range.value, {
    exceptions: exceptions.value,
  }),
)
const occurrenceIds = computed(() => new Set(occurrences.value.map((event) => event.id)))
const events = computed<SchedulerEvent[]>({
  get: () => [...occurrences.value, ...standalone.value],
  set: (next) => {
    const previous = [...occurrences.value, ...standalone.value]
    const originals = new Map(occurrences.value.map((event) => [event.id, event]))
    let nextExceptions = exceptions.value
    let nextStandalone = standalone.value
    for (const change of diffSchedulerEvents(previous, next)) {
      const original = originals.get(change.event.id)
      if (original)
        nextExceptions = setSchedulerRecurrenceException(
          nextExceptions,
          original,
          change.type === 'remove' ? undefined : change.event,
        )
      else nextStandalone = applySchedulerChange(nextStandalone, change)
    }
    // A real backend saves these series/exception records atomically, not expanded instances.
    exceptions.value = nextExceptions
    standalone.value = nextStandalone
  },
})
</script>
