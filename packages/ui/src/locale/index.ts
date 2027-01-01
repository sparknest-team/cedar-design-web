import zhCN from './lang/zh-cn'
import { addI18nMessages, getLocale, useI18n, useLocale } from './runtime'

addI18nMessages({ 'zh-CN': zhCN })

export type * from './types'
export { addI18nMessages, getLocale, useI18n, useLocale }
export { default as cedarZhCN } from './lang/zh-cn'
export { default as cedarEnUS } from './lang/en-us'
export { default as cedarZhTW } from './lang/zh-tw'
export { default as cedarZhHK } from './lang/zh-hk'
export { default as cedarJaJP } from './lang/ja-jp'
export { default as cedarFaIR } from './lang/fa-ir'
