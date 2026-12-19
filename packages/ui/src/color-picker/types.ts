import type { VNodeChild } from 'vue'

export interface ColorPickerTriggerSlotProps {
  describedBy?: string
}

export interface ColorPickerSlots {
  default?: (props: ColorPickerTriggerSlotProps) => VNodeChild
}

export interface ColorPickerRGB {
  r: number
  g: number
  b: number
}

export interface ColorPickerHSV {
  h: number
  s: number
  v: number
}

export interface ColorPickerColor {
  hsv: ColorPickerHSV
  rgb: ColorPickerRGB
  hex: string
}
