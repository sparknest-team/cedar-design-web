import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, test } from 'vitest'
import { generateOklchScale, parseCssColor, srgbToOklch } from '../from-seed'
import Themes from '../index'

function collectDeclaredCssTokens(dir: string, map = new Map<string, string>()): Map<string, string> {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, ent.name)
    if (ent.isDirectory()) {
      collectDeclaredCssTokens(full, map)
    } else if (ent.name.endsWith('.less') || ent.name.endsWith('.css')) {
      const content = readFileSync(full, 'utf8')
      for (const match of content.matchAll(/(--c-[a-z0-9-]+)\s*:\s*([^;{}]+);/gi)) {
        if (!map.has(match[1])) map.set(match[1], match[2].trim())
      }
    }
  }
  return map
}

function assertLiveCssTokenContract(label: string, declared: Map<string, string>, themeVars: Record<string, string>) {
  const merged = new Map(declared)
  for (const [k, v] of Object.entries(themeVars)) merged.set(k, String(v))

  for (const [key, val] of Object.entries(themeVars)) {
    expect(declared.has(key), `[${label}] emits undeclared CSS token "${key}"`).toBe(true)
    expect(key).not.toMatch(/^--c-internal-/)
    for (const refMatch of String(val).matchAll(/var\(\s*(?:~['"])?(--c-[a-z0-9-]+)(?:['"])?\s*(?:,[^)]+)?\)/gi)) {
      expect(merged.has(refMatch[1]), `[${label}] "${key}" references undefined token "${refMatch[1]}"`).toBe(true)
    }
  }

  for (const startKey of Object.keys(themeVars)) {
    const visited = new Set([startKey])
    const queue = [startKey]
    while (queue.length > 0) {
      const curr = queue.shift()!
      const expr = merged.get(curr) ?? ''
      for (const refMatch of expr.matchAll(/var\(\s*(?:~['"])?(--c-[a-z0-9-]+)(?:['"])?/gi)) {
        const next = refMatch[1]
        expect(
          next === startKey,
          `[${label}] CSS variable dependency cycle detected on "${startKey}" via "${curr}"`,
        ).toBe(false)
        if (!visited.has(next) && merged.has(next)) {
          visited.add(next)
          queue.push(next)
        }
      }
    }
  }
}

describe('built-in themes', () => {
  test('exposes the default and firefly theme families and OKLCH fromSeed generator', () => {
    expect(Object.keys(Themes)).toEqual(['default', 'firefly', 'fromSeed'])
    expect(Object.keys(Themes.default)).toEqual(['light', 'dark'])
    expect(Object.keys(Themes.firefly)).toEqual(['light', 'dark'])
  })

  test('uses standard CSS <color> hex values and zero cyclic self-references for default teal and firefly presets', () => {
    expect(Themes.default.light['--c-primary-6']).toBe('#00bebe')
    expect(Themes.default.dark['--c-primary-6']).toBe('#29cbc5')
    expect(Themes.default.light['--c-sys-color-surface-page']).toBe('#ffffff')
    expect(Themes.default.dark['--c-sys-color-surface-page']).toBe('#17171a')
    for (const preset of [Themes.default.light, Themes.default.dark, Themes.firefly.light, Themes.firefly.dark]) {
      for (const [key, val] of Object.entries(preset)) {
        expect(val).not.toBe(`var(${key})`)
      }
    }
    expect(Themes.firefly.light['--c-sys-color-action-primary']).toBe('rgb(234, 255, 104)')
    expect(Themes.firefly.dark['--c-sys-color-action-primary']).toBe('#EAFF68')
    expect(Themes.firefly.light['--c-sys-color-accent']).toBe('rgb(154, 137, 235)')
    expect(Themes.firefly.dark['--c-sys-color-accent']).toBe('#C5B8FF')
  })

  test('fromSeed derives contrast-safe tokens, dark-mode text roles, and switches on-action ink for bright lime brands', () => {
    const lime = Themes.fromSeed({ primary: '#eaff68', accent: '#816ce0', radius: 'pill' })
    expect(lime['--c-sys-color-action-primary']).toBe('#eaff68')
    expect(lime['--c-sys-color-content-on-action']).toBe('#1d2129')
    expect(lime['--c-sys-color-accent']).toBe('#816ce0')
    expect(lime['--c-sys-radius-pill']).toBe('999px')
    expect(lime['--c-sys-control-border-radius']).toBe('var(--c-sys-radius-pill)')
    expect(lime['--c-sys-color-content-primary']).toBe('#1d2129')

    const darkSeed = Themes.fromSeed({ primary: '#6366f1', mode: 'dark', radius: 'lg' })
    expect(darkSeed['--c-color-scheme']).toBe('dark')
    expect(darkSeed['--c-sys-radius-sm']).toBe('8px')
    expect(darkSeed['--c-sys-radius-md']).toBe('14px')
    expect(darkSeed['--c-sys-radius-lg']).toBe('20px')
    expect(darkSeed['--c-sys-radius-pill']).toBe('999px')
    expect(darkSeed['--c-sys-color-content-primary']).not.toContain('--c-color-text-')
    expect(darkSeed['--c-sys-color-surface-muted']).not.toContain('--c-color-fill-')
    expect(darkSeed['--c-sys-color-border-default']).not.toContain('--c-color-border-')
  })

  test('fromSeed keeps 10-step OKLCH lightness monotonic across extreme seeds and preserves white dark-mode CTAs', () => {
    for (const seed of ['#000000', '#0f172a', '#6366f1', '#eaff68', '#ffffff']) {
      const lightL = generateOklchScale(seed, { mode: 'light' }).map((hex) => srgbToOklch(parseCssColor(hex)).l)
      for (let i = 1; i < lightL.length; i++) {
        expect(lightL[i]).toBeLessThanOrEqual(lightL[i - 1] + 0.005)
      }
      const darkL = generateOklchScale(seed, { mode: 'dark' }).map((hex) => srgbToOklch(parseCssColor(hex)).l)
      for (let i = 1; i < darkL.length; i++) {
        expect(darkL[i]).toBeGreaterThanOrEqual(darkL[i - 1] - 0.005)
      }
    }

    const whiteDark = Themes.fromSeed({ primary: '#ffffff', mode: 'dark' })
    expect(whiteDark['--c-primary-6']).toBe('#ffffff')
    expect(whiteDark['--c-sys-color-content-on-action']).toBe('#17171a')
  })

  test('fromSeed supports hsl/hsla, normalizes alpha seeds, adapts opposite-polarity content ink, and guards zero blur', () => {
    const hslTheme = Themes.fromSeed({ primary: 'hsl(239 84% 67% / 50%)', backdropBlur: '0px' })
    expect(hslTheme['--c-primary-6']).toMatch(/^#[0-9a-f]{6}$/)
    expect(hslTheme['--c-sys-backdrop-filter-popup']).toBe('none')
    expect(hslTheme['--c-sys-color-surface-overlay']).toBe('#ffffff')

    const sharedBrandDark = Themes.fromSeed({ primary: '#eaff68', content: '#17224b', mode: 'dark' })
    const adaptedInkL = srgbToOklch(parseCssColor(sharedBrandDark['--c-sys-color-content-primary']!)).l
    expect(adaptedInkL).toBeGreaterThan(0.85)
    expect(sharedBrandDark['--c-sys-color-content-on-action']).toBe('#17224b')
  })

  test('every built-in preset and full-option fromSeed output matches live .less token declarations with zero cycles', () => {
    const declared = collectDeclaredCssTokens(resolve(__dirname, '../..'))
    assertLiveCssTokenContract('default.light', declared, Themes.default.light)
    assertLiveCssTokenContract('default.dark', declared, Themes.default.dark)
    assertLiveCssTokenContract('firefly.light', declared, Themes.firefly.light)
    assertLiveCssTokenContract('firefly.dark', declared, Themes.firefly.dark)
    assertLiveCssTokenContract(
      'fromSeed(full-light)',
      declared,
      Themes.fromSeed({
        primary: '#6366f1',
        accent: '#7c3aed',
        mode: 'light',
        surface: '#ffffff',
        content: '#1d2129',
        info: '#3491fa',
        success: '#00b42a',
        warning: '#ff7d00',
        danger: '#f53f3f',
        radius: 'pill',
        borderWidth: '1.5px',
        shadow: 'brutal',
        backdropBlur: 'md',
        density: 'comfortable',
        fontFamily: 'Inter, sans-serif',
        recipe: {
          tonalMix: '14%',
          standardBgMix: '10%',
          standardBorderMix: '32%',
          hoverOpacity: 0.1,
          activeOpacity: 0.16,
          plainHoverOpacity: 0.6,
          plainActiveOpacity: 0.9,
        },
      }),
    )
    assertLiveCssTokenContract(
      'fromSeed(full-dark)',
      declared,
      Themes.fromSeed({
        primary: '#eaff68',
        accent: '#816ce0',
        mode: 'dark',
        radius: 'lg',
        shadow: 'soft',
        backdropBlur: 'lg',
        density: 'compact',
      }),
    )
  })
})
