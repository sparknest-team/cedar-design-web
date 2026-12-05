<template>
  <c-space direction="column" block>
    <c-alert
      >Simulate server-side versioning. Save delay: 300ms, while editing triggers stale-version protection.
      Import/Export uses the real ICS text. Printing creates a separate document containing only the schedule.</c-alert
    >
    <c-space
      ><c-button @click="remote">Simulate remote update</c-button><c-button @click="exportIcs">Export ICS Item</c-button
      ><c-button @click="importIcs">Import ICS Item</c-button><c-button @click="print">Print schedule</c-button
      ><c-tag>Version {{ revision }}</c-tag></c-space
    >
    <c-alert v-if="error" status="danger">{{ error }}</c-alert>
    <c-textarea v-model="ical" placeholder="ICS Item" :rows="4" />
    <c-scheduler v-model="events" default-date="2026-09-22" default-mode="week" :before-transaction="save" history />
  </c-space>
</template>
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import {
  createSchedulerMemoryProvider,
  createSchedulerPrintHtml,
  exportSchedulerICalendar,
  importSchedulerICalendar,
} from '@cedar-design/ui-vue/scheduler/adapters'
import type { SchedulerEvent, SchedulerTransactionContext } from '@cedar-design/ui-vue/scheduler/core'

const events = ref<SchedulerEvent[]>([
  {
    id: 'meeting',
    title: 'Team meeting',
    start: '2026-09-22T09:00:00',
    end: '2026-09-22T10:00:00',
  },
])
const source = createSchedulerMemoryProvider(events.value),
  revision = ref(0),
  ical = ref(''),
  error = ref('')
const stop = source.subscribe!((snapshot, origin) => {
  if (origin === 'editor') return
  revision.value = snapshot.revision
  events.value = snapshot.events
})
onBeforeUnmount(stop)
async function save(context: SchedulerTransactionContext) {
  const expected = revision.value
  await new Promise((resolve) => setTimeout(resolve, 300))
  const next = await source.commit(context.changes, expected, 'editor')
  revision.value = next.revision
}
async function remote() {
  try {
    await source.commit(
      [
        {
          type: 'update',
          event: {
            ...events.value[0],
            title: `Remote update ${revision.value + 1}`,
          },
        },
      ],
      revision.value,
      'remote',
    )
  } catch (cause) {
    error.value = String(cause)
  }
}
function exportIcs() {
  try {
    ical.value = exportSchedulerICalendar(events.value, {
      stamp: new Date(),
      name: 'Cedar demo',
    })
    error.value = ''
  } catch (cause) {
    error.value = String(cause)
  }
}
async function importIcs() {
  try {
    const parsed = importSchedulerICalendar(ical.value, {
      timeZone: 'Asia/Shanghai',
    })
    if (parsed.series.length) throw new Error('contains a recurring series. First use RRULE Expand adapter')
    const existing = new Set(events.value.map((event) => event.id))
    await source.commit(
      parsed.events.map((event) => ({
        type: existing.has(event.id) ? 'update' : 'create',
        event,
      })),
      revision.value,
      'import',
    )
    error.value = ''
  } catch (cause) {
    error.value = String(cause)
  }
}
function print() {
  const page = window.open('', '_blank')
  if (!page) return
  page.document.open()
  page.document.write(createSchedulerPrintHtml(events.value, { title: 'Team calendar' }))
  page.document.close()
  page.focus()
  page.print()
}
</script>
