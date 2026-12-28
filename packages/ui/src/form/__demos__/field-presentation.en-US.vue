<script setup>
import { computed, ref } from 'vue'

const editMode = ref('direct')
const readPretty = ref(false)

const options = ref([
  { value: 1, label: 'Engineering equipment' },
  { value: 2, label: 'Design equipment' },
  { value: 3, label: 'Operations equipment' },
])
const form = ref({
  name: 'Direct editing by default',
  deviceIds: [2],
  note: 'This field always uses direct editing.',
  summary: 'Read-only display',
})
const status = ref('')

const modeOptions = ['direct', 'click', 'dblclick'].map((value) => ({
  label: value,
  value,
}))
const committed = computed(() => JSON.stringify(form.value))
const presentationHint = computed(() =>
  readPretty.value
    ? 'Shows saved values. The field override below direct”Valid readPretty=false Keep editable.'
    : editMode.value === 'direct'
      ? 'Edit to update the model immediately. Selecting a device requires no extra confirmation.'
      : 'Open the editor to make changes. Confirm to update the model or cancel to discard.',
)
</script>
<template>
  <c-space direction="column" align="stretch" :size="16">
    <c-form-item layout="vertical" size="sm" label="Form Presentation">
      <c-radio-group
        aria-label="Form Presentation"
        v-model="editMode"
        :options="modeOptions"
        variant="enclosed"
        size="sm"
      />
    </c-form-item>
    <c-space wrap>
      <c-checkbox v-model="readPretty">Reading readPretty</c-checkbox>
    </c-space>
    <p>
      {{ presentationHint }}<br />Device 4 Disabled. Maximum selections: 3 devices. Switch between local and simulated
      remote search.
    </p>
    <c-form
      :model="form"
      :edit-mode="editMode"
      :read-pretty="readPretty"
      @submit-success="status = 'Form submitted'"
      @submit-failed="status = 'Finish editing or correct the validation errors.'"
    >
      <c-form-item field="name" label="Name" :rules="[{ required: true, message: 'Name cannot be empty' }]">
        <c-input v-model="form.name" placeholder="Enter name" clearable />
      </c-form-item>
      <c-form-item
        field="deviceIds"
        label="Device"
        :rules="[{ type: 'array', required: true, message: 'Select a device' }]"
      >
        <c-select
          v-model="form.deviceIds"
          :options="options"
          multiple
          filterable
          :limit="3"
          placeholder="Search devices"
        />
      </c-form-item>
      <c-form-item field="note" label="Field override direct" edit-mode="direct" :read-pretty="false">
        <c-input v-model="form.note" />
      </c-form-item>
      <c-form-item field="summary" label="Fixed readPretty" read-pretty>
        <c-input v-model="form.summary" />
      </c-form-item>
      <c-button html-type="submit">Submit form</c-button>
    </c-form>
    <pre class="form-model-output" role="status">Current model: {{ committed }}</pre>
    <p v-if="status" role="status">{{ status }}</p>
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
