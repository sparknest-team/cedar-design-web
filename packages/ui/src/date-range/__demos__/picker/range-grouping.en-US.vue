<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const withTime = ref(false)
const dates = ref(['2026-12-02', '2026-12-05'])
const datesWithTime = ref(['2026-12-02 09:00:00', '2026-12-05 18:00:00'])
</script>

<template>
  <div class="grouping-example">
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
    <label><input v-model="withTime" type="checkbox" /> Include time</label>
    <c-date-range-picker v-if="withTime" v-model="datesWithTime" :range-grouping="grouping" show-time />
    <c-date-range-picker v-else v-model="dates" :range-grouping="grouping" />
  </div>
</template>

<style scoped>
.grouping-example {
  display: grid;
  justify-items: start;
  gap: 12px;
  max-width: 100%;
}
</style>
