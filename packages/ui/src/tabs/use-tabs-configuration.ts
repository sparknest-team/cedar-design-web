import { computed, type ComputedRef } from 'vue'
import { useSize } from '../_hooks/use-size'
import type { ComponentSize } from '../_utils/constant'
import { tabsDefaultLocale } from '../locale/defaults/controls'
import { useI18n } from '../locale/runtime'

export function useTabsConfiguration(size: ComputedRef<ComponentSize | undefined>) {
  return { size: useSize(size).mergedSize }
}

export function useTabsLocale() {
  const { t } = useI18n(tabsDefaultLocale)
  return computed(() => ({
    close: t('tabs.close'),
    add: t('tabs.add'),
    previous: t('tabs.previous'),
    next: t('tabs.next'),
  }))
}
