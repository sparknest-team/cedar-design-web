import { computed, inject, reactive, ref } from 'vue'
import { isString } from '../_utils/is'
import { configProviderInjectionKey } from '../config-provider/context'
import type { CedarI18nMessages, CedarLang } from './types'

const LOCALE = ref('zh-CN')
const I18N_MESSAGES = reactive<CedarI18nMessages>({})

/**
 * 添加地区语言包。添加过后的语言包可以通过 `useLocale` 使用
 * @param messages 需要添加的地区语言数据
 * @param options
 */
export const addI18nMessages = (
  messages: CedarI18nMessages,
  options?: {
    overwrite?: boolean
  },
) => {
  for (const key of Object.keys(messages)) {
    if (!I18N_MESSAGES[key] || options?.overwrite) {
      I18N_MESSAGES[key] = messages[key]
    }
  }
}

/**
 * 切换地区语言。仅在未提供ConfigProvider时生效。
 * @param locale
 */
export const useLocale = (locale: string) => {
  if (locale !== 'zh-CN' && !I18N_MESSAGES[locale]) {
    // eslint-disable-next-line no-console
    console.warn(`use ${locale} failed! Please add ${locale} first`)
    return
  }
  LOCALE.value = locale
}

/**
 * 获取当前的地区语言
 */
export const getLocale = () => {
  return LOCALE.value
}

// 仅内部使用
export const useI18n = (defaultSlice?: Partial<CedarLang>) => {
  const configProvider = inject(configProviderInjectionKey, undefined)
  const i18nMessage = computed<CedarLang>(() => {
    const active = configProvider?.locale ?? I18N_MESSAGES[LOCALE.value]
    return (
      active ? (defaultSlice ? { ...defaultSlice, ...active } : active) : { locale: LOCALE.value, ...defaultSlice }
    ) as CedarLang
  })
  const locale = computed(() => i18nMessage.value.locale || LOCALE.value)

  const transform = (key: string, ...args: any[]): string => {
    const keyArray = key.split('.')
    let temp: any = i18nMessage.value

    for (const keyItem of keyArray) {
      if (!temp || !temp[keyItem]) {
        return key
      }
      temp = temp[keyItem]
    }
    if (isString(temp)) {
      if (args.length > 0) {
        return temp.replace(/{(\d+)}/g, (sub, index) => args[index] ?? sub)
      }

      return temp
    }
    return temp
  }

  return {
    i18nMessage,
    locale,
    t: transform,
  }
}
