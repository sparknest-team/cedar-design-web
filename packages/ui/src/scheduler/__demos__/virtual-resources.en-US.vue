<template>
  <c-space direction="column" block>
    <c-alert
      >100 stations × 20 people, total 2000 resource combinations. Only nearby rows are mounted. Click an empty cell to
      create a task or drag between rows. Scroll position is retained. Drag to the edge to scroll.</c-alert
    >
    <c-space wrap>
      <c-button @click="filters = {}">All 2000 rows</c-button>
      <c-button @click="filters = { station: ['s0', 's1', 's2'] }">before 3 stations</c-button>
      <c-button @click="filters = { person: ['p0'] }">People only 001</c-button>
      <c-tag>{{ events.length }} events</c-tag>
    </c-space>
    <c-scheduler
      key="virtual-resources"
      data-virtual-resources-demo
      v-model="events"
      v-model:resource-filters="filters"
      :resources="resources"
      :resource-dimensions="dimensions"
      :resource-group-dimensions="['station', 'person']"
      :virtual-list-props="{ height: 480, buffer: 10, estimatedSize: 80 }"
      default-date="2026-09-22"
      default-mode="resource-timeline"
      default-scale="hour"
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerEvent, SchedulerResource, SchedulerResourceFilters } from '@cedar-design/ui-vue/scheduler/core'

const dimensions = [
  { id: 'station', label: 'Station' },
  { id: 'person', label: 'people' },
]
const resources: SchedulerResource[] = [
  ...Array.from({ length: 100 }, (_, i) => ({
    id: `s${i}`,
    label: `Station ${String(i + 1).padStart(3, '0')}`,
    dimensionId: 'station',
  })),
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `p${i}`,
    label: `Staff ${String(i + 1).padStart(3, '0')}`,
    dimensionId: 'person',
  })),
]
const filters = ref<SchedulerResourceFilters>({})
const events = ref<SchedulerEvent[]>(
  Array.from({ length: 100 }, (_, i) => ({
    id: `task${i}`,
    title: `Inspection ${String(i + 1).padStart(3, '0')}`,
    start: '2026-09-22T09:00:00',
    end: '2026-09-22T10:00:00',
    resourceIds: [`s${i}`, `p${i % 20}`],
  })),
)
</script>
