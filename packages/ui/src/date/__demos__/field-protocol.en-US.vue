<script setup>
import { ref } from 'vue'

const disabled = ref(false)
const date = ref('2026-09-22')
const dateRange = ref(['2026-09-22', '2026-09-24'])
const time = ref('09:00:00')
const timeRange = ref(['23:00:00', '01:00:00'])
</script>

<template>
  <c-space direction="column">
    <p>
      Click the right input to edit the end. Tab between inputs without saving. Press Enter or leave the field to
      commit.
    </p>
    <span>Disable fields</span>
    <c-switch v-model="disabled" aria-label="Disable fields" />
    <c-date v-model="date" :disabled="disabled" clearable placeholder="Date" />
    <c-date-range v-model="dateRange" :disabled="disabled" clearable :placeholder="['Start date', 'End date']" />
    <c-time v-model="time" :disabled="disabled" clearable placeholder="Time" />
    <c-time-range
      v-model="timeRange"
      :disabled="disabled"
      clearable
      show-next-day
      :placeholder="['Start time', 'End time']"
    />
    <p>Date: {{ date || 'No selection' }}; Date range: {{ dateRange }}</p>
    <p>Time: {{ time || 'No selection' }}; Time range: {{ timeRange }}</p>
  </c-space>
</template>
