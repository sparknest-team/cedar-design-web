<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[]>(['dev'])
const selectedSlot = ref(false)
const triggerSlot = ref(false)
const clears = ref(0)
const options = [
  { value: 'dev', label: 'Engineering' },
  { value: 'design', label: 'Design' },
  { value: 'ops', label: 'Operations', disabled: true },
]
function onClear(clear: (event: MouseEvent) => void, event: MouseEvent) {
  clears.value++
  clear(event)
}
</script>
<template>
  <c-space direction="column">
    <c-space>
      <c-checkbox v-model="selectedSlot">Custom selection display</c-checkbox>
      <c-checkbox v-model="triggerSlot">Custom trigger</c-checkbox>
    </c-space>
    <c-select
      v-model="value"
      :options="options"
      multiple
      filterable
      clearable
      placeholder="Complex slot example"
      :style="{ width: '320px' }"
    >
      <template #prefix><c-tag>Prefix</c-tag></template>
      <template #suffix><c-tag>Suffix</c-tag></template>
      <template #header><c-tag>Menu header</c-tag></template>
      <template #footer><c-tag>Menu footer</c-tag></template>
      <template #option="{ data }"
        ><c-tag>Item: {{ data.label }}</c-tag></template
      >
      <template #label="{ data }"
        ><c-tag>Selected: {{ data.label }}</c-tag></template
      >
      <template #clear-icon="{ clear }"
        ><c-button size="xs" @mousedown.prevent @click.stop="onClear(clear, $event)">Clear via slot</c-button></template
      >
      <template #arrow-icon><c-tag>Expand</c-tag></template>
      <template #search-icon><c-tag>Search</c-tag></template>
      <template #loading-icon><c-tag>Load</c-tag></template>
      <template #empty><c-tag>No matching options</c-tag></template>
      <template #read="{ text }"
        ><c-tag>Read: {{ text }}</c-tag></template
      >
      <template v-if="selectedSlot" #selected
        ><c-tag>Selected region: {{ value.join(' / ') }}</c-tag></template
      >
      <template v-if="triggerSlot" #trigger><c-button>Open picker via slot</c-button></template>
    </c-select>
    <p role="status">Current value: {{ JSON.stringify(value) }}; Clear via slot: {{ clears }}</p>
  </c-space>
</template>
