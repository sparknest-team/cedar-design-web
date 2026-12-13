import { withInstall } from '../_utils/global-config'
import { tagProps, tagShapes, tagVariants } from './props'
import _Tag from './Tag.vue'

const Tag: import('../_utils/global-config').ComponentWithInstall<typeof _Tag> = withInstall(
  _Tag,
  Object.assign(_Tag, {}),
  { components: [_Tag] },
)

export type TagInstance = InstanceType<typeof _Tag>
export type { TagProps, TagShape } from './props'
export type { TagColor, TagVariant } from './types'
export { TAG_COLORS } from './types'

export { tagProps, tagShapes, tagVariants }
export { Tag }
export const _TagComponent: typeof Tag = Tag

export default Tag

export type { TagSlots, TagEmits } from './types'
