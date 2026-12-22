import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import DateRange from '../../date-range/DateRange.vue'
import DatePicker from '../DatePicker.vue'

const wrappers: ReturnType<typeof mount>[] = []
afterEach(() => wrappers.splice(0).forEach((w) => w.unmount()))

describe('Naive UI date & time presentation', () => {
  it('opens a floating year-month 2-column popover from the calendar header without hiding the date grid', async () => {
    const wrapper = mount(DatePicker, {
      props: { pickerValue: '2007-06-30' },
    })
    wrappers.push(wrapper)
    const headerBtn = wrapper.get('.c-picker-header-label')
    expect(headerBtn.text()).toBe('2007年 6月')
    expect(wrapper.find('.c-picker-header-popover').exists()).toBe(false)

    await headerBtn.trigger('click')
    expect(wrapper.find('.c-picker-header-popover').exists()).toBe(true)
    expect(wrapper.findAll('.c-picker-header-popover .c-timepicker-column.c-scrollbar')).toHaveLength(2)
    expect(wrapper.find('.c-picker-body').exists()).toBe(true)

    const [yearsCol, monthsCol] = wrapper.findAll('.c-picker-header-popover [role=listbox]')
    const yearOptions = yearsCol.findAll('[role=option]')
    expect(yearOptions[0].text()).toBe('1901')
    expect(yearOptions[yearOptions.length - 1].text()).toBe('2100')
    expect(yearsCol.get('[role=option][aria-selected="true"]').text()).toBe('2007')
    expect(monthsCol.get('[role=option][aria-selected="true"]').text()).toBe('6')

    await yearOptions.find((o) => o.text() === '2010')!.trigger('click')
    expect(wrapper.emitted('update:pickerValue')?.at(-1)?.[0]).toBe('2010-06-30')

    await wrapper.get('.c-picker-header-popover').trigger('keydown', { key: 'Escape' })
    expect(wrapper.find('.c-picker-header-popover').exists()).toBe(false)
  })

  it('edits date and time via top datetime inputs and nested time popover', async () => {
    const wrapper = mount(DatePicker, {
      props: {
        defaultValue: '2007-06-30 00:41:00',
        showTime: true,
        disableConfirm: false,
      },
    })
    wrappers.push(wrapper)
    const dateInput = wrapper.get<HTMLInputElement>('.c-picker-datetime-input--date')
    const timeInput = wrapper.get<HTMLInputElement>('.c-picker-datetime-input--time')
    expect(dateInput.element.value).toBe('2007-06-30')
    expect(timeInput.element.value).toBe('00:41:00')

    await dateInput.setValue('2007-07-15')
    await dateInput.trigger('blur')
    expect(wrapper.emitted('select')?.at(-1)?.[0]).toBe('2007-07-15 00:41:00')

    await timeInput.trigger('click')
    expect(wrapper.find('.c-picker-datetime-popover').exists()).toBe(true)
    expect(wrapper.findAll('.c-picker-datetime-popover .c-timepicker-column.c-scrollbar')).toHaveLength(3)
    const minutes = wrapper.get('.c-picker-datetime-popover [role=listbox][aria-label="Minutes"]')
    await minutes
      .findAll('[role=option]')
      .find((o) => o.text() === '45')!
      .trigger('click')
    expect(wrapper.emitted('select')?.at(-1)?.[0]).toBe('2007-07-15 00:45:00')

    const confirmPopoverBtn = wrapper
      .findAll('.c-picker-datetime-popover .c-timepicker-footer-btn-wrapper button')
      .find((b) => b.text() === '确定')!
    await confirmPopoverBtn.trigger('click')
    expect(wrapper.find('.c-picker-datetime-popover').exists()).toBe(false)
  })

  it('closes nested time popover on the first confirm click without leaving focus stuck, and commits manual inputs on outside mousedown under preventFocus', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    const wrapper = mount(DateRange, {
      attachTo: host,
      props: {
        editMode: 'direct',
        defaultValue: ['2026-12-08 12:09:06', '2026-12-17 23:16:11'],
        showTime: true,
        rangeGrouping: 'endpoint',
        defaultOpen: true,
        popupContainer: false,
      },
    })
    wrappers.push(wrapper)

    try {
      await flushPromises()
      const popup = host.querySelector('.c-trigger__popup') as HTMLElement
      expect(popup).toBeTruthy()

      const dateInput = host.querySelector('.c-picker-datetime-input--date') as HTMLInputElement
      const timeInput = host.querySelector('.c-picker-datetime-input--time') as HTMLInputElement

      // Clicking the input must not have mousedown defaultPrevented by TriggerPopup preventFocus
      const downOnTime = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
      timeInput.dispatchEvent(downOnTime)
      expect(downOnTime.defaultPrevented).toBe(false)
      timeInput.click()
      await wrapper.vm.$nextTick()
      expect(host.querySelector('.c-picker-datetime-popover')).toBeTruthy()

      // First click on inner 确定 closes the time popover immediately and does NOT leave timeInput focused
      const innerConfirm = Array.from(
        host.querySelectorAll<HTMLButtonElement>('.c-picker-datetime-popover .c-timepicker-footer-btn-wrapper button'),
      ).find((b) => b.textContent?.trim() === '确定')!
      innerConfirm.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
      innerConfirm.click()
      await wrapper.vm.$nextTick()

      expect(host.querySelector('.c-picker-datetime-popover')).toBeNull()
      expect(document.activeElement).not.toBe(timeInput)

      // Manual date edit commits when clicking elsewhere inside the popup (capture-phase blur before click)
      const downOnDate = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
      dateInput.dispatchEvent(downOnDate)
      expect(downOnDate.defaultPrevented).toBe(false)
      dateInput.focus()
      dateInput.value = '2026-12-10'
      dateInput.dispatchEvent(new Event('input', { bubbles: true }))
      await wrapper.vm.$nextTick()

      // Clicking outer 确定 triggers capture mousedown -> blurs & commits dateInput -> outer confirm commits updated range
      const outerConfirm = Array.from(host.querySelectorAll<HTMLButtonElement>('.c-date-panel-actions button')).find(
        (b) => b.textContent?.trim() === '确定',
      )!
      outerConfirm.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
      outerConfirm.click()
      await wrapper.vm.$nextTick()

      expect(wrapper.emitted('change')?.at(-1)?.[0]).toEqual(['2026-12-10 12:09:06', '2026-12-17 23:16:11'])
    } finally {
      host.remove()
    }
  })
})
