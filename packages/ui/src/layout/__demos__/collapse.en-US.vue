<template>
  <c-layout class="collapse-layout" has-sider>
    <c-layout-sider v-model:collapsed="collapsed" collapsible>
      <div class="sider-content">{{ collapsed ? 'Navigation' : 'Sidebar navigation' }}</div>
    </c-layout-sider>
    <c-layout>
      <c-layout-header class="header">Collapsible sidebar</c-layout-header>
      <c-layout-content class="content">
        <c-button @click="collapsed = !collapsed">{{ collapsed ? 'Expand sidebar' : 'Collapse sidebar' }}</c-button>
        <p>The sidebar and content share the available height. The trigger stays at the bottom of the sidebar.</p>
      </c-layout-content>
    </c-layout>
  </c-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const collapsed = ref(false)
</script>

<style scoped>
.collapse-layout {
  height: 300px;
  background: var(--c-sys-color-surface-default);
}
.sider-content,
.header,
.content {
  padding: 16px;
}
.header {
  background: var(--c-sys-color-surface-raised);
}
</style>
