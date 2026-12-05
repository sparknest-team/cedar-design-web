<script setup lang="ts">
import { ref } from 'vue'
import type { NavMenuInstance } from '@cedar-design/ui-vue/nav-menu'

const menu = ref<NavMenuInstance>()
const unmountOnClose = ref(false)
const options = [
  { key: 0, label: 'Any' },
  { key: 'design', label: 'Design resources' },
]
</script>
<template>
  <c-space direction="column" style="width: 100%">
    <c-space>
      <span>Unmount on close</span>
      <c-switch v-model="unmountOnClose" />
      <c-button @click="menu?.close()">Close current panel</c-button>
    </c-space>
    <c-nav-menu ref="menu" mode="horizontal">
      <c-nav-menu-item label="Draft form" :unmount-on-close="unmountOnClose">
        <template #content="{ close }">
          <c-space direction="column" style="width: 100%">
            <c-input
              default-value=""
              placeholder="Enter text, close, then reopen to see the draft."
              aria-label="Panel draft"
            />
            <c-button @click="close">Close and return to trigger</c-button>
          </c-space>
        </template>
      </c-nav-menu-item>
      <c-nav-menu-item label="Category" :options="options" />
    </c-nav-menu>
    <p>
      The panel keeps its draft by default. Unmount on close to recreate it next time. Closing leaves applied filters
      unchanged.
    </p>
  </c-space>
</template>
