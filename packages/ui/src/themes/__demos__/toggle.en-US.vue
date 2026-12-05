<template>
  <c-theme-provider :theme="currentTheme">
    <c-space direction="column" fill>
      <c-space wrap>
        <c-button status="primary" @click="apply(Themes.default.light)">Default light theme</c-button>
        <c-button status="primary" @click="apply(Themes.default.dark)">Default dark theme</c-button>
        <c-button status="primary" @click="apply(Themes.maple.light)">Maple light</c-button>
        <c-button status="primary" @click="apply(Themes.maple.dark)">Maple dark</c-button>
      </c-space>

      <div class="preview c-rounded-md c-p-16">
        <div class="c-text-1 c-mb-8">Theme preview</div>
        <div class="c-text-3 c-mb-16">The primary button and semantic text follow ThemeProvider Change.</div>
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
  background: var(--c-color-fill-2);
  border: 1px solid var(--c-color-border-2);
}

.semantic-primary {
  color: var(--c-color-primary);
}

.semantic-success {
  color: var(--c-color-success);
}

.semantic-warning {
  color: var(--c-color-warning);
}
</style>
