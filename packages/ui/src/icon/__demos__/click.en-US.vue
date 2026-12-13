<script setup lang="ts">
import { Message } from '@cedar-design/ui-vue'
</script>
<template>
  <c-button variant="text" shape="circle" aria-label="Confirm action" @click="Message.success('Click received')">
    <template #icon><c-icon-check-circle /></template>
  </c-button>
</template>
