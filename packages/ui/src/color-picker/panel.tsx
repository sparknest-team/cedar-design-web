import { computed, defineComponent, PropType, ref } from 'vue'
import useState from '../_hooks/use-state'
import { formatInputToRgb, rgbToHsv } from '../_utils/color'
import { createNamespace, getPrefixCls } from '../_utils/global-config'
import { colorPickerDefaultLocale } from '../locale/defaults/color-picker'
import { useI18n } from '../locale/runtime'
import Select from '../select'
import ControlBar from './control-bar'
import InputHex from './input-hex'
import InputRgb from './input-rgb'
import Palette from './palette'
import { ColorPickerColor, ColorPickerHSV } from './types'

const { name } = createNamespace('panel')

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
    colorString: String,
    disabled: Boolean,
    disabledAlpha: Boolean,
    showHistory: Boolean,
    showPreset: Boolean,
    format: String as PropType<'hex' | 'rgb'>,
    historyColors: Array as PropType<string[]>,
    presetColors: Array as PropType<string[]>,
    onAlphaChange: Function as PropType<(alpha: number) => void>,
    onHsvChange: Function as PropType<(hsv: ColorPickerHSV) => void>,
    onColorChange: Function as PropType<(hsv: ColorPickerHSV, alpha: number) => void>,
  },
  setup(props) {
    const { t } = useI18n(colorPickerDefaultLocale)
    const prefixCls = getPrefixCls('color-picker')
    const hsv = computed(() => props.color.hsv)
    const [format, setFormat] = useState<'hex' | 'rgb'>(props.format || 'hex')

    const onChange = (value: any) => {
      setFormat(value)
    }

    const showCopy = ref(false)

    const onHexInputChange = (value: string) => {
      const _rgb = formatInputToRgb(value)
      if (!_rgb || props.disabled) return
      const _hsv = rgbToHsv(_rgb.r, _rgb.g, _rgb.b)
      props.onColorChange?.(_hsv, _rgb.a ?? 1)
    }

    const renderInput = () => {
      const commonProps = {
        color: props.color,
        alpha: props.alpha,
        disabled: props.disabled,
        disabledAlpha: props.disabledAlpha,
        onHsvChange: props.onHsvChange,
        onAlphaChange: props.onAlphaChange,
      }
      if (format.value === 'rgb') {
        return <InputRgb {...commonProps} />
      }
      return <InputHex {...commonProps} />
    }

    const renderColorBlock = (color: string) => {
      return (
        <button
          type="button"
          aria-label={`Select color ${color}`}
          disabled={props.disabled}
          key={color}
          class={`${prefixCls}-color-block`}
          style={{ backgroundColor: color }}
          onClick={() => onHexInputChange(color)}
        >
          <div class={`${prefixCls}-block`} style={{ backgroundColor: color }} />
        </button>
      )
    }

    const renderColorSection = (text: string, colors: string[] | undefined) => (
      <div class={`${prefixCls}-colors-section`}>
        <div class={`${prefixCls}-colors-text`}>{text}</div>
        <div class={`${prefixCls}-colors-wrapper`}>
          {colors?.length ? (
            <div class={`${prefixCls}-colors-list`}>{colors.map(renderColorBlock)}</div>
          ) : (
            <span class={`${prefixCls}-colors-empty`}>{t('colorPicker.empty')}</span>
          )}
        </div>
      </div>
    )

    const renderColorSec = () => {
      if (props.showHistory || props.showPreset) {
        return (
          <div class={`${prefixCls}-panel-colors`}>
            {props.showHistory && renderColorSection(t('colorPicker.history'), props.historyColors)}
            {props.showPreset && renderColorSection(t('colorPicker.preset'), props.presetColors)}
          </div>
        )
      }
      return null
    }

    return () => (
      <div
        aria-disabled={props.disabled || undefined}
        class={{
          [`${prefixCls}-panel`]: true,
          [`${prefixCls}-panel-disabled`]: props.disabled,
        }}
      >
        <Palette
          disabled={props.disabled}
          color={props.color}
          onChange={(s, v) => props.onHsvChange?.({ h: hsv.value.h, s, v })}
        />
        <div class={`${prefixCls}-panel-control`}>
          <div class={`${prefixCls}-control-wrapper`}>
            <div>
              <ControlBar
                type="hue"
                disabled={props.disabled}
                x={hsv.value.h}
                color={props.color}
                colorString={props.colorString}
                onChange={(h) => props.onHsvChange?.({ h, s: hsv.value.s, v: hsv.value.v })}
              />
              {!props.disabledAlpha && (
                <ControlBar
                  type="alpha"
                  disabled={props.disabled}
                  x={props.alpha}
                  color={props.color}
                  colorString={props.colorString}
                  onChange={props.onAlphaChange}
                />
              )}
            </div>
            <div class={`${prefixCls}-preview`} style={{ backgroundColor: props.colorString }} />
          </div>
          <div class={`${prefixCls}-input-wrapper`}>
            <Select
              disabled={props.disabled}
              class={`${prefixCls}-select`}
              size="xs"
              trigger-props={{ class: `${prefixCls}-select-popup` }}
              options={[
                {
                  value: 'hex',
                  label: 'Hex',
                },
                {
                  value: 'rgb',
                  label: 'RGB',
                },
              ]}
              modelValue={format.value}
              onChange={onChange}
            />
            <div class={`${prefixCls}-group-wrapper`}>{renderInput()}</div>
          </div>
        </div>
        {renderColorSec()}
      </div>
    )
  },
})
