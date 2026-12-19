import { withInstall } from '../_utils/global-config'
import { splitButtonProps } from './props'
import _SplitButton from './SplitButton.vue'

const SplitButton: import('../_utils/global-config').ComponentWithInstall<typeof _SplitButton> =
  withInstall(_SplitButton)

export type SplitButtonInstance = InstanceType<typeof _SplitButton>
export type { SplitButtonActionProps, SplitButtonProps } from './props'
export { splitButtonProps, SplitButton }
export const _SplitButtonComponent: typeof SplitButton = SplitButton

export default SplitButton
