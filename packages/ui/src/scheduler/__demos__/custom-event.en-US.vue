<template>
  <c-alert>
    Work, meetings, breaks and unavailable slots are all Demo user-defined business types rather than Scheduler built-in
    values. Select a type when creating an item. Your app maps title suggestions, appearance and permissions.
  </c-alert>
  <c-space>
    <c-checkbox v-model="rejectSave">Simulate server save failure</c-checkbox>
    <span>{{ requestStatus }}</span>
  </c-space>
  <c-loading :loading="loading" style="display: block">
    <c-scheduler
      :readonly="loading"
      v-model="events"
      default-date="2026-09-09"
      default-mode="week"
      :resources="resources"
      :before-change="saveToMockServer"
    >
      <template #event="{ event }">
        <span>{{ event.title }}</span>
        <c-tag size="sm" :status="event.readonly ? 'neutral' : 'info'">
          {{ typeOf(event).label }} · {{ event.readonly ? 'Read only' : 'Editable' }}
        </c-tag>
      </template>

      <template #editor="{ action, event, save, remove, close, readonly, pending, errorMessage }">
        <h3>{{ action === 'create' ? 'Add event' : 'Edit event' }}</h3>
        <c-alert v-if="errorMessage" status="danger">
          {{ errorMessage }}
        </c-alert>
        <c-form :model="event" layout="vertical" @submit="prepareAndSave(event, save)">
          <c-form-item label="Event type">
            <c-select
              :model-value="typeOf(event).id"
              :disabled="readonly || pending"
              @update:model-value="applyType(event, $event)"
            >
              <c-option v-for="type in eventTypes" :key="type.id" :value="type.id">
                {{ type.label }} · {{ type.readonly ? 'Read only by default' : 'Editable by default' }}
              </c-option>
            </c-select>
          </c-form-item>

          <div class="scheduler-type-preview" :style="previewStyle(event)">
            <strong>{{ typeOf(event).label }}</strong>
            <span>{{ typeOf(event).description }}</span>
          </div>

          <c-form-item label="Title">
            <c-input v-model="event.title" :disabled="readonly || pending" placeholder="Enter event title" />
          </c-form-item>
          <c-form-item label="Start time">
            <c-date
              :model-value="event.start == null ? undefined : schedulerDate(event.start)"
              :disabled="readonly || pending"
              show-time
              value-format="Date"
              @update:model-value="event.start = $event"
            />
          </c-form-item>
          <c-form-item label="End time">
            <c-date
              :model-value="event.end == null ? undefined : schedulerDate(event.end)"
              :disabled="readonly || pending"
              show-time
              value-format="Date"
              @update:model-value="event.end = $event"
            />
          </c-form-item>
          <c-form-item>
            <c-checkbox
              :model-value="!event.readonly"
              :disabled="readonly || pending"
              @update:model-value="event.readonly = !$event"
            >
              Allow editing and dragging after creation
            </c-checkbox>
          </c-form-item>
          <c-space>
            <c-button :disabled="pending" @click="close">Cancel</c-button>
            <c-button v-if="action === 'edit' && !readonly" status="danger" :disabled="pending" @click="remove"
              >Remove</c-button
            >
            <c-button v-if="!readonly" html-type="submit" status="primary" :loading="pending">Save event</c-button>
          </c-space>
        </c-form>
      </template>
    </c-scheduler>
  </c-loading>
  <c-collapse class="scheduler-mock-log">
    <c-collapse-item name="request" title="View latest Mock API Request">
      <pre>{{ lastRequest || 'Not submitted' }}</pre>
    </c-collapse-item>
  </c-collapse>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type {
  SchedulerBeforeChange,
  SchedulerEvent,
  SchedulerEventBackgroundPattern,
} from '@cedar-design/ui-vue/scheduler'
import { cloneSchedulerEvent, schedulerDate, type SchedulerResource } from '@cedar-design/ui-vue/scheduler/core'

const resources: SchedulerResource[] = [
  { id: 'design', label: 'Xia Lin · Design' },
  { id: 'frontend', label: 'Zhou Chen · Frontend' },
  { id: 'backend', label: 'Ran Xu · Backend' },
]

type EventType = {
  id: string
  label: string
  description: string
  title: string
  color: string
  backgroundColor: string
  backgroundPattern: SchedulerEventBackgroundPattern
  readonly: boolean
}

const eventTypes: EventType[] = [
  {
    id: 'work',
    label: 'Schedule',
    description: 'Edit this task or drag it to change the time.',
    title: 'Schedule',
    color: '#1677ff',
    backgroundColor: '#e6f4ff',
    backgroundPattern: 'solid',
    readonly: false,
  },
  {
    id: 'meeting',
    label: 'Meeting',
    description: 'A dotted background identifies collaboration and communication events.',
    title: 'Meeting',
    color: '#d48806',
    backgroundColor: '#fffbe6',
    backgroundPattern: 'dots',
    readonly: false,
  },
  {
    id: 'rest',
    label: 'Rest',
    description: 'Breaks are locked by default and cannot be moved or edited after saving.',
    title: 'Rest',
    color: '#00a854',
    backgroundColor: '#f0fff4',
    backgroundPattern: 'diagonal-stripes',
    readonly: true,
  },
  {
    id: 'blocked',
    label: 'Unavailable time slots',
    description: 'Reserve time for shutdowns or closures. Read only by default.',
    title: 'Unavailable time slots',
    color: '#722ed1',
    backgroundColor: '#f9f0ff',
    backgroundPattern: 'crosshatch',
    readonly: true,
  },
]

