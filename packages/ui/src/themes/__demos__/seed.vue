<template>
  <c-space direction="column" fill :size="12">
    <c-space wrap align="center" :size="12">
      <c-radio-group v-model="presetKey" variant="enclosed" size="sm" aria-label="种子配色">
        <c-radio value="indigo">靛蓝 #6366f1</c-radio>
        <c-radio value="rose">玫红 #e11d48</c-radio>
        <c-radio value="dual">亮黄双色</c-radio>
      </c-radio-group>
      <c-radio-group v-model="radius" variant="enclosed" size="sm" aria-label="圆角档位">
        <c-radio value="sm">sm</c-radio>
        <c-radio value="md">md</c-radio>
        <c-radio value="lg">lg</c-radio>
        <c-radio value="pill">pill</c-radio>
      </c-radio-group>
      <c-checkbox v-model="dark">暗色模式</c-checkbox>
    </c-space>

    <c-theme-provider :theme="seedTheme" tag="section" class="seed-preview">
      <div class="seed-title">Themes.fromSeed 动态种子主题</div>
      <div class="seed-desc">
        基于 OKLCH 自动生成 10 阶色板、选中态表面与实心主按钮反差文字色（亮黄色主按钮自动切为深色文字）。
      </div>
      <c-space wrap align="center" :size="10">
        <c-button status="primary">主按钮自动反差字</c-button>
        <c-button status="primary" variant="tonal">柔和填充</c-button>
        <c-button status="primary" variant="outline">描边按钮</c-button>
        <c-checkbox v-model="checked">选中强调色</c-checkbox>
        <c-switch v-model="enabled" aria-label="开关预览" />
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
