<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('endpoint')
const range = ref<string[]>()
</script>

<template>
  <div class="show-time-example">
    <div role="group" aria-label="Range grouping">
      <c-button
        size="sm"
        :variant="grouping === 'endpoint' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'endpoint'"
        @click="grouping = 'endpoint'"
        >By endpoint</c-button
      >
      <c-button
        size="sm"
        :variant="grouping === 'part' ? 'tonal' : 'text'"
        :aria-pressed="grouping === 'part'"
        @click="grouping = 'part'"
        >By date and time</c-button
      >
    </div>
    <c-date-range
      v-model="range"
      :range-grouping="grouping"
      style="width: 380px; max-width: 100%"
      show-time
      format="YYYY-MM-DD HH:mm:ss"
      clearable
    />
    <p role="status" aria-label="Date-time range model">{{ JSON.stringify(range) ?? 'undefined' }}</p>
  </div>
</template>

<style scoped>
.show-time-example {
  display: grid;
  justify-items: start;
  gap: 12px;
}
</style>
