import { afterEach, expect, test } from 'vitest'
import {
  addI18nMessages,
  cedarEnUS,
  cedarFaIR,
  cedarJaJP,
  cedarZhCN,
  cedarZhHK,
  cedarZhTW,
  getLocale,
  useLocale,
} from '..'

afterEach(() => useLocale('zh-CN'))

test('public language packs can be registered and selected across all 6 built-in locales', () => {
  expect(cedarZhCN.locale).toBe('zh-CN')
  expect(cedarEnUS.locale).toBe('en-US')
  expect(cedarZhTW.locale).toBe('zh-TW')
  expect(cedarZhHK.locale).toBe('zh-HK')
  expect(cedarJaJP.locale).toBe('ja-JP')
  expect(cedarFaIR.locale).toBe('fa-IR')

  addI18nMessages({
    'en-US': cedarEnUS,
    'zh-TW': cedarZhTW,
    'zh-HK': cedarZhHK,
    'ja-JP': cedarJaJP,
    'fa-IR': cedarFaIR,
  })

  for (const code of ['en-US', 'zh-TW', 'zh-HK', 'ja-JP', 'fa-IR', 'zh-CN']) {
    useLocale(code)
    expect(getLocale()).toBe(code)
  }
})
