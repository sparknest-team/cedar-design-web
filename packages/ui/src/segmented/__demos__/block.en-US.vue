<template>
  <div style="width: 360px">
    <c-segmented v-model="value" block :options="['List', 'Board', 'Calendar']" />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('List')
</script>
