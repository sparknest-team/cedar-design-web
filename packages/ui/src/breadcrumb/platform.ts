import { computed } from 'vue'
import { breadcrumbDefaultLocale, splitButtonDefaultLocale } from '../locale/defaults/controls'
import { useI18n } from '../locale/runtime'

export { IconMore } from '@cedar-design/icons-vue/icon-more'
export { IconDown } from '@cedar-design/icons-vue/icon-down'

export function useBreadcrumbDropdownLabel() {
  const { t } = useI18n(splitButtonDefaultLocale)
  return computed(() => t('splitButton.moreActions'))
}

export function useBreadcrumbLabels() {
  const { t } = useI18n(breadcrumbDefaultLocale)
  return {
    label: computed(() => t('breadcrumb.label')),
    ellipsis: computed(() => t('breadcrumb.ellipsis')),
  }
}
