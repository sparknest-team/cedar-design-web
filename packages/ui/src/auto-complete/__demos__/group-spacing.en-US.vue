<script setup lang="ts">
const options = [
  {
    isGroup: true,
    label: 'North China',
    options: [
      { value: 'beijing', label: 'Beijing' },
      { value: 'tianjin', label: 'Tianjin' },
    ],
  },
  {
    isGroup: true,
    label: 'East China',
    options: [
      { value: 'shanghai', label: 'Shanghai' },
      { value: 'hangzhou', label: 'Hangzhou' },
    ],
  },
]
</script>

<template>
  <c-space direction="column" size="md">
    <c-auto-complete
      :options="options"
      :should-open="() => true"
      placeholder="Grouped suggestions"
      :style="{ width: '280px' }"
    />
    <c-auto-complete
      :options="options"
      :should-open="() => true"
      placeholder="Grouped suggestions with custom indentation"
      :style="{ width: '280px' }"
      :trigger-props="{ popupStyle: { '--c-auto-complete-option-padding-horizontal': '20px' } }"
    />
  </c-space>
</template>
