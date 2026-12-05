<template>
  <c-nav-menu :options="options">
    <template #label="{ option, active }"
      ><strong :style="{ fontWeight: active ? 700 : 400 }">{{ option.label }}</strong></template
    >
    <template #extra="{ option }"><c-tag v-if="option.key === 'inbox'">3</c-tag></template>
  </c-nav-menu>
</template>
<script setup lang="ts">
import { h } from 'vue'
import type { NavMenuOption } from '@cedar-design/ui-vue/nav-menu'

const options: NavMenuOption[] = [
  {
    key: 'workspace',
    type: 'group',
    label: 'Workspace',
    children: [
      { key: 'inbox', label: 'Inbox' },
      { key: 'docs', label: 'Documentation', icon: h('span', 'Text') },
    ],
  },
  { type: 'divider' },
  { key: 'settings', label: 'Settings' },
]
</script>
