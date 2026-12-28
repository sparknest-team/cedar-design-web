<template>
  <c-space direction="column" :size="16">
    <c-space align="center" :size="16" wrap>
      <c-space direction="column" align="center" :size="8">
        <c-avatar>{{ text }}</c-avatar>
        <span class="label">Circular · Adaptive</span>
      </c-space>
      <c-space direction="column" align="center" :size="8">
        <c-avatar shape="square">{{ text }}</c-avatar>
        <span class="label">Square · Adaptive</span>
      </c-space>
      <c-space direction="column" align="center" :size="8">
        <c-avatar :auto-fix-font-size="false">{{ text }}</c-avatar>
        <span class="label">Disable automatic sizing</span>
      </c-space>
    </c-space>
    <c-input v-model="text" :style="{ width: '240px' }" placeholder="Type a longer text to see it resize" clearable />
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const text = ref('Cedar')
</script>

<style scoped>
.label {
  color: var(--c-sys-color-content-tertiary);
  font-size: var(--c-font-size-sm);
}
</style>
