import type { PropType } from 'vue'
import { surfaceVariants, type SurfaceVariant } from '../_utils/surface-variants'
import { notificationStatuses, type NotificationStatus } from './types'

export const notificationProps = {
  variant: {
    type: String as PropType<SurfaceVariant>,
    default: 'standard',
    validator: (value: SurfaceVariant) => surfaceVariants.includes(value),
  },
  status: {
    type: String as PropType<NotificationStatus>,
    default: 'default',
    validator: (value: NotificationStatus) => notificationStatuses.includes(value),
  },
  showIcon: { type: Boolean, default: true },
  closable: Boolean,
  duration: { type: Number, default: 3000, validator: (value: number) => value >= 0 },
  resetOnUpdate: Boolean,
  closeButtonAriaLabel: { type: String, default: 'Close notification' },
}

export type NotificationProps = import('../_utils/public-props').CompatiblePublicProps<typeof notificationProps>
