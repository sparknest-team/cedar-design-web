<script setup lang="ts">
import { ref } from 'vue'
import type { NavMenuKey } from '@cedar-design/ui-vue/nav-menu'

const value = ref<NavMenuKey | null>(null)
const activeItem = ref<NavMenuKey | null>(null)
const highlight = ref<boolean | undefined>(undefined)
const options = [
  { key: 0, label: 'Numeric zero' },
  { key: '', label: 'Empty string' },
  { key: 'account', label: 'Account' },
]
const highlightText = () => (highlight.value === undefined ? 'Follow application active' : String(highlight.value))
</script>

<template>
  <c-space direction="column">
    <c-space wrap>
      <c-button @click="highlight = undefined">Follow application state</c-button>
      <c-button @click="highlight = true">Always emphasize</c-button>
      <c-button @click="highlight = false">Remove emphasis</c-button>
      <c-button @click="value = null">Clear main value</c-button>
      <c-button @click="value = 'missing'">Set unmatched value</c-button>
    </c-space>
    <p>Standalone trigger value: {{ JSON.stringify(value) }}; highlight: {{ highlightText() }}.</p>
    <c-nav-menu mode="horizontal" class="entry-state-menu">
      <c-nav-menu-item v-model="value" :options="options" :highlight="highlight">
        <template #label="{ active, open }">Standalone trigger active={{ active }} / open={{ open }}</template>
      </c-nav-menu-item>
    </c-nav-menu>
    <p>
      Named current trigger: {{ activeItem ?? 'None' }}.Opening the panel alone preserves activeItem; Switch after
      selecting a leaf.
    </p>
    <c-nav-menu v-model:active-item="activeItem" mode="horizontal" class="entry-state-menu">
      <c-nav-menu-item name="first" :options="options">
        <template #label="{ active, open }">First trigger active={{ active }} / open={{ open }}</template>
      </c-nav-menu-item>
      <c-nav-menu-item name="second" :options="options">
        <template #label="{ active, open }">Second trigger active={{ active }} / open={{ open }}</template>
      </c-nav-menu-item>
    </c-nav-menu>
  </c-space>
</template>

<style scoped>
.entry-state-menu {
  width: 100%;
  min-width: 0;
}
</style>
