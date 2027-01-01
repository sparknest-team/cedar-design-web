<template>
  <c-checkbox v-model="reject">Simulate rejected save</c-checkbox>
  <p>
    Keep the built-in drawer and replace its form to see newly created/Edit identifier and review validation or API
    errors.
  </p>
  <c-scheduler v-model="events" default-date="2026-09-09" default-mode="day" :before-change="beforeChange">
    <template #editor="{ action, event, save, remove, close, readonly, pending, errorMessage }">
      <h3>{{ action === 'create' ? 'Add work plan' : 'Edit work plan' }}</h3>
      <c-alert v-if="errorMessage" status="danger">{{ errorMessage }}</c-alert>
      <c-form :model="event" layout="vertical" @submit="save(event)">
        <c-form-item label="Plan title">
          <c-input v-model="event.title" :disabled="readonly || pending" />
        </c-form-item>
        <c-form-item label="Start time">
          <c-date
            :model-value="event.start == null ? undefined : schedulerDate(event.start)"
            @update:model-value="event.start = $event"
            :show-time="!event.allDay"
            value-format="Date"
            :disabled="readonly || pending"
          />
        </c-form-item>
        <c-form-item label="End time (exclusive)">
          <c-date
            :model-value="event.end == null ? undefined : schedulerDate(event.end)"
            @update:model-value="event.end = $event"
            :show-time="!event.allDay"
            value-format="Date"
            :disabled="readonly || pending"
          />
        </c-form-item>
        <c-form-item label="Acceptance notes">
          <c-textarea v-model="event.description" :disabled="readonly || pending" />
        </c-form-item>
        <c-space>
          <c-button :disabled="pending" @click="close">Cancel</c-button>
          <c-button v-if="action === 'edit' && !readonly" status="danger" :disabled="pending" @click="remove"
            >Remove</c-button
          >
          <c-button v-if="!readonly" html-type="submit" status="primary" :loading="pending">Save plan</c-button>
        </c-space>
      </c-form>
    </template>
  </c-scheduler>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { SchedulerEvent, SchedulerProps } from '@cedar-design/ui-vue'
import { schedulerDate } from '@cedar-design/ui-vue/scheduler/core'

const events = ref<SchedulerEvent[]>([
  {
    id: 'plan',
    title: 'Delivery acceptance',
    start: '2026-09-09T09:00:00',
    end: '2026-09-09T10:00:00',
    description: 'Confirm acceptance checklist',
  },
])
const reject = ref(false)
const beforeChange: NonNullable<SchedulerProps['beforeChange']> = async () => {
  if (reject.value) throw new Error('Simulate API rejection')
  return true
}
</script>
