<script setup lang="ts">
import { getCurrentInstance, ref } from 'vue'
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheckCircle,
  IconInfoCircle,
  IconRefresh,
  IconSearch,
} from '@cedar-design/icons-vue'

const iconName = ref('arrow-left')
const app = getCurrentInstance()?.appContext.app
const icons = {
  IconArrowLeft,
  IconArrowRight,
  IconCheckCircle,
  IconInfoCircle,
  IconRefresh,
  IconSearch,
}
for (const [name, component] of Object.entries(icons)) {
  if (app && !app.component(name)) {
    app.component(name, component)
  }
}
function toggle() {
  iconName.value = iconName.value === 'arrow-left' ? 'arrow-right' : 'arrow-left'
}
</script>
<template>
  <p>
    name is a registered icon name. This example provides arrow-left, arrow-right, check-circle, info-circle, refresh,
    search; Default slot content takes precedence.
  </p>
  <div class="icon-name-demo">
    <c-space wrap align="center" :size="24">
      <c-button @click="toggle">Change icon</c-button>
      <c-icon :name="iconName" :size="32" :transition="300" />
    </c-space>
  </div>
</template>
