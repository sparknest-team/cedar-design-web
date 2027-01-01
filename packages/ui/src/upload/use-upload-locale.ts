import { computed } from 'vue'
import { uploadDefaultLocale } from '../locale/defaults/upload'
import { useI18n } from '../locale/runtime'

export function useUploadLocale() {
  const { t } = useI18n(uploadDefaultLocale)
  return computed(() => ({
    replace: t('upload.replace'),
    duration: t('upload.duration'),
    upload: t('upload.buttonText'),
    dropFiles: t('upload.drag'),
    click: t('upload.click'),
    dragHover: t('upload.dragHover'),
    preview: t('upload.preview'),
    download: t('upload.download'),
    cancel: t('upload.cancel'),
    retry: t('upload.retry'),
    remove: t('upload.delete'),
    close: t('upload.close'),
  }))
}
