<script setup lang="ts">
import { ref } from 'vue'
import type { TreeSelectTreeOptions, TreeSelectTriggerOptions } from '@cedar-design/ui-vue'

const open = ref(false)
const triggerOptions: TreeSelectTriggerOptions = {
  placement: 'top-start',
  popupOffset: 8,
}
const data = [
  {
    value: 'fruit',
    label: 'Fruit',
    children: [{ value: 'apple', label: 'Apple' }],
  },
]
const treeOptions: TreeSelectTreeOptions = {
  showLine: true,
  defaultExpandAll: false,
}
</script>
<template>
  <c-space direction="column" fill>
    <c-button @click="open = !open">{{ open ? 'Close panel' : 'Open panel' }}</c-button>
    <c-tree-select
      edit-mode="direct"
      v-model:open="open"
      :data="data"
      :tree-props="treeOptions"
      :trigger-props="triggerOptions"
      aria-label="Popup placement"
    />
    <p role="status">Top level open: {{ open }}; Nested settings: open upwards with an offset.</p>
  </c-space>
</template>
