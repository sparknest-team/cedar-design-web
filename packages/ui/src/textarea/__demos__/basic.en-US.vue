<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const trimmed = ref('')
</script>
<template>
  <c-space direction="column">
    <c-textarea v-model="value" clearable placeholder="Enter multiline text" aria-label="Controlled text" />
    <p role="status">Current value: {{ value || ' (Empty)' }}</p>
    <c-textarea default-value="This is uncontrolled initial text." aria-label="Uncontrolled text" />
    <c-textarea
      v-model.trim="trimmed"
      placeholder="Type leading and trailing spaces to inspect the model."
      aria-label="Trim leading and trailing whitespace"
    />
    <p role="status">Trimmed value: {{ JSON.stringify(trimmed) }}</p>
  </c-space>
</template>
