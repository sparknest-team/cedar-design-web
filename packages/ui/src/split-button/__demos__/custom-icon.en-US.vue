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
  <c-split-button @click="publish" @select="handleSelect">
    Publish
    <template #icon="{ open }">
      <c-icon-menu-down
        :style="{
          transform: open ? 'rotate(180deg)' : undefined,
          transition: 'transform 0.2s',
        }"
      />
    </template>
    <template #content>
      <c-menu-option label="Save draft" value="draft" />
      <c-menu-option label="Save and publish" value="publish" />
      <c-menu-option label="Unavailable" value="restricted" disabled />
    </template>
  </c-split-button>
</template>
