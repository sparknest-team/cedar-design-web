import { withInstall } from '../_utils/global-config'
import { rowProps } from './props'
import Component from './Row.vue'

const Row: import('../_utils/global-config').CedarComponentWithInstall<typeof Component> = withInstall(Component)
export { Row, rowProps }
export type { RowProps, RowGutter } from './props'
export type RowInstance = InstanceType<typeof Component>
export const _RowComponent: typeof Row = Row
export default Row
