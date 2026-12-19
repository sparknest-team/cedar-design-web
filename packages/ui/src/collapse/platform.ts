import { defineComponent, h, type PropType } from 'vue'
import { IconCaretLeft } from '@cedar-design/icons-vue/icon-caret-left'
import { IconCaretRight } from '@cedar-design/icons-vue/icon-caret-right'
import { createNamespace } from '../_utils/global-config'
import type { CollapseExpandIconPosition } from './props'

const { n } = createNamespace('collapse-item')

export const DefaultExpandIcon = defineComponent({
  name: 'DefaultExpandIcon',
  props: {
    expanded: Boolean,
    disabled: Boolean,
    position: String as PropType<CollapseExpandIconPosition>,
  },
  setup(props) {
    return () => h(props.position === 'right' ? IconCaretLeft : IconCaretRight, { class: n('expand-icon') })
  },
})
