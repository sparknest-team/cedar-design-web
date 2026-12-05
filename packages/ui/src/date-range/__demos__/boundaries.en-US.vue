<script setup lang="ts">
import { ref } from 'vue'

const value = ref(['2026/09/10', '2026/09/15'])
const disabledDate = (date: Date, side: 'start' | 'end') => side === 'end' && date.getDay() === 0
</script>
<template>
  <div class="date-contract-demo">
    <c-date-range
      v-model="value"
      value-format="YYYY/MM/DD"
      format="DD-MM-YYYY"
      min="2026/09/01"
      max="2026/09/30"
      :disabled-date="disabledDate"
    />
    <p>Select both dates in September. The end cannot be a Sunday. Confirm to save or press Escape to cancel.</p>
    <output>{{ value }}</output>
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
