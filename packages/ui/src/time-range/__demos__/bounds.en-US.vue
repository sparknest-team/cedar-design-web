<script setup>
import { ref } from 'vue'

const value = ref(['10:30:38', '10:31:02'])
const narrow = ref(false)
</script>

<template>
  <c-space direction="column" :size="12" style="width: 100%">
    <p>
      Inclusive bounds: 10:30:38–10:31:02.Tightening the bounds keeps the existing value. Out-of-range values cannot be
      confirmed.
    </p>
    <c-checkbox v-model="narrow"> Set minimum to 10:30:40</c-checkbox>
    <c-time-range v-model="value" format="HH:mm:ss" :min="narrow ? '10:30:40' : '10:30:38'" max="10:31:02" />
    <c-time-range-picker v-model="value" format="HH:mm:ss" :min="narrow ? '10:30:40' : '10:30:38'" max="10:31:02" />
    <span>{{ value }}</span>
  </c-space>
</template>
