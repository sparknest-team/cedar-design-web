import type { NavMenuContent } from '..'
import type { NavMenuItemProps, NavMenuItemSlotProps } from '../item-props'

export const visual: NavMenuItemProps = { highlight: false }
// @ts-expect-error visual active prop was removed
export const oldVisual: NavMenuItemProps = { active: true }
export function checkActive(
  context: Parameters<Extract<NavMenuContent, (...args: any[]) => any>>[0],
  entry: NavMenuItemSlotProps,
) {
  const active: boolean = context.active
  const entryActive: boolean = entry.active
  // @ts-expect-error selected was replaced by exact active
  void context.selected
  // @ts-expect-error ancestor selection remains private
  void context.hasSelectedDescendant
  return [active, entryActive]
}
