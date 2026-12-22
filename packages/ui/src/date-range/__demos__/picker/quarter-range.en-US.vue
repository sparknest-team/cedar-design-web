<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const quarters = ref(['2026-01', '2026-07'])
</script>

<template>
  <div class="quarter-range-example">
    <c-radio-group
      v-model="grouping"
      variant="enclosed"
      size="sm"
      aria-label="Range grouping"
      :options="[
        { label: 'By endpoint', value: 'endpoint' },
        { label: 'Select in sequence', value: 'part' },
      ]"
    />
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
