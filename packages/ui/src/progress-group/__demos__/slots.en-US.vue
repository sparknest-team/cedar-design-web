<script setup lang="ts">
const items = [
  { label: 'Design mockup', value: 18, color: '#165dff', tip: 'Design asset usage 18 GB' },
  { label: 'Component', value: 36, color: '#722ed1' },
  { label: 'Test', value: 20, color: '#0fc6c2' },
]
</script>

<template>
  <c-progress-group :items="items" show-text style="max-width: 520px">
    <template #text="{ value, max }">Used {{ value }} / {{ max }} GB</template>
    <template #item-trailing="{ item }">{{ item.value }} GB</template>
    <template #tooltip="{ item, percent }"
      >{{ item.label }} · {{ item.value }} GB · {{ Math.round(percent) }}%</template
    >
  </c-progress-group>
</template>
