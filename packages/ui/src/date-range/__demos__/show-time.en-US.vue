<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('endpoint')
const range = ref<string[]>()
</script>

<template>
  <div class="show-time-example">
    <c-radio-group
      v-model="grouping"
      variant="enclosed"
      size="sm"
      aria-label="Range grouping"
      :options="[
        { label: 'By endpoint', value: 'endpoint' },
        { label: 'By date and time', value: 'part' },
      ]"
    />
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
