import { flushPromises, mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import TimeRange, { TimeRangePicker } from '..'

it('switches between editing one endpoint and both time lists without committing', async () => {
  const panel = mount(TimeRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['09:10:20', '18:30:40'],
    },
  })
  try {
    const columns = () => panel.findAll('[role=listbox]')
    const headers = panel.findAll('.c-range-grouping-summary button')
    expect(headers.map((button) => button.text())).toEqual(['09:10:20', '18:30:40'])
    expect(headers.map((button) => button.attributes('aria-description'))).toEqual(['开始时间', '结束时间'])
    expect(columns()).toHaveLength(3)
    await panel.findAll('.c-range-grouping-summary button')[1].trigger('click')
    expect(panel.findAll('.c-range-grouping-summary button')[1].attributes('aria-pressed')).toBe('true')
    await panel.setProps({ rangeGrouping: 'part' })
    expect(columns()).toHaveLength(6)
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('shows formatted draft times below both headings and uses overlay columns', async () => {
  const panel = mount(TimeRangePicker, {
    props: { format: 'HH:mm', modelValue: ['09:10', '18:30'], disableConfirm: false },
  })
  try {
    const titles = panel.findAll('button.c-timepicker-range-panel-title')
    const clocks = () => titles.map((title) => title.get('small').text())
    expect(clocks()).toEqual(['09:10', '18:30'])
    expect(panel.findAll('.c-timepicker-column.c-scrollbar')).toHaveLength(4)
    await titles[1].trigger('click')
    expect(titles[1].attributes('aria-pressed')).toBe('true')
    const hours = panel.get('.c-timepicker-range-panel [role=listbox]')
    await hours
      .findAll('[role=option]')
      .find((option) => option.text() === '10')
      .trigger('click')
    expect(titles[0].attributes('aria-pressed')).toBe('true')
    expect(clocks()).toEqual(['10:10', '18:30'])
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('forwards grouping from the direct field into the open panel', async () => {
  const field = mount(TimeRange, {
    props: { editMode: 'direct', rangeGrouping: 'endpoint', popupContainer: false, open: true },
  })
  try {
    await field.get('[aria-haspopup=dialog]').trigger('click')
    await flushPromises()
    expect(field.findAll('[role=listbox]')).toHaveLength(3)
    await field.setProps({ rangeGrouping: 'part' })
    expect(field.findAll('[role=listbox]')).toHaveLength(6)
  } finally {
    field.unmount()
  }
})
