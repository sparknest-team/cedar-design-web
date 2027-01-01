import { computed, defineComponent, PropType, toRefs } from 'vue'
import type { Dayjs } from 'dayjs'
import { createNamespace, getPrefixCls } from '../_utils/global-config'
import { calendarDefaultLocale } from '../locale/defaults/calendar'
import { useI18n } from '../locale/runtime'

const { name } = createNamespace('week')

export default defineComponent({
  name,
  props: {
    mode: {
      type: String as PropType<'day' | 'week' | 'month' | 'year'>,
    },
    dayStartOfWeek: {
      type: Number as PropType<0 | 1>,
    },
    isWeek: {
      type: Boolean,
    },
    panel: {
      type: Boolean,
    },
    value: {
      type: Object as PropType<Dayjs>,
      required: true,
    },
    selectHandler: {
      type: Function as PropType<(time: Dayjs, disabled: boolean) => void>,
    },
    pageShowData: {
      type: Object as PropType<Dayjs>,
      required: true,
    },
    pageData: {
      type: Array,
    },
  },
  setup(props) {
    const { dayStartOfWeek, isWeek, panel, mode } = toRefs(props)
    const prefixCls = getPrefixCls('calendar-week-list')
    const { t } = useI18n(calendarDefaultLocale)
    const weekList = computed(() => {
      const list = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
      if (dayStartOfWeek.value === 0) {
        list.unshift('sunday')
      } else {
        list.push('sunday')
      }
      if (isWeek.value) list.unshift('self')
      return list
    })
    return () => (
      <div class={prefixCls}>
        {weekList.value.map((w) => (
          <div class={`${prefixCls}-item`} key={w}>
            {t(`calendar.week.${panel.value || mode.value === 'year' ? 'short' : 'long'}.${w}`)}
          </div>
        ))}
      </div>
    )
  },
})
