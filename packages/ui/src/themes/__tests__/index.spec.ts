import { describe, expect, test } from 'vitest'
import Themes from '../index'

describe('built-in themes', () => {
  test('exposes the default theme family and OKLCH fromSeed generator', () => {
    expect(Object.keys(Themes)).toEqual(['default', 'fromSeed'])
    expect(Object.keys(Themes.default)).toEqual(['light', 'dark'])
  })

  test('uses standard CSS <color> hex values for default teal brand colors', () => {
    expect(Themes.default.light['--c-primary-6']).toBe('#00bebe')
    expect(Themes.default.dark['--c-primary-6']).toBe('#29cbc5')
  })

  test('fromSeed derives contrast-safe tokens and switches on-action ink for bright lime brands', () => {
    const lime = Themes.fromSeed({ primary: '#eaff68', accent: '#816ce0', radius: 'pill' })
    expect(lime['--c-sys-color-action-primary']).toBe('#eaff68')
    expect(lime['--c-sys-color-content-on-action']).toBe('#1d2129')
    expect(lime['--c-sys-color-accent']).toBe('#816ce0')
    expect(lime['--c-sys-radius-pill']).toBe('999px')
  })
})
