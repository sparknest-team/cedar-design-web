<template>
  <p>
    Turn off the built-in editor and handle toolbar, date cell, drop and existing event requests with a separate
    Dialog.Cancel discards changes. A failed save keeps the form.
  </p>
  <c-checkbox v-model="reject">Fail the next submission</c-checkbox>
  <c-scheduler
    ref="scheduler"
    v-model="events"
    :editable="false"
    default-date="2026-09-09"
    default-mode="day"
    :before-change="beforeChange"
    @editor-request="openEditor"
    @change-error="showError"
  >
    <template #sidebar-extra="{ startDrag, cancelDrag, disabled }">
      <c-button :draggable="!disabled" :disabled="disabled" @dragstart="startDrag(card, $event)" @dragend="cancelDrag"
        >Drop: site inspection · 60 minutes</c-button
      >
    </template>
  </c-scheduler>
  <c-dialog
    v-model:open="open"
    :title="request?.action === 'create' ? 'Create window' : 'Details window'"
    :footer="false"
    :closable="!saving"
    :overlay-closable="!saving"
    :esc-to-close="!saving"
  >
    <template v-if="draft">
      <p>Request source: {{ request?.source }}; Application pages can handle the same request.</p>
      <c-alert v-if="errorMessage" status="danger">{{ errorMessage }}</c-alert>
      <c-form :model="draft" layout="vertical" @submit="submit()">
        <c-form-item label="Task name"
          ><c-input v-model="draft.title" :disabled="request?.readonly || saving"
        /></c-form-item>
        <c-form-item label="Start"
          ><c-date
            :model-value="draft.start == null ? undefined : schedulerDate(draft.start)"
            @update:model-value="draft.start = $event"
            :show-time="!draft.allDay"
            value-format="Date"
            :disabled="request?.readonly || saving"
        /></c-form-item>
        <c-form-item label="End (exclusive)"
          ><c-date
            :model-value="draft.end == null ? undefined : schedulerDate(draft.end)"
            @update:model-value="draft.end = $event"
            :show-time="!draft.allDay"
            value-format="Date"
            :disabled="request?.readonly || saving"
        /></c-form-item>
        <c-form-item label="Work instructions"
          ><c-textarea v-model="draft.description" :disabled="request?.readonly || saving"
        /></c-form-item>
        <c-space>
          <c-button :disabled="saving" @click="open = false">Cancel</c-button>
          <c-button
            v-if="request?.action === 'edit' && !request.readonly"
            status="danger"
            :disabled="saving"
            @click="submit(true)"
            >Remove</c-button
          >
          <c-button v-if="!request?.readonly" status="primary" html-type="submit" :loading="saving"
            >Confirm save</c-button
          >
        </c-space>
      </c-form>
    </template>
  </c-dialog>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type {
  SchedulerBeforeChange,
  SchedulerEditorRequest,
  SchedulerEvent,
  SchedulerEventTemplate,
  SchedulerInstance,
} from '@cedar-design/ui-vue'
import { cloneSchedulerEvent, schedulerDate } from '@cedar-design/ui-vue/scheduler/core'

const scheduler = ref<SchedulerInstance>()
const events = ref<SchedulerEvent[]>([
  {
    id: 'inspection',
    title: 'Routine device inspection',
    start: '2026-09-09T10:00:00',
    end: '2026-09-09T11:00:00',
  },
])
const card: SchedulerEventTemplate = {
  title: 'Site inspection',
  duration: 60,
  description: 'Review operating parameters',
}
const request = ref<SchedulerEditorRequest>()
const draft = ref<SchedulerEvent>()
const open = ref(false)
const saving = ref(false)
const reject = ref(false)
const errorMessage = ref('')
let snapshot: string | undefined
function openEditor(value: SchedulerEditorRequest) {
  if (open.value || saving.value) return
  request.value = value
  draft.value = cloneSchedulerEvent(value.event)
  snapshot = JSON.stringify(events.value.find((item) => item.id === value.event.id))
  errorMessage.value = ''
  open.value = true
}
const beforeChange: SchedulerBeforeChange = async () => {
  if (reject.value) {
    reject.value = false
    throw new Error('Submission failed. Keep the draft and retry.')
  }
  return true
}
function showError(error: unknown) {
  errorMessage.value = error instanceof Error ? error.message : 'Save failed'
}
async function submit(remove = false) {
  if (!draft.value || !request.value || request.value.readonly || saving.value || !scheduler.value) return
  if (
    draft.value.id !== request.value.event.id ||
    JSON.stringify(events.value.find((item) => item.id === draft.value!.id)) !== snapshot
  ) {
    errorMessage.value = 'The original event changed. Close and reopen.'
    return
  }
  saving.value = true
  errorMessage.value = ''
  try {
    const success = await scheduler.value.change({
      type: remove ? 'remove' : request.value.action === 'create' ? 'create' : 'update',
      event: cloneSchedulerEvent(draft.value),
    })
    if (success) open.value = false
    else if (!errorMessage.value) errorMessage.value = 'Save canceled or unavailable. Try again.'
  } finally {
    saving.value = false
  }
}
</script>
