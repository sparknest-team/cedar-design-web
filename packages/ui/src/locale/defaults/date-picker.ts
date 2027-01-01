import type { CedarLang } from '../types'
import { calendarLang } from './calendar'

export const datePickerDefaultLocale: Pick<CedarLang, 'datePicker'> = {
  datePicker: {
    previousMonth: '上一月',
    nextMonth: '下一月',
    previousYear: '上一年',
    nextYear: '下一年',
    previousPeriod: '上一组年份',
    nextPeriod: '下一组年份',
    view: calendarLang.view,
    month: calendarLang.month,
    week: calendarLang.week,
    placeholder: {
      date: '请选择日期',
      week: '请选择周',
      month: '请选择月份',
      year: '请选择年份',
      quarter: '请选择季度',
      time: '请选择时间',
    },
    rangePlaceholder: {
      date: ['开始日期', '结束日期'],
      week: ['开始周', '结束周'],
      month: ['开始月份', '结束月份'],
      year: ['开始年份', '结束年份'],
      quarter: ['开始季度', '结束季度'],
      time: ['开始时间', '结束时间'],
    },
    dateRangeOrderError: '结束日期不能早于开始日期，请调整起止日期',
    dateTimeRangeOrderError: '结束时间不能早于开始时间，请调整起止时间',
    selectDate: '选择日期',
    selectTime: '选择时间',
    today: '今天',
    now: '此刻',
    confirmButtonText: '确定',
    startTime: '开始时间',
    endTime: '结束时间',
    rangeSeparator: '至',
    nextDay: '次日',
  },
}
