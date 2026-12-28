<template>
  <section class="async-form-demo" @submit.capture="beginSubmit">
    <p>Local async validation accepts only the username admin, Delay 600ms, Runs locally.</p>
    <c-form ref="formRef" :model="form" @submit="handleSubmit" @reset="handleReset">
      <c-form-item field="name" label="Username" :for="`${demoId}-name`" :rules="rules" feedback>
        <c-input :id="`${demoId}-name`" v-model="form.name" placeholder="Enter a value admin" />
      </c-form-item>
      <c-form-item field="post" label="Role" :for="`${demoId}-post`">
        <c-input :id="`${demoId}-post`" v-model="form.post" placeholder="Enter a job title" />
      </c-form-item>
      <c-form-item field="isRead">
        <c-checkbox v-model="form.isRead">I have read the instructions</c-checkbox>
      </c-form-item>
      <c-form-item>
        <c-space>
          <c-button html-type="submit" status="primary" :loading="submitting">Submit</c-button>
          <c-button html-type="reset">Reset</c-button>
          <c-button @click="setStatus">Simulate server error</c-button>
        </c-space>
      </c-form-item>
    </c-form>
    <p role="status">Submission result: {{ result }}; Active validations: {{ pendingCount }}</p>
    <pre class="form-model-output">{{ form }}</pre>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onDeactivated, reactive, ref, useId } from 'vue'
import type { FormFieldRule, FormInstance } from '@cedar-design/ui-vue'

const formRef = ref<FormInstance>()
const demoId = useId()
const form = reactive({ name: '', post: '', isRead: false })
const result = ref('Not submitted')
const submitting = ref(false)
const pendingCount = ref(0)
const pending = new Map<ReturnType<typeof setTimeout>, () => void>()
let generation = 0
let submittedGeneration = -1
const rules: FormFieldRule[] = [
  {
    validator: (value, callback) =>
      new Promise<void>((resolve) => {
        const current = generation
        const timer = setTimeout(() => {
          pending.delete(timer)
          pendingCount.value = pending.size
          if (current === generation && value !== 'admin') callback('Username must be admin')
          resolve()
        }, 600)
        pending.set(timer, resolve)
        pendingCount.value = pending.size
      }),
  },
]

function beginSubmit() {
  submittedGeneration = generation
  submitting.value = true
  result.value = 'Validating'
}
function cancelPending() {
  generation++
  pending.forEach((resolve, timer) => {
    clearTimeout(timer)
    resolve()
  })
  pending.clear()
  pendingCount.value = 0
  submitting.value = false
}
function handleSubmit({ errors }: { errors?: unknown }) {
  if (submittedGeneration !== generation) return
  submitting.value = false
  result.value = errors ? 'Invalid' : 'Valid'
}
function handleReset() {
  cancelPending()
  result.value = 'Reset'
}
function setStatus() {
  formRef.value?.setFields({
    name: { status: 'danger', message: 'Simulate server username error' },
    post: { status: 'danger', message: 'Simulate server role error' },
  })
  result.value = 'Server error displayed'
}
onBeforeUnmount(cancelPending)
onDeactivated(cancelPending)
</script>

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
