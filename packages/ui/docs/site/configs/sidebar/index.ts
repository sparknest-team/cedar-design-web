import type { DocsSidebarItem } from '@sparknest/ui-doc-preview-vue'
import { translateNavigation } from '../../i18n/navigation'
import { zhSideBar } from './zh'

export * from './zh'

export const enSideBar: Record<string, DocsSidebarItem[]> = Object.fromEntries(
  Object.entries(zhSideBar).map(([prefix, items]) => [`/en-US/${prefix.slice(7)}`, translateNavigation(items)]),
)
