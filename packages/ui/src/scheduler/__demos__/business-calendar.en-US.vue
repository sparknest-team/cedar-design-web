<template>
  <c-space direction="column" block>
    <c-alert
      >These sample company dates illustrate a holiday, a weekend make-up day and month-end leave. Month-end
      calculations and appointment validation share this calendar.</c-alert
    >
    <c-checkbox v-model="enabled">Enable sample holidays and make-up days</c-checkbox>
    <c-space wrap
      ><c-tag v-for="item in settlements" :key="item.id"
        >Settlement date: {{ schedulerDateKey(item.start!) }}</c-tag
      ></c-space
    >
    <c-tag
      >2 Month 27 company holiday, 28 Saturday is a make-up workday. Add or move tasks before and after toggling to
      compare save results.</c-tag
    >
    <c-scheduler
      key="business-calendar-bookings"
      v-model="bookings"
      default-date="2026-02-26"
      default-mode="week"
      :working-hours="hours"
      :disabled-ranges="blocked"
      :before-transaction="validateCalendar"
      @range-change="range = $event"
    />
  </c-space>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SchedulerProps } from '@cedar-design/ui-vue/scheduler'
import {
  expandSchedulerRecurrences,
  getSchedulerAvailabilityIssues,
  getSchedulerCalendarDisabledRanges,
  getSchedulerRange,
  schedulerDate,
  schedulerDateKey,
  SchedulerError,
} from '@cedar-design/ui-vue/scheduler/core'
import type { SchedulerBusinessCalendar, SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'

const enabled = ref(true)
const range = ref(getSchedulerRange('2026-02-26', 'week'))
const overrides: NonNullable<SchedulerBusinessCalendar['overrides']> = [
  ...[16, 17, 18, 19, 20].map((day) => ({
    date: `2026-02-${day}`,
    working: false,
    label: 'Simulate holiday closure',
  })),
  { date: '2026-02-14', working: true, label: 'Make-up workday' },
  { date: '2026-02-27', working: false, label: 'Company holiday' },
  { date: '2026-02-28', working: true, label: 'Make-up workday' },
]
const calendar = computed<SchedulerBusinessCalendar>(() => ({
  overrides: enabled.value ? overrides : [],
}))
// Calendar decides which dates work; hours separately decide when those dates work.
const hours = [{ daysOfWeek: [0, 1, 2, 3, 4, 5, 6], startMinute: 540, endMinute: 1080 }]
const blocked = computed(() => getSchedulerCalendarDisabledRanges(calendar.value, range.value))
const bookings = ref<SchedulerEvent[]>([
  {
    id: 'regular-job',
    title: 'Regular workday task',
    start: '2026-02-26T10:00:00',
    end: '2026-02-26T11:00:00',
  },
])
const settlements = computed(() =>
  expandSchedulerRecurrences(
    [
      {
        event: {
          id: 'settlement',
          title: 'Month-end settlement',
          start: '2026-02-01T09:00:00',
          end: '2026-02-01T10:00:00',
        },
        rule: {
          frequency: 'monthly',
          weekOfMonth: -1,
          businessCalendar: calendar.value,
          count: 3,
        },
      },
    ],
    { start: new Date(2026, 1, 1), end: new Date(2026, 4, 1) },
  ),
)
const validateCalendar: NonNullable<SchedulerProps['beforeTransaction']> = ({ changes }) => {
  for (const change of changes) {
    if (change.type === 'remove' || change.event.start == null || change.event.end == null) continue
    // Editor changes can extend outside the visible window: validate the full proposal.
    const disabledRanges = getSchedulerCalendarDisabledRanges(calendar.value, {
      start: schedulerDate(change.event.start),
      end: schedulerDate(change.event.end),
    })
    const issues = getSchedulerAvailabilityIssues(change.event, {
      disabledRanges,
    })
    if (issues.length) throw new SchedulerError('unavailable', 'Event includes a nonworking day', issues)
  }
}
</script>
