import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import { _NotificationComponent, Notification, notificationProps } from '../index'

describe('Notification', () => {
  test('provides an accessible close control and maps Notification.error() to status=danger', async () => {
    const wrapper = mount(_NotificationComponent, { props: { closable: true, duration: 0, status: 'danger' } })
    const close = wrapper.get('button[aria-label="Close notification"]')
    await close.trigger('click')

    expect(_NotificationComponent.name).toBe('CNotification')
    expect(notificationProps.variant.default).toBe('standard')
    expect(notificationProps.status.default).toBe('default')
    expect(notificationProps.status.validator('danger')).toBe(true)
    expect(notificationProps.status.validator('error' as never)).toBe(false)
    expect(wrapper.classes()).toContain('c-notification-danger')
    expect(wrapper.classes()).toContain('c-notification--variant-standard')
    expect(notificationProps.duration.validator(0)).toBe(true)
    expect(wrapper.emitted('close')).toHaveLength(1)
    wrapper.unmount()

    const handle = Notification.error({ id: 'err-danger-map', content: 'Failed', duration: 0 })
    await nextTick()
    expect(document.querySelector('.c-notification-danger')).not.toBeNull()
    handle.close()
    Notification.clear()
  })
})
