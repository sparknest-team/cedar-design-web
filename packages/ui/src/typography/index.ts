import { withInstall } from '../_utils/global-config'
import _TypographyParagraph from './paragraph'
import { typographyParagraphProps, typographyProps, typographyTextProps, typographyTitleProps } from './props'
import _TypographyText from './text'
import _TypographyTitle from './title'
import _Typography from './Typography.vue'

export type { TypographyEllipsisConfig, TypographySlots, TypographyContentSlots, TypographyEmits } from './types'
export { typographyEmits } from './emits'

const Typography: import('../_utils/global-config').ComponentWithInstall<
  typeof _Typography & {
    Paragraph: typeof _TypographyParagraph
    Title: typeof _TypographyTitle
    Text: typeof _TypographyText
  }
> = withInstall(
  _Typography,
  Object.assign(_Typography, {
    Paragraph: _TypographyParagraph,
    Title: _TypographyTitle,
    Text: _TypographyText,
  }),
  { components: [_Typography, _TypographyParagraph, _TypographyTitle, _TypographyText] },
)

export type TypographyInstance = InstanceType<typeof _Typography>
export type TypographyParagraphInstance = InstanceType<typeof _TypographyParagraph>
export type TypographyTitleInstance = InstanceType<typeof _TypographyTitle>
export type TypographyTextInstance = InstanceType<typeof _TypographyText>
export { typographyParagraphProps, typographyProps, typographyTextProps, typographyTitleProps }
export type {
  TypographyBaseProps,
  TypographyHeadingLevel,
  TypographyParagraphProps,
  TypographyParagraphSpacing,
  TypographyProps,
  TypographyTextProps,
  TypographyTitleProps,
} from './props'
export { Typography }

export {
  _TypographyParagraph as TypographyParagraph,
  _TypographyTitle as TypographyTitle,
  _TypographyText as TypographyText,
}

export const _TypographyComponent: typeof Typography = Typography
export const _TypographyParagraphComponent: typeof _TypographyParagraph = _TypographyParagraph
export const _TypographyTitleComponent: typeof _TypographyTitle = _TypographyTitle
export const _TypographyTextComponent: typeof _TypographyText = _TypographyText

export default Typography
