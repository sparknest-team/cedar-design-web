<script setup lang="ts">
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <c-date-range v-model="value" type="month" style="width: 300px" clearable />
</template>
