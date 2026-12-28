<template>
  <section class="async-race-form-demo">
    <p>The local async rule accepts only admin; Return the oldest or latest result locally.</p>
    <c-form ref="formRef" :model="model" :disabled="disabled" :readonly="readonly">
      <c-form-item
        v-if="mounted"
        field="name"
        label="Username"
        :for="demoId"
        :rules="rules"
        :validate-trigger="[]"
        feedback
      >
        <c-input :id="demoId" v-model="model.name" placeholder="Enter a value admin" />
      </c-form-item>
    </c-form>
    <div class="async-race-controls">
      <c-checkbox v-model="disabled"> Disable async form</c-checkbox>
      <c-checkbox v-model="readonly"> Readonly async form</c-checkbox>
      <c-checkbox v-model="mounted"> Mount async field</c-checkbox>
    </div>
    <c-space wrap>
      <c-button :disabled="!mounted" @click="validate">Validate field</c-button>
      <c-button :disabled="!mounted" @click="validateAll">Validate whole form</c-button>
      <c-button :disabled="!pending.length" @click="complete(false)">Resolve oldest</c-button>
      <c-button :disabled="!pending.length" @click="complete(true)">Resolve newest</c-button>
      <c-button :disabled="!mounted" @click="serverError">Set server error</c-button>
      <c-button @click="clear">Clear validation</c-button>
      <c-button @click="reset">Reset</c-button>
    </c-space>
    <p role="status">Validation result: {{ result }}; Awaiting result: {{ pending.length }}</p>
    <p>Value under validation: {{ checkedValue || 'Empty' }}</p>
    <pre class="form-model-output">{{ model }}</pre>
  </section>
</template>
<script setup lang="ts">
import { onBeforeUnmount, onDeactivated, reactive, ref, shallowRef, useId } from 'vue'
import type { FormFieldRule, FormInstance } from '@cedar-design/ui-vue'

interface Pending {
  value: unknown
  resolve: (result: true | string) => void
}
const demoId = useId()
const disabled = ref(false)
const readonly = ref(false)
const mounted = ref(true)
const formRef = ref<FormInstance>()
const model = reactive({ name: '' })
const pending = shallowRef<Pending[]>([])
const result = ref('Not validated')
const checkedValue = ref('')
let run = 0

function request(value: unknown) {
  return new Promise<true | string>((resolve) => {
    pending.value = [...pending.value, { value, resolve }]
  })
}
const rules: FormFieldRule[] = [
  {
    validator: async (value, callback) => {
      const answer = await request(value)
      if (answer !== true) callback(answer)
    },
  },
]

function validate() {
  return validateScope(false)
}
function validateAll() {
  return validateScope(true)
}
async function validateScope(all: boolean) {
  const current = ++run
  checkedValue.value = model.name
  result.value = 'Validating'
  const errors = await (all ? formRef.value?.validate() : formRef.value?.validateField('name'))
  if (current === run) result.value = errors ? 'Invalid' : 'Valid'
}
function complete(latest: boolean) {
  const task = latest ? pending.value.at(-1) : pending.value[0]
  if (!task) return
  pending.value = pending.value.filter((item) => item !== task)
  task.resolve(task.value === 'admin' ? true : 'Username must be admin')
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
function reset() {
  run++
  formRef.value?.resetFields()
  checkedValue.value = ''
  result.value = 'Reset'
}
function cleanup() {
  run++
  result.value = 'Canceled'
  const tasks = pending.value
  pending.value = []
  tasks.forEach((task) => task.resolve(true))
}
onBeforeUnmount(cleanup)
onDeactivated(cleanup)
</script>

<style scoped>
.async-race-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.async-race-controls label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>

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
