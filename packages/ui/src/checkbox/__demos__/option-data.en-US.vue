<script setup lang="ts">
import { h, ref } from 'vue'

const value = ref<Array<string | number | boolean>>(['locked'])
const fields = { value: 'id', label: 'name', disabled: 'unavailable', readonly: 'locked' }
const options = ref([
  { id: false, name: 'Boolean false' },
  { id: 0, name: 'Number 0' },
  { id: '', name: 'Empty string' },
  { id: 'locked', name: 'Read-only option', locked: true },
  { id: 'disabled', name: 'Disabled item', unavailable: true },
])
const renderOptions = [
  {
    value: 'render',
    label: (_data: unknown, checked: boolean) => h('strong', checked ? 'Selected' : 'Render function label'),
  },
]
</script>

<template>
  <section class="option-demo">
    <p>Map fields and customize labels. Read-only fields are focusable. Disabled fields prevent interaction.</p>
    <c-checkbox-group v-model="value" :options="options" :field-names="fields" orientation="vertical">
      <template #label="{ data, checked }">{{ data.label }} {{ checked ? '✓' : '' }}</template>
    </c-checkbox-group>
    <p>Current value: {{ JSON.stringify(value) }}</p>
    <c-button @click="value = []">Clear</c-button>
    <p>Labels also support render functions. Omit options uses the default slot. Pass [] keeps the group empty.</p>
    <c-checkbox-group :options="renderOptions" />
  </section>
</template>

<style scoped>
.option-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.option-demo p {
  margin: 0;
}
</style>
