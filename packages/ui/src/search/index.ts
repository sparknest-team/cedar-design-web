import { withInstall } from '../_utils/global-config'
import type { WithNativeFieldAttributes } from '../input/native-attrs'
import { searchProps } from './props'
import _Search from './search.vue'

const Search: import('../_utils/global-config').ComponentWithInstall<WithNativeFieldAttributes<typeof _Search>> =
  withInstall(_Search as WithNativeFieldAttributes<typeof _Search>, Object.assign(_Search, {}), {
    components: [_Search],
  })

export { searchShapes } from './props'
export type { SearchShape, SearchEditMode, SearchField, SearchProps, SearchResolvedProps } from './props'
export * from './result'

export type SearchInstance = InstanceType<typeof _Search>

export { Search, searchProps }

export const _SearchComponent: typeof Search = Search

export default Search

export type { SearchEmits, SearchSlots, SearchExpose } from './types'
