import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Message, { _MessageComponent, messageProps } from '..'

afterEach(async () => {
  Message.clear()
  Message.resetDefaultOptions()
  // The service removes its DOM after the leave transition completes.
  await vi.waitFor(() => expect(document.body.querySelectorAll('.c-message')).toHaveLength(0))
})
describe('Message default variant contract', () => {
  it('uses default for component and imperative defaults', async () => {
    Message.resetDefaultOptions()
    expect(messageProps.variant.default).toBe('default')
    const wrapper = mount(_MessageComponent, { props: { open: true, popupContainer: false, duration: 0 } })
    expect(wrapper.find('.c-message--variant-default').exists()).toBe(true)
    wrapper.unmount()
    Message({ content: 'Default', duration: 0 })
    await Promise.resolve()
    expect(document.body.querySelector('.c-message--variant-default')).toBeTruthy()
  })
  it('opens a primary message with the text variant', async () => {
    Message.primary({ variant: 'text', content: 'Update available' })
    await Promise.resolve()
    const panel = document.body.querySelector('.c-message-primary.c-message--variant-text')
    expect(panel?.textContent).toContain('Update available')
    expect(panel?.querySelector('svg')).toBeTruthy()
  })
  it('shows the default status icon until explicitly hidden', async () => {
    const wrapper = mount(_MessageComponent, { props: { open: true, popupContainer: false, duration: 0 } })
    expect(wrapper.find('.c-message-icon svg').exists()).toBe(true)
    await wrapper.setProps({ showIcon: false })
    expect(wrapper.find('.c-message-icon').exists()).toBe(false)
    wrapper.unmount()
  })
  it('toggles the loading icon independently of status and icon visibility', async () => {
    const wrapper = mount(_MessageComponent, {
      props: { open: true, popupContainer: false, duration: 0, status: 'warning', loading: true },
    })
    expect(wrapper.find('.c-message-warning svg.c-icon-spin').exists()).toBe(true)
    await wrapper.setProps({ showIcon: false })
    expect(wrapper.find('svg.c-icon-spin').exists()).toBe(false)
    await wrapper.setProps({ showIcon: true, loading: false })
    expect(wrapper.find('.c-message-warning svg').exists()).toBe(true)
    expect(wrapper.find('svg.c-icon-spin').exists()).toBe(false)
    wrapper.unmount()
  })
  it('supports a styled overlay independently of loading and removes it on update or close', async () => {
    const options = {
      id: 'sync',
      content: 'Syncing',
      overlay: true,
      overlayClass: 'sync-overlay',
      overlayStyle: { backgroundColor: 'transparent' },
    }
    Message(options)
    await Promise.resolve()
    expect(document.querySelector('.c-message-overlay')).toBeTruthy()
    expect(document.querySelector<HTMLElement>('.sync-overlay')?.style.backgroundColor).toBe('transparent')
    Message.success({ id: 'sync', content: 'Saved', overlay: false })
    await Promise.resolve()
    expect(document.querySelector('.c-message-overlay')).toBeNull()
    const item = Message.loading(options)
    await Promise.resolve()
    item.close()
    await Promise.resolve()
    expect(document.querySelector('.c-message-overlay')).toBeNull()
  })
  it('spins the built-in icon while a filled message is loading', async () => {
    Message.loading({ id: 'save', content: 'Saving', status: 'primary', variant: 'default' })
    await Promise.resolve()
    expect(document.body.querySelector('svg.c-icon-spin')).toBeTruthy()
    Message.success({ id: 'save', content: 'Saved' })
    await Promise.resolve()
    expect(document.body.querySelector('svg.c-icon-spin')).toBeNull()
  })
  it('preserves explicit variants and resets default options to default', async () => {
    Message.setDefaultOptions({ variant: 'text', duration: 0 })
    Message({ id: 'variant-owner', content: 'Text' })
    await Promise.resolve()
    expect(document.body.querySelector('.c-message--variant-text')).toBeTruthy()
    Message({ id: 'variant-owner', content: 'Tonal', variant: 'tonal' })
    await Promise.resolve()
    expect(document.body.querySelectorAll('.c-message')).toHaveLength(1)
    expect(document.body.querySelector('.c-message--variant-tonal')).toBeTruthy()
    Message.clear()
    Message.resetDefaultOptions()
    Message({ content: 'Reset', duration: 0 })
    await Promise.resolve()
    expect(document.body.querySelector('.c-message--variant-default')).toBeTruthy()
  })
})
