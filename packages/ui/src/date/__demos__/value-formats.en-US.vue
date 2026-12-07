<script setup lang="ts">
import { ref } from 'vue'

const timestamp = ref(new Date(2026, 8, 15).getTime())
const objectValue = ref(new Date(2026, 8, 16))
</script>
<template>
  <div class="date-contract-demo">
    <c-date v-model="timestamp" value-format="timestamp" format="DD/MM/YYYY" />
    <p>Timestamp: {{ timestamp }}</p>
    <c-date v-model="objectValue" value-format="Date" format="MMM D, YYYY" />
    <p>Date object: {{ objectValue }}</p>
  </div>
</template>
<style scoped>
.date-contract-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.date-contract-demo p {
  margin: 0;
}
</style>
