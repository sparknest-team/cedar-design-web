<template>
  <c-space direction="column" block>
    <c-alert
      >Group people by station or stations by person. Joint inspections appear on both rows but share one record. Drag
      to change time and resources. Click an empty row to create a linked task.</c-alert
    >
    <c-space wrap>
      <c-button @click="filters = { station: ['station:north'], person: ['person:lin'] }">North Station + Lin</c-button>
      <c-button
        @click="
          filters = {
            station: ['station:north', 'station:south'],
            person: ['person:chen'],
          }
        "
        >Both stations + Chen</c-button
      >
      <c-button @click="filters = {}">Clear dimension filter</c-button>
      <c-button @click="groupDimensions = ['station', 'person']">Station → people</c-button>
      <c-button @click="groupDimensions = ['person', 'station']">people → Station</c-button>
      <c-tag>Match {{ matching.length }} / {{ events.length }} tasks</c-tag>
    </c-space>
    <c-scheduler
      data-cross-groups-demo
      key="resource-cross-groups"
      v-model="events"
      v-model:resource-filters="filters"
      :resource-group-dimensions="groupDimensions"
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
const filters = ref<SchedulerResourceFilters>({})
const groupDimensions = ref(['station', 'person'])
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
