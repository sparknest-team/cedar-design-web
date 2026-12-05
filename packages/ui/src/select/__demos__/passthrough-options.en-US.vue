<script setup lang="ts">
import { ref } from 'vue'
import type { SelectTriggerOptions } from '@cedar-design/ui-vue'

const open = ref(false)
const triggerOptions: SelectTriggerOptions = {
  placement: 'top-start',
  popupOffset: 8,
  popupContainer: false,
}
const options = [
  { value: 'USER_A', label: 'Apple' },
  { value: 'USER_B', label: 'Banana' },
]
</script>
<template>
  <c-space direction="column" fill>
    <c-button @click="open = !open">{{ open ? 'Close panel' : 'Open panel' }}</c-button>
    <c-select
      edit-mode="direct"
      v-model:open="open"
      :options="options"
      :trigger-props="triggerOptions"
      aria-label="Popup placement"
    />
    <p role="status">Top level open: {{ open }}; Nested settings: open upwards with an offset.</p>
  </c-space>
</template>
