import { computed } from 'vue'
import { carouselDefaultLocale } from '../locale/defaults/controls'
import { useI18n } from '../locale/runtime'

export function useCarouselLocale() {
  const { t } = useI18n(carouselDefaultLocale)
  return computed(() => ({
    label: t('carousel.label'),
    previous: t('carousel.previous'),
    next: t('carousel.next'),
    slide: (index: number, total: number) =>
      String(t('carousel.slide')).replace('{index}', String(index)).replace('{total}', String(total)),
    goto: (index: number) => String(t('carousel.goto')).replace('{index}', String(index)),
  }))
}
