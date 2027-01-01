import type {
  DateRangeProps,
  TreeLoadMore as LoadMore,
  NotificationConfig,
  NotificationMethod,
  PaginationProps,
  PeopleSelectOption,
  PeopleSelectProps,
  PopconfirmProps,
  PopoverInstance as PopoverRootInstance,
  PopoverProps as PopoverRootProps,
  ResultProps as ResultRootProps,
  ResultStatus as ResultRootStatus,
  SelectInstance,
  SelectProps,
  TablePaginationConfig,
  TableProps,
  TimeRangeProps,
  TooltipOptions,
  TreeInstance,
  TreeNodeData,
  TreeProps,
} from '@cedar-design/ui-vue'
import { hoverOverlayProps, useHoverOverlay } from '@cedar-design/ui-vue'
import type { HoverOverlayProps } from '@cedar-design/ui-vue/hover'
import type { NotificationConfig as NotificationSubConfig } from '@cedar-design/ui-vue/notification'
import type { PopconfirmProps as PopconfirmSubProps } from '@cedar-design/ui-vue/popconfirm'
import type { PopoverInstance as PopoverSubInstance } from '@cedar-design/ui-vue/popover'
import type { ResultProps as ResultSubProps, ResultStatus as ResultSubStatus } from '@cedar-design/ui-vue/result'
import type { TableColumnManagerInstance } from '@cedar-design/ui-vue/table-column-manager'
import type { TooltipOptions as TooltipSubOptions } from '@cedar-design/ui-vue/tooltip'
import type { TreeProps as SubTreeProps } from '@cedar-design/ui-vue/tree'

const notificationOptions: NotificationConfig = { content: 'Notice', closable: true, closeButtonAriaLabel: 'Dismiss' }
const notificationSubOptions: NotificationSubConfig = notificationOptions
function removeNotification(service: NotificationMethod) {
  service.remove('notice')
}
void [notificationSubOptions, removeNotification]

const treeFilter: NonNullable<TreeProps['filterTreeNode']> = (node) => Boolean(node.label)
const subTreeFilter: NonNullable<SubTreeProps['filterTreeNode']> = treeFilter
const treeStrategy: NonNullable<TreeProps['checkedStrategy']> = 'parent'
const subTreeStrategy: NonNullable<SubTreeProps['checkedStrategy']> = treeStrategy
const treeLoader: LoadMore = async (_node) => {}
function acceptsTreeError(instance: TreeInstance, error: unknown, node: TreeNodeData) {
  instance.$emit('load-error', error, node)
}
void [subTreeFilter, subTreeStrategy, treeLoader, acceptsTreeError]

function acceptsColumnManagerErrors(instance: TableColumnManagerInstance, error: unknown) {
  instance.$emit('load-error', error, 'catalog')
  instance.$emit('load-error', error, 'search')
  // @ts-expect-error The error source is limited to catalog and search.
  instance.$emit('load-error', error, 'restore')
}
void acceptsColumnManagerErrors
const table: TableProps = { pagination: { pageSize: 20 } }
const remote: TablePaginationConfig = { total: 1000, pageSize: 20 }
const oldPagination: PaginationProps = { total: 100, pageSize: 10 }
const legacy: TableProps = { pagination: oldPagination }
// @ts-expect-error Standalone Pagination still needs total.
const missingTotal: PaginationProps = {}
// @ts-expect-error Table does not accept a nonnumeric total.
const badTotal: TablePaginationConfig = { total: '100' }
const options: readonly PeopleSelectOption[] = [{ value: 'id', label: 'Alice' }]
const people: PeopleSelectProps = { options, loading: false }
// Loader functions are accepted directly in options.
const asyncPeople: PeopleSelectProps = { options: async () => [] }
// @ts-expect-error Transport injection has been removed from PeopleSelect.
const oldPeople: PeopleSelectProps = { fetch: async () => [] }
void [table, remote, legacy, missingTotal, badTotal, options, people, asyncPeople, oldPeople]
const cleared = undefined
const empty: SelectProps = { modelValue: '' }
const multiple: SelectProps = { modelValue: [false, 0, { id: 'a' }] }
const select: SelectProps = { modelValue: cleared, emptyValue: () => undefined }
function acceptsClear(instance: SelectInstance) {
  instance.$emit('change', cleared)
  instance.$emit('update:modelValue', cleared)
}
// @ts-expect-error Dates/functions are not part of the Select scalar value contract.
const invalid: SelectProps = { modelValue: () => 1 }
void [empty, multiple, select, acceptsClear, invalid]

