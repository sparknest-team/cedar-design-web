import type { TabsProps } from '@cedar-design/ui-vue'

const guard: NonNullable<TabsProps['beforeChange']> = (name, previousName) => name !== previousName
const props: TabsProps = { tabListAriaLabel: 'Settings', beforeChange: guard }
// @ts-expect-error The tab list name is text.
const bad: TabsProps = { tabListAriaLabel: 123 }
void [props, bad]
