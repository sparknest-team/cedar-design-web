<template>
  <c-calendar v-model="value" />
  <p class="demo-result">Current selection：{{ format(value) }}</p>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { getLocale } from '@cedar-design/ui-vue'

const value = ref(new Date())
const format = (value: Date) =>
  value.toLocaleDateString(getLocale(), {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })
</script>

<style scoped>
.demo-result {
  margin: 12px 0 0;
  color: var(--c-sys-color-content-secondary);
}
</style>
