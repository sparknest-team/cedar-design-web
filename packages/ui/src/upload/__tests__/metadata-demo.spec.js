import { flushPromises, mount } from '@vue/test-utils'
import { expect, test, vi } from 'vitest'
import Upload from '..'
import Demo from '../__demos__/metadata-request.vue'
import { useDemoControls } from '../../../test-utils/demo-controls'
import Button from '../../button'
import Space from '../../space'

vi.mock('@cedar-design/ui-vue', () => import('..'))

test('metadata rejection settles once and late rejected canceled work cannot overwrite retries', async () => {
  const wrapper = mount(Demo, {
    global: { components: { CUpload: Upload, CButton: Button, CSpace: Space } },
  })
  const click = async (name) => {
    await wrapper
      .findAll('button')
      .find((button) => button.text() === name)
      .trigger('click')
    await flushPromises()
  }
  try {
    await click('加入合成文件')
    await click('提交元数据请求')
    await click('拒绝凭证')
    expect(wrapper.text()).toContain('metadata-1.txt: error')
    expect(wrapper.get('p[role=status]').text()).toContain('错误：1')
    await click('提交元数据请求')
    await click('返回元数据')
    expect(wrapper.text()).toContain('metadata-1.txt: uploading')
    await click('拒绝凭证')
    expect(wrapper.get('p[role=status]').text()).toContain('错误：2')
    await click('提交元数据请求')
    await click('拒绝元数据')
    expect(wrapper.get('p[role=status]').text()).toContain('错误：3')
    await click('提交元数据请求')
    await click('取消元数据请求')
    await click('拒绝凭证')
    await click('拒绝元数据')
    expect(wrapper.text()).toContain('metadata-1.txt: canceled')
    expect(wrapper.get('p[role=status]').text()).toContain('传输：0；成功：0；错误：3')
    await click('重置元数据示例')
    expect(wrapper.get('p[role=status]').text()).toContain('成功：0；错误：0')
  } finally {
    wrapper.unmount()
  }
})

test('metadata demo cancels either unresolved branch via AbortSignal before completion', async () => {
  const wrapper = mount(Demo, {
    global: { components: { CUpload: Upload, CButton: Button, CSpace: Space } },
  })
  const click = async (name) => {
    await wrapper
      .findAll('button')
      .find((button) => button.text() === name)
      .trigger('click')
    await flushPromises()
  }
  try {
    await click('加入合成文件')
    for (const [first, second] of [
      ['返回凭证', '返回元数据'],
      ['返回元数据', '返回凭证'],
    ]) {
      await click('提交元数据请求')
      await click(first)
      await click('取消元数据请求')
      await click(second)
      expect(wrapper.get('[role=status]').text()).toContain('传输：0')
      expect(wrapper.text()).toContain('metadata-1.txt: canceled')
    }
    await click('提交元数据请求')
    await click('返回凭证')
    expect(wrapper.get('[role=status]').text()).toContain('传输：0')
    await click('返回元数据')
    expect(wrapper.get('[role=status]').text()).toContain('传输：1；成功：1；错误：0')
    expect(wrapper.text()).toContain('metadata-1.txt: success')
  } finally {
    wrapper.unmount()
  }
})

useDemoControls()
