import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Component from '..'
import EnglishDemo from '../__demos__/live-properties.en-US.vue'
import ChineseDemo from '../__demos__/live-properties.vue'
import { useDemoControls } from '../../../test-utils/demo-controls'

useDemoControls()

describe('divider live demo', () => {
  it.each([
    [ChineseDemo, '分区'],
    [EnglishDemo, 'Section'],
  ])('updates independent properties and restores defaults', async (Demo, label) => {
    const wrapper = mount(Demo, {
      global: { components: { 'c-divider': Component } },
    })
    const component = wrapper.findComponent(Component)
    await wrapper.get('input[type="checkbox"]').setValue(true)
    expect(component.attributes('aria-orientation')).toBe('vertical')
    await wrapper.findAll('input')[1].setValue(true)
    expect(component.text()).toBe(label)
    await wrapper.findAll('input')[1].setValue(false)
    expect(component.classes()).not.toContain('c-divider--with-text')
    await wrapper.findAll('input')[2].setValue(true)
    expect(component.element.style.opacity).toBe('0')
    await wrapper.findAll('input')[3].setValue(true)
    expect(component.element.style.getPropertyValue('--c-divider-border-width')).toBe('')
    await wrapper.findAll('input')[2].setValue(false)
    expect(component.element.style.opacity).toBe('1')
    wrapper.unmount()
  })
})
