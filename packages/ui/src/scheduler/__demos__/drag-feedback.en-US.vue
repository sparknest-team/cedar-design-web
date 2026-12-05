<template>
  <section class="scheduler-drag-demo">
    <p>
      Drag the event to preview its new position. Drag the upper or lower edge to change the start or end. Press Escape
      to cancel. Release to submit.
    </p>
    <c-scheduler
      v-model="events"
      default-date="2026-09-09"
      default-mode="resource-day"
      :resources="resources"
      resource-label="Workspace"
      :start-hour="8"
      :end-hour="16"
      :step="15"
      :show-sidebar="false"
      style="--c-scheduler-max-height: 560px"
    >
      <template #event="{ event }">
        <strong>{{ event.title }}</strong><br />
        <span>{{ event.description }}</span>
      </template>
    </c-scheduler>
    <c-button @click="events = createEvents()">Reset events</c-button>
    <ul aria-label="Submitted event">
      <li v-for="event in events" :key="event.id" :data-demo-event="event.id">
        {{ event.title }}: {{ event.start }} → {{ event.end }}; Resource: {{ event.resourceIds?.join(', ') || 'None' }}
      </li>
    </ul>
  </section>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerEvent, SchedulerResource } from '@cedar-design/ui-vue'

const resources: SchedulerResource[] = [
  { id: 'a', label: 'Workspace A' },
  { id: 'b', label: 'Workspace B' },
]
function createEvents(): SchedulerEvent[] {
  return [
    {
      id: 'design',
      title: 'Prepare proposal',
      description: 'Custom card content appears in the drag preview.',
      start: '2026-09-09T09:00:00',
      end: '2026-09-09T10:30:00',
      resourceIds: ['a'],
    },
    {
      id: 'review',
      title: 'Acceptance check',
      description: 'Drag the upper or lower edge.',
      start: '2026-09-09T11:00:00',
      end: '2026-09-09T12:00:00',
      resourceIds: ['b'],
    },
  ]
}
const events = ref(createEvents())
</script>
