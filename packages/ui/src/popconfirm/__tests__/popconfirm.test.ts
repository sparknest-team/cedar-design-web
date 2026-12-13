import { describe, expect, test } from 'vitest'
import { Popconfirm, popconfirmProps } from '../index'

describe('Popconfirm', () => {
  test('exposes a validated public contract', () => {
    expect(Popconfirm.name).toBe('CPopconfirm')
    expect(popconfirmProps.status.default).toBe('info')
    expect(popconfirmProps.status.validator('warning')).toBe(true)
    expect(popconfirmProps.status.validator('danger')).toBe(true)
    expect(popconfirmProps.status.validator('error' as never)).toBe(false)
    expect(popconfirmProps.beforeConfirm).toBeTypeOf('function')
    expect(popconfirmProps.beforeCancel).toBeTypeOf('function')
  })
})
