import type { ExtractPropTypes, PropType } from 'vue'
import { surfaceVariants, type SurfaceVariant } from '../_utils/surface-variants'
import { notificationTypes, type NotificationType } from './types'

export const notificationProps = {
  variant: {
    type: String as PropType<SurfaceVariant>,
    validator: (value: SurfaceVariant) => surfaceVariants.includes(value),
  },
  type: {
    type: String as PropType<NotificationType>,
    default: 'default',
    validator: (value: NotificationType) => notificationTypes.includes(value),
  },
  showIcon: { type: Boolean, default: true },
  closable: Boolean,
  duration: { type: Number, default: 3000, validator: (value: number) => value >= 0 },
  resetOnUpdate: Boolean,
  closeButtonAriaLabel: { type: String, default: 'Close notification' },
}

export type NotificationProps = import('../_utils/public-props').CompatiblePublicProps<typeof notificationProps>
