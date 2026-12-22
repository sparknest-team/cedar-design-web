import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import DatePanel from '../../date/DatePanel.vue'

for (const type of ['month', 'year']) {
  const initial = type === 'month' ? ['2026-03', '2026-05'] : ['2024', '2026']
  const format = type === 'month' ? 'YYYY-MM' : 'YYYY'

  async function fixture(extra = {}) {
    const wrapper = mount(DatePanel, {
      props: {
        range: true,
        options: { type, modelValue: initial, valueFormat: format, disableConfirm: true, ...extra },
      },
    })
    await flushPromises()
    const panels = () => wrapper.findAll(`.c-panel-${type}`)
    const findOption = (side, value) => {
      const lists = panels()[side].findAll('[role=listbox]')
      const targetList = type === 'month' ? lists[1] : lists[0]
      return targetList.findAll('[role=option]').find((node) => node.text() === String(value))
    }
    const click = async (side, value) => {
      await findOption(side, value).trigger('click')
      await flushPromises()
    }
    const selectedText = (side) => {
      const lists = panels()[side].findAll('[role=listbox]')
      const targetList = type === 'month' ? lists[1] : lists[0]
      return targetList.find('[role=option][aria-selected="true"]')?.text()
    }
    return { wrapper, panels, findOption, click, selectedText }
  }

  for (const reverse of [false, true]) {
    test(`${type} ${reverse ? 'reverse' : 'forward'} column selection updates endpoints and normalizes order`, async () => {
      const f = await fixture({ disableConfirm: false })
      try {
        expect(f.panels()).toHaveLength(2)
        expect(f.selectedText(0)).toBe(type === 'month' ? '3' : '2024')
        expect(f.selectedText(1)).toBe(type === 'month' ? '5' : '2026')

        const a = type === 'month' ? 6 : 2026
        const b = type === 'month' ? 8 : 2028
        if (reverse) {
          await f.click(1, b)
          await f.click(0, a)
        } else {
          await f.click(0, a)
          await f.click(1, b)
        }
        expect(f.wrapper.emitted('update:modelValue')).toBeUndefined()
        expect(f.selectedText(0)).toBe(String(a))
        expect(f.selectedText(1)).toBe(String(b))
        const candidate = f.wrapper.emitted('select').at(-1)[0]
        expect(candidate).toEqual(type === 'month' ? ['2026-06', '2026-08'] : ['2026', '2028'])
      } finally {
        f.wrapper.unmount()
      }
    })
  }

  for (const restriction of ['disabled', 'readonly']) {
    test(`${type} ${restriction} blocks column selection`, async () => {
      const f = await fixture({ [restriction]: true })
      try {
        const value = type === 'month' ? 8 : 2028
        await f.click(1, value)
        expect(f.wrapper.emitted('select')).toBeUndefined()
        expect(f.wrapper.emitted('update:modelValue')).toBeUndefined()
      } finally {
        f.wrapper.unmount()
      }
    })
  }

  test(`${type} same endpoint can be selected on both sides`, async () => {
    const f = await fixture()
    try {
      const value = type === 'month' ? 6 : 2026
      await f.click(0, value)
      await f.click(1, value)
      expect(f.selectedText(0)).toBe(String(value))
      expect(f.selectedText(1)).toBe(String(value))
      expect(f.wrapper.emitted('select').at(-1)[0]).toEqual(
        type === 'month' ? ['2026-06', '2026-06'] : ['2026', '2026'],
      )
    } finally {
      f.wrapper.unmount()
    }
  })

  test(`${type} disabled endpoint option cannot be selected`, async () => {
    const f = await fixture({
      disabledDate: (date) => (type === 'month' ? date.getMonth() === 7 : date.getFullYear() === 2028),
    })
    try {
      const blockedValue = type === 'month' ? 8 : 2028
      expect(f.findOption(1, blockedValue).attributes('aria-disabled')).toBe('true')
      await f.click(1, blockedValue)
      expect(f.wrapper.emitted('select')).toBeUndefined()
    } finally {
      f.wrapper.unmount()
    }
  })
}
