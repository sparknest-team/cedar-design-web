<template>
  <div :class="`${prefixCls}-header`">
    <button
      type="button"
      :class="getIconClassName(showSuperPrev)"
      :aria-label="previousYearLabel"
      :disabled="!showSuperPrev"
      :aria-hidden="!showSuperPrev"
      :tabindex="showSuperPrev ? undefined : -1"
      @click="onSuperPrev"
    >
      <template v-if="showSuperPrev">
        <RenderFunction v-if="icons && icons.prevDouble" :render-func="icons && icons.prevDouble" />
        <IconArrowLeft v-else />
      </template>
    </button>
    <button
      type="button"
      :class="getIconClassName(showPrev)"
      :aria-label="previousMonthLabel"
      :disabled="!showPrev"
      :aria-hidden="!showPrev"
      :tabindex="showPrev ? undefined : -1"
      @click="onPrev"
    >
      <template v-if="showPrev">
        <RenderFunction v-if="icons && icons.prev" :render-func="icons && icons.prev" />
        <IconLeft v-else />
      </template>
    </button>
    <div ref="titleWrapperRef" :class="`${prefixCls}-header-title`" @keydown="onTitleKeydown">
      <template v-if="canOpenJumpPopover">
        <button
          ref="triggerBtnRef"
          type="button"
          :class="[`${prefixCls}-header-label`, { 'is-open': popoverOpen }]"
          :disabled="disabled"
          :aria-expanded="popoverOpen"
          aria-haspopup="dialog"
          @click="togglePopover"
        >
          {{ formattedTitle }}
        </button>
        <div
          v-if="popoverOpen && !disabled"
          class="c-picker-header-popover"
          role="dialog"
          :aria-label="formattedTitle"
          @keydown="onPopoverColumnsKeydown"
        >
          <TimeColumn
            custom-scrollbar
            prefix-cls="c-timepicker"
            :visible="popoverOpen"
            ariaLabel="Years"
            :list="yearList"
            :value="currentYear"
            @select="onSelectYear"
          />
          <TimeColumn
            custom-scrollbar
            prefix-cls="c-timepicker"
            :visible="popoverOpen"
            ariaLabel="Months"
            :list="monthList"
            :value="currentMonth"
            @select="onSelectMonth"
          />
        </div>
      </template>
      <template v-else>{{ formattedTitle }}</template>
    </div>
    <button
      type="button"
      :class="getIconClassName(showNext)"
      :aria-label="nextMonthLabel"
      :disabled="!showNext"
      :aria-hidden="!showNext"
      :tabindex="showNext ? undefined : -1"
      @click="onNext"
    >
      <template v-if="showNext">
        <RenderFunction v-if="icons && icons.next" :render-func="icons && icons.next" />
        <IconRight v-else />
      </template>
    </button>
    <button
      type="button"
      :class="getIconClassName(showSuperNext)"
      :aria-label="nextYearLabel"
      :disabled="!showSuperNext"
      :aria-hidden="!showSuperNext"
      :tabindex="showSuperNext ? undefined : -1"
      @click="onSuperNext"
    >
      <template v-if="showSuperNext">
        <RenderFunction v-if="icons && icons.nextDouble" :render-func="icons && icons.nextDouble" />
        <IconArrowRight v-else />
      </template>
    </button>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, onBeforeUnmount, PropType, ref, watch } from 'vue'
import { IconArrowLeft } from '@cedar-design/icons-vue/icon-arrow-left'
import { IconArrowRight } from '@cedar-design/icons-vue/icon-arrow-right'
import { IconLeft } from '@cedar-design/icons-vue/icon-left'
import { IconRight } from '@cedar-design/icons-vue/icon-right'
import type { Dayjs } from 'dayjs'
import RenderFunction from '../../../_components/render-function'
import { createNamespace } from '../../../_utils/global-config'
import { isFunction } from '../../../_utils/is'
import { navigateTemporalColumns } from '../../../_utils/temporal-keyboard'
import { datePickerDefaultLocale } from '../../../locale/defaults/date-picker'
import { useI18n } from '../../../locale/runtime'
import TimeColumn from '../../../time/picker/TimeColumn.vue'
import type { TimeListItem } from '../../../time/picker/types'
import { HeaderIcons, Mode } from '../types'

type ClickCallbackFunc = (payload: MouseEvent) => void

export type HeaderLabelClickFunc = (label: 'year' | 'month') => void

const DEFAULT_START_YEAR = 1901
const DEFAULT_END_YEAR = 2100
const MONTH_KEYS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const

