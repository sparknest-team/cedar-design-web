<script setup lang="ts">
import { ref } from 'vue'

const week = ref('2020-12-28')
const quarter = ref('2025-04')
const range = ref(['2020-12-28', '2021-01-04'])
</script>

<template>
  <p>Weeks begin on Monday. Enter a week with an English ordinal to submit its first day.</p>
  <c-date v-model="week" type="week" :date-picker-props="{ dayStartOfWeek: 1 }" />
  <p>Week: {{ week }}</p>
  <c-date v-model="quarter" type="quarter" />
  <p>Enter 2025-Q2 to select the first month of the quarter: {{ quarter }}</p>
  <c-date-range v-model="range" type="week" :day-start-of-week="1" />
  <p>Week range in the order entered: {{ range }}</p>
</template>
