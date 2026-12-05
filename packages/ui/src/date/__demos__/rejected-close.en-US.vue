<script setup>
import { ref } from 'vue'

const value = ref('2026-09-22')
const open = ref(false)
const closeRequests = ref(0)
const commits = ref(0)

function requestOpen(next) {
  if (next) open.value = true
  else closeRequests.value++
}
</script>

<template>
  <c-space direction="column" size="12px">
    <p>The parent keeps the panel open. Choose a new date and confirm again to compare the submission count.</p>
    <c-date v-model="value" :open="open" @update:open="requestOpen" @change="commits++">
      <template #actions="{ confirm, disabled }">
        <c-button :disabled="disabled" @click="confirm()">Confirm</c-button>
        <c-button @click="open = false">Allow closing</c-button>
      </template>
    </c-date>
    <span data-test="date-transaction-state"
      >Value: {{ value }}; Submissions: {{ commits }}; Rejected close requests: {{ closeRequests }}</span
    >
  </c-space>
</template>
