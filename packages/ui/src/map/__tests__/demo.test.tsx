import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import BasicDemo from '../__demos__/basic.vue'
import EditModeDemo from '../__demos__/edit-mode.vue'
import Button from '../../button'
import { RadioGroup } from '../../radio'
import Space from '../../space'
import Switch from '../../switch'
import MapComponent, { MapSelect } from '../index'

describe('Map offline demo', () => {
  test('runs without credentials, exposes fallback and changes local values', async () => {
    const wrapper = mount(BasicDemo, { global: { components: { CMap: MapComponent, CButton: Button, CSpace: Space } } })
    try {
      await nextTick()
      expect(wrapper.get('[role="status"]').text()).toContain('北京示例位置')
      expect(wrapper.find('img').exists()).toBe(false)
      expect(wrapper.find('input').attributes('disabled')).toBeDefined()
      await wrapper.findAll('button')[0].trigger('click')
      expect(wrapper.get('[role="status"]').text()).toContain('上海示例位置')
      await wrapper.findAll('button')[1].trigger('click')
      expect(wrapper.get('[role="status"]').text()).toContain('北京示例位置')
    } finally {
      wrapper.unmount()
    }
  })

  test('switches interaction state, MapSelect edit-mode, and address edit button dynamically', async () => {
    const wrapper = mount(EditModeDemo, {
      global: {
        components: {
          CMap: MapComponent,
          CMapSelect: MapSelect,
          CRadioGroup: RadioGroup,
          CSpace: Space,
          CSwitch: Switch,
        },
      },
    })
    try {
      await nextTick()
      expect(wrapper.find('.c-map__poi-edit-button').exists()).toBe(true)
      expect(wrapper.find('.c-map--readonly').exists()).toBe(false)
      expect(wrapper.find('.c-map--disabled').exists()).toBe(false)

      const dblclickRadio = wrapper.find('input[type="radio"][value="dblclick"]')
      await dblclickRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.c-map-select--dblclick').exists()).toBe(true)
      expect(wrapper.find('.c-field-presentation__reference').exists()).toBe(true)

      const readonlyRadio = wrapper.find('input[type="radio"][value="readonly"]')
      await readonlyRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.c-map--readonly').exists()).toBe(true)
      expect(wrapper.find('.c-map__poi-edit-button').exists()).toBe(false)

      const disabledRadio = wrapper.find('input[type="radio"][value="disabled"]')
      await disabledRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.c-map--disabled').exists()).toBe(true)

      const readPrettyRadio = wrapper.find('input[type="radio"][value="read-pretty"]')
      await readPrettyRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.c-map-select--read-pretty').exists()).toBe(true)
      expect(wrapper.find('.c-map--readonly').exists()).toBe(true)

      const editableRadio = wrapper.find('input[type="radio"][value="editable"]')
      await editableRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.c-map__poi-edit-button').exists()).toBe(true)

      await wrapper.find('.c-switch').trigger('click')
      await nextTick()
      expect(wrapper.find('.c-map__poi-edit-button').exists()).toBe(false)
    } finally {
      wrapper.unmount()
    }
  })
})
