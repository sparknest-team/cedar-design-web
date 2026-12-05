<script setup lang="ts">
import { ref } from 'vue'

const first = ref('2021-01-03')
const second = ref('2021-01-03')
const monday = ref(true)
const monthModel = ref('2025 January 15')
</script>

<template>
  <p>Each calendar sets its own first weekday. Change the page language to compare the display and saved values.</p>
  <c-date v-model="first" type="week" :date-picker-props="{ dayStartOfWeek: 0 }" />
  <c-date v-model="second" type="week" :date-picker-props="{ dayStartOfWeek: monday ? 1 : 2 }" />
  <c-checkbox v-model="monday">Start the second calendar on Monday (Tuesday when off)</c-checkbox>
  <c-date-picker type="week" v-model="first" picker-value="2021-01-01" :day-start-of-week="0" />
  <c-date-picker type="week" v-model="second" picker-value="2021-01-01" :day-start-of-week="monday ? 1 : 2" />
  <c-date v-model="monthModel" value-format="YYYY MMMM DD" format="YYYY MMMM DD" />
  <p>Saved English month name: {{ monthModel }}</p>
</template>
