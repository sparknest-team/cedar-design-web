<script setup lang="ts">
import { computed, ref } from 'vue'
import type { NavMenuKey, NavMenuOption } from '@cedar-design/ui-vue/nav-menu'

const category = ref<NavMenuKey | null>(null)
const region = ref<NavMenuKey | null>(null)
const keyword = ref('')
const appliedKeyword = ref('')
const categories: NavMenuOption[] = [
  { key: 'all', label: 'All categories' },
  { key: 'design', label: 'Design resources' },
  { key: 'development', label: 'Developer tools' },
]
const regions: NavMenuOption[] = [
  { key: 'all', label: 'All regions' },
  { key: 'east', label: 'East China' },
  { key: 'south', label: 'South China' },
  { key: 'north', label: 'North China' },
]
const categoryLabel = computed(() => categories.find((item) => item.key === category.value)?.label ?? 'Not selected')
const regionLabel = computed(() => regions.find((item) => item.key === region.value)?.label ?? 'Not selected')
function resetFilters(close: () => void) {
  keyword.value = ''
  appliedKeyword.value = ''
  close()
}
function applyFilters(close: () => void) {
  appliedKeyword.value = keyword.value.trim()
  close()
}
</script>
<template>
  <div>
    <c-nav-menu mode="horizontal">
      <c-nav-menu-item v-model="category" label="Category" :options="categories" />
      <c-nav-menu-item
        v-model="region"
        label="Region"
        :options="regions"
        options-mode="horizontal"
        popup-layout="full-width"
      />
      <c-nav-menu-item label="More filters" :highlight="!!appliedKeyword" popup-layout="full" :hide-on-select="false">
        <template #content="{ close }">
          <div style="height: 100%; display: flex; flex-direction: column; gap: 16px">
            <div style="flex: 1; min-height: 0; overflow-y: auto">
              <c-space direction="column" style="width: 100%">
                <strong>Filter by keyword</strong>
                <c-input v-model="keyword" placeholder="Enter resource name" aria-label="Resource name" />
              </c-space>
            </div>
            <c-space>
              <c-button @click="resetFilters(close)">Reset</c-button>
              <c-button @click="applyFilters(close)">Application</c-button>
            </c-space>
          </div>
        </template>
      </c-nav-menu-item>
    </c-nav-menu>
    <p aria-live="polite">
      Category: {{ categoryLabel }}; Region: {{ regionLabel }}; Keyword: {{ appliedKeyword || 'Any' }}
    </p>
  </div>
</template>
