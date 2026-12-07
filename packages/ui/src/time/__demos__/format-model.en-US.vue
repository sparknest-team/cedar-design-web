<script setup>
import { ref } from 'vue'

const date = new Date(2026, 8, 23, 13, 5, 9)
const timestamp = ref(date.getTime())
const value = ref(date)
const literal = ref('Time 09:30')
</script>

<template>
  <c-space direction="column" fill style="width: 100%">
    <p>Date and timestamps display in local time. Selecting returns a formatted string.</p>
    <c-time v-model="value" format="hh:mm A" style="width: 100%; max-width: 360px" />
    <span>Current model: {{ value }}</span>
    <c-time v-model="timestamp" format="HH:mm:ss" style="width: 100%; max-width: 360px" />
    <span>Timestamp model: {{ timestamp }}</span>
    <c-time v-model="literal" format="[Time] HH:mm" style="width: 100%; max-width: 360px" />
    <span>Literal format: {{ literal }}</span>
  </c-space>
</template>
