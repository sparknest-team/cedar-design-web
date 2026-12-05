<script setup lang="ts">
import { ref } from 'vue'

const limited = ref(true)
const fieldValue = ref<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>(
  '2025-02-12',
)
const panelValue = ref<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>(
  '2025-02-12',
)
const week = ref<0 | 1 | 6>(1)
</script>

<template>
  <div class="entry-demo">
    <p>Only February 2025 is selectable. Removing the limit keeps the selected value.</p>
    <c-button @click="limited = !limited">{{ limited ? 'Remove date limits' : 'Restore date limits' }}</c-button>
    <c-space wrap>
      <c-button @click="week = 0">Start on Sunday</c-button>
      <c-button @click="week = 1">Start on Monday</c-button>
      <c-button @click="week = 6">Start on Saturday</c-button>
    </c-space>
    <div>
      <p>Use date-picker-props to configure the calendar within the field.</p>
      <c-date
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        v-model="fieldValue"
        :date-picker-props="{ dayStartOfWeek: week }"
        placeholder="Choose a date"
      />
    </div>
    <div>
      <p>popup-container。</p>
      <c-date-picker
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        v-model="panelValue"
        :day-start-of-week="week"
        :disable-confirm="false"
      />
      <p>Saved: {{ panelValue }}</p>
    </div>
  </div>
</template>

<style scoped>
.entry-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
