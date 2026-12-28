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
  enabled: true,
  agreed: true,
  teams: ['dev', 'design'],
  role: 'dev',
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
      <c-form-item field="enabled" label="Active"><c-switch v-model="model.enabled" /></c-form-item>
      <c-form-item field="agreed" label="Confirmation"
        ><c-checkbox v-model="model.agreed">I have read the instructions</c-checkbox></c-form-item
      >
      <c-form-item field="teams" label="Partner department"
        ><c-checkbox-group v-model="model.teams" :options="choices"
      /></c-form-item>
      <c-form-item field="role" label="Department"
        ><c-radio-group v-model="model.role" :options="choices"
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
