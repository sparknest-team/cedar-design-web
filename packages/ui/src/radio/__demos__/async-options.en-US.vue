<script setup>
import { onDeactivated, onUnmounted, ref, shallowRef } from 'vue'

const value = ref('remote')
const options = ref([])
const loading = ref(false)
const changeCount = ref(0)
let pendingTimer
const manual = ref(false)
const waiting = shallowRef([])
const applied = ref(0)
const ignored = ref(0)
let version = 0
let sequence = 0

function cancelPending() {
  version++
  if (pendingTimer !== undefined) {
    clearTimeout(pendingTimer)
  }
  pendingTimer = undefined
  loading.value = false
}

function load() {
  cancelPending()
  loading.value = true
  const ticket = version
  const id = ++sequence
  const complete = () => {
    if (ticket !== version) {
      ignored.value++
      return
    }
    applied.value = id
    options.value = [
      { label: 'Asynchronous devices', value: 'remote' },
      { label: 'Device A', value: 'a' },
      { label: 'Deactivate device', value: 'locked', disabled: true },
    ]
    pendingTimer = undefined
    loading.value = false
  }
  if (manual.value) {
    new Promise((resolve) => {
      waiting.value = [...waiting.value, { id, resolve }]
    }).then(complete)
  } else {
    pendingTimer = setTimeout(complete, 800)
  }
}

function settle(latest) {
  const jobs = [...waiting.value]
  const job = latest ? jobs.pop() : jobs.shift()
  waiting.value = jobs
  job?.resolve()
}

function cleanup() {
  cancelPending()
  const jobs = waiting.value
  waiting.value = []
  jobs.forEach((job) => job.resolve())
}

function remove() {
  cancelPending()
  options.value = []
}

onDeactivated(cleanup)
onUnmounted(cleanup)
</script>

<template>
  <c-space class="radio-async-demo" direction="column">
    <p>The selected value persists when options load or are removed.: {{ value }}</p>
    <c-checkbox v-model="manual" edit-mode="direct" @change="remove">Manual responses</c-checkbox>
    <c-space wrap>
      <c-button size="sm" @click="load">Load options</c-button>
      <c-button size="sm" @click="remove">Remove option</c-button>
      <c-button size="sm" @click="value = 'a'">Set to device A</c-button>
      <c-button size="sm" @click="value = null">Clear selection</c-button>
      <c-button size="sm" :disabled="waiting.length === 0" @click="settle(false)">Return earliest load</c-button>
      <c-button size="sm" :disabled="waiting.length === 0" @click="settle(true)">Return latest load</c-button>
    </c-space>
    <p aria-live="polite">
      {{
        loading
          ? 'Loading. Remove the option to cancel.'
          : 'The selected value and keyboard focus are retained after loading.'
      }}
    </p>
    <c-radio-group v-model="value" edit-mode="direct" :options="options" @change="changeCount++" />
    <p>User changes: {{ changeCount }}</p>
    <p role="status">
      Applied: {{ applied }} · Ignored: {{ ignored }} · Pending:
      {{ waiting.length }}
    </p>
  </c-space>
</template>
