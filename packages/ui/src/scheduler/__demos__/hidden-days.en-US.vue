<template>
  <c-space direction="column" block>
    <c-alert
      >Hiding dates changes only the display. Events still count toward capacity and conflicts. Weekend-spanning tasks
      appear on Friday and Monday. Dragging to Monday saves the actual Monday date. Compare week, month and agenda
      views.</c-alert
    >
    <c-space wrap>
      <c-checkbox v-model="weekends">Hide weekends</c-checkbox>
      <c-checkbox v-model="wednesday">Hide Wednesday</c-checkbox>
      <c-tag>Complete data: {{ events.length }} records</c-tag>
    </c-space>
    <c-scheduler
      key="hidden-days"
      v-model="events"
      default-date="2026-09-18"
      default-mode="month"
      :modes="['week', 'month', 'agenda']"
      :hidden-days="hidden"
      :first-day-of-week="0"
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'

const weekends = ref(true)
const wednesday = ref(false)
const hidden = computed(() => [...(weekends.value ? [0, 6] : []), ...(wednesday.value ? [3] : [])])
const events = ref<SchedulerEvent[]>([
  {
    id: 'cross-weekend',
    title: 'Project spanning a weekend',
    start: '2026-09-18',
    end: '2026-09-22',
    allDay: true,
  },
  {
    id: 'weekend',
    title: 'Weekend duty',
    start: '2026-09-19T10:00:00',
    end: '2026-09-19T11:00:00',
  },
  {
    id: 'wednesday',
    title: 'Wednesday review',
    start: '2026-09-16T14:00:00',
    end: '2026-09-16T15:00:00',
  },
])
</script>
