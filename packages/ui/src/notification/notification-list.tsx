import type { ComponentPublicInstance, PropType } from 'vue'
import { defineComponent, shallowRef, TransitionGroup } from 'vue'
import usePopupManager from '../_hooks/use-popup-manager'
import { createNamespace, getPrefixCls } from '../_utils/global-config'
import { useVisualSurface } from '../_utils/visual-surface'
import { getSlotFunction } from '../_utils/vue-utils'
import Notification from './Notification.vue'
import { NOTIFICATION_POSITION, NotificationItem, NotificationPosition } from './types'

const { name } = createNamespace('notification-list')

export default defineComponent({
  name,
  props: {
    notifications: {
      type: Array as PropType<NotificationItem[]>,
      default: () => [],
    },
    position: {
      type: String as PropType<NotificationPosition>,
      default: 'top-right',
      validator: (value: any) => {
        return NOTIFICATION_POSITION.includes(value)
      },
    },
  },
  emits: ['close', 'closed'],
  setup(props, context) {
    // A re-added logical ID is a new item, not the old component/timer.
    const itemKeys = new WeakMap<NotificationItem, number>()
    let nextItemKey = 0
    const getItemKey = (item: NotificationItem) => {
      let key = itemKeys.get(item)
      if (key === undefined) {
        key = nextItemKey++
        itemKeys.set(item, key)
      }
      return key
    }
    const prefixCls = getPrefixCls('notification-list')
    const kebabPosition = props.position
    const { zIndex } = usePopupManager('message', { runOnMounted: true })

    const list = shallowRef<ComponentPublicInstance>()
    useVisualSurface(
      () => {
        const element = list.value?.$el
        return element?.nodeType === 1 ? (element as HTMLElement) : undefined
      },
      () => zIndex.value,
      'positioned',
    )

    const isRight = props.position.endsWith('-right')

    return () => (
      <TransitionGroup
        ref={list}
        {...({
          class: [prefixCls, `${prefixCls}-${kebabPosition}`],
          style: { zIndex: zIndex.value },
          name: `slide-${isRight ? 'right' : 'left'}-notification`,
          onAfterLeave: () => context.emit('closed'),
          tag: 'ul',
        } as any)}
      >
        {props.notifications.map((item) => {
          const slots = {
            default: getSlotFunction(item.title),
            content: getSlotFunction(item.content),
            icon: getSlotFunction(item.icon),
            footer: getSlotFunction(item.footer),
            closeIcon: getSlotFunction(item.closeIcon),
            closeIconElement: getSlotFunction(item.closeIconElement),
          }
          return (
            <Notification
              key={getItemKey(item)}
              status={item.status}
              variant={item.variant}
              style={item.style}
              class={item.class}
              duration={item.duration}
              closable={item.closable}
              closeButtonAriaLabel={item.closeButtonAriaLabel}
              showIcon={item.showIcon}
              resetOnUpdate={item.resetOnUpdate}
              v-slots={slots}
              onClose={() => context.emit('close', item.id)}
            />
          )
        })}
      </TransitionGroup>
    )
  },
})
