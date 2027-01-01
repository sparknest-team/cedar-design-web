import { computed, defineComponent, inject, nextTick, watch, type HTMLAttributes, type SlotsType } from 'vue'
import { useFormItem } from '../_hooks/use-form-item'
import { useSize } from '../_hooks/use-size'
import useState from '../_hooks/use-state'
import { formatInputToHSVA, hsvToRgb, rgbaToHex, rgbToHex } from '../_utils/color'
import { createNamespace, getPrefixCls } from '../_utils/global-config'
import { useId } from '../_utils/vue-compat'
import { provideFormErrorDescriptionBoundary, useFormErrorDescription } from '../form/error-description'
import { useFormItemLabel } from '../form/label-context'
import { inputGroupKey } from '../input/context'
import { colorPickerDefaultLocale } from '../locale/defaults/color-picker'
import { useI18n } from '../locale/runtime'
import Trigger from '../trigger'
import Panel from './panel'
import { colorPickerProps } from './props'
import type { ColorPickerHSV, ColorPickerSlots } from './types'

const { name } = createNamespace('color-picker')

export default defineComponent({
  name,
  inheritAttrs: false,
  props: colorPickerProps,
  slots: Object as SlotsType<ColorPickerSlots>,
  emits: {
    'update:modelValue': (value: string) => true,
    /**
     * @zh 颜色值改变时触发
     * @en Triggered when the color value changes
     * @param {string} value
     */
    change: (value: string) => true,
    /**
     * @zh 颜色面板展开和收起时触发
     * @en Triggered when the color panel is expanded and collapsed
     * @param {boolean} visible
     * @param {string} value
     */
    'open-change': (visible: boolean, value: string) => true,
  },
  setup(props, { attrs, emit, slots }) {
    const { describe: describeError } = useFormErrorDescription()
    provideFormErrorDescriptionBoundary()
    const group = inject(inputGroupKey, undefined)
    const {
      mergedSize: formSize,
      mergedStatus,
      mergedDisabled: formDisabled,
    } = useFormItem({
      size: computed(() => props.size ?? group?.size.value),
      status: computed(() => props.status ?? group?.status.value),
      disabled: computed(() => props.disabled ?? group?.disabled.value),
    })
    const { mergedSize } = useSize(formSize)
    const mergedVariant = computed(() => props.variant ?? group?.variant.value ?? 'outline')
    const mergedDisabled = computed(() => Boolean(formDisabled.value || group?.disabled.value))

    const prefixCls = getPrefixCls('color-picker')
    const formLabel = useFormItemLabel()
    const actionId = `${prefixCls}-action-${useId()}`
    const autoLabelledBy = computed(() => {
      const label = formLabel?.value
      if (
        !label ||
        (label.target && label.target !== attrs.id) ||
        attrs['aria-label'] != null ||
        attrs['aria-labelledby'] != null
      )
        return undefined
      return `${label.id} ${actionId}`
    })
    const autoPanelLabel = computed(() => {
      const label = formLabel?.value
      if (
        !label ||
        label.target ||
        attrs['aria-label'] != null ||
        attrs['aria-labelledby'] != null ||
        attrs.role === 'presentation' ||
        attrs.role === 'none'
      )
        return undefined
      return label.id
    })
    const { t } = useI18n(colorPickerDefaultLocale)
    const initial = formatInputToHSVA(props.modelValue ?? props.defaultValue ?? '')
    const [alpha, setAlpha] = useState(initial.a)
    const [hsv, setHsv] = useState({ h: initial.h, s: initial.s, v: initial.v })
    const syncModel = (value: string) => {
      const next = formatInputToHSVA(value)
      setAlpha(next.a)
      setHsv({ h: next.h, s: next.s, v: next.v })
    }
    const matchesModel = (value: string) => {
      const next = formatInputToHSVA(value)
      const expected = hsvToRgb(next.h, next.s, next.v)
      const current = hsvToRgb(hsv.value.h, hsv.value.s, hsv.value.v)
      return (
        expected.r === current.r &&
        expected.g === current.g &&
        expected.b === current.b &&
        (props.disabledAlpha || Math.round(next.a * 255) === Math.round(alpha.value * 255))
      )
    }
    watch(
      () => props.modelValue,
      (value) => {
        if (value !== undefined && !matchesModel(value)) syncModel(value)
      },
    )

    const color = computed(() => {
      const rgb = hsvToRgb(hsv.value.h, hsv.value.s, hsv.value.v)
      const hex = rgbToHex(rgb.r, rgb.g, rgb.b)
      return {
        hsv: hsv.value,
        rgb,
        hex,
      }
    })

    const colorString = computed(() => {
      const { r, g, b } = color.value.rgb
      return `rgba(${r}, ${g}, ${b}, ${alpha.value.toFixed(2)})`
    })

    const formatValue = computed(() => {
      const { r, g, b } = color.value.rgb
      if (props.format === 'rgb') {
        return alpha.value < 1 && !props.disabledAlpha
          ? `rgba(${r}, ${g}, ${b}, ${alpha.value.toFixed(2)})`
          : `rgb(${r}, ${g}, ${b})`
      }
      return alpha.value < 1 && !props.disabledAlpha ? `#${rgbaToHex(r, g, b, alpha.value)}` : `#${rgbToHex(r, g, b)}`
    })

    const propose = (value: ColorPickerHSV, nextAlpha: number) => {
      if (mergedDisabled.value) return
      const previous = formatValue.value
      setHsv(value)
      setAlpha(nextAlpha)
      const proposed = formatValue.value
      if (proposed !== previous) {
        emit('update:modelValue', proposed)
        emit('change', proposed)
      }
      if (props.modelValue !== undefined) {
        nextTick(() => {
          if (props.modelValue !== undefined && !matchesModel(props.modelValue)) syncModel(props.modelValue)
        })
      }
    }
    const onHsvChange = (value: ColorPickerHSV) => propose(value, alpha.value)
    const onAlphaChange = (value: number) => propose(hsv.value, value)
    const onColorChange = (value: ColorPickerHSV, nextAlpha: number) => propose(value, nextAlpha)

    const handleOpenChange = (open: boolean) => {
      emit('open-change', open, formatValue.value)
    }

    const renderInput = () => {
      return (
        <button
          data-form-composite={formLabel ? '' : undefined}
          type="button"
          id={attrs.id as string | undefined}
          disabled={mergedDisabled.value}
          aria-label={(attrs['aria-label'] as string) || t('colorPicker.trigger')}
          aria-labelledby={(attrs['aria-labelledby'] as string | undefined) ?? autoLabelledBy.value}
          aria-describedby={describeError(attrs['aria-describedby'])}
          aria-invalid={
            mergedStatus.value === 'danger' ? true : (attrs['aria-invalid'] as HTMLAttributes['aria-invalid'])
          }
          class={{
            [prefixCls]: true,
            [`${prefixCls}-size-${mergedSize.value}`]: Boolean(mergedSize.value),
            [`${prefixCls}--variant-${mergedVariant.value}`]: Boolean(mergedVariant.value),
            [`${prefixCls}--status-${mergedStatus.value}`]: Boolean(mergedStatus.value),
            [`${prefixCls}-disabled`]: mergedDisabled.value,
          }}
        >
          {autoLabelledBy.value && (
            <span id={actionId} class={`${prefixCls}-sr-only`}>
              {t('colorPicker.trigger')}
            </span>
          )}
          <div class={`${prefixCls}-preview`} style={{ backgroundColor: formatValue.value }} />
          {props.showText && <div class={`${prefixCls}-value`}>{formatValue.value}</div>}
          <span class={`${prefixCls}__border`} aria-hidden="true" />
          <span class={`${prefixCls}__border-state`} aria-hidden="true" />
        </button>
      )
    }

    const renderPanel = () => {
      return (
        <Panel
          {...(props.hideTrigger
            ? {
                ...attrs,
                class: [attrs.class, mergedStatus.value && `${prefixCls}-panel--status-${mergedStatus.value}`],
                'aria-invalid':
                  mergedStatus.value === 'danger' ? true : (attrs['aria-invalid'] as HTMLAttributes['aria-invalid']),
                'data-form-composite': formLabel ? '' : undefined,
                role:
                  typeof attrs.role === 'string'
                    ? attrs.role
                    : describeError(attrs['aria-describedby']) ||
                        autoPanelLabel.value ||
                        attrs['aria-label'] ||
                        attrs['aria-labelledby']
                      ? 'group'
                      : undefined,
                'aria-labelledby': attrs['aria-labelledby'] ?? autoPanelLabel.value,
                'aria-describedby': describeError(attrs['aria-describedby']),
              }
            : {})}
          color={color.value}
          alpha={alpha.value}
          colorString={colorString.value}
          historyColors={props.historyColors}
          presetColors={props.presetColors}
          showHistory={props.showHistory}
          showPreset={props.showPreset}
          disabled={mergedDisabled.value}
          disabledAlpha={props.disabledAlpha}
          format={props.format}
          onHsvChange={onHsvChange}
          onAlphaChange={onAlphaChange}
          onColorChange={onColorChange}
        />
      )
    }

    return () => {
      const triggerAttrs = { ...attrs }
      if (!slots.default && !props.hideTrigger) delete triggerAttrs.id
      return props.hideTrigger ? (
        renderPanel()
      ) : (
        <Trigger
          v-slots={{ content: renderPanel }}
          trigger="click"
          placement="bottom-start"
          animationName="slide-dynamic-origin"
          popupOffset={4}
          openedClass={slots.default ? undefined : `${prefixCls}--open`}
          disabled={mergedDisabled.value}
          onUpdate:open={handleOpenChange}
          {...props.triggerProps}
          {...triggerAttrs}
        >
          {slots.default ? slots.default({ describedBy: describeError(attrs['aria-describedby']) }) : renderInput()}
        </Trigger>
      )
    }
  },
})
