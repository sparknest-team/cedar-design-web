<script setup lang="ts">
import { ref } from 'vue'
import type { DateValue } from '@cedar-design/ui-vue'

const limited = ref(true)
const blockEnd20 = ref(false)
const disabledEnd = (date: Date, side: 'start' | 'end') => side === 'end' && blockEnd20.value && date.getDate() === 20
const fieldValue = ref<DateValue[]>(['2025-02-12', '2025-02-14'])
const panelValue = ref<DateValue[]>(['2025-02-12', '2025-02-14'])
</script>

<template>
  <div class="entry-demo">
    <p>Only February 2025 is selectable. Removing the limits preserves the selection.</p>
    <c-button @click="limited = !limited">{{ limited ? 'Remove date limits' : 'Restore date limits' }}</c-button>
    <div>
      <p>Range field with input, popup and confirmation.</p>
      <c-date-range
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        v-model="fieldValue"
        :day-start-of-week="1"
      />
    </div>
    <div>
      <p>The calendar starts on Monday. Confirm to apply the draft.</p>
      <c-checkbox v-model="blockEnd20"> Disable the 20th as an end date</c-checkbox>
      <c-date-range-picker
        :min="limited ? '2025-02-01' : undefined"
        :max="limited ? '2025-02-28' : undefined"
        v-model="panelValue"
        :day-start-of-week="1"
        :disable-confirm="false"
        :disabled-date="disabledEnd"
      >
        <template #actions="{ confirm, disabled }">
          <c-button :disabled="disabled" @click="confirm">Apply range</c-button>
        </template>
      </c-date-range-picker>
      <p>Committed: {{ panelValue.join(' ~ ') }}</p>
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
