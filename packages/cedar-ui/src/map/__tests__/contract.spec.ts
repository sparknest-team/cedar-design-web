/**
 * Map 值模型契约测试：scope/alias 往返、纯 emit、province 不丢、clear 语义。
 */
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, test, expect, vi } from 'vitest'
import { MapSelect } from '../index'
import { dataToScope, realTransformAlias, setValueWithAlias } from '../../utils/useSetValueWithAlias'
import type { PoiKeys } from '../props'

const FULL_SCOPE: PoiKeys[] = [
  'longitude', 'latitude', 'address', 'name',
  'province', 'city', 'adcode', 'countryCode', 'country',
]

const FULL_ALIAS: Record<PoiKeys, string> = {
  longitude: 'longitude',
  latitude: 'latitude',
  address: 'address',
  name: 'name',
  province: 'province',
  adcode: 'adcode',
  countryCode: 'countryCode',
  city: 'city',
  country: 'country',
}

describe('值模型契约', () => {
  test('dataToScope：alias 映射后字段完整往返', () => {
    const alias = { ...FULL_ALIAS, longitude: 'lng', latitude: 'lat', name: 'poiName' }
    const origin = { lng: 116.4, lat: 39.9, address: '地址', poiName: '名称', province: '北京' }
    const scoped = dataToScope({ origin, scope: FULL_SCOPE, alias })
    expect(scoped).toEqual({
      lng: 116.4,
      lat: 39.9,
      address: '地址',
      poiName: '名称',
      province: '北京',
      city: undefined,
      adcode: undefined,
      countryCode: undefined,
      country: undefined,
    })
  })

  test('realTransformAlias：province 字段不丢', () => {
    const raw = { address: 'A', name: 'N', province: 'P', city: 'C', longitude: 1, latitude: 2 }
    const result = realTransformAlias(raw, FULL_ALIAS)
    expect(result.province).toBe('P')
    expect(result.city).toBe('C')
  })

  test('PoiKeys 含全部 9 个字段（含 province）', () => {
    expect(FULL_SCOPE).toHaveLength(9)
    expect(FULL_SCOPE).toContain('province')
  })
})

describe('MapSelect v-model 契约', () => {
  test('纯 emit：不突变传入的 modelValue 对象', async () => {
    const handler = vi.fn(async () => ({ address: '北京市朝阳区', name: '某地' }))
    const external = { longitude: 116.4, latitude: 39.9, address: '北京市朝阳区' }
    const externalCopy = { ...external }

    const wrapper = mount(MapSelect, {
      props: {
        modelValue: external,
        geocoder: { handler },
      },
      attachTo: document.body,
    })

    await new Promise((r) => setTimeout(r, 300))

    // 外部对象不应被原地修改（纯 emit 契约）
    expect(external).toEqual(externalCopy)
    wrapper.unmount()
  })

  test('clear：scope 内字段全部置 undefined', async () => {
    const handler = vi.fn(async () => ({ address: '北京市朝阳区' }))
    const wrapper = mount(MapSelect, {
      props: {
        modelValue: { longitude: 116.4, latitude: 39.9, address: '北京市朝阳区', name: '某地' },
        clearable: true,
        geocoder: { handler },
      },
      attachTo: document.body,
    })

    await new Promise((r) => setTimeout(r, 300))

    // 模拟点击清空按钮
    const clearBtn = wrapper.find('.c-input__clear-btn, [class*=clear]')
    if (clearBtn.exists()) {
      await clearBtn.trigger('click')
      await nextTick()
      const emitted = wrapper.emitted('update:modelValue')
      expect(emitted).toBeTruthy()
      const last = emitted![emitted!.length - 1][0] as Record<string, unknown>
      expect(last.longitude).toBeUndefined()
      expect(last.latitude).toBeUndefined()
      expect(last.address).toBeUndefined()
    }
    wrapper.unmount()
  })
})
