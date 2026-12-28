<script setup>
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'

const form = ref()
const editMode = ref('dblclick')
const disabled = ref(false)
const readonly = ref(false)
const model = ref({ title: 'Original name', note: 'Original notes', department: 'dev' })

const choices = [
  { value: 'dev', label: 'Engineering' },
  { value: 'design', label: 'Design' },
]

const check = (predicate) => [
  {
    validator: (value, callback) => {
      const result = predicate(value)
      callback(result === true ? undefined : result)
    },
  },
]
const rules = { title: check((value) => Boolean(value) || 'Name is required') }

const scenario = ref('success')
const scenarios = [
  { value: 'success', label: 'Saved' },
  { value: 'failure', label: 'Save failed. Draft retained.' },
  { value: 'reset', label: 'Reset form while waiting' },
  { value: 'disabled', label: 'Disable while waiting' },
  { value: 'readonly', label: 'Make read-only while waiting' },
]
const pending = shallowRef()
const result = ref('Not saved yet')
const current = computed(() => JSON.stringify(model.value))
function save(value, { signal }) {
  return new Promise((resolve, reject) => {
    const timer = { id: undefined }
    let settled = false
    const task = {
      value,
      finish(error, aborted = false) {
        if (settled) return
        settled = true
        clearTimeout(timer.id)
        signal.removeEventListener('abort', abort)
        if (pending.value === task) pending.value = undefined
        result.value = aborted
          ? 'Save canceled. The previous result will be discarded.'
          : error
            ? 'Save failed. Draft retained.'
            : 'Saved'
        if (error) reject(new Error('Simulated save failed. Try again.'))
        else resolve(aborted ? false : undefined)
      },
    }
    const abort = () => task.finish(false, true)
    if (signal.aborted) {
      abort()
      return
    }
    signal.addEventListener('abort', abort, { once: true })
    pending.value = task
    result.value = 'Simulating save (1.2 seconds)'
    timer.id = setTimeout(() => {
      if (scenario.value === 'reset') form.value.resetFields()
      else if (scenario.value === 'disabled') disabled.value = true
      else if (scenario.value === 'readonly') readonly.value = true
      else task.finish(scenario.value === 'failure')
    }, 1200)
  })
}
onBeforeUnmount(() => pending.value?.finish(false, true))
</script>
<template>
  <c-space direction="column" align="stretch" :size="16">
    <c-form-item layout="vertical" size="sm" label="Asynchronous save">
      <c-radio-group
        v-model="scenario"
        aria-label="Asynchronous save"
        :options="scenarios"
        variant="enclosed"
        size="sm"
      />
    </c-form-item>
    <c-checkbox v-model="disabled">Disabled example</c-checkbox>
    <c-checkbox v-model="readonly">Read-only example</c-checkbox>
    <p>
      Edit the name, notes or department, then save to simulate a delay of 1.2 seconds. Choose a save result or disable,
      lock or reset the form while waiting to see whether the draft is submitted.
    </p>
    <c-form ref="form" :model="model" :edit-mode="editMode" :disabled="disabled" :readonly="readonly" :rules="rules">
      <c-form-item field="title" label="Transaction name"
        ><c-input v-model="model.title" :before-commit="save"
      /></c-form-item>
      <c-form-item field="note" label="Transaction notes"
        ><c-textarea v-model="model.note" :before-commit="save"
      /></c-form-item>
      <c-form-item field="department" label="Transaction department"
        ><c-select v-model="model.department" :options="choices" filterable :before-commit="save"
      /></c-form-item>
    </c-form>
    <c-space>
      <c-button @click="form.resetFields()">Reset state example</c-button>
    </c-space>
    <p role="status" aria-label="Save status">{{ result }}</p>
    <pre class="form-model-output" aria-label="Current transaction model">{{ current }}</pre>
  </c-space>
</template>

<style scoped>
.form-model-output {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  max-height: 240px;
  margin: 0;
  padding: 12px;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  border-radius: 6px;
  background: var(--c-sys-color-surface-muted);
  color: var(--c-sys-color-content-secondary);
  font-size: 12px;
  line-height: 1.6;
}
</style>
