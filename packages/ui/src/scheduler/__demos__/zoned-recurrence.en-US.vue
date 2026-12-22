<template>
  <c-space direction="column" block>
    <c-alert
      >Every Monday in New York at 09:00, After a daylight saving transition UTC Time may change.RRULE is parsed by an
      adapter. The result retains the actual instant, and agenda cards also show the selected local time.</c-alert
    >
    <c-space wrap align="center">
      <c-radio-group
        v-model="zone"
        variant="enclosed"
        size="sm"
        aria-label="Display time zone"
        :options="[
          { label: 'New York time', value: 'America/New_York' },
          { label: 'Shanghai time', value: 'Asia/Shanghai' },
        ]"
      />
      <c-tag>{{ zone }}</c-tag>
    </c-space>
    <c-scheduler :model-value="events" default-date="2026-03-09" default-mode="agenda" readonly>
      <template #event="{ event }">{{ event.title }} · {{ formatSchedulerZonedDate(event.start, zone) }}</template>
    </c-scheduler>
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { expandSchedulerRRule, formatSchedulerZonedDate } from '@cedar-design/ui-vue/scheduler/adapters'

const zone = ref('America/New_York')
const events = expandSchedulerRRule(
  {
    event: {
      id: 'ny',
      title: 'New York meeting',
      start: '2026-03-02T14:00:00Z',
      end: '2026-03-02T15:00:00Z',
    },
    timeZone: 'America/New_York',
    rule: 'FREQ=WEEKLY;BYDAY=MO;COUNT=4',
  },
  { start: new Date('2026-03-01'), end: new Date('2026-04-01') },
)
</script>
