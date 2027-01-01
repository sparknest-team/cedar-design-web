import type { CedarLang } from '../types'

export const colorPickerDefaultLocale: Pick<CedarLang, 'colorPicker'> = {
  colorPicker: {
    trigger: '选择颜色',
    hue: '色相',
    opacity: '不透明度',
    palette: '颜色饱和度和亮度',
    saturation: '饱和度',
    brightness: '亮度',
    hex: '十六进制颜色',
    red: '红色',
    green: '绿色',
    blue: '蓝色',
    history: '最近使用颜色',
    preset: '系统预设颜色',
    empty: '暂无',
  },
}
