<template>
  <c-space direction="column">
    <c-input v-model="normalValue" :max-length="10" clearable show-word-limit placeholder="Truncate overflow" />
    <c-input
      v-model="errorOnlyValue"
      :max-length="{ length: 6, errorOnly: true }"
      show-word-limit
      placeholder="Allow overflow and flag an error"
    />
  </c-space>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const normalValue = ref('Cedar')
const errorOnlyValue = ref('Show an error after six characters.')
</script>