const resultStatus: ResultRootStatus = '500'
const resultSubStatus: ResultSubStatus = resultStatus
const resultProps: ResultRootProps = { status: resultSubStatus, imageSize: 64, animation: false }
const resultSubProps: ResultSubProps = resultProps
// @ts-expect-error Invalid status is not accepted.
const invalidResultStatus: ResultRootStatus = 'offline'
void [resultSubProps, invalidResultStatus]

const confirmGuard: NonNullable<PopconfirmProps['beforeConfirm']> = ({ action }, done, { signal, event }) => {
  const name: 'confirm' = action
  void [name, signal, event]
  done(true)
}
const cancelGuard: NonNullable<PopconfirmProps['beforeCancel']> = ({ action }) => {
  const name: 'cancel' = action
  void name
  return Promise.resolve(true)
}
const popconfirmOptions: PopconfirmProps = { beforeConfirm: confirmGuard, beforeCancel: cancelGuard }
const popconfirmSubOptions: PopconfirmSubProps = popconfirmOptions
// @ts-expect-error Confirm payload cannot be used as a cancel guard.
const invalidCancelGuard: NonNullable<PopconfirmProps['beforeCancel']> = confirmGuard
void [popconfirmSubOptions, invalidCancelGuard]

const tooltipOptions: TooltipOptions = { content: 'Help', placement: 'bottom' }
const tooltipSubOptions: TooltipSubOptions = tooltipOptions
// @ts-expect-error The directive requires textual content.
const invalidTooltipOptions: TooltipOptions = { placement: 'top' }
void [tooltipSubOptions, invalidTooltipOptions]

const popoverSettings: PopoverRootProps = { content: 'Details', autoFitTransformOrigin: false, animationName: 'custom' }
function popoverApi(instance: PopoverRootInstance, reference: HTMLElement) {
  instance.open()
  instance.close()
  instance.resize()
  instance.allowClose()
  instance.getReference()
  instance.focusReference()
  instance.setReference(reference)
  const sub: PopoverSubInstance = instance
  // @ts-expect-error The wrapper does not expose Trigger's internal top-layer check.
  instance.isTopLayer()
  return sub
}
void [popoverSettings, popoverApi]

const hoverOverlayConfig: HoverOverlayProps = { hovering: true, focusing: false }
const hoverHelpers = useHoverOverlay()
hoverHelpers.handleHovering(true)
const hoverState: boolean = hoverHelpers.hovering.value
void [hoverOverlayConfig, hoverOverlayProps, hoverState]

const dateRangeProps: DateRangeProps = { placeholder: ['Start date', 'End date'] }
const timeRangeProps: TimeRangeProps = { placeholder: ['Start time', 'End time'] }
void [dateRangeProps, timeRangeProps]

// These controls expose endpoint placeholders and a label target directly.
type AssertTrue<T extends true> = T
type NoDateInputAttrs = AssertTrue<'inputAttrs' extends keyof DateRangeProps ? false : true>
type NoTimeInputAttrs = AssertTrue<'inputAttrs' extends keyof TimeRangeProps ? false : true>
type NoLabelAttrs = AssertTrue<'labelAttrs' extends keyof import('@cedar-design/ui-vue').FormItemProps ? false : true>

// @ts-expect-error Select values are typed through the modelValue prop.
export type { SelectValue as RootSelectValue } from '@cedar-design/ui-vue'
// @ts-expect-error The component entry follows the same public contract.
export type { SelectValue as SubpathSelectValue } from '@cedar-design/ui-vue/select'
