import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import DatePicker from '../DatePicker.vue'

afterEach(() => vi.useRealTimers())
describe('date current renderer', () => {
  it('toggles current highlight independently from the current action', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2025, 0, 15, 9, 30, 12))
    const wrapper = mount(DatePicker, {
      props: { modelValue: '2025-01-01', pickerValue: '2025-01-01', showNowButton: false },
    })
    await nextTick()
    const today = () => wrapper.findAll('.c-picker-cell-today')
    expect(today()).toHaveLength(1)
    await wrapper.setProps({ showCurrent: false })
    expect(today()).toHaveLength(0)
    expect(wrapper.find('.c-date-panel-actions').exists()).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await wrapper.setProps({ showNowButton: true })
    await wrapper.find('.c-date-panel-actions button').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['2025-01-15'])
    wrapper.unmount()
  })
  it('uses two calendars by default and puts presets before actions', async () => {
    const wrapper = mount(DateRangePicker, {
      props: {
        modelValue: ['2025-01-15', '2025-01-20'],
        format: 'DD/MM/YYYY',
        shortcuts: [{ label: 'February', value: ['2025-02-15', '2025-02-20'] }],
        disableConfirm: false,
      },
    })
    try {
      expect(wrapper.find('.c-range-grouping-summary').exists()).toBe(false)
      expect(wrapper.findAll('.c-panel-date-inner')).toHaveLength(2)
      const presets = wrapper.get('.c-date-shortcuts--bottom')
      expect(presets.element.nextElementSibling).toBe(wrapper.get('.c-date-panel-actions').element)
      await presets.get('button').trigger('click')
      expect(wrapper.emitted('select-shortcut')).toHaveLength(1)
      expect(wrapper.emitted('change')).toBeUndefined()
    } finally {
      wrapper.unmount()
    }
  })
  it('orders a future start and Now in the two-calendar draft before confirmation', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 4, 17, 37, 20))
    const wrapper = mount(DateRangePicker, {
      props: { showTime: true, disableConfirm: false, modelValue: ['2026-12-02 09:00:00', '2026-12-05 18:00:00'] },
    })
    try {
      const start = wrapper.findAll('.c-picker-cell-in-view').find((cell) => cell.text() === '10')!
      await start.trigger('click')
      const actions = wrapper.get('.c-date-panel-actions')
      await actions.get('button').trigger('click')
      const expected = ['2026-12-04 17:37:20', '2026-12-10 09:00:00']
      expect(wrapper.emitted('select')?.at(-1)?.[0]).toEqual(expected)
      expect(wrapper.get('.c-grouped-date-caption').text()).toContain(expected[0])
      expect(wrapper.find('[role=alert]').exists()).toBe(false)
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      await actions.findAll('button')[1].trigger('click')
      expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual(expected)
    } finally {
      wrapper.unmount()
    }
  })
  it('stages Now on the selected end and prevents confirming a reversed range', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2025, 0, 15, 9, 30, 12))
    const wrapper = mount(DateRangePicker, {
      props: { rangeGrouping: 'endpoint', showTime: true, modelValue: ['2025-01-16 08:00:00', '2025-01-17 18:00:00'] },
    })
    try {
      await wrapper.findAll('.c-range-grouping-summary button')[1].trigger('click')
      const actions = wrapper.get('.c-date-panel-actions')
      await actions.get('button').trigger('click')
      expect(wrapper.emitted('select')?.at(-1)?.[0]).toEqual(['2025-01-16 08:00:00', '2025-01-15 09:30:12'])
      expect(wrapper.get('[role=alert]').text()).toBeTruthy()
      expect(actions.findAll('button')[1].element.disabled).toBe(true)
      expect(wrapper.emitted('change')).toBeUndefined()
      await wrapper.setProps({ showNowButton: false })
      expect(actions.findAll('button')).toHaveLength(1)
    } finally {
      wrapper.unmount()
    }
  })
  it.each([true, false])('applies exchangeTime=%s to real reversed calendar selections', async (exchangeTime) => {
    const wrapper = mount(DateRangePicker, {
      props: {
        modelValue: ['2025-01-05 09:00', '2025-01-10 18:00'],
        showTime: true,
        rangeGrouping: 'part',
        format: 'YYYY-MM-DD HH:mm',
        valueFormat: 'YYYY-MM-DD HH:mm',
        exchangeTime,
      },
    })
    await nextTick()
    const cell = (day: string) => wrapper.findAll('.c-picker-cell-in-view').find((item) => item.text() === day)!
    await cell('20').trigger('click')
    await cell('10').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([
      exchangeTime ? ['2025-01-10 18:00', '2025-01-20 09:00'] : ['2025-01-10 09:00', '2025-01-20 18:00'],
    ])
    wrapper.unmount()
  })
})
