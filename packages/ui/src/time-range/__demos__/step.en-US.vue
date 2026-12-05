<script setup>
import { ref } from 'vue'

const value = ref(['09:30:00', '17:00:00'])
const step = { hour: 1, minute: 15, second: 10 }
const use12Hours = ref(false)
</script>

<template>
  <c-space direction="column" :size="12" style="width: 100%">
    <p>Hour step 1, Minute step 15, Second step 10.</p>
    <c-checkbox v-model="use12Hours"> 12 hour panel. The model remains HH:mm:ss</c-checkbox>
    <c-time-range
      v-model="value"
      format="HH:mm:ss"
      :use12-hours="use12Hours"
      :step="step"
      style="width: 100%; max-width: 360px"
    />
    <span>{{ value }}</span>
  </c-space>
</template>
