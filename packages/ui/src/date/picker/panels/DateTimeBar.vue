<template>
  <div class="c-picker-datetime-bar">
    <div class="c-picker-datetime-field c-picker-datetime-field--date">
      <input
        ref="dateInputRef"
        type="text"
        class="c-picker-datetime-input c-picker-datetime-input--date"
        :value="dateInputText"
        :placeholder="resolvedDatePlaceholder"
        :aria-label="resolvedDatePlaceholder"
        :disabled="disabled"
        autocomplete="off"
        @mousedown.stop
        @focus="onDateFocus"
        @input="onDateInput"
        @blur="onDateBlur"
        @keydown.enter.prevent="onDateEnter"
        @keydown.esc="resetDateInput"
      />
    </div>
    <div
      ref="timeFieldRef"
      :class="['c-picker-datetime-field', 'c-picker-datetime-field--time', { 'is-open': timeOpen }]"
      @keydown="onTimeFieldKeydown"
    >
      <input
        ref="timeInputRef"
        type="text"
        :class="['c-picker-datetime-input', 'c-picker-datetime-input--time', { 'is-open': timeOpen }]"
        :value="timeInputText"
        :placeholder="resolvedTimePlaceholder"
        :aria-label="resolvedTimePlaceholder"
        :aria-expanded="timeOpen"
        aria-haspopup="dialog"
        :disabled="disabled"
        autocomplete="off"
        @mousedown.stop
        @click="openTimePopover"
        @focus="onTimeFocus"
        @input="onTimeInput"
        @blur="onTimeBlur"
        @keydown.enter.prevent="onTimeEnter"
        @keydown.down.prevent="openTimePopover"
      />
      <div
        v-if="timeOpen && !disabled"
        class="c-picker-datetime-popover"
        role="dialog"
        :aria-label="t('datePicker.selectTime')"
      >
        <TimePanel
          :visible="true"
          v-bind="{ ...timePickerProps, ...disabledTimeProps } as any"
          hide-footer
          :value="value ? (timePickerValue ?? value) : timePickerValue"
          :disabled="disabled"
          @select="onTimePanelSelect"
        />
        <div class="c-timepicker-footer-btn-wrapper">
          <Button
            v-if="showNowButton !== false"
            variant="outline"
            size="xs"
            :disabled="disabled || nowDisabled"
            @click="onSelectNowTime"
          >
            {{ t('datePicker.now') }}
          </Button>
          <Button status="primary" size="xs" :disabled="disabled" @click="confirmTimePopover">
            {{ t('datePicker.confirmButtonText') }}
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, onBeforeUnmount, PropType, ref, watch } from 'vue'
import type { Dayjs } from 'dayjs'
import { dayjs, getDateValue, getNow } from '../../../_utils/date'
import { createNamespace } from '../../../_utils/global-config'
import Button from '../../../button/base'
import { datePickerDefaultLocale } from '../../../locale/defaults/date-picker'
import { useI18n } from '../../../locale/runtime'
import TimePanel from '../../../time/picker/Panel.vue'
import type { TimePickerProps } from '../../../time/picker/types'
import { resolveTimeFormat } from '../../../time/time-format'
import type { DisabledDate, DisabledTime } from '../types'

