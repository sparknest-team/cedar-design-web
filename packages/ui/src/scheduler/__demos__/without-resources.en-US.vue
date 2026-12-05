<template>
  <p>Manage release dates and work plans without passing people or devices. The editor hides resource fields.</p>
  <c-scheduler v-model="events" :modes="['day', 'week', 'month', 'agenda']" default-date="2026-09-09" />
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerEvent } from '@cedar-design/ui-vue'

const events = ref<SchedulerEvent[]>([
  {
    id: 'release',
    title: 'Product release',
    start: '2026-09-09T10:00:00',
    end: '2026-09-09T11:00:00',
    description: 'Check release list',
  },
  {
    id: 'campaign',
    title: 'Special event',
    start: '2026-09-10',
    end: '2026-09-13',
    allDay: true,
  },
  { id: 'draft', title: 'Next issue topic', description: 'Unscheduled. Drag onto a time slot.' },
])
</script>
