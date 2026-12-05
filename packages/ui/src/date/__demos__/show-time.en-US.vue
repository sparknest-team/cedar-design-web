<script setup>
import { ref } from 'vue'

const minute = ref()
const second = ref()
</script>

<template>
  <c-space direction="column" size="lg">
    <span>Minutes: set both the display and saved formats</span>
    <c-date v-model="minute" show-time format="YYYY-MM-DD HH:mm" value-format="YYYY-MM-DD HH:mm" clearable />
    <span>Saved value: {{ minute || 'No selection' }}</span>
    <span>Seconds: the default date-time format</span>
    <c-date v-model="second" show-time clearable />
    <span>Saved value: {{ second || 'No selection' }}</span>
  </c-space>
</template>
