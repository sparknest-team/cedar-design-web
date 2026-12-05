<script setup lang="ts">
import type { ProgressGroupItem } from '@cedar-design/ui-vue'

const items: ProgressGroupItem[] = [
  { label: 'System', value: 24, color: '#64748b' },
  { label: 'Application', value: 8, color: '#f53f3f' },
  { label: 'Multimedia', value: 42, color: '#00b42a' },
]
</script>

<template>
  <c-progress-group :items="items" :max="128" show-text style="max-width: 520px" />
</template>
