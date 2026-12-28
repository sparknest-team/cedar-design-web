<script setup>
import { onBeforeUnmount, onDeactivated, reactive, ref, shallowRef, useId } from 'vue'

const formRef = ref()
const id = useId()
const model = reactive({ source: '', confirmation: '' })
const result = ref('Not submitted')
const submissions = ref(0)
const snapshot = ref('')
const message = 'Enter the same nonempty code twice.'
const sourceRules = [{ required: true, message: 'Enter source code' }]
const paused = ref(false)
const pending = shallowRef([])
let epoch = 0
function complete() {
  const [resolve, ...rest] = pending.value
  pending.value = rest
  resolve?.()
}
function cleanup() {
  epoch++
  const tasks = pending.value
  pending.value = []
  tasks.forEach((resolve) => resolve())
}
onBeforeUnmount(cleanup)
onDeactivated(cleanup)
const confirmationRules = [
  {
    validator: async (value, callback) => {
      if (paused.value)
        await new Promise((resolve) => {
          pending.value = [...pending.value, resolve]
        })
      if (!value || value !== model.source) callback(message)
    },
  },
]
function submitted({ errors, values }) {
  submissions.value++
  result.value = errors ? 'Invalid' : 'Valid'
  snapshot.value = JSON.stringify(values)
}
async function validateConfirmation() {
  const current = ++epoch
  const errors = await formRef.value?.validateField('confirmation')
  if (current === epoch) result.value = errors ? 'Confirmation invalid' : 'Confirmation valid'
}
function reset() {
  cleanup()
  result.value = 'Reset'
  snapshot.value = ''
}
</script>

<template>
  <section class="cross-field-form-demo">
    <p>
      Use local sample codes. Validation compares the confirmation with the current code. Editing the code does not
      revalidate dependent fields.
    </p>
    <c-form ref="formRef" :model="model" @submit="submitted" @reset="reset">
      <c-form-item
        field="source"
        label="Source code"
        :for="id + '-source'"
        :rules="sourceRules"
        :validate-trigger="[]"
        feedback
      >
        <c-input :id="id + '-source'" v-model="model.source" />
      </c-form-item>
      <c-form-item
        field="confirmation"
        label="Confirm code"
        :for="id + '-confirmation'"
        :rules="confirmationRules"
        :validate-trigger="[]"
        feedback
      >
        <c-input :id="id + '-confirmation'" v-model="model.confirmation" />
      </c-form-item>
      <c-space wrap>
        <c-button html-type="submit">Submit code</c-button>
        <c-button @click="validateConfirmation">Validate confirmation only</c-button>
        <c-button html-type="reset">Reset code</c-button>
      </c-space>
    </c-form>
    <p role="status">Result: {{ result }}; Submission count: {{ submissions }}</p>
    <c-space wrap align="center">
      <c-checkbox v-model="paused">Pause cross-field validation</c-checkbox>
      <c-button html-type="button" :disabled="!pending.length" @click="complete">Return cross-field result</c-button>
    </c-space>
    <p class="cross-field-pending">Wait: {{ pending.length }}</p>
    <pre class="form-model-output">Model: {{ model }}</pre>
    <pre class="form-model-output">Last submitted value: {{ snapshot || '-' }}</pre>
  </section>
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
