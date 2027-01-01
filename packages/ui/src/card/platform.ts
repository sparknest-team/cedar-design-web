import { computed } from 'vue'
import { useSize } from '../_hooks/use-size'
import { commonDefaultLocale } from '../locale/defaults/common'
import { useI18n } from '../locale/runtime'
import type { CardSize } from './props'

export function useCardSize(size: () => CardSize | undefined) {
  const { mergedSize } = useSize(computed(size))
  return computed<CardSize>(() => size() ?? (['xs', 'sm'].includes(mergedSize.value) ? 'sm' : 'md'))
}

export function useCardCloseLabel() {
  const { t } = useI18n(commonDefaultLocale)
  return computed(() => t('common.close'))
}
