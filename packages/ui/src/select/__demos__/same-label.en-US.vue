<script setup lang="ts">
import { ref } from 'vue'

const value = ref([1, 2])
const options = [
  { value: 1, label: 'Device' },
  { value: 2, label: 'Device' },
  { value: 3, label: 'Spare device' },
]
</script>

<template>
  <c-space direction="column">
    <c-select v-model="value" multiple filterable clearable :options="options" placeholder="Select device" />
    <span>Selected ID: {{ value.join(', ') || 'None' }}</span>
  </c-space>
</template>
