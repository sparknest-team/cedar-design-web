<script setup>
import { onBeforeUnmount, onDeactivated, reactive, ref, shallowRef, useId } from 'vue'

const formRef = ref()
const id = useId()
const model = reactive({ name: '', code: '' })
const pending = shallowRef([])
const submissions = ref(0)
const submittedResult = ref('-')
function submitted({ errors }) {
  submissions.value++
  submittedResult.value = errors ? 'Invalid' : 'Valid'
}
const result = ref('Not validated')
let run = 0
function request(field, value) {
  return new Promise((resolve) => {
    pending.value = [...pending.value, { field, value, resolve }]
  })
}
function rules(field) {
  return [
    {
      validator: async (value, callback) => {
        const answer = await request(field, value)
        if (answer !== true) callback(answer)
      },
    },
  ]
}
const nameRules = rules('name')
const codeRules = rules('code')
async function validate() {
  const current = ++run
  result.value = 'Validating'
  const errors = await formRef.value?.validate()
  if (current === run) result.value = errors ? 'Invalid' : 'Valid'
}
function complete(field, latest = false) {
  const tasks = pending.value.filter((item) => item.field === field)
  const task = latest ? tasks.at(-1) : tasks[0]
  if (!task) return
  pending.value = pending.value.filter((item) => item !== task)
  task.resolve(
    task.value === (field === 'name' ? 'admin' : '1234')
      ? true
      : field === 'name'
        ? 'Username must be admin'
        : 'The code must be 1234',
  )
}
function reset() {
  run++
  formRef.value?.resetFields()
  result.value = 'Reset'
}
function clear() {
  run++
  formRef.value?.clearValidate()
  result.value = 'Cleared'
}
function serverError() {
  run++
  formRef.value?.setFields({
    name: { status: 'danger', message: 'Simulated server rejection' },
  })
  result.value = 'Server error'
}
function cleanup() {
  run++
  const tasks = pending.value
  pending.value = []
  tasks.forEach((task) => task.resolve(true))
}
onBeforeUnmount(cleanup)
onDeactivated(cleanup)
</script>
<template>
  <section class="async-fields-form-demo">
    <p>Two independent local Promise Rules accept respectively admin and 1234; Return field values locally.</p>
    <c-form ref="formRef" :model="model" @submit="submitted">
      <c-form-item field="name" label="Username" :for="id + '-name'" :rules="nameRules" :validate-trigger="[]" feedback>
        <c-input :id="id + '-name'" v-model="model.name" />
      </c-form-item>
      <c-form-item field="code" label="Code" :for="id + '-code'" :rules="codeRules" :validate-trigger="[]" feedback>
        <c-input :id="id + '-code'" v-model="model.code" />
      </c-form-item>
      <c-button html-type="submit">Native async submit</c-button>
    </c-form>
    <c-button html-type="button" @click="clear">Clear validation</c-button>
    <c-button html-type="button" @click="serverError">Set server error</c-button>
    <p class="async-submit-status">Native submit: {{ submissions }}; Result: {{ submittedResult }}</p>
    <c-space wrap>
      <c-button @click="validate">Validate both fields</c-button>
      <c-button :disabled="!pending.some((item) => item.field === 'name')" @click="complete('name')"
        >Return username result</c-button
      >
      <c-button :disabled="!pending.some((item) => item.field === 'code')" @click="complete('code')"
        >Return code result</c-button
      >
      <c-button :disabled="!pending.some((item) => item.field === 'name')" @click="complete('name', true)"
        >Return latest username result</c-button
      >
      <c-button :disabled="!pending.some((item) => item.field === 'code')" @click="complete('code', true)"
        >Return latest code result</c-button
      >
      <c-button @click="reset">Reset both fields</c-button>
    </c-space>
    <p role="status">
      Result: {{ result }}; Waiting for username: {{ pending.filter((item) => item.field === 'name').length }}; Wait for
      code: {{ pending.filter((item) => item.field === 'code').length }}
    </p>
    <pre class="form-model-output">{{ model }}</pre>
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
