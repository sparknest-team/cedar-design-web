import type { ExtractPropTypes, PropType } from 'vue'
import { fieldPresentationProps } from '../_components/field-presentation/props'
import type { ComponentSize, SemanticStatus } from '../_utils/constant'
import { componentSizes, semanticStatuses } from '../_utils/constant'
import { emptyValueProp } from '../_utils/empty-value'
import { formControlVariants, type FormControlVariant } from '../_utils/form-control'
import type { ColorPickerProps } from '../color-picker'

export const colorProps = {
  ...fieldPresentationProps,
  emptyValue: emptyValueProp<string>(),
  readonly: { type: Boolean, default: undefined },
  /**
   * @zh 绑定值
   * @en Value
   */
  modelValue: String,
  /**
   * @zh 默认值
   * @en Default value
   */
  defaultValue: String,
  /**
   * @zh 颜色值的格式
   * @en Color value format
   */
  format: {
    type: String as PropType<'hex' | 'rgb'>,
  },
  /**
   * @zh 尺寸
   * @en ComponentSize
   */
  size: {
    type: String as PropType<ComponentSize>,
    validator: (value: ComponentSize) => componentSizes.includes(value),
  },
  variant: {
    type: String as PropType<FormControlVariant>,
    validator: (value: FormControlVariant) => formControlVariants.includes(value),
  },
  status: {
    type: String as PropType<SemanticStatus>,
    validator: (value: SemanticStatus) => semanticStatuses.includes(value),
  },
  error: {
    type: Boolean,
    default: undefined,
  },
  /**
   * @zh 显示颜色值
   * @en Show color value
   */
  showText: {
    type: Boolean,
    default: false,
  },
  /**
   * @zh 显示历史颜色
   * @en Show history colors
   */
  showHistory: Boolean,
  /**
   * @zh 显示预设颜色
   * @en Show preset colors
   */
  showPreset: Boolean,
  /**
   * @zh 禁用
   * @en Disabled
   */
  disabled: { type: Boolean, default: undefined },
  /**
   * @zh 禁用透明通道
   * @en Disable alpha
   */
  disabledAlpha: Boolean,
  /**
   * @zh 历史颜色
   * @en History colors
   */
  historyColors: {
    type: Array as PropType<string[]>,
  },
  /**
   * @zh 预设颜色
   * @en Preset colors
   */
  presetColors: {
    type: Array as PropType<string[]>,
  },
  /**
   * @zh 透传给 ColorPicker 的其余属性
   * @en Extra props passed to ColorPicker
   */
  colorPickerProps: {
    type: Object as PropType<Partial<ColorPickerProps>>,
    default: () => ({}),
  },
}

export type ColorProps = import('../_utils/public-props').CompatiblePublicProps<typeof colorProps>
