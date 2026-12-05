<template>
  <c-space direction="column" block>
    <c-alert
      >Overlapping cards start at equal intervals and extend to the right edge. The example initially shows up to 3
      cards. Additional events appear under More N items”Popover View.Tab Bring forward on focus and restore on blur.
      Click or Enter Open details.</c-alert
    >
    <c-space>
      <c-button @click="layout = layout === 'stack' ? 'columns' : 'stack'">{{
        layout === 'stack' ? 'Side-by-side layout' : 'Stacked layout'
      }}</c-button>
      <c-checkbox v-model="readonly">Read-only view</c-checkbox>
    </c-space>
    <c-scheduler
      v-model="events"
      default-date="2026-09-22"
      default-mode="week"
      :event-layout="layout"
      :overlap-event-limit="3"
      :readonly="readonly"
      selectable
      :show-sidebar="false"
      :start-hour="8"
      :end-hour="16"
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerEvent } from '@cedar-design/ui-vue/scheduler/core'

const layout = ref<'stack' | 'columns'>('stack')
const readonly = ref(false)
const events = ref<SchedulerEvent[]>([
  {
    id: 'a',
    title: 'Station inspection',
    start: '2026-09-22T09:00:00',
    end: '2026-09-22T12:00:00',
  },
  {
    id: 'b',
    title: 'Equipment maintenance',
    start: '2026-09-22T09:30:00',
    end: '2026-09-22T11:30:00',
  },
  {
    id: 'c',
    title: 'Staff training',
    start: '2026-09-22T10:00:00',
    end: '2026-09-22T12:30:00',
  },
  {
    id: 'e',
    title: 'Safety check',
    start: '2026-09-22T09:15:00',
    end: '2026-09-22T11:00:00',
  },
  {
    id: 'f',
    title: 'Temporary ticket',
    start: '2026-09-22T09:45:00',
    end: '2026-09-22T12:00:00',
  },
  {
    id: 'd',
    title: 'Standalone task',
    start: '2026-09-23T13:00:00',
    end: '2026-09-23T14:00:00',
  },
])
</script>
