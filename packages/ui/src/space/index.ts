import { withInstall } from '../_utils/global-config'
import { spaceProps } from './props'
import _Space from './space'

const Space: import('../_utils/global-config').ComponentWithInstall<typeof _Space> = withInstall(
  _Space,
  Object.assign(_Space, {}),
  { components: [_Space] },
)

export type SpaceInstance = InstanceType<typeof _Space>
export type { SpaceProps, SpaceAlign, SpaceDirection, SpaceJustify, SpaceSize } from './props'

export { spaceProps }
export { Space }

export const _SpaceComponent: typeof Space = Space

export default Space
