<template>
  <c-button style="margin-bottom: 8px" @click="loading = !loading">
    {{ loading ? 'Close' : 'Open' }}
  </c-button>
  <c-loading tip="LOADING" :loading="loading">
    <c-card title="Introduction" description="Cedar is based on Vue 3 enterprise desktop component library." />
  </c-loading>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const loading = ref(false)
</script>
