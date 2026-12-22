<template>
  <c-space direction="column" block>
    <c-alert
      >A task links a station and a person. Filter by multiple stations or people and switch the row dimension above.
      Edit either link in the task details.</c-alert
    >
    <c-space wrap align="center">
      <c-button size="sm" @click="filters = { station: ['station:north'], person: ['person:lin'] }"
        >North Station + Lin</c-button
      >
      <c-button
        size="sm"
        @click="
          filters = {
            station: ['station:north', 'station:south'],
            person: ['person:chen'],
          }
        "
        >Both stations + Chen</c-button
      >
      <c-button size="sm" @click="filters = {}">Clear dimension filter</c-button>
      <c-radio-group
        v-model="axis"
        variant="enclosed"
        size="sm"
        aria-label="Display dimension"
        :options="[
          { label: 'Group by station', value: 'station' },
          { label: 'Group by person', value: 'person' },
        ]"
      />
      <c-tag>Match {{ matching.length }} / {{ events.length }} tasks</c-tag>
    </c-space>
    <c-scheduler
      data-dimensions-demo
      key="resource-dimensions"
      v-model="events"
      v-model:resource-filters="filters"
      v-model:resource-dimension="axis"
      default-date="2026-09-22"
      default-mode="resource-timeline"
      default-scale="hour"
      :resources="resources"
      :resource-dimensions="dimensions"
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { filterSchedulerEventsByResources } from '@cedar-design/ui-vue/scheduler/core'
import type { SchedulerEvent, SchedulerResource, SchedulerResourceFilters } from '@cedar-design/ui-vue/scheduler/core'

const dimensions = [
  { id: 'station', label: 'Station' },
  { id: 'person', label: 'people' },
]
const resources: SchedulerResource[] = [
  { id: 'station:north', label: 'North Station', dimensionId: 'station', capacity: 2 },
  { id: 'station:south', label: 'South Station', dimensionId: 'station', capacity: 2 },
  { id: 'person:lin', label: 'Lin', dimensionId: 'person', capacity: 1 },
  { id: 'person:chen', label: 'Chen', dimensionId: 'person', capacity: 1 },
]
const filters = ref<SchedulerResourceFilters>({
  station: ['station:north'],
  person: ['person:lin'],
})
const axis = ref('station')
const events = ref<SchedulerEvent[]>([
  {
    id: 'north-lin',
    title: 'North Station inspection',
    start: '2026-09-22T09:00:00',
    end: '2026-09-22T10:00:00',
    resourceIds: ['station:north', 'person:lin'],
  },
  {
    id: 'north-chen',
    title: 'North Station maintenance',
    start: '2026-09-22T10:00:00',
    end: '2026-09-22T11:00:00',
    resourceIds: ['station:north', 'person:chen'],
  },
  {
    id: 'south-lin',
    title: 'South Station inspection',
    start: '2026-09-22T11:00:00',
    end: '2026-09-22T12:00:00',
    resourceIds: ['station:south', 'person:lin'],
  },
  {
    id: 'south-chen',
    title: 'South Station maintenance',
    start: '2026-09-22T13:00:00',
    end: '2026-09-22T14:00:00',
    resourceIds: ['station:south', 'person:chen'],
  },
  {
    id: 'joint',
    title: 'North Station joint inspection',
    start: '2026-09-22T14:00:00',
    end: '2026-09-22T15:00:00',
    resourceIds: ['station:north', 'person:lin', 'person:chen'],
  },
])
const matching = computed(() => filterSchedulerEventsByResources(events.value, resources, filters.value))
</script>
