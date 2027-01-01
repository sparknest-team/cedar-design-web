<template>
  <c-space direction="column" fill :size="12">
    <c-space wrap align="center" :size="12">
      <c-radio-group v-model="brand" variant="enclosed" size="sm" aria-label="品牌预设">
        <c-radio value="default">默认青绿</c-radio>
        <c-radio value="firefly">Firefly 萤火虫</c-radio>
      </c-radio-group>
      <c-checkbox v-model="dark">暗色模式</c-checkbox>
    </c-space>

    <c-theme-provider :theme="Themes[brand][mode]" tag="section" class="preset-preview">
      <div class="preset-title">内置品牌与亮暗预设预览</div>
      <div class="preset-desc">主行动按钮、辅助操作、选中态与语义文字均随 ThemeProvider 的预设边界自动联动。</div>
      <c-space wrap align="center" :size="10">
        <c-button status="primary">主行动</c-button>
        <c-button status="secondary">次级操作</c-button>
        <c-button status="tertiary">辅助强调</c-button>
        <c-tag status="primary" variant="tonal">品牌标签</c-tag>
        <c-switch v-model="notify" aria-label="开启通知" />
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
