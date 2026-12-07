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
  <c-space wrap>
    <c-split-button
      disabled
      :button-props="{ disabled: false }"
      :trigger-button-props="{ disabled: false }"
      @click="publish"
      @select="handleSelect"
    >
      All disabled

      <template #content>
        <c-menu-option label="Save draft" value="draft" />
        <c-menu-option label="Save and publish" value="publish" />
        <c-menu-option label="Unavailable" value="restricted" disabled />
      </template>
    </c-split-button>
    <c-split-button :button-props="{ disabled: true }" @click="publish" @select="handleSelect">
      Main disabled

      <template #content>
        <c-menu-option label="Save draft" value="draft" />
        <c-menu-option label="Save and publish" value="publish" />
        <c-menu-option label="Unavailable" value="restricted" disabled />
      </template>
    </c-split-button>
    <c-split-button :trigger-button-props="{ disabled: true }" @click="publish" @select="handleSelect">
      Menu disabled

      <template #content>
        <c-menu-option label="Save draft" value="draft" />
        <c-menu-option label="Save and publish" value="publish" />
        <c-menu-option label="Unavailable" value="restricted" disabled />
      </template>
    </c-split-button>
  </c-space>
</template>
