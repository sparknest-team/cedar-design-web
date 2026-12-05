<script setup lang="ts">
import { h, ref } from 'vue'
import { IconApps } from '@cedar-design/icons-vue/icon-apps'
import type { NavMenuKey, NavMenuOption } from '@cedar-design/ui-vue/nav-menu'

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

const selected = ref<NavMenuKey | null>(0)
const expanded = ref<NavMenuKey[]>([])
const acceptUpdates = ref(true)
const lastRequest = ref('No action yet')
function select(key: NavMenuKey | null) {
  lastRequest.value = `Request selection: ${key}`
  if (acceptUpdates.value) selected.value = key
}
function expand(keys: NavMenuKey[]) {
  lastRequest.value = `Request expansion: ${keys.join(', ') || 'None'}`
  if (acceptUpdates.value) expanded.value = keys
}
</script>
<template>
  <div>
    <c-button @click="acceptUpdates = !acceptUpdates">{{
      acceptUpdates ? 'Updates are accepted. Click to block.' : 'Updates are blocked. Click to accept.'
    }}</c-button>
    <c-nav-menu
      :options="options"
      :model-value="selected"
      :expanded-keys="expanded"
      @update:model-value="select"
      @update:expanded-keys="expand"
    />
    <p aria-live="polite">
      {{ lastRequest }}; Actual selection: {{ selected }}; Actually expanded: {{ expanded.join(', ') || 'None' }}
    </p>
  </div>
</template>
