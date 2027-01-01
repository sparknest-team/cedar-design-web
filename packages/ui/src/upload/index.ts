import { withInstall } from '../_utils/global-config'
import _Upload from './presentation'

const Upload: import('../_utils/global-config').CedarComponentWithInstall<typeof _Upload> = withInstall(
  _Upload,
  _Upload,
  { components: [_Upload] },
)
export type UploadInstance = InstanceType<typeof _Upload>
export type {
  UploadStatus,
  UploadRejectedReason,
  UploadFileItem,
  UploadRejectedFile,
  UploadProgressEvent,
  UploadThumbnailOptions,
  UploadTriggerSlotProps,
  UploadItemSlotProps,
  UploadStyleProps,
  UploadPreviewEvent,
  UploadEmits,
  UploadSlots,
  UploadExpose,
} from './interfaces'
export type { UploadProps } from './props'
export { uploadProps } from './props'
export { useUploader } from './composables/use-uploader'
export const _UploadComponent: typeof Upload = Upload
export { Upload }
export default Upload
