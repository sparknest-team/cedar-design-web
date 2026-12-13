<template>
  <c-space direction="column" block>
    <c-alert
      >Schedule monthly or yearly. Skip missing dates or use the last day of the month. The last weekday rule counts
      Monday through Friday without holiday adjustments.</c-alert
    >
    <c-space direction="column" align="stretch" wrap>
      <c-form-item layout="vertical" size="sm" label="Monthly and yearly recurrence">
        <c-radio-group
          v-model="preset"
          aria-label="Monthly and yearly recurrence"
          :options="presets"
          variant="enclosed"
          size="sm"
        />
      </c-form-item>
      <c-input-number v-model="interval" :min="1" :max="12" aria-label="Monthly or yearly interval" />
      <c-tag>{{ preset === 'leap' ? 'years' : 'months' }}</c-tag>
      <c-input-number v-model="count" :min="1" :max="10" aria-label="Monthly or yearly occurrences" />
      <c-tag>occurrences</c-tag>
      <c-checkbox v-if="preset === 'day31' || preset === 'leap'" v-model="lastDay"
        >Use month end when the date is missing</c-checkbox
      >
    </c-space>
    <c-tag>Future 40 first part of the year {{ preview.length }} events (click a date to navigate)</c-tag>
    <c-space wrap>
      <c-button v-for="item in preview" :key="item.id" @click="date = schedulerDate(item.start!)">{{
        schedulerDateKey(item.start!)
      }}</c-button>
    </c-space>
    <c-scheduler
      key="calendar-recurrence-preview"
      v-model:date="date"
      :model-value="events"
      default-mode="month"
      readonly
      @range-change="range = $event"
    />
  </c-space>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  expandSchedulerRecurrences,
  getSchedulerRange,
  schedulerDate,
  schedulerDateKey,
} from '@cedar-design/ui-vue/scheduler/core'
import type { SchedulerDate, SchedulerRecurringEvent } from '@cedar-design/ui-vue/scheduler/core'

const preset = ref('day31')
const interval = ref(1)
const count = ref(6)
const lastDay = ref(false)
const presets = [
  { label: 'Monthly 31 Day', value: 'day31' },
  { label: 'Last weekday of each month', value: 'weekday' },
  { label: 'Second Monday of each month', value: 'monday' },
  { label: 'Yearly 2 Month 29 Day', value: 'leap' },
]
const date = ref<SchedulerDate>('2026-01-31')
const range = ref(getSchedulerRange(date.value, 'month'))
watch(preset, () => {
  date.value = preset.value === 'leap' ? '2024-02-29' : '2026-01-01'
})
const series = computed<SchedulerRecurringEvent[]>(() => {
  const start = preset.value === 'leap' ? '2024-02-29' : preset.value === 'day31' ? '2026-01-31' : '2026-01-01'
  return [
    {
      event: {
        id: 'calendar-plan',
        title: presets.find((item) => item.value === preset.value)!.label,
        start: `${start}T09:00:00`,
        end: `${start}T10:00:00`,
      },
      rule: {
        frequency: preset.value === 'leap' ? 'yearly' : 'monthly',
        interval: interval.value || 1,
        count: count.value || 1,
        ...(preset.value === 'weekday'
          ? { weekOfMonth: -1, daysOfWeek: [1, 2, 3, 4, 5] }
          : preset.value === 'monday'
            ? { weekOfMonth: 2, daysOfWeek: [1] }
            : {
                overflow: lastDay.value ? ('last-day' as const) : ('skip' as const),
              }),
      },
    },
  ]
})
const events = computed(() => expandSchedulerRecurrences(series.value, range.value))
const preview = computed(() => {
  const start = schedulerDate(series.value[0].event.start!)
  const end = new Date(start)
  end.setFullYear(end.getFullYear() + 40)
  return expandSchedulerRecurrences(series.value, { start, end }).slice(0, 10)
})
</script>
