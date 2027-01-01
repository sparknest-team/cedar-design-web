<template>
  <c-space direction="column" fill :size="12">
    <c-space wrap align="center" :size="12">
      <c-radio-group v-model="brand" variant="enclosed" size="sm" aria-label="Brand preset">
        <c-radio value="default">Default Teal</c-radio>
        <c-radio value="firefly">Firefly</c-radio>
      </c-radio-group>
      <c-checkbox v-model="dark">Dark mode</c-checkbox>
    </c-space>

    <c-theme-provider :theme="Themes[brand][mode]" tag="section" class="preset-preview">
      <div class="preset-title">Built-in brand and mode preview</div>
      <div class="preset-desc">
        Primary actions, auxiliary buttons, selection accents, and semantic copy update across the ThemeProvider
        boundary.
      </div>
      <c-space wrap align="center" :size="10">
        <c-button status="primary">Primary</c-button>
        <c-button status="secondary">Secondary</c-button>
        <c-button status="tertiary">Tertiary</c-button>
        <c-tag status="primary" variant="tonal">Brand tag</c-tag>
        <c-switch v-model="notify" aria-label="Enable notifications" />
      </c-space>
    </c-theme-provider>
  </c-space>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { Themes } from '@cedar-design/ui-vue'

const brand = ref<'default' | 'firefly'>('default')
const dark = ref(false)
const notify = ref(true)
const mode = computed(() => (dark.value ? 'dark' : 'light'))
</script>

<style scoped>
.preset-preview {
  padding: 16px;
  border-radius: var(--c-sys-radius-md);
  color: var(--c-sys-color-content-primary);
  background: var(--c-sys-color-surface-page);
  border: 1px solid var(--c-sys-color-border-default);
}

.preset-title {
  margin-bottom: 6px;
  font-weight: 600;
  color: var(--c-sys-color-content-primary);
}

.preset-desc {
  margin-bottom: 14px;
  font-size: 13px;
  color: var(--c-sys-color-content-secondary);
}
</style>
