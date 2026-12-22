import { flushPromises, mount } from '@vue/test-utils'
import { afterAll, beforeAll, expect, test, vi } from 'vitest'
import DatePanel from '../../date/DatePanel.vue'

const scrollDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() })
})
afterAll(() => {
  if (scrollDescriptor) Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollDescriptor)
  else delete HTMLElement.prototype.scrollIntoView
})

const dateCases = [
  ['cross-month', 'date', ['2026-10-29', '2026-11-03'], '2026-11-01', 29, 3, 1],
  ['cross-year', 'date', ['2026-12-29', '2027-01-03'], '2027-01-01', 29, 3, 1],
]

for (const [name, type, values, blocked, start, end, disabled] of dateCases) {
  for (const reverse of [false, true]) {
    test(`${name} ${type} ${reverse ? 'reverse' : 'forward'} pages preserve the draft and allow disabled interior units`, async () => {
      const wrapper = mount(DatePanel, {
        props: {
          range: true,
          options: {
            modelValue: values,
            type,
            valueFormat: 'YYYY-MM-DD',
            disableConfirm: false,
            disabledDate: (date) => {
              const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
              return value === blocked
            },
          },
        },
      })
      await flushPromises()
      const cells = () => wrapper.findAll('.c-picker-cell-in-view')
      const cell = (value) => cells().find((node) => node.text() === String(value))
      const click = async (value) => {
        await cell(value).trigger('click')
        await flushPromises()
      }
      const hover = async (value) => {
        await cell(value).trigger('mouseenter', { pointerType: 'mouse' })
        await flushPromises()
      }
      const page = async (next) => {
        const button = wrapper
          .findAll('.c-picker-header')
          .map((header) => header.findAll('.c-picker-header-icon')[next ? 2 : 1])
          .find((node) => node && node.attributes('disabled') === undefined)
        await button.trigger('click')
        await flushPromises()
      }
      try {
        if (reverse) await page(true)
        await click(reverse ? end : start)
        const count = wrapper.emitted('select')?.length
        await hover(reverse ? end : start)
        await page(!reverse)
        expect(wrapper.findAll('.c-picker-cell-hover-in-range')).toHaveLength(0)
        expect(wrapper.emitted('select')?.length).toBe(count)
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        if (!reverse) {
          await hover(disabled)
          await click(disabled)
          expect(wrapper.emitted('select')?.length).toBe(count)
        }
        await hover(reverse ? start : end)
        expect(wrapper.emitted('select')?.length).toBe(count)
        await click(reverse ? start : end)
        expect(wrapper.emitted('select').at(-1)[0]).toEqual(values)
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        if (reverse) await page(true)
        const middle = cell(disabled)
        expect(middle.classes()).toContain('c-picker-cell-disabled')
        expect(middle.classes()).toContain('c-picker-cell-in-range')
        const confirm = wrapper.findAll('button').find((node) => ['确定', '确认'].includes(node.text()))
        expect(confirm.attributes('disabled')).toBeUndefined()
        await confirm.trigger('click')
        await flushPromises()
        expect(wrapper.emitted('confirm').at(-1)[0]).toEqual(values)
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      } finally {
        wrapper.unmount()
      }
    })
  }
}

test('cross-year month and cross-century year columns allow confirming across disabled interior units', async () => {
  const yearWrapper = mount(DatePanel, {
    props: {
      range: true,
      options: {
        modelValue: ['2098', '2102'],
        type: 'year',
        valueFormat: 'YYYY',
        disableConfirm: false,
        disabledDate: (date) => date.getFullYear() === 2100,
      },
    },
  })
  await flushPromises()
  try {
    const panels = yearWrapper.findAll('.c-panel-year')
    const option = (side, label) => panels[side].findAll('[role=option]').find((node) => node.text() === String(label))
    expect(option(1, 2100).attributes('aria-disabled')).toBe('true')
    await option(1, 2100).trigger('click')
    expect(yearWrapper.emitted('select')).toBeUndefined()
    await option(0, 2099).trigger('click')
    await option(1, 2101).trigger('click')
    expect(yearWrapper.emitted('select').at(-1)[0]).toEqual(['2099', '2101'])
    const confirm = yearWrapper.findAll('button').find((node) => ['确定', '确认'].includes(node.text()))
    expect(confirm.attributes('disabled')).toBeUndefined()
    await confirm.trigger('click')
    expect(yearWrapper.emitted('confirm').at(-1)[0]).toEqual(['2099', '2101'])
  } finally {
    yearWrapper.unmount()
  }
})
