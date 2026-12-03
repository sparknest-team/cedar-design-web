<script setup lang="ts">
import { Message } from '@cedar-design/ui-vue'

const variants = ['default', 'standard', 'text', 'outline', 'tonal'] as const
</script>

<template>
  <c-space wrap>
    <c-button
      v-for="variant in variants"
      :key="variant"
      @click="Message.success({ variant, content: 'Changes saved' })"
      >{{ variant }}</c-button
    >
  </c-space>
</template>
