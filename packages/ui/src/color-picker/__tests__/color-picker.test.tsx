import { h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import { InputGroup } from '../../input'
import { ColorPicker, colorPickerProps } from '../index'

describe('ColorPicker', () => {
  test('provides keyboard-operable color controls', async () => {
    const wrapper = mount(ColorPicker, { props: { defaultValue: '#ff0000', showPreset: true } })
    expect(ColorPicker.name).toBe('CColorPicker')
    expect(colorPickerProps.size.validator('md')).toBe(true)
    expect(wrapper.get('[role="application"]').attributes('tabindex')).toBe('0')
    expect(wrapper.findAll('[role="slider"]')).toHaveLength(2)
    expect(wrapper.find('button[aria-label^="Select color"]').exists()).toBe(true)
  })

  test('supports trigger variant, status, size xl, and InputGroup variant inheritance', () => {
    const defaultTrigger = mount(ColorPicker, { props: { hideTrigger: false } })
    expect(defaultTrigger.get('button.c-color-picker').classes()).toContain('c-color-picker--variant-outline')
    expect(defaultTrigger.find('.c-color-picker__border').exists()).toBe(true)
    expect(defaultTrigger.find('.c-color-picker__border-state').exists()).toBe(true)
    defaultTrigger.unmount()

    const customTrigger = mount(ColorPicker, {
      props: { hideTrigger: false, variant: 'filled', size: 'xl', status: 'danger' },
    })
    const btn = customTrigger.get('button.c-color-picker')
    expect(btn.classes()).toContain('c-color-picker--variant-filled')
    expect(btn.classes()).toContain('c-color-picker-size-xl')
    expect(btn.classes()).toContain('c-color-picker--status-danger')
    customTrigger.unmount()

    const grouped = mount(() =>
      h(InputGroup, { variant: 'standard', disabled: true }, () => [h(ColorPicker, { hideTrigger: false })]),
    )
    const groupedBtn = grouped.get('button.c-color-picker')
    expect(groupedBtn.classes()).toContain('c-color-picker--variant-standard')
    expect(groupedBtn.classes()).toContain('c-color-picker-disabled')
    expect(groupedBtn.attributes('disabled')).toBeDefined()
    grouped.unmount()
  })
})
