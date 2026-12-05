<template>
  <div class="nav-menu-demo">
    <c-nav-menu v-model="selected" mode="horizontal" :options="options" />
    <p>Current page: {{ selected }}</p>
  </div>
</template>

<script setup lang="ts">
import { h, ref } from 'vue'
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

const selected = ref<string | number | null>('cloud')
</script>

<style scoped>
.nav-menu-demo {
  min-height: 180px;
}
</style>
