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
      aria-label="范围分组"
      :options="[
        { label: '按起止', value: 'endpoint' },
        { label: '按日期和时间', value: 'part' },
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
    <p role="status" aria-label="日期时间范围的绑定值">{{ JSON.stringify(range) ?? 'undefined' }}</p>
  </div>
</template>

<style scoped>
.show-time-example {
  display: grid;
  justify-items: start;
  gap: 12px;
}
</style>
