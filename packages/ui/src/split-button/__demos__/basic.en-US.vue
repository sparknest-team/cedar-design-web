<script setup lang="ts">
import { Message } from '@cedar-design/ui-vue'

const publish = () => {
  Message.info('Published')
}
const handleSelect = (_value: unknown, option: { label?: unknown }) => {
  Message.info(String(option.label))
}
</script>

<template>
  <c-split-button placement="bottom-end" @click="publish" @select="handleSelect">
    Publish

    <template #content>
      <c-menu-option label="Save draft" value="draft" />
      <c-menu-option label="Save and publish" value="publish" />
      <c-menu-option label="Unavailable" value="restricted" disabled />
    </template>
  </c-split-button>
</template>
