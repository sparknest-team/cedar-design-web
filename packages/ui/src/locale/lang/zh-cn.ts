import { calendarDefaultLocale } from '../defaults/calendar'
import { colorPickerDefaultLocale } from '../defaults/color-picker'
import { commonDefaultLocale } from '../defaults/common'
import {
  breadcrumbDefaultLocale,
  carouselDefaultLocale,
  infiniteScrollDefaultLocale,
  layoutDefaultLocale,
  navMenuDefaultLocale,
  peopleSelectDefaultLocale,
  resizeBoxDefaultLocale,
  searchDefaultLocale,
  splitButtonDefaultLocale,
  splitDefaultLocale,
  tabsDefaultLocale,
  transferDefaultLocale,
  typographyDefaultLocale,
} from '../defaults/controls'
import { datePickerDefaultLocale } from '../defaults/date-picker'
import { dialogDefaultLocale } from '../defaults/dialog'
import { drawerDefaultLocale } from '../defaults/drawer'
import { emptyDefaultLocale } from '../defaults/empty'
import { fieldPresentationDefaultLocale } from '../defaults/field-presentation'
import { filterFormDefaultLocale } from '../defaults/filter-form'
import { formDefaultLocale } from '../defaults/form'
import { imageDefaultLocale } from '../defaults/image'
import { loadingDefaultLocale } from '../defaults/loading'
import { mapDefaultLocale } from '../defaults/map'
import { paginationDefaultLocale } from '../defaults/pagination'
import { popconfirmDefaultLocale } from '../defaults/popconfirm'
import { schedulerDefaultLocale } from '../defaults/scheduler'
import { tableDefaultLocale } from '../defaults/table'
import { uploadDefaultLocale } from '../defaults/upload'
import type { CedarLang } from '../types'

const lang: CedarLang = {
  locale: 'zh-CN',
  ...tabsDefaultLocale,
  ...breadcrumbDefaultLocale,
  ...navMenuDefaultLocale,
  ...splitButtonDefaultLocale,
  ...peopleSelectDefaultLocale,
  ...fieldPresentationDefaultLocale,
  ...searchDefaultLocale,
  ...resizeBoxDefaultLocale,
  ...loadingDefaultLocale,
  ...splitDefaultLocale,
  ...layoutDefaultLocale,
  ...commonDefaultLocale,
  ...mapDefaultLocale,
  ...filterFormDefaultLocale,
  ...emptyDefaultLocale,
  ...infiniteScrollDefaultLocale,
  ...drawerDefaultLocale,
  ...popconfirmDefaultLocale,
  ...dialogDefaultLocale,
  ...paginationDefaultLocale,
  ...tableDefaultLocale,
  ...carouselDefaultLocale,
  ...uploadDefaultLocale,
  ...calendarDefaultLocale,
  ...datePickerDefaultLocale,
  ...imageDefaultLocale,
  ...typographyDefaultLocale,
  ...formDefaultLocale,
  ...transferDefaultLocale,
  ...colorPickerDefaultLocale,
  ...schedulerDefaultLocale,
}

export { lang as cedarZhCN }
export default lang
