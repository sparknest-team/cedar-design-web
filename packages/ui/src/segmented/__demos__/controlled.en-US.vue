<template>
  <c-space direction="column">
    <c-segmented :model-value="value" :options="options" @change="onChange" />
    <div>Current value: {{ value }}</div>
  </c-space>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('a')
const options = [
  { label: 'Item A', value: 'a' },
  { label: 'Item B', value: 'b' },
  { label: 'Item C', value: 'c', disabled: true },
]

const onChange = (next) => {
  value.value = next
}
</script>
