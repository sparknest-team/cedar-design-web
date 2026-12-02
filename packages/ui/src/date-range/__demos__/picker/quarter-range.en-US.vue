<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const quarters = ref(['2026-01', '2026-07'])
</script>

<template>
  <div class="quarter-range-example">
    <div>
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
        >Select in sequence</c-button
      >
    </div>
    <c-date-range-picker :disable-confirm="false" v-model="quarters" type="quarter" :range-grouping="grouping">
      <template #extra><small>Reports use calendar quarters.</small></template>
    </c-date-range-picker>
  </div>
</template>

<style scoped>
.quarter-range-example {
  display: grid;
  justify-items: start;
  gap: 12px;
  max-width: 100%;
}
</style>
