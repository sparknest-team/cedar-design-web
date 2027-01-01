import type { AnchorLinkProps, AnchorProps } from '@cedar-design/ui-vue'
import type { AnchorLinkProps as SubpathLinkProps } from '@cedar-design/ui-vue/anchor'

const props: AnchorLinkProps = { href: '#section', title: 'Section' }
const subpath: SubpathLinkProps = props
const position: Exclude<AnchorProps['boundary'], number | undefined> = 'nearest'
// @ts-expect-error Invalid alignment is rejected.
const invalid: AnchorProps['boundary'] = 'middle'
void [subpath, position, invalid]