export default defineComponent({
  name: createNamespace('date-picker-datetime-bar').name,
  components: { TimePanel, Button },
  props: {
    value: {
      type: Object as PropType<Dayjs>,
    },
    headerValue: {
      type: Object as PropType<Dayjs>,
      required: true,
    },
    timePickerValue: {
      type: Object as PropType<Dayjs>,
    },
    timePickerProps: {
      type: Object as PropType<Partial<TimePickerProps>>,
    },
    disabledDate: {
      type: Function as PropType<DisabledDate>,
    },
    disabledTime: {
      type: Function as PropType<DisabledTime>,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    showNowButton: {
      type: Boolean,
      default: true,
    },
    datePlaceholder: String,
    timePlaceholder: String,
  },
  emits: ['date-select', 'time-select'],
  setup(props, { emit }) {
    const { t } = useI18n(datePickerDefaultLocale)
    const dateInputRef = ref<HTMLInputElement>()
    const timeFieldRef = ref<HTMLElement>()
    const timeInputRef = ref<HTMLInputElement>()
    const timeOpen = ref(false)
    const dateFocused = ref(false)
    const timeFocused = ref(false)
    let suppressTimeFocusOpen = false

    const dateDraft = ref<string | null>(null)
    const timeDraft = ref<string | null>(null)

    const dateFormat = 'YYYY-MM-DD'
    const resolvedTimeConfig = computed(() => {
      const rawFormat = props.timePickerProps?.format
      const stripped = rawFormat?.replace(/\[[^\]]*\]/g, '') ?? ''
      const pureTimeFormat = /[YMDQWw]/.test(stripped) ? undefined : rawFormat
      return resolveTimeFormat({
        format: pureTimeFormat,
        defaultFormat: rawFormat && !stripped.includes('s') ? 'HH:mm' : 'HH:mm:ss',
        use12Hours: props.timePickerProps?.use12Hours,
      })
    })
    const resolvedTimeFormat = computed(() => resolvedTimeConfig.value.format)

    const resolvedDatePlaceholder = computed(() => props.datePlaceholder || t('datePicker.placeholder.date'))
    const resolvedTimePlaceholder = computed(() => props.timePlaceholder || t('datePicker.placeholder.time'))

    const formattedDate = computed(() => (props.value ? props.value.format(dateFormat) : ''))
    const formattedTime = computed(() => (props.value ? props.value.format(resolvedTimeFormat.value) : ''))

    const dateInputText = computed(() => (dateDraft.value !== null ? dateDraft.value : formattedDate.value))
    const timeInputText = computed(() => (timeDraft.value !== null ? timeDraft.value : formattedTime.value))

    const referenceDate = computed(() => props.value || props.headerValue || getNow())
    const disabledTimeProps = computed(() => props.disabledTime?.(getDateValue(referenceDate.value)) || {})

    const nowDisabled = computed(() => {
      if (props.disabled) return true
      const now = getNow()
      const candidate = (props.value || now).hour(now.hour()).minute(now.minute()).second(now.second()).millisecond(0)
      const rules = props.disabledTime?.(getDateValue(candidate))
      const disabledMinutes = rules?.disabledMinutes as ((h?: number) => number[]) | undefined
      const disabledSeconds = rules?.disabledSeconds as ((h?: number, m?: number) => number[]) | undefined
      return Boolean(
        rules?.disabledHours?.()?.includes(now.hour()) ||
        disabledMinutes?.(now.hour())?.includes(now.minute()) ||
        disabledSeconds?.(now.hour(), now.minute())?.includes(now.second()),
      )
    })

    function isElementActive(el: HTMLElement) {
      const root = el.getRootNode?.() as Document | ShadowRoot | undefined
      return (root?.activeElement ?? el.ownerDocument.activeElement) === el
    }

    function handleOutsidePointerDown(event: MouseEvent) {
      const path = typeof event.composedPath === 'function' ? event.composedPath() : undefined
      const target = event.target as Node | null
      const dateEl = dateInputRef.value
      if (dateEl) {
        const insideDate = path ? path.includes(dateEl) : Boolean(target && dateEl.contains(target))
        if (!insideDate && (dateFocused.value || isElementActive(dateEl))) {
          dateEl.blur()
        }
      }
      const timeFieldEl = timeFieldRef.value
      const timeInputEl = timeInputRef.value
      if (timeFieldEl) {
        const insideTime = path ? path.includes(timeFieldEl) : Boolean(target && timeFieldEl.contains(target))
        if (!insideTime) {
          if (timeOpen.value) {
            timeOpen.value = false
          }
          if (timeInputEl && (timeFocused.value || isElementActive(timeInputEl))) {
            timeInputEl.blur()
          }
        }
      }
    }

    const listeningOutside = computed(() => timeOpen.value || dateFocused.value || timeFocused.value)

    watch(listeningOutside, (listening) => {
      if (typeof document === 'undefined') return
      if (listening) {
        document.addEventListener('mousedown', handleOutsidePointerDown, true)
      } else {
        document.removeEventListener('mousedown', handleOutsidePointerDown, true)
      }
    })

    watch(
      () => props.disabled,
      (isDisabled) => {
        if (isDisabled) timeOpen.value = false
      },
    )

    onBeforeUnmount(() => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('mousedown', handleOutsidePointerDown, true)
      }
    })

    function onDateFocus() {
      dateFocused.value = true
      timeOpen.value = false
    }

    function onDateBlur() {
      dateFocused.value = false
      commitDateInput()
    }

    function onDateEnter() {
      commitDateInput()
      dateInputRef.value?.blur()
    }

    function onDateInput(event: Event) {
      dateDraft.value = (event.target as HTMLInputElement).value
    }

    function resetDateInput(event: KeyboardEvent) {
      if (dateDraft.value !== null) {
        event.stopPropagation()
        dateDraft.value = null
      }
    }

    function parseManualDate(text: string): Dayjs | undefined {
      const match = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(text)
      if (!match) {
        const direct = dayjs(text, dateFormat, true)
        return direct.isValid() ? direct : undefined
      }
      const iso = `${match[1]}-${match[2].padStart(2, '0')}-${match[3].padStart(2, '0')}`
      const parsed = dayjs(iso, dateFormat, true)
      return parsed.isValid() && parsed.format(dateFormat) === iso ? parsed : undefined
    }

    function commitDateInput(): boolean {
      if (dateDraft.value === null) return false
      const text = dateDraft.value.trim()
      dateDraft.value = null
      if (!text || text === formattedDate.value || props.disabled) return false
      const parsed = parseManualDate(text)
      if (!parsed) return false
      if (props.disabledDate?.(parsed.toDate())) return false
      emit('date-select', parsed)
      return true
    }

    function openTimePopover() {
      if (!props.disabled) {
        timeOpen.value = true
      }
    }

    function onTimeFocus() {
      timeFocused.value = true
      if (suppressTimeFocusOpen) return
      openTimePopover()
    }

    function onTimeInput(event: Event) {
      timeDraft.value = (event.target as HTMLInputElement).value
    }

    function onTimeBlur() {
      timeFocused.value = false
      commitTimeInput()
    }

    function onTimeEnter() {
      commitTimeInput()
      timeOpen.value = false
      timeInputRef.value?.blur()
    }

    function parseManualTime(text: string): Dayjs | undefined {
      const direct = dayjs(text, resolvedTimeFormat.value, true)
      if (direct.isValid()) return direct
      if (!resolvedTimeConfig.value.use12Hours) {
        if (resolvedTimeConfig.value.useSeconds) {
          const m = /^(\d{1,2}):(\d{1,2}):(\d{1,2})$/.exec(text)
          if (m) {
            const h = Number(m[1])
            const min = Number(m[2])
            const s = Number(m[3])
            if (h <= 23 && min <= 59 && s <= 59) {
              const normalized = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(s).padStart(2, '0')}`
              const parsed = dayjs(normalized, 'HH:mm:ss', true)
              if (parsed.isValid()) return parsed
            }
          }
        } else {
          const m = /^(\d{1,2}):(\d{1,2})$/.exec(text)
          if (m) {
            const h = Number(m[1])
            const min = Number(m[2])
            if (h <= 23 && min <= 59) {
              const normalized = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`
              const parsed = dayjs(normalized, 'HH:mm', true)
              if (parsed.isValid()) return parsed
            }
          }
        }
      }
      return undefined
    }

    function commitTimeInput(): boolean {
      if (timeDraft.value === null) return false
      const text = timeDraft.value.trim()
      timeDraft.value = null
      if (!text || text === formattedTime.value || props.disabled) return false
      const parsed = parseManualTime(text)
      if (!parsed) return false
      const candidateDate = referenceDate.value.hour(parsed.hour()).minute(parsed.minute()).second(parsed.second())
      const rules = props.disabledTime?.(getDateValue(candidateDate)) || {}
      const disabledMinutes = rules.disabledMinutes as ((h?: number) => number[]) | undefined
      const disabledSeconds = rules.disabledSeconds as ((h?: number, m?: number) => number[]) | undefined
      if (
        rules.disabledHours?.()?.includes(parsed.hour()) ||
        disabledMinutes?.(parsed.hour())?.includes(parsed.minute()) ||
        disabledSeconds?.(parsed.hour(), parsed.minute())?.includes(parsed.second())
      ) {
        return false
      }
      emit('time-select', parsed)
      return true
    }

    function onTimePanelSelect(time: Dayjs) {
      timeDraft.value = null
      emit('time-select', time)
    }

    function onSelectNowTime() {
      if (props.showNowButton === false || props.disabled || nowDisabled.value) return
      timeDraft.value = null
      emit('time-select', getNow())
    }

    function confirmTimePopover() {
      const committed = commitTimeInput()
      if (!props.disabled && !props.value && !committed) {
        const seed = props.timePickerValue || dayjs().startOf('day')
        emit('time-select', seed)
      }
      timeOpen.value = false
      timeFocused.value = false
      timeInputRef.value?.blur()
    }

    function onTimeFieldKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape' && timeOpen.value) {
        event.preventDefault()
        event.stopPropagation()
        timeDraft.value = null
        timeOpen.value = false
        if (timeFieldRef.value?.contains(timeFieldRef.value.ownerDocument.activeElement)) {
          suppressTimeFocusOpen = true
          timeInputRef.value?.focus({ preventScroll: true })
          suppressTimeFocusOpen = false
        }
      }
    }

    return {
      t,
      dateInputRef,
      timeFieldRef,
      timeInputRef,
      timeOpen,
      dateInputText,
      timeInputText,
      resolvedDatePlaceholder,
      resolvedTimePlaceholder,
      disabledTimeProps,
      nowDisabled,
      onDateFocus,
      onDateBlur,
      onDateEnter,
      onDateInput,
      resetDateInput,
      commitDateInput,
      openTimePopover,
      onTimeFocus,
      onTimeInput,
      onTimeBlur,
      onTimeEnter,
      commitTimeInput,
      onTimePanelSelect,
      onSelectNowTime,
      confirmTimePopover,
      onTimeFieldKeydown,
    }
  },
})
</script>
