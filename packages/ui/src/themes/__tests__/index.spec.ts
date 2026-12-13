import { describe, expect, test } from 'vitest'
import Themes from '../index'

describe('built-in themes', () => {
  test('exposes the default theme family with light and dark modes', () => {
    expect(Object.keys(Themes)).toEqual(['default'])
    expect(Object.keys(Themes.default)).toEqual(['light', 'dark'])
  })

  test('uses default teal brand colors', () => {
    expect(Themes.default.light['--c-primary-6']).toBe('0, 190, 190')
    expect(Themes.default.dark['--c-primary-6']).toBe('41, 203, 197')
  })
})
