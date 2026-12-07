<template>
  <c-time-range v-model="range" style="width: 280px" :placeholder="['Start time', 'End time']" clearable />
</template>

<script setup>
import { ref } from 'vue'

const range = ref()
</script>
