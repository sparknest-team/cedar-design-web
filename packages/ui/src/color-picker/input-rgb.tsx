import { defineComponent, PropType, toRefs } from 'vue'
import { rgbToHsv } from '../_utils/color'
import { createNamespace, getPrefixCls } from '../_utils/global-config'
import { InputGroup } from '../input'
import InputNumber from '../input-number'
import { colorPickerDefaultLocale } from '../locale/defaults/color-picker'
import { useI18n } from '../locale/runtime'
import InputAlpha from './input-alpha'
import { ColorPickerColor, ColorPickerHSV, ColorPickerRGB } from './types'

const { name } = createNamespace('input-rgb')

export default defineComponent({
  name,
  props: {
    color: {
      type: Object as PropType<ColorPickerColor>,
      required: true,
    },
    alpha: {
      type: Number,
      required: true,
    },
    disabled: Boolean,
    disabledAlpha: Boolean,
    onHsvChange: Function as PropType<(value: ColorPickerHSV) => void>,
    onAlphaChange: Function as PropType<(value: number) => void>,
  },
  setup(props) {
    const prefixCls = getPrefixCls('color-picker')
    const { t } = useI18n(colorPickerDefaultLocale)
    const { color } = toRefs(props)

    const handleChange = (value: Partial<ColorPickerRGB>) => {
      const newRGB = { ...color.value.rgb, ...value }
      const hsv = rgbToHsv(newRGB.r, newRGB.g, newRGB.b)
      props.onHsvChange?.(hsv)
    }

    return () => (
      <InputGroup class={`${prefixCls}-input-group`}>
        {(['r', 'g', 'b'] as Array<keyof ColorPickerRGB>).map((channel) => (
          <InputNumber
            aria-label={t(`colorPicker.${{ r: 'red', g: 'green', b: 'blue' }[channel]}`)}
            key={channel}
            size="xs"
            min={0}
            max={255}
            disabled={props.disabled}
            modelValue={color.value.rgb[channel]}
            mode="input"
            onChange={(val = 0) => handleChange({ [channel]: val })}
          />
        ))}
        {!props.disabledAlpha && (
          <InputAlpha disabled={props.disabled} value={props.alpha} onChange={props.onAlphaChange} />
        )}
      </InputGroup>
    )
  },
})