export default defineComponent({
  name: createNamespace('date-picker-header').name,
  components: {
    IconLeft,
    IconRight,
    IconArrowLeft,
    IconArrowRight,
    RenderFunction,
    TimeColumn,
  },
  props: {
    prefixCls: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    mode: {
      type: String as PropType<Mode>,
      default: 'date',
    },
    value: {
      type: Object as PropType<Dayjs>,
    },
    icons: {
      type: Object as PropType<HeaderIcons>,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    onPrev: {
      type: Function as PropType<ClickCallbackFunc>,
    },
    onSuperPrev: {
      type: Function as PropType<ClickCallbackFunc>,
    },
    onNext: {
      type: Function as PropType<ClickCallbackFunc>,
    },
    onSuperNext: {
      type: Function as PropType<ClickCallbackFunc>,
    },
    onLabelClick: {
      type: Function as PropType<HeaderLabelClickFunc>,
    },
  },
  emits: ['label-click', 'header-select'],
  setup(props, { emit }) {
    const { t } = useI18n(datePickerDefaultLocale)
    const titleWrapperRef = ref<HTMLElement>()
    const triggerBtnRef = ref<HTMLButtonElement>()
    const popoverOpen = ref(false)

    const navigationUnit = computed(() =>
      props.mode === 'year' ? 'Period' : ['month', 'quarter'].includes(props.mode) ? 'Year' : 'Month',
    )

    const isDaily = computed(() => ['date', 'week'].includes(props.mode))
    const canOpenJumpPopover = computed(() => isDaily.value && Boolean(props.value) && Boolean(props.onLabelClick))

    const isCjkLocale = computed(() => t('datePicker.month.short.January').endsWith('月'))

    const formattedTitle = computed(() => {
      if (!isDaily.value || !props.value) return props.title
      const y = props.value.year()
      const m = props.value.month()
      if (isCjkLocale.value) {
        return `${y}年 ${m + 1}月`
      }
      const shortMonth = t(`datePicker.month.short.${MONTH_KEYS[m]}`)
      return `${shortMonth} ${y}`
    })

    const currentYear = computed(() => props.value?.year())
    const currentMonth = computed(() => (props.value ? props.value.month() + 1 : undefined))

    const yearList = computed<TimeListItem[]>(() => {
      const yearVal = currentYear.value ?? 2025
      const start = Math.min(DEFAULT_START_YEAR, yearVal)
      const end = Math.max(DEFAULT_END_YEAR, yearVal)
      const list: TimeListItem[] = []
      for (let y = start; y <= end; y++) {
        list.push({
          label: String(y),
          value: y,
          selected: y === yearVal,
        })
      }
      return list
    })

    const monthList = computed<TimeListItem[]>(() => {
      const monthVal = currentMonth.value
      return MONTH_KEYS.map((key, index) => {
        const m = index + 1
        const shortMonth = t(`datePicker.month.short.${key}`)
        return {
          label: isCjkLocale.value ? String(m) : shortMonth,
          value: m,
          selected: m === monthVal,
        }
      })
    })

    function handleOutsidePointerDown(event: MouseEvent) {
      if (!popoverOpen.value) return
      const el = titleWrapperRef.value
      const target = event.target as Node | null
      if (el && target && !el.contains(target)) {
        popoverOpen.value = false
      }
    }

    watch(popoverOpen, (open) => {
      if (typeof document === 'undefined') return
      if (open) {
        document.addEventListener('mousedown', handleOutsidePointerDown, true)
      } else {
        document.removeEventListener('mousedown', handleOutsidePointerDown, true)
      }
    })

    watch(
      () => props.disabled,
      (isDisabled) => {
        if (isDisabled) popoverOpen.value = false
      },
    )

    onBeforeUnmount(() => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('mousedown', handleOutsidePointerDown, true)
      }
    })

    function togglePopover() {
      if (props.disabled) return
      popoverOpen.value = !popoverOpen.value
    }

    function onSelectYear(rawYear: number | string) {
      if (!props.value || props.disabled) return
      const next = props.value.year(Number(rawYear))
      emit('header-select', next)
    }

    function onSelectMonth(rawMonth: number | string) {
      if (!props.value || props.disabled) return
      const next = props.value.month(Number(rawMonth) - 1)
      emit('header-select', next)
    }

    function onTitleKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape' && popoverOpen.value) {
        event.preventDefault()
        event.stopPropagation()
        popoverOpen.value = false
        triggerBtnRef.value?.focus({ preventScroll: true })
      }
    }

    return {
      titleWrapperRef,
      triggerBtnRef,
      popoverOpen,
      canOpenJumpPopover,
      formattedTitle,
      currentYear,
      currentMonth,
      yearList,
      monthList,
      togglePopover,
      onSelectYear,
      onSelectMonth,
      onTitleKeydown,
      onPopoverColumnsKeydown: (event: KeyboardEvent) =>
        navigateTemporalColumns(event, '[role=listbox]', '[role=option]'),
      showPrev: computed(() => isFunction(props.onPrev)),
      showSuperPrev: computed(() => isFunction(props.onSuperPrev)),
      showNext: computed(() => isFunction(props.onNext)),
      showSuperNext: computed(() => isFunction(props.onSuperNext)),
      getIconClassName: (show?: boolean) => [
        `${props.prefixCls}-header-icon`,
        {
          [`${props.prefixCls}-header-icon-hidden`]: !show,
        },
      ],
      previousYearLabel: computed(() =>
        t(props.mode === 'year' ? 'datePicker.previousPeriod' : 'datePicker.previousYear'),
      ),
      previousMonthLabel: computed(() => t(`datePicker.previous${navigationUnit.value}`)),
      nextMonthLabel: computed(() => t(`datePicker.next${navigationUnit.value}`)),
      nextYearLabel: computed(() => t(props.mode === 'year' ? 'datePicker.nextPeriod' : 'datePicker.nextYear')),
    }
  },
})
</script>
