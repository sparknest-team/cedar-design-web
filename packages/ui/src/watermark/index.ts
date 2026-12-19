import { withInstall } from '../_utils/global-config'
import { watermarkProps } from './props'
import _Watermark from './watermark'

const Watermark: import('../_utils/global-config').ComponentWithInstall<typeof _Watermark> = withInstall(
  _Watermark,
  Object.assign(_Watermark, {}),
  {
    components: [_Watermark],
  },
)

export type WatermarkInstance = InstanceType<typeof _Watermark> & import('./types').WatermarkExpose
export type WatermarkProps = import('../_utils/public-props').CompatiblePublicProps<
  typeof import('./props').watermarkProps
>
export type { WatermarkError, WatermarkExpose, WatermarkFont } from './types'
export { Watermark, watermarkProps }
export const _WatermarkComponent: typeof Watermark = Watermark
export default Watermark
