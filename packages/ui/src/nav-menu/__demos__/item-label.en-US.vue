<script setup lang="ts">
import { computed, ref } from 'vue'
import type { NavMenuKey } from '@cedar-design/ui-vue/nav-menu'

const options = [
  { key: 0, label: 'All categories' },
  { key: 'design', label: 'Design' },
  { key: 'development', label: 'Development' },
]
const activeItem = ref<NavMenuKey | null>(null)
const automatic = ref<NavMenuKey | null>(null)
const fixed = ref<NavMenuKey | null>(null)
const manual = ref<NavMenuKey | null>(null)
const manualLabel = ref('Manual title')
const appliedValue = ref<NavMenuKey | null>(null)
const automaticLabel = computed(() => options.find((option) => option.key === automatic.value)?.label ?? 'Not selected')
const fixedLabel = computed(() => options.find((option) => option.key === fixed.value)?.label ?? 'Not selected')
const selectedLabel = computed(() => options.find((option) => option.key === manual.value)?.label ?? 'Not selected')
const pending = computed(() => manual.value !== appliedValue.value)

function applyLabel() {
  if (manual.value === null) return
  manualLabel.value = `Active: ${selectedLabel.value}`
  appliedValue.value = manual.value
}

function reset() {
  manual.value = appliedValue.value = null
  manualLabel.value = 'Manual title'
}
</script>

<template>
  <div class="item-label-demo">
    <c-nav-menu v-model:active-item="activeItem" mode="horizontal">
      <c-nav-menu-item v-model="automatic" name="automatic" label="Automatic title" :options="options" />
      <c-nav-menu-item v-model="fixed" name="fixed" :options="options">
        <template #label>Fixed title</template>
      </c-nav-menu-item>
      <c-nav-menu-item v-model="manual" name="manual" :options="options">
        <template #label>{{ manualLabel }}</template>
      </c-nav-menu-item>
    </c-nav-menu>

    <div class="item-label-demo__status" aria-live="polite">
      <p><strong>Automatic title: </strong>After selection the trigger displays“{{ automaticLabel }}”.</p>
      <p>
        <strong>Fixed title: </strong>The trigger always displays Fixed title. Current selection:“{{ fixedLabel }}”。
      </p>
      <p>
        <strong>Manual title: </strong>Current selection“{{ selectedLabel }}”, Trigger display“{{ manualLabel }}”。
        <span v-if="pending">Selection has not been applied to the title.</span>
      </p>
    </div>

    <c-space wrap>
      <c-button :disabled="!pending || manual === null" @click="applyLabel">
        {{ pending ? `Apply manual title: ${selectedLabel}` : 'Manual title synced' }}
      </c-button>
      <c-button @click="reset">Reset manual title</c-button>
    </c-space>

    <p class="item-label-demo__tip">
      Active trigger: {{ activeItem ?? 'None' }}.Opening a trigger keeps the active state. Selecting a leaf changes the
      highlight. Each panel retains its own data.
    </p>
  </div>
</template>

<style scoped>
.item-label-demo {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  gap: 16px;
  min-height: 220px;
}

.item-label-demo__status {
  display: grid;
  gap: 8px;
}

.item-label-demo__status p,
.item-label-demo__tip {
  margin: 0;
}

.item-label-demo__tip {
  color: var(--c-sys-color-content-tertiary);
}
</style>
