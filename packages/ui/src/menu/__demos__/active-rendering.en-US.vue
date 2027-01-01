<script setup lang="ts">
import { ref } from 'vue'
import type { MenuSlots } from '@cedar-design/ui-vue'

type OptionRenderContext = Parameters<NonNullable<MenuSlots['option-label']>>[0]

const selectedValue = ref('account')
const status = ({ active }: OptionRenderContext) => (active ? 'Current item selected' : 'Current item unselected')
const options = [
  {
    label: 'Settings',
    value: 'settings',
    extra: status,
    children: [
      { label: 'Account', value: 'account', extra: status },
      { label: 'Notification', value: 'notifications', extra: status },
    ],
  },
  { label: 'Help', value: 'help', extra: status },
]
const helpLabel = ({ active }: OptionRenderContext) =>
  active ? 'Help (selected)' : 'Help (unselected, visually highlighted)'
</script>

<template>
  <p>
    Current value: {{ selectedValue }}.Account is selected by default. Settings is on the active path, but active=false.
  </p>
  <c-space wrap>
    <c-menu v-model="selectedValue" :options="options" :hide-on-select="false" submenu-trigger="click">
      <c-button>in the render function active</c-button>
    </c-menu>
    <c-menu v-model="selectedValue" :options="options" :hide-on-select="false" submenu-trigger="click">
      <c-button>in the scoped slot active</c-button>
      <template #option-extra="{ active }">
        <c-tag :status="active ? 'primary' : 'default'">{{
          active ? 'Current item selected' : 'Current item unselected'
        }}</c-tag>
      </template>
    </c-menu>
    <c-menu v-model="selectedValue" :hide-on-select="false">
      <c-button>Custom items and highlight</c-button>
      <template #content>
        <c-menu-option value="account">
          <template #default="{ active }">Account: {{ active ? 'Selected' : 'Unselected' }}</template>
        </c-menu-option>
        <c-menu-option value="help" :label="helpLabel" highlight />
      </template>
    </c-menu>
  </c-space>
</template>
