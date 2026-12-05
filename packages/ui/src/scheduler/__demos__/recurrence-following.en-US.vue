<template>
  <c-space direction="column" block>
    <c-alert
      >Click a meeting to edit this occurrence or all future occurrences. A Friday customer visit is protected unless
      you clear exceptions. Keep the original weekday when rescheduling.</c-alert
    >
    <c-space wrap>
      <c-button @click="reset">Reset values</c-button>
      <c-checkbox v-model="reject">Simulate save failure</c-checkbox>
      <c-tag>{{ state.series.length }} series · {{ state.exceptions.length }} exceptions</c-tag>
    </c-space>
    <c-space wrap>
      <c-tag v-for="item in state.series" :key="item.event.id"
        >{{ item.event.title }} · {{ item.rule.count ?? 'Any' }} times</c-tag
      >
    </c-space>
    <c-tag>{{ status }}</c-tag>
    <c-scheduler
      key="recurrence-following-calendar"
      :model-value="events"
      default-date="2026-09-09"
      default-mode="week"
      readonly
      :editable="false"
      @range-change="range = $event"
      @event-click="openEditor"
    />
    <c-dialog v-model:open="open" title="Adjust recurrence" :footer="false">
      <c-form v-if="draft" :model="draft" layout="vertical" @submit="save(false)">
        <c-form-item label="Change range">
          <c-select v-model="scope" :options="scopes" aria-label="Change range" />
        </c-form-item>
        <c-form-item v-if="scope === 'following'" label="Future exceptions">
          <c-select v-model="policy" :options="policies" aria-label="Handle future exceptions" />
        </c-form-item>
        <c-form-item label="Meeting title"><c-input v-model="draft.title" aria-label="Meeting title" /></c-form-item>
        <c-form-item label="Start time"
          ><c-date v-model="draft.start" show-time value-format="Date" aria-label="Meeting start"
        /></c-form-item>
        <c-form-item label="End time"
          ><c-date v-model="draft.end" show-time value-format="Date" aria-label="Meeting end"
        /></c-form-item>
        <c-alert v-if="error" status="danger">{{ error }}</c-alert>
        <c-space wrap>
          <c-button status="primary" @click="save(false)">Save changes</c-button>
          <c-button @click="save(true)">Cancel selected schedule</c-button>
          <c-button @click="open = false">Back</c-button>
        </c-space>
      </c-form>
    </c-dialog>
  </c-space>
</template>
<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import {
  cloneSchedulerEvent,
  expandSchedulerRecurrences,
  getSchedulerRange,
  schedulerDate,
  setSchedulerRecurrenceException,
  splitSchedulerRecurrence,
} from '@cedar-design/ui-vue/scheduler/core'
import type {
  SchedulerEvent,
  SchedulerOccurrence,
  SchedulerRecurrenceException,
  SchedulerRecurringEvent,
} from '@cedar-design/ui-vue/scheduler/core'

const range = ref(getSchedulerRange('2026-09-09', 'week'))
function initialState(): {
  series: SchedulerRecurringEvent[]
  exceptions: SchedulerRecurrenceException[]
} {
  const series: SchedulerRecurringEvent[] = [
    {
      event: {
        id: 'team-sync',
        title: 'Team sync',
        start: '2026-09-07T09:00:00',
        end: '2026-09-07T10:00:00',
      },
      rule: { frequency: 'weekly', daysOfWeek: [1, 3, 5], count: 9 },
    },
  ]
  const friday = expandSchedulerRecurrences(series, getSchedulerRange('2026-09-09', 'week'))[2]
  return {
    series,
    exceptions: setSchedulerRecurrenceException([], friday, {
      ...friday,
      title: 'Customer attendance',
    }),
  }
}
const state = shallowRef(initialState())
const events = computed(() =>
  expandSchedulerRecurrences(state.value.series, range.value, {
    exceptions: state.value.exceptions,
  }),
)
const open = ref(false)
const reject = ref(false)
const scope = ref<'single' | 'following'>('single')
const policy = ref<'reject' | 'discard'>('reject')
const scopes = [
  { label: 'This occurrence', value: 'single' },
  { label: 'This and future occurrences', value: 'following' },
]
const policies = [
  { label: 'Protect existing exceptions', value: 'reject' },
  { label: 'Clear future exceptions', value: 'discard' },
]
const selected = shallowRef<SchedulerOccurrence>()
const draft = ref<{ title: string; start: Date; end: Date }>()
const error = ref('')
const status = ref('Click an event to reschedule')
let baseline = state.value
let nextId = 0
function openEditor(event: SchedulerEvent) {
  const occurrence = events.value.find((item) => item.id === event.id)
  if (!occurrence) return
  selected.value = { ...occurrence }
  draft.value = {
    title: occurrence.title,
    start: schedulerDate(occurrence.start!),
    end: schedulerDate(occurrence.end!),
  }
  scope.value = 'single'
  policy.value = 'reject'
  error.value = ''
  baseline = state.value
  open.value = true
}
function save(remove: boolean) {
  if (!selected.value || !draft.value) return
  error.value = ''
  try {
    if (state.value !== baseline) throw new Error('Schedule changed. Close and reopen.')
    const replacement = {
      ...cloneSchedulerEvent(selected.value),
      ...draft.value,
    }
    let proposal: typeof state.value
    let discarded = 0
    if (scope.value === 'following') {
      const affected = state.value.exceptions.filter(
        (item) =>
          item.seriesId === selected.value!.seriesId &&
          +schedulerDate(item.originalStart) >= +schedulerDate(selected.value!.originalStart),
      )
      if (affected.length && policy.value === 'reject')
        throw new Error(
          `Upcoming: ${affected.length} exceptions. Clear future exceptions or change only this occurrence.`,
        )
      const result = splitSchedulerRecurrence(state.value.series, state.value.exceptions, selected.value, {
        nextEvent: remove ? undefined : { ...replacement, id: `team-sync-part-${nextId + 1}` },
        exceptionPolicy: policy.value,
      })
      proposal = { series: result.series, exceptions: result.exceptions }
      discarded = result.removedExceptions.length
    } else
      proposal = {
        series: state.value.series,
        exceptions: setSchedulerRecurrenceException(
          state.value.exceptions,
          selected.value,
          remove ? undefined : replacement,
        ),
      }
    // Save this complete canonical proposal atomically before publishing the projection.
    if (reject.value) throw new Error('Save failed. The original series and exceptions are retained.')
    state.value = proposal
    nextId++
    status.value = `${remove ? 'Canceled' : 'Modified'}${scope.value === 'following' ? 'This and future occurrences' : 'This occurrence'}; Clear ${discarded} future exceptions`
    open.value = false
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Save failed'
  }
}
function reset() {
  state.value = initialState()
  open.value = false
  status.value = 'Click an event to reschedule'
  reject.value = false
}
</script>
