import { withInstall } from '../_utils/global-config'
import _NavMenuItem from './item'
import _NavMenu from './menu'

export { navMenuItemProps } from './item-props'
export type { NavMenuItemProps, NavMenuItemSlotProps, NavMenuItemExpose } from './item-props'
const NavMenuItem: import('../_utils/global-config').ComponentWithInstall<typeof _NavMenuItem> =
  withInstall(_NavMenuItem)
export { NavMenuItem }
export type NavMenuItemInstance = InstanceType<typeof _NavMenuItem> & import('./item-props').NavMenuItemExpose
export const _NavMenuItemComponent: typeof NavMenuItem = NavMenuItem
export { navMenuProps } from './props'
export type {
  NavMenuProps,
  NavMenuKey,
  NavMenuOption,
  NavMenuFieldNames,
  NavMenuContent,
  NavMenuRenderContext,
  NavMenuMode,
  NavMenuPopupLayout,
  NavMenuExpose,
} from './types'
export const NavMenu: import('../_utils/global-config').ComponentWithInstall<
  typeof _NavMenu & { Item: typeof NavMenuItem }
> = withInstall(_NavMenu, Object.assign(_NavMenu, { Item: NavMenuItem }), { components: [_NavMenu, _NavMenuItem] })
export type NavMenuInstance = InstanceType<typeof _NavMenu> & import('./types').NavMenuExpose
export const _NavMenuComponent: typeof NavMenu = NavMenu
export default NavMenu
