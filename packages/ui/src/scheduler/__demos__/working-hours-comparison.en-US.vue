<script setup lang="ts">
import { proxyRefs as demoProxyRefs, ref } from 'vue'
import type {
  SchedulerDateWorkingHours,
  SchedulerEvent,
  SchedulerWorkingHours,
} from '@cedar-design/ui-vue/scheduler/core'

const scene1 = demoProxyRefs(
  (() => {
    const rooms = [
      { id: 'room-a', label: 'Meeting room A' },
      { id: 'room-b', label: 'Meeting room B' },
    ]

    const hours: SchedulerWorkingHours[] = [
      { daysOfWeek: [1, 2, 3, 4, 5], startMinute: 540, endMinute: 720 },
      { daysOfWeek: [1, 2, 3, 4, 5], startMinute: 780, endMinute: 1080 },
    ]

    const events = ref<SchedulerEvent[]>([
      {
        id: 'meeting',
        title: 'Product review',
        start: '2026-09-09T10:00:00',
        end: '2026-09-09T11:00:00',
        resourceIds: ['room-a'],
      },
    ])
    return { rooms, hours, events }
  })(),
)

const scene2 = demoProxyRefs(
  (() => {
    const enabled = ref(true)

    const resources = [
      { id: 'lin', label: 'Lin' },
      { id: 'chen', label: 'Chen' },
      { id: 'device', label: 'Device' },
    ]

    const hours = [{ daysOfWeek: [1, 2, 3, 4, 5], startMinute: 540, endMinute: 1080 }]

    const overrides: SchedulerDateWorkingHours[] = [
      { date: '2026-09-12', intervals: [{ startMinute: 540, endMinute: 720 }] },
      {
        date: '2026-09-12',
        resourceIds: ['lin'],
        intervals: [
          { startMinute: 600, endMinute: 720 },
          { startMinute: 780, endMinute: 900 },
        ],
      },
      { date: '2026-09-12', resourceIds: ['device'], intervals: [] },
      { date: '2026-09-30', intervals: [{ startMinute: 540, endMinute: 720 }] },
    ]

    const events = ref<SchedulerEvent[]>([
      {
        id: 'makeup',
        title: 'Make-up day collaboration',
        start: '2026-09-12T10:00:00',
        end: '2026-09-12T11:00:00',
        resourceIds: ['lin', 'chen'],
      },
    ])
    return { enabled, resources, hours, overrides, events }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="working-hours">
      <h4>working hours</h4>
      <c-space direction="column" block>
        <c-alert
          >Meeting room workdays 09:00–12:00, 13:00–18:00 available. Gray slots mark lunch and nonworking hours.
          Creating, moving or editing checks the whole duration.</c-alert
        >
        <c-scheduler
          v-model="scene1.events"
          default-date="2026-09-09"
          default-mode="resource-day"
          resource-label="Meeting room"
          :resources="scene1.rooms"
          :working-hours="scene1.hours"
          :allow-overlap="false"
        />
      </c-space>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="date-working-hours">
      <h4>date working hours</h4>
      <c-space direction="column" block>
        <c-alert
          >Simulated Saturday workday: shared hours 09:00–12:00; Reassign Lin to 10:00–12:00, 13:00–15:00; The device is
          closed all day. Turn this off to restore weekday hours. Existing tasks are retained and revalidated on
          save.</c-alert
        >
        <c-checkbox v-model="scene2.enabled">Enable date-specific time slots</c-checkbox>
        <c-scheduler
          key="date-hours"
          v-model="scene2.events"
          default-date="2026-09-12"
          default-mode="resource-day"
          :resources="scene2.resources"
          :working-hours="scene2.hours"
          :date-working-hours="scene2.enabled ? scene2.overrides : []"
        />
      </c-space>
    </section>
  </div>
</template>

<style scoped lang="less">
.demo-comparison {
  display: grid;
  gap: 24px;
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case {
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case > h4 {
  margin: 0 0 12px;
  font-size: 14px;
}
</style>
