import type { App, AppContext, Ref } from 'vue'
import { createVNode, reactive, ref, render } from 'vue'
import { getOverlay } from '../_utils/dom'
import { isFunction, isString, isUndefined } from '../_utils/is'
import NotificationList from './notification-list'
import _Notification from './Notification.vue'
import { notificationProps } from './props'
import {
  NotificationConfig,
  NotificationItem,
  NotificationMethod,
  NotificationPosition,
  notificationStatuses,
  type NotificationStatus,
} from './types'

const notificationMethodKeys = ['default', 'info', 'success', 'warning', 'error'] as const

type _NotificationConfig = NotificationConfig & {
  status: NotificationStatus
}

class NotificationManger {
  private readonly notificationIds: Set<number | string>

  private readonly notifications: Ref<NotificationItem[]>

  private readonly position: NotificationPosition

  private container: HTMLElement | null

  private notificationCount = 0

  constructor(config: _NotificationConfig, appContext?: AppContext) {
    const { position = 'top-right' } = config
    this.container = getOverlay('notification')
    this.notificationIds = new Set()
    this.notifications = ref([])
    this.position = position

    const vm = createVNode(NotificationList, {
      notifications: this.notifications.value,
      position,
      onClose: this.remove,
      onClosed: this.destroy,
    })

    if (appContext ?? Notification._context) {
      vm.appContext = appContext ?? Notification._context
    }
    render(vm, this.container)
    document.body.appendChild(this.container)
  }

  add = (config: _NotificationConfig) => {
    this.notificationCount++
    const id = config.id ?? `__arco_notification_${this.notificationCount}`
    if (this.notificationIds.has(id)) {
      return this.update(id, config)
    }
    const notification: NotificationItem = reactive({ id, ...config })
    this.notifications.value.push(notification)
    this.notificationIds.add(id)

    return {
      close: () => this.remove(id),
    }
  }

  update = (id: number | string, config: _NotificationConfig) => {
    for (let i = 0; i < this.notifications.value.length; i++) {
      if (this.notifications.value[i].id === id) {
        const resetOnUpdate = !isUndefined(config.duration)
        Object.assign(this.notifications.value[i], {
          ...config,
          id,
          resetOnUpdate,
        })
        break
      }
    }
    return {
      close: () => this.remove(id),
    }
  }

  remove = (id: number | string) => {
    for (let i = 0; i < this.notifications.value.length; i++) {
      const item = this.notifications.value[i]

      if (item.id === id) {
        // Release this item before notification so reentrant callbacks may reuse its ID.
        this.notifications.value.splice(i, 1)
        this.notificationIds.delete(id)
        if (isFunction(item.onClose)) return item.onClose(id)
        break
      }
    }
  }

  clear = () => {
    this.notificationIds.clear()
    this.notifications.value.splice(0)
  }

  destroy = () => {
    if (this.notifications.value.length === 0 && this.container) {
      render(null, this.container)
      document.body.removeChild(this.container)
      this.container = null
      notificationInstance[this.position] = undefined
    }
  }
}

const notificationInstance: {
  'top-left'?: NotificationManger
  'top-right'?: NotificationManger
  'bottom-left'?: NotificationManger
  'bottom-right'?: NotificationManger
} = {}

const notification = notificationMethodKeys.reduce((pre, value) => {
  const defaultStatus: NotificationStatus = value === 'error' ? 'danger' : value
  pre[value] = (config, appContext?: AppContext) => {
    if (typeof document === 'undefined' || !document.body) {
      return { close: () => {} }
    }
    if (isString(config)) {
      config = { content: config }
    }

    const _config: _NotificationConfig = { status: defaultStatus, ...config }
    const { position = 'top-right' } = _config
    if (!notificationInstance[position]) {
      notificationInstance[position] = new NotificationManger(_config, appContext)
    }
    return notificationInstance[position]!.add(_config)
  }
  return pre
}, {} as NotificationMethod)

notification.remove = (id: string) => {
  if (id) {
    Object.values(notificationInstance).forEach((item) => item?.remove(id))
  }
}

notification.clear = (position?: NotificationPosition) => {
  if (position) {
    notificationInstance[position]?.clear()
  } else {
    Object.values(notificationInstance).forEach((item) => item?.clear())
  }
}

const Notification = {
  ...notification,
  install: (app: App) => {
    const _notification = {
      clear: notification.clear,
      remove: notification.remove,
    } as NotificationMethod

    for (const key of notificationMethodKeys) {
      _notification[key] = (config, appContext = app._context) => notification[key](config, appContext)
    }

    app.config.globalProperties.$notification = _notification
  },
  _context: null as AppContext | null,
}

export type {
  NotificationVariant,
  NotificationStatus,
  NotificationMethod,
  NotificationConfig,
  NotificationReturn,
  NotificationPosition,
} from './types'
export type { NotificationProps } from './props'
export type NotificationInstance = InstanceType<typeof _Notification>
export { notificationProps, notificationStatuses }
export const _NotificationComponent: typeof _Notification = _Notification

export { Notification }

export default Notification
