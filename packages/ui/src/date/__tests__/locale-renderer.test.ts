import { mount } from '@vue/test-utils'
import dayjs from 'dayjs'
import { afterEach, describe, expect, it } from 'vitest'
import { methods } from '../../_utils/date'
import { useLocale } from '../../locale'
import DatePicker from '../DatePicker.vue'

const wrappers: ReturnType<typeof mount>[] = []
afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount())
  useLocale('zh-CN')
})
describe('date renderer locale isolation', () => {
  it('isolates two week starts through update and unmount without mutating host Dayjs', async () => {
    useLocale('zh-CN')
    const host = dayjs.locale()
    const base = dayjs.Ls['zh-cn']
    const baseWeekStart = base.weekStart
    const sunday = mount(DatePicker, {
      props: { type: 'week', modelValue: '2021-01-03', pickerValue: '2021-01-01', dayStartOfWeek: 0 },
    })
    const monday = mount(DatePicker, {
      props: { type: 'week', modelValue: '2021-01-03', pickerValue: '2021-01-01', dayStartOfWeek: 1 },
    })
    wrappers.push(sunday, monday)
    expect(sunday.findAll('.c-picker-cell-week')).toHaveLength(0)
    expect(monday.findAll('.c-picker-cell-week')).toHaveLength(0)
    const selectedDays = (wrapper: typeof sunday) =>
      wrapper.findAll('.c-picker-row-week .c-picker-cell-selected .c-picker-date-value').map((cell) => cell.text())
    expect(selectedDays(sunday)).toEqual(['3', '4', '5', '6', '7', '8', '9'])
    expect(selectedDays(monday)).toEqual(['28', '29', '30', '31', '1', '2', '3'])
    await monday.setProps({ dayStartOfWeek: 2 })
    expect(selectedDays(sunday)).toEqual(['3', '4', '5', '6', '7', '8', '9'])
    expect(selectedDays(monday)).toEqual(['29', '30', '31', '1', '2', '3', '4'])
    monday.unmount()
    wrappers.pop()
    expect(selectedDays(sunday)).toEqual(['3', '4', '5', '6', '7', '8', '9'])
    expect(dayjs.locale()).toBe(host)
    expect(dayjs.Ls['zh-cn']).toBe(base)
    expect(base.weekStart).toBe(baseWeekStart)
    expect(sunday.emitted('update:modelValue')).toBeUndefined()
  })
  it('does not equate weeks with the same number in different years', () => {
    expect(methods.isSameWeek(dayjs('2025-01-05'), dayjs('2026-01-04'), 0)).toBe(false)
    expect(methods.isSameWeek(dayjs('2025-01-05'), dayjs('2025-01-11'), 0)).toBe(true)
  })
})
