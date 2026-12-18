import { h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test, vi } from 'vitest'
import { formItemInjectionKey } from '../../form/context'
import { Select } from '../index'

const options = [
  { value: 1, label: '设备' },
  { value: 2, label: '设备' },
]

describe('Select field integration', () => {
  test('removes only the requested same-label option', async () => {
    const wrapper = mount(Select, { props: { multiple: true, modelValue: [1, 2], options } })
    await wrapper.findAll('.c-tag__close-btn')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([[[1]]])
    expect(wrapper.emitted('remove')).toEqual([[2]])
    wrapper.unmount()
  })

  test('forwards searching through the field without committing a selected value', async () => {
    const wrapper = mount(Select, { props: { filterable: true, options } })
    await wrapper.get('input').setValue('设备')
    expect(wrapper.emitted('update:inputValue')).toEqual([['设备']])
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })

  test('inherits form state and dispatches focus and blur once', async () => {
    const onFocus = vi.fn()
    const onBlur = vi.fn()
    const wrapper = mount(Select, {
      props: { options, modelValue: 1, clearable: true },
      global: {
        provide: {
          [formItemInjectionKey as symbol]: {
            size: 'lg',
            disabled: true,
            readonly: true,
            status: 'danger',
            eventHandlers: { onFocus, onBlur },
          },
        },
      },
    })
    expect(wrapper.get('input').attributes('disabled')).toBeDefined()
    expect(wrapper.find('.c-field-decorator--size-lg').exists()).toBe(true)
    expect(wrapper.find('.c-field-decorator--status-danger').exists()).toBe(true)
    expect(wrapper.find('.c-field-decorator__clear-btn').exists()).toBe(false)
    await wrapper.setProps({ disabled: false })
    expect(wrapper.get('input').attributes('disabled')).toBeUndefined()
    await wrapper.get('input').trigger('focus')
    await wrapper.get('input').trigger('blur')
    await nextTick()
    expect(onFocus).toHaveBeenCalledTimes(1)
    expect(onBlur).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })
})

test('passes committed values and plain option text to the read slot', async () => {
  const read = vi.fn(({ text }) => h('span', { 'data-read-text': '' }, text))
  const wrapper = mount(Select, {
    props: { multiple: true, modelValue: [1, 2], options, readPretty: true, separator: ' / ' },
    slots: { label: () => h('strong', 'custom label'), read },
  })
  expect(wrapper.get('[data-read-text]').text()).toBe('设备 / 设备')
  expect(read.mock.calls.at(-1)?.[0]).toMatchObject({ value: [1, 2], text: '设备 / 设备' })
  await wrapper.setProps({ modelValue: [2] })
  expect(wrapper.get('[data-read-text]').text()).toBe('设备')
  wrapper.unmount()
})
