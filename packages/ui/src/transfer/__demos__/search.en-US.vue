<template>
  <c-transfer
    source-filterable
    target-filterable
    :data="data"
    v-model="value"
    target-draggable
    source-filter-placeholder="Search available options"
    target-filter-placeholder="Search selected options"
  />
  <p role="status">Current order: {{ value.map((item) => item.value).join(' → ') }}</p>
  <p>Search selected items Option before dragging. Hidden required fields remain in the complete list.</p>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const data = Array(8)
  .fill(undefined)
  .map((_, index) => ({
    value: `option${index + 1}`,
    label: index === 2 ? 'Required fields' : `Option ${index + 1}`,
    required: index === 2,
  }))
const value = ref([{ value: 'option1' }, { value: 'option3' }, { value: 'option5' }])
</script>
