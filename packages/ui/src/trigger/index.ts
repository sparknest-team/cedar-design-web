import { withInstall } from '../_utils/global-config'
import { triggerProps } from './props'
import _Trigger from './trigger'

const Trigger: import('../_utils/global-config').ComponentWithInstall<typeof _Trigger> = withInstall(
  _Trigger,
  Object.assign(_Trigger, {}),
  { components: [_Trigger] },
)

export interface TriggerExpose {
  setReference(reference?: import('./reference').TriggerReference): void
  isTopLayer(event?: Event): boolean
  open(): void
  close(): void
  allowClose(): void
  focusReference(): void
  getReference(): import('./reference').TriggerElement | undefined
  resize: () => void
}

export type TriggerInstance = InstanceType<typeof _Trigger> & TriggerExpose
export type { TriggerEvent, TriggerPlacement } from './contract'
export type { TriggerReference } from './reference'
export type { TriggerProps } from './props'
export type { TriggerPopupTranslate, TriggerStrategy, TriggerSlots, TriggerReferenceSlotProps } from './types'
export { Trigger }

export const _TriggerComponent: typeof Trigger = Trigger

export { triggerProps }

export default Trigger
