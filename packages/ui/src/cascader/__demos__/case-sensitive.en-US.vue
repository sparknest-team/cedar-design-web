<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[]>([])
const caseSensitive = ref(false)
const options = [{ value: 'fruit', label: 'Fruit', children: [{ value: 'apple', label: 'Apple' }] }]
</script>
<template>
  <c-space direction="column" fill>
    <c-space><c-switch v-model="caseSensitive" /><span>Match case</span></c-space>
    <c-cascader
      v-model="value"
      :options="options"
      :case-sensitive="caseSensitive"
      filterable
      placeholder="Input fruit, Fruit, apple or Apple"
    />
    <p>retains path label matching. With case sensitivity enabled, enter fruit No match Fruit.</p>
  </c-space>
</template>
