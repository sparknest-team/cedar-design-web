<template>
  <c-space direction="column" block>
    <c-alert
      >Set occupancy and role for each event. Two events each use 0.5 events exactly fill capacity 1; Add an assignment
      to compare the blocking and warning policies. Edit assignments in Details. Resource headers show peak daily
      load.</c-alert
    >
    <c-space
      ><c-button @click="policy = {}">Block when over capacity</c-button
      ><c-button @click="policy = { capacity: 'warn' }">Warn when over capacity</c-button
      ><c-button @click="add">Add 0.5 Occupied</c-button></c-space
    >
    <c-scheduler
      ref="scheduler"
      v-model="events"
      default-date="2026-09-22"
      default-mode="resource-timeline"
      default-scale="hour"
      :resources="resources"
      :rule-policy="policy"
      show-assignment-details
      show-resource-load
      history
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerInstance } from '@cedar-design/ui-vue/scheduler'
import type { SchedulerEvent, SchedulerRulePolicy } from '@cedar-design/ui-vue/scheduler/core'

const scheduler = ref<SchedulerInstance>()
const resources = [{ id: 'device', label: 'Lab equipment', capacity: 1 }]
const policy = ref<SchedulerRulePolicy>({})
let sequence = 2
const events = ref<SchedulerEvent[]>(
  [0, 1].map((i) => ({
    id: `load${i}`,
    title: `Task ${i + 1}`,
    start: '2026-09-22T09:00:00',
    end: '2026-09-22T10:00:00',
    resourceIds: ['device'],
    resourceDetails: { device: { units: 0.5, role: i ? 'Collaboration' : 'Owner' } },
  })),
)
function add() {
  const id = sequence++
  return scheduler.value?.change({
    type: 'create',
    event: { ...events.value[0], id: `load${id}`, title: `Task ${id + 1}` },
  })
}
</script>
