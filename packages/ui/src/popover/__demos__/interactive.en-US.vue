<template>
  <c-popover v-model:open="open" title="Quick note">
    <c-button>Edit notes</c-button>
    <template #content>
      <c-space direction="column">
        <c-input v-model="draft" placeholder="Reopen to see the retained draft." />
        <c-button status="primary" @click="open = false">Done</c-button>
      </c-space>
    </template>
  </c-popover>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const draft = ref('')
</script>
