<script setup lang="ts">
import { ref } from 'vue'

const grouping = ref<'endpoint' | 'part'>('part')
const times = ref(['09:00:00', '18:00:00'])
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
        >Paired time columns</c-button
      >
    </div>
    <c-time-range-picker v-model="times" :range-grouping="grouping" />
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
