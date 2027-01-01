import { flushPromises, mount } from '@vue/test-utils'
import { expect, test, vi } from 'vitest'
import Upload from '..'
import Demo from '../__demos__/late-request.vue'
import Button from '../../button'
import Space from '../../space'

vi.mock('@cedar-design/ui-vue', () => import('..'))

test('late Promise transport resolutions ignore aborted attempts and only accept current success', async () => {
  const wrapper = mount(Demo, { global: { components: { CUpload: Upload, CButton: Button, CSpace: Space } } })
  const click = async (name) => {
    await wrapper
      .findAll('button')
      .find((button) => button.text() === name)
      .trigger('click')
    await flushPromises()
  }
  try {
    await click('加入本地文件')
    await click('发起模拟请求')
    await click('取消模拟请求')
    expect(wrapper.get('[role=status]').text()).toContain('等待：1；发起：1；abort：1；有效成功：0')
    await click('完成所有请求')
    expect(wrapper.get('[role=status]').text()).toContain('等待：0；发起：1；abort：1；有效成功：0')
    expect(wrapper.text()).toContain('late-1.txt: canceled')
    await click('重置模拟')
    await click('加入本地文件')
    await click('发起模拟请求')
    await click('取消模拟请求')
    await click('发起模拟请求')
    expect(wrapper.get('[role=status]').text()).toContain('等待：2；发起：2；abort：1')
    await click('完成所有请求')
    expect(wrapper.get('[role=status]').text()).toContain('等待：0；发起：2；abort：1；有效成功：1')
    expect(wrapper.text()).toContain('late-2.txt: success')
    await click('重置模拟')
    expect(wrapper.get('[role=status]').text()).toContain('等待：0；发起：0；abort：0；有效成功：0')
  } finally {
    wrapper.unmount()
  }
})
