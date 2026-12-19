import type { RenderFunction, VNode, VNodeChild } from 'vue'

export interface DescriptionsData {
  /**
   * @zh 标签
   * @en Label
   */
  label: string | RenderFunction
  /**
   * @zh 数据
   * @en Data
   */
  value: string | RenderFunction
  /**
   * @zh 所占列数
   * @en number of columns
   * @default-value 1
   */
  span?: number
}

export type DescriptionsLayout = 'horizontal' | 'vertical' | 'inline-horizontal' | 'inline-vertical' | 'inline-auto'

export interface DescriptionsSlotProps {
  index: number
  data: DescriptionsData
}
export interface DescriptionsSlots {
  default?: () => VNodeChild
  title?: () => VNodeChild
  label?: (scope: DescriptionsSlotProps & { label: DescriptionsData['label'] }) => VNodeChild
  value?: (scope: DescriptionsSlotProps & { value: DescriptionsData['value'] }) => VNodeChild
}
export interface DescriptionsItemSlots {
  default?: () => VNodeChild
  label?: () => VNodeChild
}

export interface DescItemData {
  index: number
  span: number
}

export interface RenderData {
  data: DescriptionsData | VNode
  span: number
  index: number
}
