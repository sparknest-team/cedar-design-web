import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import { Checkbox } from '../index'

describe('Checkbox', () => {
  test('render', async () => {
    const wrapper = mount(Checkbox)
    await nextTick()
    expect(wrapper.html()).toMatchSnapshot()
  })

  test('renders the danger status state', () => {
    const wrapper = mount(Checkbox, { props: { status: 'danger' } })
    expect(wrapper.classes()).toContain('c-checkbox--status-danger')
  })
})
