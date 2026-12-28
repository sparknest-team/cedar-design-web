<template>
  <c-layout class="scroll-layout">
    <c-layout-header bordered class="bar">
      Fixed header
      <c-button size="sm" @click="content?.scrollTo({ top: 0, behavior: 'smooth' })">Back to top</c-button>
    </c-layout-header>
    <c-layout-content ref="content" scrollable @scroll="onScroll">
      <div v-for="item in 30" :key="item" class="row">Content {{ item }} · Only the content scrolls.</div>
    </c-layout-content>
    <c-layout-footer bordered class="bar">Fixed footer · Scrolled {{ offset }}px</c-layout-footer>
  </c-layout>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { LayoutContentInstance } from '@cedar-design/ui-vue/layout'

const content = ref<LayoutContentInstance>()
const offset = ref(0)
const onScroll = (event: Event) => {
  offset.value = Math.round((event.target as HTMLElement).scrollTop)
}
</script>
<style scoped>
.scroll-layout {
  height: 320px;
  background: var(--c-sys-color-surface-default);
}
.bar {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.row {
  padding: 16px;
  border-bottom: 1px solid var(--c-sys-color-border-default);
}
</style>
