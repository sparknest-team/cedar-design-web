<script setup lang="ts">
import { Message } from '@cedar-design/ui-vue'

const publish = () => {
  Message.info('Published')
}
const handleSelect = (_value: unknown, option: { label?: unknown }) => {
  Message.info(String(option.label))
}
const variants = ['default', 'outline', 'tonal', 'text'] as const
</script>

<template>
  <c-space wrap>
    <c-split-button
      v-for="variant in variants"
      :key="variant"
      :variant="variant"
      @click="publish"
      @select="handleSelect"
    >
      {{ variant }}

      <template #content>
        <c-menu-option label="Save draft" value="draft" />
        <c-menu-option label="Save and publish" value="publish" />
        <c-menu-option label="Unavailable" value="restricted" disabled />
      </template>
    </c-split-button>
  </c-space>
</template>
