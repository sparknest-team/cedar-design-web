<script setup lang="ts">
import { ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const inlineCopy = {
  published: 'Published',
}

const completed = ref(0)
const publishing = ref(false)
const publish = async () => {
  if (publishing.value) return
  publishing.value = true
  try {
    await new Promise<void>((resolve) => setTimeout(resolve, 800))
    completed.value += 1
    Message.info(inlineCopy.published)
  } finally {
    publishing.value = false
  }
}
const handleSelect = (_value: unknown, option: { label?: unknown }) => {
  Message.info(String(option.label))
}
</script>

<template>
  <c-space direction="column" align="flex-start">
    <c-split-button :button-props="{ loading: publishing }" @click="publish" @select="handleSelect">
      Publish

      <template #content>
        <c-menu-option label="Save draft" value="draft" />
        <c-menu-option label="Save and publish" value="publish" />
        <c-menu-option label="Unavailable" value="restricted" disabled />
      </template>
    </c-split-button>
    <span aria-live="polite">Completed: {{ completed }}</span>
  </c-space>
</template>
