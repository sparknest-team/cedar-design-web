<script setup>
import { ref } from 'vue'

const editMode = ref('direct')
const presentations = ['direct', 'click', 'dblclick'].map((value) => ({
  value,
  label: value,
}))
const model = ref({
  name: 'Form input example',
  notes: 'Each field inherits the display and trigger settings above.',
  count: 3,
  code: '123456',
})
</script>

<template>
  <c-space direction="column" align="stretch" :size="16">
    <c-form-item layout="vertical" size="sm" label="Field presentation">
      <c-radio-group
        v-model="editMode"
        aria-label="Field presentation"
        :options="presentations"
        variant="enclosed"
        size="sm"
      />
    </c-form-item>
    <c-form :model="model" :edit-mode="editMode">
      <c-form-item field="name" label="Single-line text"><c-input v-model="model.name" /></c-form-item>
      <c-form-item field="notes" label="Multiline text"><c-textarea v-model="model.notes" /></c-form-item>
      <c-form-item field="count" label="Quantity"
        ><c-input-number v-model="model.count" :min="0" :max="100"
      /></c-form-item>
      <c-form-item field="code" label="verification code"
        ><c-verification-code v-model="model.code" :length="6"
      /></c-form-item>
    </c-form>
    <pre class="form-model-output" aria-label="Current model">{{ JSON.stringify(model, null, 2) }}</pre>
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
