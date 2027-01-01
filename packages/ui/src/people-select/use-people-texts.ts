import { computed } from 'vue'
import { peopleSelectDefaultLocale } from '../locale/defaults/controls'
import { useI18n } from '../locale/runtime'

export function usePeopleTexts() {
  const { t } = useI18n(peopleSelectDefaultLocale)
  return {
    call: computed(() => t('peopleSelect.call')),
    chat: computed(() => t('peopleSelect.chat')),
  }
}
