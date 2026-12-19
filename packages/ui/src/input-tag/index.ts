import { withInstall } from '../_utils/global-config'
import _InputTag from './presentation'
import { inputTagProps } from './props'

const InputTag: import('../_utils/global-config').ComponentWithInstall<typeof _InputTag> = withInstall(
  _InputTag,
  Object.assign(_InputTag, {}),
  { components: [_InputTag] },
)

export type InputTagInstance = InstanceType<typeof _InputTag> & import('./types').InputTagExpose
export type { InputTagProps } from './props'
export type { InputTagData, InputTagFieldNames, InputTagOption, InputTagOptionGroup, InputTagItem } from './types'
export { InputTag, inputTagProps }
export const _InputTagComponent: typeof InputTag = InputTag

export default InputTag

export type { InputTagValue, InputTagEmits, InputTagSlots, InputTagExpose } from './types'
