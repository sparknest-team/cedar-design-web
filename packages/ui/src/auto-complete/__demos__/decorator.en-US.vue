<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const options = ['Cedar', 'Maple']
</script>
<template>
  <c-space direction="column" size="md">
    <c-auto-complete
      v-for="variant in ['filled', 'outline', 'standard'] as const"
      :key="variant"
      v-model="value"
      :options="options"
      :variant="variant"
      :placeholder="variant"
      clearable
    />
    <c-auto-complete
      v-model="value"
      :options="options"
      placeholder="Semantic status"
      status="primary"
      enterkeyhint="search"
    >
      <template #prefix>@</template><template #suffix>.com</template>
    </c-auto-complete>
  </c-space>
</template>
