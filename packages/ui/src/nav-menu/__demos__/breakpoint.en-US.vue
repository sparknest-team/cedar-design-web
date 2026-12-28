<template>
  <div class="nav-menu-demo">
    <p>Resize the dashed container from its bottom-right corner to move items into More.”.</p>
    <div class="nav-menu-demo__resizable">
      <c-nav-menu :options="options" mode="horizontal" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { h } from 'vue'
import { IconApps } from '@cedar-design/icons-vue/icon-apps'
import type { NavMenuOption } from '@cedar-design/ui-vue/nav-menu'

const options: NavMenuOption[] = [
  { key: 0, label: 'Home', icon: () => h(IconApps) },
  {
    key: 'products',
    label: 'Products and services',
    icon: () => h(IconApps),
    children: [
      { key: 'cloud', label: 'Cloud server' },
      { key: 'storage', label: 'Object storage' },
      { key: 'database', label: 'Database', disabled: true },
      { key: 'advanced', label: 'Advanced service', children: [{ key: 'compute', label: 'Elastic compute' }] },
    ],
  },
  {
    key: 'solutions',
    label: 'Solutions',
    children: [
      { key: 'enterprise', label: 'Enterprise services' },
      { key: 'retail', label: 'Smart retail' },
    ],
  },
  { key: 'about', label: 'About us', extra: 'New' },
]
</script>

<style scoped>
.nav-menu-demo p {
  margin-top: 0;
}

.nav-menu-demo__resizable {
  width: 520px;
  max-width: 100%;
  min-width: 240px;
  min-height: 180px;
  overflow: auto;
  resize: horizontal;
  border-right: 1px dashed var(--c-sys-color-border-default);
  border-bottom: 1px dashed var(--c-sys-color-border-default);
}
</style>
