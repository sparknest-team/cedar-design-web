<script setup lang="ts">
import { ref } from 'vue'

const value = ref('2025-01-15')
const range = ref(['2025-01-15', '2025-01-20'])
const panelOnly = ref(false)
</script>

<template>
  <p>
    Enter DD/MM/YYYY and press Enter or leave the field to save. Invalid or out-of-range input reverts to the saved
    value.
  </p>
  <c-date v-model="value" format="DD/MM/YYYY" min="2025-01-10" max="2025-01-25" :input-editable="!panelOnly" />
  <p>Saved value: {{ value }}</p>
  <c-switch v-model="panelOnly" />
  <p>Panel selection only: {{ panelOnly }}</p>
  <c-date-range v-model="range" format="DD/MM/YYYY" :disabled="[true, false]" :input-editable="!panelOnly" />
  <p>Start locked. The end must be on or after the start: {{ range }}</p>
</template>
