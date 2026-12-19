<script setup lang="ts">
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <c-date v-model="value" type="quarter" style="width: 200px" clearable />
</template>
