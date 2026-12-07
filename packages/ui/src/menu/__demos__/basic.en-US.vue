<template>
  <c-menu :options="options">
    <c-button variant="tonal" :elevation="false" aria-label="More actions"
      ><template #icon><c-icon-more /></template
    ></c-button>
  </c-menu>
</template>

<script setup lang="ts">
const options = [
  { label: 'Edit', value: 'edit' },
  { label: 'Copy', value: 'copy' },
  { type: 'divider' },
  { label: 'Remove', value: 'delete' },
]
</script>
