<template>
  <RangePickerPanel :order-error="orderError" v-bind="{ ...$attrs, ...rangePanelProps }">
    <template v-if="$slots['summary-shortcuts']" #summary-shortcuts><slot name="summary-shortcuts" /></template>
  </RangePickerPanel>
</template>

<script lang="ts">
import {
  computed,
  defineComponent,
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  provide,
  reactive,
  ref,
  toRefs,
  watch,
} from 'vue'
import type { Dayjs } from 'dayjs'
import { useRangeFieldIndex } from '../../_components/picker-field/range-field-context'
import useMergeState from '../../_hooks/use-merge-state'
import useState from '../../_hooks/use-state'
import { dayjs, getDateValue, getNow, getSortedDayjsArray, isValueChange } from '../../_utils/date'
import { createNamespace, getPrefixCls } from '../../_utils/global-config'
import { isArray, isBoolean } from '../../_utils/is'
import { omit } from '../../_utils/omit'
import pick from '../../_utils/pick'
import { EmitType } from '../../_utils/types'
import { getFormattedValue, isValidInputValue } from '../../time/picker/utils'
import { normalizeDateRange } from '../normalize-date-range'
import RangePickerPanel from './DateRangePickerPanel.vue'
import { clearRangePreviewKey, rangePreviewKey } from './hooks/range-preview'
import useFormat from './hooks/use-format'
import useIsDisabledDate from './hooks/use-is-disabled-date'
import useProvideDatePickerTransform from './hooks/use-provide-datepicker-transform'
import useRangeHeaderValue from './hooks/use-range-header-value'
import useRangePickerState from './hooks/use-range-picker-state'
import useRangeTimePickerValue from './hooks/use-range-time-picker-value'
import { getReturnRangeValue } from './hooks/use-value-format'
import { dateRangePickerProps } from './props'
import { CalendarValue, DateShortcut, Mode } from './types'
import { isCompleteRangeValue, isValidRangeValue, mergeValueWithTime } from './utils'

