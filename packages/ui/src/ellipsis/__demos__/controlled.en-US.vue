<script setup lang="ts">
import { ref } from 'vue'

const expanded = ref(false)
</script>

<template>
  <div class="ellipsis-demo">
    <c-button @click="expanded = !expanded">Toggle externally: {{ expanded }}</c-button>
    <c-ellipsis
      style="width: 240px; max-width: 100%"
      :line-clamp="2"
      expand-trigger="click"
      :tooltip="false"
      v-model:expand="expanded"
    >
      This longer description shows how text wraps within a narrow container. Click or use the keyboard to expand and
      collapse it. Resize the container to see the text reflow.
    </c-ellipsis>
  </div>
</template>

<style scoped>
.ellipsis-demo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.ellipsis-demo p {
  margin: 0;
}
</style>
