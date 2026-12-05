import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Space from '..'
import EnglishDemo from '../__demos__/interactive-layout.en-US.vue'
import ChineseDemo from '../__demos__/interactive-layout.vue'
import Button from '../../button'

test.each([
  [ChineseDemo, '项数'],
  [EnglishDemo, 'items'],
])('interactive layout controls update props and keyed children', async (Demo, countLabel) => {
  const owner = mount(Demo, { global: { components: { CSpace: Space, CButton: Button } } })
  const controls = owner.findAllComponents(Button)
  const layout = () => owner.findComponent('[data-demo-layout]')
  await controls[0].trigger('click')
  expect(layout().props('direction')).toBe('column')
  await controls[1].trigger('click')
  expect(layout().props('size')).toEqual([8, 24])
  await controls[2].trigger('click')
  expect(layout().props('wrap')).toBe(true)
  await controls[3].trigger('click')
  expect(owner.text()).toContain(`${countLabel} 4`)
  await controls[4].trigger('click')
  expect(owner.text()).toContain(`${countLabel} 3`)
  owner.unmount()
})
