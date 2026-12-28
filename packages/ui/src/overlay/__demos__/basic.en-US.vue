<template>
  <c-button status="primary" @click="open = true">Open background layer</c-button>
  <c-overlay v-model:open="open">
    <div class="overlay-demo-content">Overlay content</div>
  </c-overlay>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<style scoped>
.overlay-demo-content {
  padding: 24px;
  background: var(--c-sys-color-surface-default);
  border-radius: var(--c-border-radius-md);
}
</style>
