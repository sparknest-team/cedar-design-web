import { computed, inject } from 'vue'
import { configProviderInjectionKey } from '../config-provider/context'
import { loadingDefaultLocale } from '../locale/defaults/loading'
import { useI18n } from '../locale/runtime'

export function useLoadingPlatform() {
  const { t } = useI18n(loadingDefaultLocale)
  const loadingText = computed(() => t('loading.text'))
  const config = inject(configProviderInjectionKey, undefined)
  const customLoading = computed(() => config?.slots.loading?.()[0])

  return { customLoading, loadingText }
}
