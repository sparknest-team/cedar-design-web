<script setup lang="ts">
const items = [
  { label: 'System', value: 24, color: '#64748b' },
  { label: 'Application', value: 18, color: '#f53f3f' },
  { label: 'Media', value: 32, color: '#00b42a' },
]
</script>

<template>
  <c-space wrap size="48px" align="flex-start">
    <c-progress-group mode="circle" :items="items" show-text />
    <c-progress-group mode="circle" :items="items" :circle-size="168" :stroke-width="12" show-text>
      <template #text="{ value, max }">
        <div style="text-align: center">
          <strong>{{ value }}</strong><br /><small>/ {{ max }} GB</small>
        </div>
      </template>
    </c-progress-group>
  </c-space>
</template>
