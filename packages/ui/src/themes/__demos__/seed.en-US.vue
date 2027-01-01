<template>
  <c-space direction="column" fill :size="12">
    <c-space wrap align="center" :size="12">
      <c-radio-group v-model="presetKey" variant="enclosed" size="sm" aria-label="Seed palette">
        <c-radio value="indigo">Indigo #6366f1</c-radio>
        <c-radio value="rose">Rose #e11d48</c-radio>
        <c-radio value="dual">Lime + Violet</c-radio>
      </c-radio-group>
      <c-radio-group v-model="radius" variant="enclosed" size="sm" aria-label="Corner preset">
        <c-radio value="sm">sm</c-radio>
        <c-radio value="md">md</c-radio>
        <c-radio value="lg">lg</c-radio>
        <c-radio value="pill">pill</c-radio>
      </c-radio-group>
      <c-checkbox v-model="dark">Dark mode</c-checkbox>
    </c-space>

    <c-theme-provider :theme="seedTheme" tag="section" class="seed-preview">
      <div class="seed-title">Themes.fromSeed dynamic brand preview</div>
      <div class="seed-desc">
        Automatically derives 10-step OKLCH ramps, selection surfaces, and accessible contrast ink on solid primary
        buttons.
      </div>
      <c-space wrap align="center" :size="10">
        <c-button status="primary">Auto-contrast action</c-button>
        <c-button status="primary" variant="tonal">Tonal action</c-button>
        <c-button status="primary" variant="outline">Outline action</c-button>
        <c-checkbox v-model="checked">Selection accent</c-checkbox>
        <c-switch v-model="enabled" aria-label="Switch preview" />
      </c-space>
    </c-theme-provider>
  </c-space>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { Themes, type ThemeSeed } from '@cedar-design/ui-vue'

const seeds = {
  indigo: { primary: '#6366f1', accent: undefined },
  rose: { primary: '#e11d48', accent: undefined },
  dual: { primary: '#eaff68', accent: '#7c3aed' },
} as const

const presetKey = ref<keyof typeof seeds>('indigo')
const radius = ref<Extract<ThemeSeed['radius'], string>>('lg')
const dark = ref(false)
const checked = ref(true)
const enabled = ref(true)

const seedTheme = computed(() => {
  const current = seeds[presetKey.value]
  return Themes.fromSeed({
    primary: current.primary,
    accent: current.accent,
    mode: dark.value ? 'dark' : 'light',
    radius: radius.value,
  })
})
</script>

<style scoped>
.seed-preview {
  padding: 16px;
  border-radius: var(--c-sys-radius-md);
  color: var(--c-sys-color-content-primary);
  background: var(--c-sys-color-surface-page);
  border: 1px solid var(--c-sys-color-border-default);
}

.seed-title {
  margin-bottom: 6px;
  font-weight: 600;
  color: var(--c-sys-color-content-primary);
}

.seed-desc {
  margin-bottom: 14px;
  font-size: 13px;
  color: var(--c-sys-color-content-secondary);
}
</style>
