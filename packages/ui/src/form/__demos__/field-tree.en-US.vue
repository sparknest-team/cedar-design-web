<script setup>
import { ref } from 'vue'

const editMode = ref('direct')
const presentations = ['direct', 'click', 'dblclick'].map((value) => ({
  value,
  label: value,
}))
const regions = [
  {
    label: 'East China',
    value: 'east',
    children: [
      { label: 'Shanghai', value: 'shanghai' },
      {
        label: 'Zhejiang',
        value: 'zhejiang',
        children: [
          { label: 'Hangzhou', value: 'hangzhou' },
          { label: 'Ningbo', value: 'ningbo' },
        ],
      },
    ],
  },
  {
    label: 'North China',
    value: 'north',
    children: [
      { label: 'Beijing', value: 'beijing' },
      { label: 'Tianjin', value: 'tianjin' },
    ],
  },
  { label: 'South China (unavailable)', value: 'south', disabled: true },
]
const treeOptions = [
  {
    value: 'east',
    label: 'East China',
    children: [
      { value: 'shanghai', label: 'Shanghai' },
      {
        value: 'zhejiang',
        label: 'Zhejiang',
        children: [
          { value: 'hangzhou', label: 'Hangzhou' },
          { value: 'ningbo', label: 'Ningbo' },
        ],
      },
    ],
  },
  {
    value: 'north',
    label: 'North China',
    children: [
      { value: 'beijing', label: 'Beijing' },
      { value: 'tianjin', label: 'Tianjin', disabled: true },
    ],
  },
]
const model = ref({
  regions: ['shanghai', 'hangzhou'],
  region: 'shanghai',
  tree: 'shanghai',
  trees: ['shanghai', 'hangzhou'],
})
</script>

<template>
  <c-space direction="column" align="stretch" :size="16">
    <c-form-item layout="vertical" size="sm" label="Field presentation">
      <c-radio-group
        v-model="editMode"
        aria-label="Field presentation"
        :options="presentations"
        variant="enclosed"
        size="sm"
      />
    </c-form-item>
    <c-form :model="model" :edit-mode="editMode">
      <c-form-item field="region" label="Region"
        ><c-cascader v-model="model.region" :options="regions" filterable
      /></c-form-item>
      <c-form-item field="regions" label="Select multiple regions"
        ><c-cascader v-model="model.regions" :options="regions" multiple filterable show-path-label
      /></c-form-item>
      <c-form-item field="tree" label="Tree select"
        ><c-tree-select
          v-model="model.tree"
          :data="treeOptions"
          :filter-tree-node="(query, node) => String(node.label).includes(query)"
          filterable
      /></c-form-item>
      <c-form-item field="trees" label="Select multiple tree nodes"
        ><c-tree-select
          v-model="model.trees"
          :data="treeOptions"
          multiple
          tree-checkable
          :filter-tree-node="(query, node) => String(node.label).includes(query)"
          filterable
      /></c-form-item>
    </c-form>
    <pre class="form-model-output" aria-label="Current model">{{ JSON.stringify(model, null, 2) }}</pre>
  </c-space>
</template>

<style scoped>
.form-model-output {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  max-height: 240px;
  margin: 0;
  padding: 12px;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  border-radius: 6px;
  background: var(--c-sys-color-surface-muted);
  color: var(--c-sys-color-content-secondary);
  font-size: 12px;
  line-height: 1.6;
}
</style>
