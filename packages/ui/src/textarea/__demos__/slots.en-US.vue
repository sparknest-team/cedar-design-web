<template>
  <c-textarea v-model="value" clearable placeholder="Prefix, suffix and custom clear button">
    <template #prefix>Description</template>
    <template #suffix>Markdown</template>
    <template #clear-icon="{ clear }">
      <c-button html-type="button" aria-label="Clear text" @click="clear">×</c-button>
    </template>
  </c-textarea>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('Clearable content')
</script>