const seedEvents: SchedulerEvent[] = [
  createEvent('work', 'work-1', 'Requirements review', '09:00', '10:30'),
  createEvent('meeting', 'meeting-1', 'Weekly project meeting', '10:00', '11:30'),
  createEvent('rest', 'rest-1', 'Zhiqiang Zhang Rest', '13:00', '15:00'),
  createEvent('blocked', 'blocked-1', 'Meeting room maintenance', '15:30', '17:30'),
]
const events = ref<SchedulerEvent[]>([])
const loading = ref(true)
const rejectSave = ref(false)
const requestStatus = ref('Loading from Mock API Load…')
const lastRequest = ref('')
let mockDatabase = seedEvents.map(cloneSchedulerEvent)

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))
const mockApi = {
  async list() {
    await wait(300)
    return mockDatabase.map(cloneSchedulerEvent)
  },
  async save(next: SchedulerEvent[]) {
    await wait(500)
    if (rejectSave.value) throw new Error('Mock API: Save rejected')
    mockDatabase = next.map(cloneSchedulerEvent)
    return {
      revision: Date.now(),
      events: mockDatabase.map(cloneSchedulerEvent),
    }
  },
}

onMounted(async () => {
  events.value = await mockApi.list()
  loading.value = false
  requestStatus.value = `Loaded ${events.value.length} events`
})

const saveToMockServer: SchedulerBeforeChange = async (context) => {
  lastRequest.value = JSON.stringify(
    {
      method: 'PUT',
      url: '/api/scheduler/events',
      change: context.type,
      event: context.event,
      events: context.value,
    },
    null,
    2,
  )
  requestStatus.value = 'Submitting metadata and event data…'
  try {
    const response = await mockApi.save(context.value)
    requestStatus.value = `Saved · revision ${response.revision}`
    return true
  } catch (error) {
    requestStatus.value = error instanceof Error ? error.message : 'Save failed'
    throw error
  }
}

function createEvent(typeId: string, id: string, title: string, start: string, end: string): SchedulerEvent {
  const event: SchedulerEvent = {
    id,
    title,
    start: `2026-09-09T${start}:00`,
    end: `2026-09-09T${end}:00`,
    resourceIds: [],
  }
  applyType(event, typeId, false)
  return event
}

function typeOf(event: SchedulerEvent): EventType {
  return eventTypes.find((type) => type.id === event.metadata?.typeId) ?? eventTypes[0]
}

function applyType(event: SchedulerEvent, value: unknown, suggestTitle = true) {
  const previous = typeOf(event)
  const type = eventTypes.find((item) => item.id === value) ?? eventTypes[0]
  const replaceTitle = suggestTitle && (!event.title.trim() || event.title === previous.title)
  event.color = type.color
  event.backgroundColor = type.backgroundColor
  event.backgroundPattern = type.backgroundPattern
  event.metadata = { ...event.metadata, typeId: type.id }
  event.readonly = type.readonly
  if (replaceTitle) event.title = type.title
}

function prepareAndSave(event: SchedulerEvent, save: (event?: SchedulerEvent) => void) {
  const type = typeOf(event)
  event.color ??= type.color
  event.backgroundColor ??= type.backgroundColor
  event.backgroundPattern ??= type.backgroundPattern
  event.metadata = {
    ...event.metadata,
    typeId: type.id,
    clientRequestId: `demo-${Date.now()}`,
  }
  save(event)
}

function previewStyle(event: SchedulerEvent) {
  const color = event.color ?? '#1677ff'
  const background = event.backgroundColor ?? '#e6f4ff'
  const pattern = event.backgroundPattern
  const images: Record<SchedulerEventBackgroundPattern, string> = {
    solid: `linear-gradient(${background}, ${background})`,
    'diagonal-stripes': `repeating-linear-gradient(135deg, transparent 0 8px, color-mix(in srgb, ${color} 18%, transparent) 8px 16px)`,
    dots: `radial-gradient(circle, color-mix(in srgb, ${color} 28%, transparent) 1.5px, transparent 1.5px)`,
    crosshatch: `repeating-linear-gradient(45deg, transparent 0 9px, color-mix(in srgb, ${color} 14%, transparent) 9px 11px), repeating-linear-gradient(-45deg, transparent 0 9px, color-mix(in srgb, ${color} 14%, transparent) 9px 11px)`,
  }
  return {
    color,
    backgroundColor: background,
    backgroundImage: images[pattern ?? 'solid'],
    backgroundSize: pattern === 'dots' ? '10px 10px' : undefined,
    borderColor: color,
  }
}
</script>

<style scoped>
.scheduler-type-preview {
  display: grid;
  gap: 4px;
  margin: 0 0 16px;
  padding: 12px 14px;
  border: 1px solid;
  border-radius: 8px;
}

.scheduler-type-preview span {
  font-size: 12px;
  opacity: 0.75;
}

.scheduler-mock-log {
  margin-top: 12px;
}

.scheduler-mock-log pre {
  max-height: 260px;
  overflow: auto;
  padding: 12px;
  border-radius: 8px;
  background: var(--c-sys-color-surface-muted);
  font-size: 12px;
}
</style>
