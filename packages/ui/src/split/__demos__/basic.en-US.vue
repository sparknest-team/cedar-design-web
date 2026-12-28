<template>
  <div>
    <c-split
      :style="{
        height: '200px',
        width: '100%',
        minWidth: '0',
        border: '1px solid var(--c-sys-color-border-default)',
      }"
      v-model:size="size"
      min="80px"
      aria-label="Resize navigation panel"
    >
      <template #first>
        <c-typography-paragraph>Navigation</c-typography-paragraph>
      </template>
      <template #second>
        <c-typography-paragraph>Content</c-typography-paragraph>
      </template>
    </c-split>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const size = ref(0.5)
</script>
