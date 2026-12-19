import type { Ref } from 'vue'
import { computed, ref, toRefs, watchEffect } from 'vue'
import { Node, TreeCheckableType, TreeFieldNames, TreeLoadMore, TreeNodeData, TreeSelectableType } from '../types'
import { getFlattenTreeData, getKey2TreeNode } from '../utils'
import { generateTreeData } from '../utils/tree-data'

export default function useTreeData(props: {
  treeData: TreeNodeData[]
  fieldNames?: TreeFieldNames
  selectable?: TreeSelectableType
  showLine?: boolean
  blockNode?: boolean
  checkable?: TreeCheckableType
  loadMore?: TreeLoadMore
  draggable?: boolean
}) {
  const {
    treeData: propTreeData,
    fieldNames,
    selectable,
    showLine,
    blockNode,
    checkable,
    loadMore,
    draggable,
  } = toRefs(props)

  const treeData: Ref<Node[]> = ref<Node[]>([])

  watchEffect(() => {
    treeData.value = generateTreeData(propTreeData.value || [], {
      selectable: selectable?.value ?? false,
      showLine: !!showLine?.value,
      blockNode: !!blockNode?.value,
      checkable: checkable?.value ?? false,
      fieldNames: fieldNames?.value,
      loadMore: !!loadMore?.value,
      draggable: !!draggable?.value,
    })
  })

  const flattenTreeData = computed(() => getFlattenTreeData(treeData.value))
  const key2TreeNode = computed(() => getKey2TreeNode(flattenTreeData.value))

  return { treeData, flattenTreeData, key2TreeNode }
}
