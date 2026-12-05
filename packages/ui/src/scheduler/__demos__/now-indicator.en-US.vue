<template>
  <c-space direction="column" block>
    <c-alert
      >The red line marks local time and updates every 30 seconds. Switch between day, week and resource views. The time
      line disappears on future days and does not affect creation or dragging.</c-alert
    >
    <c-space wrap>
      <c-checkbox v-model="enabled">Show current time line</c-checkbox>
      <c-button @click="date = new Date()">View today</c-button>
      <c-button @click="date = addSchedulerDays(new Date(), 1)">View tomorrow</c-button>
    </c-space>
    <c-scheduler
      key="now-indicator"
      v-model:date="date"
      :show-now-indicator="enabled"
      default-mode="resource-day"
      :modes="['day', 'week', 'resource-day']"
      :start-hour="0"
      :end-hour="24"
      :resources="resources"
    />
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { addSchedulerDays } from '@cedar-design/ui-vue/scheduler/core'

const date = ref(new Date())
const enabled = ref(true)
const resources = [
  { id: 'a', label: 'On duty today A' },
  { id: 'b', label: 'On duty today B' },
]
</script>
