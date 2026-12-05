<template>
  <c-space direction="column" align="stretch" wrap>
    <c-form-item layout="vertical" hide-label>
      <c-select
        v-model="kind"
        :options="[
          { value: 'device', label: 'Device API' },
          { value: 'person', label: 'People API' },
        ]"
      />
    </c-form-item>
    <c-button @click="failNextSearch = true">Fail next search</c-button>
    <c-button @click="retryHydration">Simulate lookup failure and reload</c-button>
    <c-button @click="useNextPage">Switch resource page</c-button>
  </c-space>
  <p>
    Currently provides only {{ visibleResources.length }} visible resources. An existing event links to resource 12 is
    outside this page and still uses ID displays the name from the API. Open the editor and search“12”or scroll to load
    more.
  </p>
  <p role="status">{{ feedback }}</p>
  <c-scheduler
    :key="`${kind}-${revision}`"
    v-model="events"
    :resources="visibleResources"
    :resource-label="kind === 'device' ? 'Device' : 'Staff'"
    :request-resources="requestResources"
    :resolve-resources="resolveResources"
    :before-change="beforeChange"
    default-mode="agenda"
    default-date="2026-09-09"
    @resource-error="resourceError"
  />
</template>
<script setup lang="ts">
import { computed, onScopeDispose, ref, watch } from 'vue'
import type {
  SchedulerBeforeChange,
  SchedulerEvent,
  SchedulerRequestResources,
  SchedulerResolveResources,
  SchedulerResourceErrorContext,
} from '@cedar-design/ui-vue'

const kind = ref<'device' | 'person'>('device')
// label.
const devices = Array.from({ length: 24 }, (_, index) => ({
  deviceId: `device-${index + 1}`,
  deviceName: `Lab equipment ${index + 1}`,
}))
const people = Array.from({ length: 24 }, (_, index) => ({
  userId: `person-${index + 1}`,
  displayName: `Engineer ${index + 1}`,
}))
const directory = computed(() =>
  kind.value === 'device'
    ? devices.map((item) => ({ id: item.deviceId, label: item.deviceName }))
    : people.map((item) => ({ id: item.userId, label: item.displayName })),
)
const page = ref(0)
const revision = ref(0)
const visibleResources = computed(() => directory.value.slice(page.value * 4, page.value * 4 + 4))
const events = ref<SchedulerEvent[]>([])
const feedback = ref('Open details to see the name or search in the resource dropdown.')
const failNextSearch = ref(false)
const failNextResolve = ref(false)
const failedOperation = ref<'search' | 'resolve'>()
watch(
  kind,
  () => {
    failedOperation.value = undefined
    feedback.value = 'Open details to see the name or search in the resource dropdown.'
    page.value = 0
    events.value = [
      {
        id: `${kind.value}-job`,
        title: 'Scheduled: linked to a resource on another page',
        start: '2026-09-09T09:00:00',
        end: '2026-09-09T10:00:00',
        resourceIds: [`${kind.value}-12`],
      },
    ]
  },
  { immediate: true, flush: 'sync' },
)

const lifetime = new AbortController()
onScopeDispose(() => lifetime.abort())
// Simulate API latency. In production, directly fetch(url, { signal }).
function delay(signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
      reject(new Error('Aborted'))
      return
    }
    const abort = () => {
      clearTimeout(timer)
      signal.removeEventListener('abort', abort)
      reject(new Error('Aborted'))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)
      resolve()
    }, 500)
    signal.addEventListener('abort', abort, { once: true })
  })
}
const requestResources: SchedulerRequestResources = async ({ query, cursor, signal }) => {
  const data = directory.value
  const fail = failNextSearch.value
  failNextSearch.value = false
  await delay(signal)
  if (fail) throw new Error('Simulate search network error')
  const matches = data.filter((item) => item.label.includes(query) || item.id.includes(query))
  const offset = Number(cursor ?? 0)
  if (failedOperation.value === 'search') {
    failedOperation.value = undefined
    feedback.value = 'Search succeeded. Continue selecting resources.'
  }
  return {
    items: matches.slice(offset, offset + 4),
    nextCursor: offset + 4 < matches.length ? String(offset + 4) : undefined,
  }
}
const resolveResources: SchedulerResolveResources = async (ids, { signal }) => {
  const data = directory.value
  const fail = failNextResolve.value
  failNextResolve.value = false
  await delay(signal)
  if (fail) throw new Error('Simulate lookup network error')
  if (failedOperation.value === 'resolve') {
    failedOperation.value = undefined
    feedback.value = 'Resource name loaded. Linked ID Keep unchanged.'
  }
  return data.filter((item) => ids.includes(item.id))
}
const beforeChange: SchedulerBeforeChange = async ({ event, type }) => {
  const data = directory.value
  await delay(lifetime.signal)
  // Server validation demo. In production, also check permissions, versions and scheduling conflicts.
  if (type !== 'remove' && event.resourceIds?.some((id) => !data.some((item) => item.id === id)))
    throw new Error('Resource not found')
  feedback.value = 'Mock save succeeded. The event stores only resourceIds, Display names are not saved.'
}
function resourceError(_error: unknown, context: SchedulerResourceErrorContext) {
  failedOperation.value = context.type
  feedback.value =
    context.type === 'resolve'
      ? 'Could not display saved value: ID is retained. Click Retry on the event.'
      : 'Search failed. Retry in the dropdown.'
}
function retryHydration() {
  failNextResolve.value = true
  revision.value++
}
function useNextPage() {
  page.value = (page.value + 1) % 6
}
</script>
