<script setup>
import { ref, watch } from 'vue'

const editMode = ref('direct')
const presentations = ['direct', 'click', 'dblclick'].map((value) => ({
  value,
  label: value,
}))
const devices = [
  {
    isGroup: true,
    label: 'Frequently used devices',
    options: [
      { value: 'laptop', label: 'Laptop' },
      { value: 'phone', label: 'Phone' },
      { value: 'tablet', label: 'Tablet' },
    ],
  },
  {
    isGroup: true,
    label: 'Other devices',
    options: [
      { value: 'desktop', label: 'Desktop workstation' },
      { value: 'watch', label: 'Smartwatch (unavailable)', disabled: true },
    ],
  },
]
const people = [
  { value: 'lin', label: 'Alex · Engineering' },
  { value: 'chen', label: 'Chen Chen · Design' },
  { value: 'zhou', label: 'Ning Zhou · Operations' },
]
const suggestions = [
  {
    isGroup: true,
    label: 'Engineering team',
    options: [{ value: 'Engineering' }, { value: 'Engineering platform' }, { value: 'Engineering infrastructure' }],
  },
  {
    isGroup: true,
    label: 'Partner team',
    options: [{ value: 'Design' }, { value: 'Operations' }, { value: 'Archive team', disabled: true }],
  },
]
const model = ref({
  device: 'laptop',
  devices: ['laptop', 'phone'],
  keyword: 'Engineering',
  person: 'lin',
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
      <c-form-item field="device" label="Select one device"
        ><c-select v-model="model.device" :options="devices" filterable
      /></c-form-item>
      <c-form-item field="devices" label="Select multiple devices"
        ><c-select v-model="model.devices" :options="devices" multiple filterable :limit="3"
      /></c-form-item>
      <c-form-item field="keyword" label="Autocomplete"
        ><c-auto-complete v-model="model.keyword" :options="suggestions" clearable placeholder="Enter or select a team"
      /></c-form-item>
      <c-form-item field="person" label="Staff"
        ><c-people-select
          v-model="model.person"
          :label="people.find((item) => item.value === model.person)?.label"
          :options="people"
          clearable
          placeholder="Search people"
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
