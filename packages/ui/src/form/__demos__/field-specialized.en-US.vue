<script setup>
import { ref } from 'vue'

const editMode = ref('direct')
const presentations = ['direct', 'click', 'dblclick'].map((value) => ({
  value,
  label: value,
}))
const choices = [
  { label: 'Engineering', value: 'dev' },
  { label: 'Design', value: 'design' },
  { label: 'Operations', value: 'ops' },
]
const model = ref({
  mention: '@Design Please confirm',
  color: '#36b5ac',
  tags: ['Vue', 'TypeScript'],
  transferred: [{ value: 'dev', label: 'Engineering' }],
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
      <c-form-item field="mention" label="Mention"
        ><c-mention v-model="model.mention" :options="['Engineering', 'Design', 'Operations']"
      /></c-form-item>
      <c-form-item field="color" label="color"><c-color v-model="model.color" /></c-form-item>
      <c-form-item field="tags" label="Label"><c-input-tag v-model="model.tags" /></c-form-item>
      <c-form-item field="transferred" label="Transfer selection"
        ><c-transfer v-model="model.transferred" :data="choices"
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
