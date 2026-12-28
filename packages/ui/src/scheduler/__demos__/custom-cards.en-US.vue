<template>
  <c-scheduler v-model="events" default-date="2026-09-09" :resources="resources">
    <template #sidebar-extra="{ startDrag, cancelDrag, disabled }">
      <strong>Custom card</strong>
      <p>Drop onto a date or time slot on the right and confirm to create an event. Cards are reusable.</p>
      <c-button
        v-for="card in cards"
        :key="card.title"
        class="scheduler-template-card"
        :disabled="disabled"
        :draggable="!disabled"
        @dragstart="startDrag(card, $event)"
        @dragend="cancelDrag"
      >
        <strong>{{ card.title }}</strong>
        <span>{{ card.description }} · {{ card.duration }} minutes</span>
      </c-button>
    </template>
  </c-scheduler>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerEvent, SchedulerEventTemplate } from '@cedar-design/ui-vue'
import type { SchedulerResource } from '@cedar-design/ui-vue/scheduler/core'

const resources: SchedulerResource[] = [
  { id: 'design', label: 'Xia Lin · Design' },
  { id: 'frontend', label: 'Zhou Chen · Frontend' },
  { id: 'backend', label: 'Ran Xu · Backend' },
]

const events = ref<SchedulerEvent[]>([])
const cards: SchedulerEventTemplate[] = [
  {
    title: 'Requirements review',
    description: 'Confirm goals and acceptance criteria.',
    duration: 60,
    metadata: { taskId: 'review' },
  },
  {
    title: 'Customer communication',
    description: 'Record feedback and next steps.',
    duration: 30,
    metadata: { taskId: 'call' },
  },
  {
    title: 'Focus time',
    description: 'Reserve uninterrupted time.',
    duration: 90,
    metadata: { taskId: 'focus' },
  },
]
</script>
<style scoped>
.scheduler-template-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  text-align: left;
  border: 1px solid var(--c-sys-color-border-default);
  border-radius: 8px;
  color: var(--c-sys-color-content-primary);
  background: var(--c-sys-color-surface-default);
  cursor: grab;
}
.scheduler-template-card:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.scheduler-template-card span {
  color: var(--c-sys-color-content-secondary);
}
</style>
