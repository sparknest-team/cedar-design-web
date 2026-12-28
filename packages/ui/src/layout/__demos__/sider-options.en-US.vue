<template>
  <div class="controls">
    <c-radio-group v-model="placement"
      ><c-radio value="left">Left</c-radio><c-radio value="right">Right side</c-radio></c-radio-group
    >
    <c-radio-group v-model="mode"
      ><c-radio value="width">Collapse width</c-radio
      ><c-radio value="transform">Slide to collapse</c-radio></c-radio-group
    >
    <label>Fully collapse <c-switch v-model="zero" /></label>
    <c-button size="sm" @click="collapsed = !collapsed">{{ collapsed ? 'Expand' : 'Collapse' }}</c-button>
  </div>
  <c-layout has-sider class="options-layout">
    <c-layout-sider
      v-model:collapsed="collapsed"
      :placement="placement"
      :collapse-mode="mode"
      :collapsed-width="zero ? 0 : 48"
      :width="200"
      bordered
      collapsible
    >
      <div v-for="item in 12" :key="item" class="item">{{ item }} · Project navigation and workspace</div>
    </c-layout-sider>
    <c-layout-content scrollable class="content">
      <h4>Content area</h4>
      <p>Change side or collapse mode. Use the edge button to reopen a fully collapsed sidebar.</p>
      <p>Tab Focusable collapse button, Enter or Space to toggle.</p>
    </c-layout-content>
  </c-layout>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const placement = ref<'left' | 'right'>('left')
const mode = ref<'width' | 'transform'>('width')
const collapsed = ref(false)
const zero = ref(false)
</script>
<style scoped>
.controls {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 16px;
  align-items: center;
}
.controls label {
  display: flex;
  align-items: center;
  gap: 8px;
}
.options-layout {
  height: 300px;
  background: var(--c-sys-color-surface-default);
}
.item {
  padding: 16px;
}
.content {
  padding: 16px;
}
</style>
