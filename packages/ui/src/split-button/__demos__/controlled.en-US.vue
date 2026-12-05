<script setup lang="ts">
import { ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const publish = () => {
  Message.info('Published')
}
const handleSelect = (_value: unknown, option: { label?: unknown }) => {
  Message.info(String(option.label))
}
const open = ref(false)
</script>

<template>
  <c-space direction="column" align="flex-start">
    <c-space wrap>
      <c-button @click.stop="open = true">Open menu</c-button>
      <c-button @click.stop="open = false">Close menu</c-button>
    </c-space>
    <c-split-button v-model:open="open" @click="publish" @select="handleSelect">
      Publish

      <template #content>
        <c-menu-option label="Save draft" value="draft" />
        <c-menu-option label="Save and publish" value="publish" />
        <c-menu-option label="Unavailable" value="restricted" disabled />
      </template>
    </c-split-button>
    <span aria-live="polite">{{ open ? 'Opened' : 'Closed' }}</span>
  </c-space>
</template>
