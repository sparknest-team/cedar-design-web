<script setup lang="ts">
import { ref } from 'vue'

const embed = ref(1)
const button = ref(1)
const input = ref(1)
</script>
<template>
  <div class="number-demo">
    <label>Embedded controls<c-input-number v-model="embed" mode="embed" /></label>
    <label>Left and right buttons (touch-friendly)<c-input-number v-model="button" mode="button" /></label>
    <label>Input only<c-input-number v-model="input" mode="input" /></label>
    <p>Long-press the button. Inside the input use ↑ / ↓ Step, Enter or blur to submit.</p>
  </div>
</template>
<style scoped>
.number-demo,
.number-demo label {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
