<script setup lang="ts">
import { ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const lastAction = ref('')
const handleSelect = (value: unknown, option: { label?: unknown }) => {
  lastAction.value = String(value)
  Message.info(String(option.label))
}
</script>

<template>
  <c-space direction="column" align="flex-start">
    <c-split-button
      placement="bottom-start"
      :offset-y="8"
      :popup-max-height="160"
      :hide-on-select="false"
      @click="lastAction = 'publish'"
      @select="handleSelect"
    >
      Choose action
      <template #content>
        <c-menu-option label="Save draft" value="draft" />
        <c-menu-option label="Save and publish" value="publish" />
        <c-menu-option label="Unavailable" value="restricted" disabled />
      </template>
    </c-split-button>
    <span aria-live="polite">Last action: {{ lastAction || 'None' }}</span>
    <span>The menu stays open for repeated selection. Click outside to close.</span>
  </c-space>
</template>
