import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import { Radio } from '../index'

describe('Radio', () => {
  test('render', async () => {
    const wrapper = mount(Radio)
    await nextTick()
    expect(wrapper.html()).toMatchSnapshot()
  })

  test('renders the danger status state', () => {
    const wrapper = mount(Radio, { props: { status: 'danger' } })
    expect(wrapper.classes()).toContain('c-radio--status-danger')
  })
})
