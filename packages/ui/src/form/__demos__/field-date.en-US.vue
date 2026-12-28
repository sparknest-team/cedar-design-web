<script setup>
import { ref } from 'vue'

const editMode = ref('direct')
const presentations = ['direct', 'click', 'dblclick'].map((value) => ({
  value,
  label: value,
}))
const model = ref({
  datetime: '2026-10-20 09:30:00',
  dateTimes: ['2026-10-20 09:30:00', '2026-10-22 18:00:00'],
  day: '2026-10-19',
  days: ['2026-10-19', '2026-10-22'],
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
      <c-form-item field="day" label="Date"><c-date v-model="model.day" value-format="YYYY-MM-DD" /></c-form-item>
      <c-form-item field="days" label="Date range"
        ><c-date-range v-model="model.days" value-format="YYYY-MM-DD"
      /></c-form-item>
      <c-form-item field="datetime" label="Date and time"><c-date v-model="model.datetime" show-time /></c-form-item>
      <c-form-item field="dateTimes" label="Date and time range"
        ><c-date-range v-model="model.dateTimes" show-time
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
