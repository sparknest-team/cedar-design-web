import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, test, expect, vi } from 'vitest'
import { MapSelect } from '../index'

describe('MapSelect（引擎接入回归）', () => {
  test('点击输入框应打开弹窗', async () => {
    const wrapper = mount(MapSelect, {
      props: {
        modelValue: undefined,
        geocoderHandler: async () => ({
          address: '北京市朝阳区',
          name: '某地',
          latitude: 39.9,
          longitude: 116.4,
        }),
      },
    })
    await nextTick()
    await wrapper.find('.map-select').trigger('click')
    await nextTick()
    await new Promise((r) => setTimeout(r, 50))
    const dialog = document.querySelector('.map-select-model')
    expect(dialog).toBeTruthy()
    // isLoading 未卡住时 show 应为 true：弹窗容器可见
    const visible = dialog ? getComputedStyle(dialog).display !== 'none' : false
    expect(visible).toBe(true)
    wrapper.unmount()
  })

  test('有经纬度无地址时 fallback 应完成并回填地址', async () => {
    const handler = vi.fn(async () => ({
      address: '北京市朝阳区',
      name: '某地',
    }))
    const wrapper = mount(MapSelect, {
      props: {
        modelValue: { lng: 116.4, lat: 39.9 },
        valueKeyAlias: {
          longitude: 'lng',
          latitude: 'lat',
          address: 'address',
          name: 'name',
          adcode: 'adcode',
          countryCode: 'countryCode',
          city: 'city',
          country: 'country',
        },
        geocoderHandler: handler,
      },
      attachTo: document.body,
    })
    await new Promise((r) => setTimeout(r, 400))
    expect(handler).toHaveBeenCalled()
    const input = wrapper.find('input')
    expect((input.element as HTMLInputElement).value).toContain('北京市朝阳区')
    wrapper.unmount()
  })
})
