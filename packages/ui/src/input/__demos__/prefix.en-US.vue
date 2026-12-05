<template>
  <c-space direction="column">
    <c-input :style="{ width: '320px' }" placeholder="Enter a value">
      <template #prefix> +86 </template>
    </c-input>
    <c-input :style="{ width: '320px' }" placeholder="Enter a value">
      <template #suffix> RMB </template>
    </c-input>
    <c-input v-model="clearableValue" :style="{ width: '320px' }" clearable placeholder="Custom clear icon">
      <template #clear-icon="{ clear }">
        <c-button html-type="button" class="prefix-demo__clear" aria-label="Clear" @click="clear">Clear</c-button>
      </template>
    </c-input>
  </c-space>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const clearableValue = ref('Cedar')
</script>

<style scoped>
.prefix-demo__clear {
  border: 0;
  background: transparent;
  color: var(--color-text-2);
  cursor: pointer;
  font-size: 12px;
}
</style>
