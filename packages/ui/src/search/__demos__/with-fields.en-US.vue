<template>
  <c-space direction="column">
    <c-search
      v-model="keyword"
      v-model:model-field="modelField"
      v-model:model="model"
      :style="inputStyle"
      :fields="fields"
      :recent-searches="recentSearches"
      :select-style="{ minWidth: '140px' }"
      default-field="name"
      placeholder="Enter search text"
      search-button
      @change="handleChange"
      @search="handleSearch"
    />
    <c-button @click="resetModel">Reset Model</c-button>
    <div>Last submission: {{ latestChange || '-' }}</div>
    <pre v-if="latestResult">{{ JSON.stringify(latestResult, null, 2) }}</pre>
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { SearchField, SearchResult } from '@cedar-design/ui-vue'

const inputStyle = { width: '420px' }
const keyword = ref('')
const modelField = ref('name')
const model = ref<Record<string, unknown>>({})
const recentSearches = ref<string[]>(['Device A', 'Device B', 'Device C'])
const latestChange = ref('')
const latestResult = ref<SearchResult>()

const fields: SearchField[] = [
  {
    value: 'id',
    label: 'Device ID',
    placeholder: 'Enter device ID',
  },
  {
    value: 'name',
    label: 'Device name',
    placeholder: 'Enter device name',
  },
  {
    value: 'desc',
    label: 'Device description',
    placeholder: 'Enter device description',
  },
]

function handleSearch(data: SearchResult) {
  recentSearches.value = data.recentSearches
  latestResult.value = data
}

function handleChange(value: string) {
  latestChange.value = value
}

function resetModel() {
  model.value = {}
  keyword.value = ''
}
</script>
