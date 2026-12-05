<template>
  <c-space direction="column">
    <c-tree-select
      v-model="value"
      :data="data"
      :tree-props="{ defaultExpandAll: true }"
      selectable="leaf"
      clearable
      placeholder="Select department"
    />
    <p role="status">Current department: {{ value || 'Not selected' }}</p>
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string>()
const data = [
  {
    value: 'product',
    label: 'Product',
    children: [
      { value: 'design', label: 'Design' },
      { value: 'engineering', label: 'Engineering' },
    ],
  },
  {
    value: 'operations',
    label: 'Operations',
    children: [
      { value: 'support', label: 'Support' },
      { value: 'locked', label: 'Archives department (disabled)', disabled: true },
    ],
  },
]
</script>
