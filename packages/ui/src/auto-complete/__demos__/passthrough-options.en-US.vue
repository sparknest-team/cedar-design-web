<script setup lang="ts">
import { ref } from 'vue'
import type { AutoCompleteTriggerOptions } from '@cedar-design/ui-vue'

const disabled = ref(false)
const triggerOptions: AutoCompleteTriggerOptions = {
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
    <c-button @click="disabled = !disabled">{{ disabled ? 'Enable input' : 'Disable input' }}</c-button>
    <c-auto-complete
      edit-mode="direct"
      :disabled="disabled"
      :should-open="() => true"
      :options="options"
      :trigger-props="triggerOptions"
      aria-label="Popup placement"
    />
    <p role="status">Top level disabled: {{ disabled }}; Focus the input to see suggestions open upwards.</p>
  </c-space>
</template>
