import { h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import { InputGroup } from '../../input'
import { Color, colorProps } from '../index'

describe('Color', () => {
  test('exposes a validated contract and forwards variant/status/size to ColorPicker trigger', () => {
    expect(Color.name).toBe('CColor')
    expect(colorProps.size.validator('md')).toBe(true)
    expect(colorProps.size.validator('invalid' as never)).toBe(false)
    expect(colorProps.variant.validator('outline')).toBe(true)

    const wrapper = mount(Color, { props: { size: 'xl', variant: 'standard', status: 'danger' } })
    const trigger = wrapper.get('button.c-color-picker')
    expect(trigger.classes()).toContain('c-color-picker-size-xl')
    expect(trigger.classes()).toContain('c-color-picker--variant-standard')
    expect(trigger.classes()).toContain('c-color-picker--status-danger')
    wrapper.unmount()

    const grouped = mount(() => h(InputGroup, { variant: 'filled' }, () => [h(Color)]))
    expect(grouped.get('button.c-color-picker').classes()).toContain('c-color-picker--variant-filled')
    grouped.unmount()
  })
})