export default defineComponent({
  name: createNamespace('date-range-picker').name,
  components: {
    RangePickerPanel,
  },
  inheritAttrs: false,
  props: {
    ...dateRangePickerProps,
    orderError: String,
    showTimeNowButton: {
      type: Boolean,
      default: true,
    },
  },
  emits: {
    'grouped-select': (_value: (CalendarValue | undefined)[], _part: 'date' | 'time' | 'endpoint') => true,
    /**
     * @zh 组件值发生改变
     * @en The component value changes
     * @param {(Date | string | number | undefined)[] | undefined} value
     * @param {(Date | undefined)[] | undefined} date
     * @param {(string | undefined)[] | undefined} dateString
     */
    change: (
      value: (CalendarValue | undefined)[] | undefined,
      date: (Date | undefined)[] | undefined,
      dateString: (string | undefined)[] | undefined,
    ) => {
      return true
    },
    'update:modelValue': (value: (CalendarValue | undefined)[] | undefined) => {
      return true
    },
    /**
     * @zh 选中日期发生改变但组件值未改变
     * @en The selected date has changed but the component value has not changed
     * @param {(Date | string | number | undefined)[]} value
     * @param {(Date | undefined)[]} date
     * @param {(string | undefined)[]} dateString
     */
    select: (value: (CalendarValue | undefined)[], date: (Date | undefined)[], dateString: (string | undefined)[]) => {
      return true
    },
    /**
     * @zh 打开或关闭弹出框
     * @en Open or close the pop-up box
     * @param {boolean} visible
     */
    'open-change': (visible: boolean) => {
      return true
    },
    'update:open': (visible: boolean) => {
      return true
    },
    /**
     * @zh 点击确认按钮
     * @en Click the confirm button
     * @param {Date | string | number[]} value
     * @param {Date[]} date
     * @param {string[]} dateString
     */
    ok: (
      value: (CalendarValue | undefined)[] | undefined,
      date: (Date | undefined)[] | undefined,
      dateString: (string | undefined)[] | undefined,
    ) => {
      return true
    },
    /**
     * @zh 点击清除按钮
     * @en Click the clear button
     */
    clear: () => {
      return true
    },
    /**
     * @zh 点击快捷选项
     * @en Click on the shortcut option
     * @param {DateShortcut} shortcut
     */
    'select-shortcut': (shortcut: DateShortcut) => {
      return true
    },
    /**
     * @zh 面板日期改变
     * @en Panel date change
     * @param {Date | string | number[]} value
     * @param {Date[]} date
     * @param {string[]} dateString
     */
    'picker-value-change': (value: CalendarValue[], date: Date[], dateString: string[]) => {
      return true
    },
    'update:pickerValue': (value: CalendarValue[]) => {
      return true
    },
  },
  setup(props, { emit, slots }) {
    const {
      mode,
      showTime,
      format,
      modelValue,
      defaultValue,
      open,
      defaultOpen,
      placeholder,
      timePickerProps,
      disabled,
      disabledDate,
      disabledTime,
      pickerValue,
      defaultPickerValue,
      valueFormat,
      size,
      dayStartOfWeek,
      exchangeTime,
      previewShortcut,
      showConfirmBtn,
    } = toRefs(props)

    const mergedSize = size
    const formDisabled = computed(() => false)

    const datePickerT = useProvideDatePickerTransform()

    const prefixCls = getPrefixCls('picker')

    const computedPlaceholder = computed(
      () =>
        placeholder?.value ||
        ({
          date: datePickerT('datePicker.rangePlaceholder.date'),
          month: datePickerT('datePicker.rangePlaceholder.month'),
          year: datePickerT('datePicker.rangePlaceholder.year'),
          week: datePickerT('datePicker.rangePlaceholder.week'),
          quarter: datePickerT('datePicker.rangePlaceholder.quarter'),
        }[mode.value] as unknown as string[]) ||
        (datePickerT('datePicker.rangePlaceholder.date') as unknown as string[]),
    )

    const {
      format: computedFormat,
      valueFormat: returnValueFormat,
      parseValueFormat,
    } = useFormat(
      reactive({
        mode,
        format,
        showTime,
        valueFormat,
      }),
    )

    const disabledArray = computed(() => {
      const disabled0 =
        disabled.value === true || formDisabled.value || (isArray(disabled.value) && disabled.value[0] === true)
      const disabled1 =
        disabled.value === true || formDisabled.value || (isArray(disabled.value) && disabled.value[1] === true)
      return [disabled0, disabled1]
    })

    const triggerDisabled = computed(() => disabledArray.value[0] && disabledArray.value[1])

    function getFocusedIndex(cur = 0) {
      return disabledArray.value[cur] ? cur ^ 1 : cur
    }
    const focusedIndex = useRangeFieldIndex(() => disabledArray.value)
    const nextFocusedIndex = computed(() => {
      const cur = focusedIndex.value
      const next = cur ^ 1
      return disabledArray.value[next] ? cur : next
    })
    const isNextDisabled = computed(() => disabledArray.value[focusedIndex.value ^ 1])
    // 选中值
    const { value: selectedValue, setValue: setSelectedValue } = useRangePickerState(
      reactive({
        modelValue,
        defaultValue,
        format: parseValueFormat,
      }),
    )
    // 操作值
    const [processValue, setProcessValue] = useState<Array<Dayjs | undefined> | undefined>()
    // 预览值
    const [previewValue, setRawPreviewValue] = useState<Array<Dayjs | undefined> | undefined>()
    provide(
      rangePreviewKey,
      computed(() => previewValue.value !== undefined),
    )
    function clearPendingRangePreview() {
      const draft = props.rangeGrouping === 'part' ? selectedValue.value : processValue.value
      if (draft && !isCompleteRangeValue(draft)) setPreviewValue(undefined)
    }
    provide(clearRangePreviewKey, clearPendingRangePreview)
    function setPreviewValue(value: Array<Dayjs | undefined> | undefined) {
      const request = ++shortcutPreviewGeneration
      cancelShortcutClear()
      setRawPreviewValue(value)
      return request
    }
    // 待确认的选中值
    const forSelectedValue = computed(() => processValue.value ?? selectedValue.value)
    // 面板显示的值
    const panelValue = computed(() => previewValue.value ?? processValue.value ?? selectedValue.value)

    // input 操作的值
    const [inputValue, setInputValue] = useState<Array<string | undefined> | undefined>()

    const startHeaderMode = ref<'year' | 'month' | undefined>()

    const endHeaderMode = ref<'year' | 'month' | undefined>()

    const [panelVisible, setLocalPanelVisible] = useMergeState(defaultOpen.value, reactive({ value: open }))
    const setPanelVisible = (newVisible: boolean) => {
      if (panelVisible.value !== newVisible) {
        setLocalPanelVisible(newVisible)
        emit('open-change', newVisible)
        emit('update:open', newVisible)
      }
    }

    // headerValue is used to generate the content displayed on the panel
    const {
      startHeaderValue,
      endHeaderValue,
      startHeaderOperations,
      endHeaderOperations,
      resetHeaderValue,
      setHeaderValue,
    } = useRangeHeaderValue(
      reactive({
        mode,
        startHeaderMode,
        endHeaderMode,
        value: pickerValue,
        defaultValue: defaultPickerValue,
        selectedValue: panelValue,
        format: parseValueFormat,
        onChange: (newVal: Dayjs[]) => {
          clearPendingRangePreview()
          const returnValue = getReturnRangeValue(newVal, returnValueFormat.value)
          const formattedValue = getFormattedValue(newVal, parseValueFormat.value) as string[]
          const dateValue = getDateValue(newVal)
          emit('picker-value-change', returnValue, dateValue, formattedValue)
          emit('update:pickerValue', returnValue)
        },
      }),
    )

    function onStartPanelHeaderLabelClick(type: 'year' | 'month') {
      startHeaderMode.value = type
    }

    function onEndPanelHeaderLabelClick(type: 'year' | 'month') {
      endHeaderMode.value = type
    }

    function onStartPanelHeaderSelect(date: Dayjs) {
      setHeaderValue([date, endHeaderValue.value])
      startHeaderMode.value = undefined
    }

    function onEndPanelHeaderSelect(date: Dayjs) {
      setHeaderValue([startHeaderValue.value, date])
      endHeaderMode.value = undefined
    }

    const [timePickerValue, setTimePickerValue, resetTimePickerValue] = useRangeTimePickerValue(
      reactive({
        timePickerProps,
        selectedValue: panelValue,
      }),
    )

    const isDateTime = computed(() => mode.value === 'date' && showTime.value)
    const hasTime = computed(() => isDateTime.value || timePickerProps.value)

    const isDisabledDate = useIsDisabledDate(
      reactive({
        mode,
        isRange: true,
        showTime,
        disabledDate,
        disabledTime,
      }),
    )

    // needConfirm logic
    const needConfirm = computed(() => !props.disableConfirm && (isDateTime.value || showConfirmBtn.value))
    const confirmBtnDisabled = computed(
      () =>
        needConfirm.value &&
        (!isCompleteRangeValue(forSelectedValue.value) ||
          isDisabledDate(forSelectedValue.value[0], 'start') ||
          isDisabledDate(forSelectedValue.value[1], 'end')),
    )

    watch(panelVisible, (newVisible) => {
      startHeaderMode.value = undefined
      endHeaderMode.value = undefined

      setProcessValue(undefined)
      setPreviewValue(undefined)
      // open
      if (newVisible) {
        resetHeaderValue()
        resetTimePickerValue()
        focusedIndex.value = getFocusedIndex(focusedIndex.value)
      }
      // close
      if (!newVisible) {
        setInputValue(undefined)
      }
    })

    watch(focusedIndex, () => {
      if (props.disabledInput) {
        setInputValue(undefined)
      }
    })

    function emitChange(value: Array<Dayjs | undefined> | undefined, emitOk?: boolean) {
      const returnValue = value ? getReturnRangeValue(value, returnValueFormat.value) : undefined
      const formattedValue = getFormattedValue(value, parseValueFormat.value)
      const dateValue = getDateValue(value)
      if (isValueChange(value, selectedValue.value)) {
        emit('update:modelValue', returnValue)
        emit('change', returnValue, dateValue, formattedValue)
      }
      if (emitOk) {
        emit('ok', returnValue, dateValue, formattedValue)
      }
    }

    function getSortedDayjsArrayByExchangeTimeOrNot(newValue: Dayjs[]) {
      const normalized = normalizeDateRange(
        newValue.map((value) => value.toDate()),
        {
          type: mode.value,
          valueFormat: 'Date',
          showTime: Boolean(hasTime.value),
          exchangeTime: exchangeTime.value,
        },
      ) as Date[]
      return normalized.map((value) => dayjs(value))
    }

    function confirm(value: Array<Dayjs | undefined> | undefined, showPanel?: boolean, emitOk?: boolean) {
      if (triggerDisabled.value || props.readonly) return

      let newValue = value ? [...value] : undefined

      if (isCompleteRangeValue(newValue)) {
        newValue = getSortedDayjsArrayByExchangeTimeOrNot(newValue)
      }

      if (isDisabledDate(newValue?.[0], 'start') || isDisabledDate(newValue?.[1], 'end')) return
      emitChange(newValue, emitOk)
      setSelectedValue(newValue || [])
      setProcessValue(undefined)
      setPreviewValue(undefined)
      setInputValue(undefined)
      startHeaderMode.value = undefined
      endHeaderMode.value = undefined

      if (isBoolean(showPanel)) {
        setPanelVisible(showPanel)
      }
    }

    function emitSelectEvent(value: Array<Dayjs | undefined>) {
      const returnValue = getReturnRangeValue(value, returnValueFormat.value)
      const formattedValue = getFormattedValue(value, parseValueFormat.value) ?? []
      const dateValue = getDateValue(value)
      emit('select', returnValue, dateValue, formattedValue)
    }

    function select(
      value: Array<Dayjs | undefined>,
      options?: {
        emitSelect?: boolean
        updateHeader?: boolean
      },
    ) {
      const { emitSelect = false, updateHeader = false } = options || {}

      let newValue = [...value]
      if (isCompleteRangeValue(newValue)) {
        newValue = getSortedDayjsArrayByExchangeTimeOrNot(newValue)
      }

      setProcessValue(newValue)
      setPreviewValue(undefined)
      setInputValue(undefined)
      startHeaderMode.value = undefined
      endHeaderMode.value = undefined

      if (emitSelect) {
        emitSelectEvent(newValue)
      }

      if (updateHeader) {
        resetHeaderValue()
      }
    }

    function preview(
      value: Array<Dayjs | undefined>,
      options?: {
        emitSelect?: boolean
        updateHeader?: boolean
      },
    ) {
      const { updateHeader = false } = options || {}
      setPreviewValue(value)
      setInputValue(undefined)

      if (updateHeader) {
        resetHeaderValue()
      }
    }

    function getMergedOpValue(date: Dayjs, time?: Dayjs) {
      if (!hasTime.value) return date
      return mergeValueWithTime(getNow(), date, time)
    }

    function onPanelVisibleChange(visible: boolean) {
      setPanelVisible(visible)
    }

    function onPanelCellMouseEnter(date: Dayjs) {
      if (triggerDisabled.value || props.readonly || props.rangeGrouping === 'endpoint') return
      if (props.rangeGrouping === 'part') {
        if (focusedIndex.value === 1 && selectedValue.value[0] && !selectedValue.value[1]) {
          setPreviewValue([selectedValue.value[0], date])
        }
        return
      }
      if (
        processValue.value &&
        panelValue.value[nextFocusedIndex.value] &&
        (!needConfirm.value || !isCompleteRangeValue(processValue.value))
      ) {
        const newValue = [...panelValue.value]
        const mergedOpValue = getMergedOpValue(date, timePickerValue.value[focusedIndex.value])
        newValue[focusedIndex.value] = mergedOpValue

        preview(newValue)
      }
    }

    function getValueToModify(isTime = false) {
      if (isNextDisabled.value) return [...selectedValue.value]
      if (processValue.value) {
        return isTime || !isCompleteRangeValue(processValue.value) ? [...processValue.value] : []
      }
      return isTime ? [...selectedValue.value] : []
    }

    let pendingEndClock: Dayjs | undefined
    function selectGrouped(date: Dayjs, index: number, timeEdit: boolean) {
      if (triggerDisabled.value || props.readonly || disabledArray.value[index]) return
      setPreviewValue(undefined)
      const next = [...selectedValue.value]
      const shared = props.rangeGrouping === 'part'
      const restart = shared && !timeEdit && index === 0 && !disabledArray.value[1]
      if (restart) {
        pendingEndClock = next[1]
        next[1] = undefined
      }
      const previous = next[index]
      const clock = previous ?? (index === 1 ? pendingEndClock : undefined) ?? timePickerValue.value[index]
      next[index] = timeEdit
        ? getMergedOpValue(previous ?? startHeaderValue.value, date)
        : getMergedOpValue(date, clock)
      const reversedTime =
        shared &&
        timeEdit &&
        !disabledArray.value.some(Boolean) &&
        exchangeTime.value !== false &&
        next[0] &&
        next[1] &&
        next[0].isAfter(next[1])
      focusedIndex.value = reversedTime ? index ^ 1 : index
      emit('grouped-select', getReturnRangeValue(next, returnValueFormat.value), timeEdit ? 'time' : 'date')
      if (restart) focusedIndex.value = 1
      else if (shared && !timeEdit && !disabledArray.value[0]) focusedIndex.value = 0
    }

    function onEndpointDateSelect(date: Dayjs, index: 0 | 1) {
      if (triggerDisabled.value || props.readonly || disabledArray.value[index]) return
      setPreviewValue(undefined)
      if (props.rangeGrouping) {
        const base = processValue.value ?? selectedValue.value
        const next: (Dayjs | undefined)[] = [base?.[0], base?.[1]]
        const previous = next[index]
        const clock = previous ?? timePickerValue.value[index]
        next[index] = getMergedOpValue(date, clock)
        focusedIndex.value = index
        emit('grouped-select', getReturnRangeValue(next, returnValueFormat.value), 'endpoint')
        return
      }
      const base = processValue.value ?? selectedValue.value
      const newValue: (Dayjs | undefined)[] = [base?.[0], base?.[1]]
      newValue[index] = getMergedOpValue(date, newValue[index] ?? timePickerValue.value[index])
      focusedIndex.value = index
      emitSelectEvent(newValue)
      if (!needConfirm.value && isCompleteRangeValue(newValue)) {
        confirm(newValue, false)
      } else {
        select(newValue)
      }
    }

    function onPanelCellClick(date: Dayjs) {
      if (props.rangeGrouping) return selectGrouped(date, focusedIndex.value, false)
      if (triggerDisabled.value || props.readonly) return
      const newValue = getValueToModify()
      const mergedOpValue = getMergedOpValue(date, timePickerValue.value[focusedIndex.value])
      newValue[focusedIndex.value] = mergedOpValue

      emitSelectEvent(newValue)
      if (!needConfirm.value && isCompleteRangeValue(newValue)) {
        confirm(newValue, false)
      } else {
        select(newValue)
        if (!isCompleteRangeValue(newValue)) {
          focusedIndex.value = nextFocusedIndex.value
        } else {
          focusedIndex.value = 0
        }
      }
    }

    function onTimePickerSelect(time: Dayjs, type: 'start' | 'end') {
      const updateIndex = type === 'start' ? 0 : 1
      if (props.rangeGrouping) return selectGrouped(time, updateIndex, true)
      const mergedOpValue = getMergedOpValue(timePickerValue.value[updateIndex], time)
      const newTimeValue = [...timePickerValue.value]
      newTimeValue[updateIndex] = mergedOpValue
      setTimePickerValue(newTimeValue)

      const newValue = getValueToModify(true)
      if (newValue[updateIndex]) {
        newValue[updateIndex] = mergedOpValue
        emitSelectEvent(newValue)
        if (!needConfirm.value && isCompleteRangeValue(newValue)) {
          confirm(newValue, false)
        } else {
          select(newValue)
        }
      }
    }

    let clearShortcutPreviewTimer: ReturnType<typeof setTimeout> | undefined
    let shortcutTimerGeneration = 0
    let shortcutPreviewGeneration = 0
    let shortcutMounted = false
    let shortcutActive = true
    let shortcutDisposed = false
    const canPreviewShortcut = () =>
      shortcutMounted &&
      shortcutActive &&
      !shortcutDisposed &&
      panelVisible.value &&
      previewShortcut.value &&
      !triggerDisabled.value &&
      !props.readonly
    const isCurrentShortcut = (request: number) => canPreviewShortcut() && request === shortcutPreviewGeneration
    const cancelShortcutClear = () => {
      shortcutTimerGeneration++
      if (clearShortcutPreviewTimer !== undefined) clearTimeout(clearShortcutPreviewTimer)
      clearShortcutPreviewTimer = undefined
    }
    const resetShortcutPreview = () => {
      setPreviewValue(undefined)
    }
    onMounted(() => {
      shortcutMounted = true
    })
    onActivated(() => {
      shortcutActive = true
    })
    onDeactivated(() => {
      shortcutActive = false
      resetShortcutPreview()
    })
    onBeforeUnmount(() => {
      shortcutDisposed = true
      resetShortcutPreview()
    })
    watch([panelVisible, disabled, () => props.readonly, previewShortcut, modelValue], resetShortcutPreview, {
      flush: 'sync',
      deep: true,
    })

    function onPanelShortcutMouseEnter(value: Array<Dayjs | undefined>) {
      if (!canPreviewShortcut()) return
      const request = setPreviewValue(value)
      if (!isCurrentShortcut(request)) return
      setInputValue(undefined)
      if (isCurrentShortcut(request)) resetHeaderValue(() => isCurrentShortcut(request))
    }

    function onPanelShortcutMouseLeave() {
      if (!canPreviewShortcut()) return
      cancelShortcutClear()
      const timerRequest = shortcutTimerGeneration
      const previewRequest = shortcutPreviewGeneration
      let pending = true
      clearShortcutPreviewTimer = setTimeout(() => {
        if (!pending || timerRequest !== shortcutTimerGeneration || !isCurrentShortcut(previewRequest)) return
        pending = false
        clearShortcutPreviewTimer = undefined
        const request = setPreviewValue(undefined)
        if (!isCurrentShortcut(request)) return
        setInputValue(undefined)
        if (isCurrentShortcut(request)) resetHeaderValue(() => isCurrentShortcut(request))
      }, 100)
    }

    function onPanelShortcutClick(value: Array<Dayjs | undefined>, shortcut: DateShortcut) {
      emit('select-shortcut', shortcut)
      confirm(value, false)
    }

    function onPanelConfirm() {
      confirm(panelValue.value, false, true)
    }

    const computedTimePickerProps = computed(() => ({
      format: computedFormat.value,
      ...omit(timePickerProps?.value || {}, ['defaultValue']),
      visible: panelVisible.value,
    }))

    const headerIcons = computed(() => ({
      prev: slots['icon-prev'],
      prevDouble: slots['icon-prev-double'],
      next: slots['icon-next'],
      nextDouble: slots['icon-next-double'],
    }))

    const startHeaderProps = reactive({
      headerValue: startHeaderValue,
      headerOperations: startHeaderOperations,
      headerIcons,
    })

    const endHeaderProps = reactive({
      headerValue: endHeaderValue,
      headerOperations: endHeaderOperations,
      headerIcons,
    })

    const rangePanelProps = computed(() => ({
      ...pick(props, [
        'mode',
        'showTime',
        'shortcuts',
        'shortcutsPosition',
        'dayStartOfWeek',
        'disabledDate',
        'disabledTime',

        'abbreviation',
      ]),
      prefixCls,
      showTimeNowButton: props.showTimeNowButton,
      rangeGrouping: props.rangeGrouping,
      quickTimeDisabled: props.quickTimeDisabled,
      activeIndex: focusedIndex.value,
      onActivate: (index: number) => {
        focusedIndex.value = index
      },
      format: parseValueFormat.value,
      displayFormat: computedFormat.value,
      value: panelValue.value,
      showConfirmBtn: needConfirm.value,
      confirmBtnDisabled: confirmBtnDisabled.value,
      timePickerValue: timePickerValue.value,
      timePickerProps: computedTimePickerProps.value,
      extra: slots.extra,
      dateRender: slots.cell,
      startHeaderProps,
      endHeaderProps,
      disabled: disabledArray.value,
      readonly: Boolean(props.readonly),
      visible: panelVisible.value,
      onCellClick: onPanelCellClick,
      onEndpointDateSelect,
      onCellMouseEnter: onPanelCellMouseEnter,
      onRangeMouseLeave: clearPendingRangePreview,
      onShortcutClick: onPanelShortcutClick,
      onShortcutMouseEnter: previewShortcut.value ? onPanelShortcutMouseEnter : undefined,
      onShortcutMouseLeave: previewShortcut.value ? onPanelShortcutMouseLeave : undefined,
      onConfirm: onPanelConfirm,
      onTimePickerSelect,
      startHeaderMode: startHeaderMode.value,
      endHeaderMode: endHeaderMode.value,
      onStartHeaderLabelClick: onStartPanelHeaderLabelClick,
      onEndHeaderLabelClick: onEndPanelHeaderLabelClick,
      onStartHeaderSelect: onStartPanelHeaderSelect,
      onEndHeaderSelect: onEndPanelHeaderSelect,
    }))

    return {
      prefixCls,
      computedFormat,
      computedPlaceholder,
      panelVisible,
      panelValue,
      inputValue,
      focusedIndex,
      triggerDisabled,
      mergedSize,
      onPanelVisibleChange,
      rangePanelProps,
    }
  },
})
</script>
