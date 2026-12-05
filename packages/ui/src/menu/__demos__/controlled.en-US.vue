<template>
  <c-space direction="column">
    <c-button @mousedown.stop @click.stop="open = !open">{{ open ? 'Close menu' : 'Open menu' }}</c-button>
    <c-menu v-model:open="open">
      <c-button>Menu trigger</c-button>
      <template #content>
        <c-menu-option label="Option 1" />
        <c-menu-option label="Option 2" />
      </template>
    </c-menu>
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const open = ref(false)
</script>
