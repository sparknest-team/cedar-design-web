import type { CedarLang } from '../types'

export const commonDefaultLocale: Pick<CedarLang, 'common'> = {
  common: {
    back: '返回',
    close: '关闭',
    placeholderSelect: '请选择',
    placeholderInput: '请输入',
    placeholderStart: '开始日期',
    placeholderEnd: '结束日期',
    clear: '清空',
    increase: '增加数值',
    decrease: '减少数值',
    showPassword: '显示密码',
    hidePassword: '隐藏密码',
    dateFormat: {
      datetime: 'YYYY-MM-DD HH:mm:ss',
    },
  },
}
