<template>
  <c-checkbox v-model="checked" style="margin-bottom: 20px"> Show checkboxes </c-checkbox>
  <c-tree class="tree-demo" draggable blockNode :checkable="checked" :data="treeData" @drop="onDrop" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Checkbox as CCheckbox, Tree as CTree } from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/checkbox/style'
import '@cedar-design/ui-vue/tree/style'

const defaultTreeData = [
  {
    label: 'Trunk 0-0',
    value: '0-0',
    children: [
      {
        label: 'Leaf 0-0-1',
        value: '0-0-1',
      },
      {
        label: 'Branch 0-0-2',
        value: '0-0-2',
        disableCheckbox: true,
        children: [
          {
            draggable: false,
            label: 'Leaf 0-0-2-1 (Drag disabled)',
            value: '0-0-2-1',
          },
        ],
      },
    ],
  },
  {
    label: 'Trunk 0-1',
    value: '0-1',
    children: [
      {
        label: 'Branch 0-1-1',
        value: '0-1-1',
        checkable: false,
        children: [
          {
            label: 'Leaf 0-1-1-1',
            value: '0-1-1-1',
          },
          {
            label: 'Leaf 0-1-1-2',
            value: '0-1-1-2',
          },
        ],
      },
      {
        label: 'Leaf 0-1-2',
        value: '0-1-2',
      },
    ],
  },
]

const treeData = ref(defaultTreeData)
const checked = ref(false)

function findSiblings(nodes, value) {
  if (nodes.some(node => node.value === value)) return nodes
  for (const node of nodes) {
    if (node.children) {
      const siblings = findSiblings(node.children, value)
      if (siblings) return siblings
    }
  }
}

function onDrop({ dragNode, dropNode, dropPosition }) {
  const source = findSiblings(treeData.value, dragNode.value)
  const target = findSiblings(treeData.value, dropNode.value)
  if (!source || !target || dragNode.value === dropNode.value) return
  const sourceIndex = source.findIndex(node => node.value === dragNode.value)
  const moved = source[sourceIndex]
  if (moved.children && findSiblings(moved.children, dropNode.value)) return
  source.splice(sourceIndex, 1)
  const targetIndex = target.findIndex(node => node.value === dropNode.value)
  if (dropPosition === 0) {
    const parent = target[targetIndex]
    if (!parent.children) parent.children = []
    parent.children.push(moved)
  } else {
    target.splice(targetIndex + (dropPosition === 1 ? 1 : 0), 0, moved)
  }
}
</script>
