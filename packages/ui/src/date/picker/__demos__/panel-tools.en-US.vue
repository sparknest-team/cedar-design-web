<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('2025-01-15')
const viewport = ref('2025-01-01')
const shortcuts = [
  { label: 'Start of month', value: '2025-01-01' },
  { label: 'Next month', value: () => '2025-02-01' },
  { label: 'Unavailable', value: '2025-03-01', disabled: true },
]
function navigate(value: unknown) {
  if (typeof value === 'string') viewport.value = value
}
</script>
<template>
  <div>
    <p>Selected date: {{ selected }} · Calendar viewport: {{ viewport }}</p>
    <c-date-picker
      v-model="selected"
      :picker-value="viewport"
      :shortcuts="shortcuts"
      :disable-confirm="false"
      @update:picker-value="navigate"
    />
    <p>Range shortcuts use the same validation and confirmation.</p>
    <c-date-range-picker
      :default-value="['2025-01-10', '2025-01-15']"
      :shortcuts="[{ label: 'First week', value: ['2025-01-01', '2025-01-07'] }]"
      :disable-confirm="false"
    />
  </div>
</template>
