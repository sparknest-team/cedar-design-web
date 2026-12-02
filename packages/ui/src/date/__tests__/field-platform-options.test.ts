import { describe, expect, it } from 'vitest'
import { dateRangeProps } from '../../date-range/props'
import { dateProps } from '../props'

describe('desktop date field presentation boundaries', () => {
  it('does not expose no-op mobile view options', () => {
    expect(dateProps).not.toHaveProperty('pickerProps')
    expect(dateRangeProps).not.toHaveProperty('pickerProps')
    expect(dateRangeProps).not.toHaveProperty('datePickerProps')
    expect(dateProps).toHaveProperty('datePickerProps')
    expect(dateRangeProps).not.toHaveProperty('dateRangePickerProps')
    expect(dateRangeProps).toHaveProperty('shortcutsPosition')
    expect(dateProps).toHaveProperty('timePickerProps')
    expect(dateRangeProps).toHaveProperty('timePickerProps')
  })
})
