<script setup lang="ts">
import { ref } from 'vue'
import type { NavMenuOption } from '@cedar-design/ui-vue/nav-menu'

const disabled = ref(false)
const fieldNames = { key: 'id', label: 'name', children: 'items', disabled: 'unavailable' }
const options: NavMenuOption[] = [
  {
    type: 'group',
    name: 'Workspace',
    items: [
      { id: 0, name: 'Overview' },
      {
        id: 'projects',
        name: 'Project',
        items: [
          { id: 'active', name: 'Active' },
          { id: 'archived', name: 'Archived', unavailable: true },
        ],
      },
    ],
  },
  { type: 'divider' },
  { id: 'settings', name: 'Settings' },
  { id: 'hidden', name: 'Hide trigger', show: false },
]
</script>
<template>
  <div>
    <c-button @click="disabled = !disabled">{{ disabled ? 'Enable menu' : 'Disable entire menu' }}</c-button>
    <c-nav-menu
      :options="options"
      :field-names="fieldNames"
      :disabled="disabled"
      :default-value="0"
      default-expand-all
    />
  </div>
</template>
