<template>
  <c-theme-provider :theme="currentTheme">
    <c-space direction="column" fill>
      <c-space wrap>
        <c-button status="primary" @click="apply(Themes.default.light)">默认亮色</c-button>
        <c-button status="primary" @click="apply(Themes.default.dark)">默认暗色</c-button>
      </c-space>

      <div class="preview c-rounded-md c-p-16">
        <div class="c-content-primary c-mb-8">主题预览</div>
        <div class="c-content-tertiary c-mb-16">主色按钮与语义文字会随 ThemeProvider 变化。</div>
        <c-space>
          <c-button status="primary">Primary</c-button>
          <c-button>Default</c-button>
          <span class="semantic-primary">primary</span>
          <span class="semantic-success">success</span>
          <span class="semantic-warning">warning</span>
        </c-space>
      </div>
    </c-space>
  </c-theme-provider>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Themes, type StyleVars } from '@cedar-design/ui-vue'

const currentTheme = ref<StyleVars>(Themes.default.light)

function apply(theme: StyleVars) {
  currentTheme.value = theme
}
</script>

<style scoped>
.preview {
  background: var(--c-sys-color-fill-subtle);
  border: 1px solid var(--c-sys-color-border-default);
}

.semantic-primary {
  color: var(--c-sys-color-action-primary);
}

.semantic-success {
  color: var(--c-sys-color-status-success);
}

.semantic-warning {
  color: var(--c-sys-color-status-warning);
}

.c-rounded-md {
  border-radius: 6px;
}
.c-p-16 {
  padding: 16px;
}
.c-mb-8 {
  margin-bottom: 8px;
}
.c-mb-16 {
  margin-bottom: 16px;
}
</style>
<style lang="less">
@import '../../style/color/index.less';
</style>
