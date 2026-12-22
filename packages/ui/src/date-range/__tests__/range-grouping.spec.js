import { flushPromises, mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import DateRange, { DateRangePicker } from '..'
import DatePanel from '../../date/DatePanel.vue'

it('renders top date and time inputs with floating time popovers for both sides in part mode', async () => {
  const panel = mount(DatePanel, {
    props: { range: true, options: { showTime: true, disableConfirm: false } },
  })
  try {
    expect(panel.findAll('.c-panel-date-inner')).toHaveLength(2)
    const timeInputs = panel.findAll('.c-picker-datetime-input--time')
    expect(timeInputs).toHaveLength(2)
    await timeInputs[0].trigger('click')
    expect(panel.findAll('.c-picker-datetime-popover')).toHaveLength(1)
    expect(panel.findAll('[role=listbox]')).toHaveLength(3)
    await timeInputs[1].trigger('click')
    expect(panel.findAll('[role=listbox]')).toHaveLength(6)
  } finally {
    panel.unmount()
  }
})

it('edits an endpoint clock from its top time popover without committing prematurely', async () => {
  const panel = mount(DateRangePicker, {
    props: { showTime: true, disableConfirm: false, modelValue: ['2026-10-20 09:00:00', '2026-10-25 18:00:00'] },
  })
  try {
    const timeInputs = panel.findAll('.c-picker-datetime-input--time')
    expect(timeInputs.map((input) => input.element.value)).toEqual(['09:00:00', '18:00:00'])
    await timeInputs[0].trigger('click')
    const hours = panel.get('.c-picker-datetime-popover [role=listbox]')
    await hours
      .findAll('[role=option]')
      .find((option) => option.text() === '10')
      .trigger('click')
    expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10-20 10:00:00', '2026-10-25 18:00:00'])
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it.each(['endpoint', 'part', undefined])('edits dates with %s grouping', async (grouping) => {
  const panel = mount(DateRangePicker, {
    props: {
      rangeGrouping: grouping,
      disableConfirm: false,
      valueFormat: 'YYYY-MM-DD',
      modelValue: ['2026-10-20', '2026-10-25'],
    },
  })
  try {
    const calendars = panel.findAll('.c-panel-date-inner')
    expect(calendars).toHaveLength(grouping === 'endpoint' ? 1 : 2)
    const day = (n, side = 0) => calendars[side].findAll('.c-picker-cell-in-view').find((el) => el.text() === String(n))
    expect(panel.findAll('.c-range-grouping-summary button')).toHaveLength(grouping === 'endpoint' ? 2 : 0)
    await day(24).trigger('click')
    if (grouping !== 'endpoint') {
      expect(panel.emitted('select').at(-1)[0].filter(Boolean)).toEqual(['2026-10-24'])
      await day(21, 1).trigger('click')
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10-24', '2026-11-21'])
    } else {
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10-24', '2026-10-25'])
      await panel.findAll('.c-range-grouping-summary button')[1].trigger('click')
      await day(26).trigger('click')
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10-24', '2026-10-26'])
    }
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('keeps endpoint clocks when reversing dates and adapts top time inputs between part and endpoint modes', async () => {
  const panel = mount(DateRangePicker, {
    props: {
      rangeGrouping: 'part',
      showTime: true,
      disableConfirm: false,
      modelValue: ['2026-10-20 09:30:00', '2026-10-25 18:45:00'],
    },
  })
  try {
    const day = (n) => panel.findAll('.c-picker-cell-in-view').find((el) => el.text() === String(n))
    await day(24).trigger('click')
    await day(21).trigger('click')
    expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10-21 09:30:00', '2026-10-24 18:45:00'])
    expect(panel.find('.c-range-grouping-summary').exists()).toBe(false)
    expect(panel.findAll('.c-picker-datetime-input--time').map((i) => i.element.value)).toEqual([
      '09:30:00',
      '18:45:00',
    ])
    await panel.setProps({ rangeGrouping: 'endpoint' })
    expect(panel.findAll('.c-picker-datetime-input--time')).toHaveLength(1)
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('shows just the dates in date-only endpoint mode', () => {
  const panel = mount(DateRangePicker, {
    props: { rangeGrouping: 'endpoint', modelValue: ['2026-12-02', '2026-12-05'] },
  })
  try {
    const switches = panel.findAll('.c-range-grouping-summary button')
    expect(switches.every((button) => !button.find('small').exists())).toBe(true)
    expect(switches.map((button) => button.text())).toEqual(['2026-12-02', '2026-12-05'])
  } finally {
    panel.unmount()
  }
})

it('forwards grouping from the direct field into the open panel', async () => {
  const field = mount(DateRange, {
    props: { editMode: 'direct', rangeGrouping: 'endpoint', popupContainer: false, open: true },
  })
  try {
    await field.get('[aria-haspopup=dialog]').trigger('click')
    await flushPromises()
    expect(field.findAll('.c-range-grouping-summary button')).toHaveLength(2)
    expect(field.findAll('.c-panel-date-inner')).toHaveLength(1)
  } finally {
    field.unmount()
  }
})

it.each([
  [{}, '.c-panel-date-inner'],
  [{ type: 'quarter' }, '.c-panel-quarter'],
])('shows two calendar panels by default for %o', (props, selector) => {
  const panel = mount(DateRangePicker, { props })
  try {
    expect(panel.findAll(selector)).toHaveLength(2)
  } finally {
    panel.unmount()
  }
})

it.each(['endpoint', 'part'])('edits quarters with %s grouping using scroll columns', async (grouping) => {
  const panel = mount(DateRangePicker, {
    props: {
      type: 'quarter',
      rangeGrouping: grouping,
      disableConfirm: false,
      modelValue: ['2026-01', '2026-07'],
      defaultPickerValue: ['2026-01', '2027-01'],
    },
  })
  try {
    const quarterColumns = () => panel.findAll('.c-panel-quarter [role=listbox][aria-label="Quarters"]')
    expect(quarterColumns()).toHaveLength(grouping === 'endpoint' ? 1 : 2)
    const endpoints = panel.findAll('.c-range-grouping-summary button')
    expect(endpoints).toHaveLength(grouping === 'endpoint' ? 2 : 0)
    if (grouping === 'endpoint') {
      await quarterColumns()[0].findAll('[role=option]')[3].trigger('click')
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10', '2026-07'])
      expect(endpoints[0].attributes('aria-pressed')).toBe('true')
    } else {
      await quarterColumns()[0].findAll('[role=option]')[1].trigger('click')
      await quarterColumns()[1].findAll('[role=option]')[3].trigger('click')
      expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-04', '2026-10'])
    }
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('selects cross-year quarters directly from start and end year columns', async () => {
  const panel = mount(DateRangePicker, {
    props: {
      type: 'quarter',
      rangeGrouping: 'part',
      disableConfirm: false,
      defaultPickerValue: ['2026-01', '2027-01'],
    },
  })
  try {
    const subPanels = panel.findAll('.c-panel-quarter')
    const pickQuarter = (side, index) =>
      subPanels[side].find('[role=listbox][aria-label="Quarters"]').findAll('[role=option]')[index].trigger('click')
    await pickQuarter(0, 3)
    await pickQuarter(1, 0)
    expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-10', '2027-01'])
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it.each([DateRangePicker, DateRange])(
  'renders top datetime inputs and adapts between part and endpoint grouping',
  async (component) => {
    const panel = mount(component, {
      props: {
        showTime: true,
        modelValue: ['2026-12-02 09:00:00', '2026-12-05 18:00:00'],
        ...(component === DateRange ? { editMode: 'direct', popupContainer: false } : {}),
      },
    })
    try {
      if (component === DateRange) {
        await panel.get('[aria-haspopup=dialog]').trigger('click')
        await flushPromises()
      }
      expect(panel.find('.c-range-grouping-summary').exists()).toBe(false)
      expect(panel.findAll('.c-panel-date-inner')).toHaveLength(2)
      expect(panel.findAll('.c-picker-datetime-input--time')).toHaveLength(2)
      await panel.setProps({ rangeGrouping: 'endpoint' })
      expect(panel.findAll('.c-range-grouping-summary button')).toHaveLength(2)
      expect(panel.findAll('.c-panel-date-inner')).toHaveLength(1)
      expect(panel.findAll('.c-picker-datetime-input--time')).toHaveLength(1)
      expect(panel.emitted('update:modelValue')).toBeUndefined()
    } finally {
      panel.unmount()
    }
  },
)

it('respects active endpoint time restrictions in the top time popover', async () => {
  const panel = mount(DateRangePicker, {
    props: {
      showTime: true,
      rangeGrouping: 'endpoint',
      disableConfirm: false,
      modelValue: ['2026-12-02 09:17:12', '2026-12-05 18:00:00'],
      disabledTime: (_date, side) => ({ disabledHours: () => (side === 'end' ? [10] : []) }),
    },
  })
  try {
    const timeInput = () => panel.get('.c-picker-datetime-input--time')
    expect(timeInput().element.value).toBe('09:17:12')
    await timeInput().trigger('click')
    const hourOption = (h) =>
      panel
        .get('.c-picker-datetime-popover [role=listbox][aria-label="Hours"]')
        .findAll('[role=option]')
        .find((opt) => opt.text() === h)
    expect(hourOption('10').attributes('aria-disabled')).toBe('false')
    await hourOption('10').trigger('click')
    expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-12-02 10:17:12', '2026-12-05 18:00:00'])

    await panel.findAll('.c-range-grouping-summary button')[1].trigger('click')
    expect(timeInput().element.value).toBe('18:00:00')
    expect(hourOption('10').attributes('aria-disabled')).toBe('true')
    await hourOption('19').trigger('click')
    expect(panel.emitted('select').at(-1)[0]).toEqual(['2026-12-02 10:17:12', '2026-12-05 19:00:00'])
    expect(panel.emitted('update:modelValue')).toBeUndefined()
  } finally {
    panel.unmount()
  }
})

it('shows endpoint order feedback until the end time is corrected', async () => {
  const panel = mount(DateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      showTime: true,
      disableConfirm: false,
      shortcuts: [{ label: '最近三天', value: ['2026-12-01 09:00:00', '2026-12-03 18:00:00'] }],
      modelValue: ['2026-12-02 23:03:00', '2026-12-03 23:00:00'],
    },
  })
  try {
    await panel.findAll('.c-range-grouping-summary button')[1].trigger('click')
    await panel
      .findAll('.c-picker-cell-in-view')
      .find((day) => day.text() === '2')
      .trigger('click')
    const row = panel.get('.c-grouped-date-current')
    expect(panel.findAll('[role=alert]')).toHaveLength(1)
    expect(row.get('[role=alert]').text()).toContain('结束时间不能早于开始时间')
    const shortcuts = row.get('.c-date-shortcuts--bottom')
    expect(shortcuts.element.nextElementSibling).toBe(row.get('[role=alert]').element)
    expect(panel.emitted('update:modelValue')).toBeUndefined()

    await panel.get('.c-picker-datetime-input--time').trigger('click')
    const minutes = panel.get('.c-picker-datetime-popover [role=listbox][aria-label="Minutes"]')
    await minutes
      .findAll('[role=option]')
      .find((opt) => opt.text() === '30')
      .trigger('click')
    expect(panel.find('[role=alert]').exists()).toBe(false)
  } finally {
    panel.unmount()
  }
})
