<template>
  <c-space direction="column" block>
    <c-alert
      >Drag an empty week-view slot in either direction to create an event. Grid: 60 minutes. Pointer snap interval: 15
      minutes. Click to create with a default of 45 minutes. Each day in month view initially shows 2 items. Click More
      events”.</c-alert
    >
    <c-radio-group
      v-model="mode"
      variant="enclosed"
      size="sm"
      aria-label="Schedule view"
      :options="[
        { label: 'Drag to schedule', value: 'week' },
        { label: 'View more calendar events', value: 'month' },
      ]"
    />
    <c-scheduler
      v-model="events"
      v-model:mode="mode"
      default-date="2026-09-22"
      :slot-duration="60"
      :snap-duration="15"
      :default-duration="45"
      :month-event-limit="2"
      drag-to-create
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerEvent, SchedulerMode } from '@cedar-design/ui-vue/scheduler/core'

const mode = ref<SchedulerMode>('week')
const events = ref<SchedulerEvent[]>(
  Array.from({ length: 5 }, (_, i) => ({
    id: `sample${i}`,
    title: `Task ${i + 1}`,
    start: `2026-09-22T${String(i + 9).padStart(2, '0')}:00:00`,
    end: `2026-09-22T${String(i + 10).padStart(2, '0')}:00:00`,
  })),
)
</script>
