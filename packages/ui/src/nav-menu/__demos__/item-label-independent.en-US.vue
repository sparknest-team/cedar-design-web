<script setup lang="ts">
import { computed, ref } from 'vue'
import type { NavMenuKey, NavMenuOption } from '@cedar-design/ui-vue/nav-menu'

const categories: NavMenuOption[] = [
  { key: 'design', label: 'Design resources' },
  { key: 'development', label: 'Developer tools' },
  { key: 'document', label: 'Documentation' },
]
const regions: NavMenuOption[] = [
  { key: 'east', label: 'East China' },
  { key: 'south', label: 'South China' },
  { key: 'north', label: 'North China' },
]

const category = ref<NavMenuKey | null>('design')
const region = ref<NavMenuKey | null>('east')
const categoryLabel = computed(
  () => categories.find((option) => option.key === category.value)?.label ?? 'Not selected',
)
const regionLabel = computed(() => regions.find((option) => option.key === region.value)?.label ?? 'Not selected')
</script>

<template>
  <div class="item-label-independent-demo">
    <c-nav-menu mode="horizontal">
      <c-nav-menu-item v-model="category" label="Select category" :options="categories" />
      <c-nav-menu-item v-model="region" label="Select region" :options="regions" />
    </c-nav-menu>

    <div class="item-label-independent-demo__status" aria-live="polite">
      <p><strong>Category: </strong>{{ categoryLabel }}</p>
      <p><strong>Region: </strong>{{ regionLabel }}</p>
    </div>

    <c-space>
      <c-button :disabled="category === null" @click="category = null">Clear category</c-button>
      <c-button :disabled="region === null" @click="region = null">Clear region</c-button>
    </c-space>

    <p class="item-label-independent-demo__tip">
      two Item Not set name, update their titles and highlights independently. Only one panel opens at a time.
    </p>
  </div>
</template>

<style scoped>
.item-label-independent-demo {
  display: grid;
  gap: 16px;
  min-height: 180px;
}

.item-label-independent-demo__status {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}

.item-label-independent-demo__status p,
.item-label-independent-demo__tip {
  margin: 0;
}

.item-label-independent-demo__tip {
  color: var(--c-sys-color-content-tertiary);
}
</style>
