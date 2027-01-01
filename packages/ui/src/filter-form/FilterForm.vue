<template>
  <Form
    ref="formRef"
    :model="innerModel"
    :class="classes(n(), [responsiveCols <= 1, n('--stacked')])"
    layout="vertical"
    :rules="rules"
  >
    <Grid
      :col-gap="colGap"
      :row-gap="16"
      :collapsed-rows="responsiveCols <= 2 ? 2 : 1"
      :collapsed="collapsed_"
      :cols="cols"
      v-bind="gridProps"
    >
      <GridItem
        v-for="(item, index) in resolvedFields"
        :key="`${item.field.field}-${index}`"
        v-bind="item.field.gridItemProps"
      >
        <FormItem :field="item.field.field" :label="item.field.label" v-bind="item.field.formItemProps">
          <component
            :is="item.registration.component"
            v-bind="getFieldBind(item)"
            @update:model-value="onFieldValue(item, $event)"
            @keyup.enter="onFieldEnter(item)"
            @blur="onFieldBlur(item)"
          />
        </FormItem>
      </GridItem>

      <GridItem v-if="showSuffixItem" #="{ overflow }" suffix :span="responsiveCols <= 2 ? 2 : actionSpan">
        <FormItem hide-label :class="classes(n('action-item'))">
          <div ref="actionsRef" :class="classes(n('actions'))">
            <Link
              v-if="collapsible && (overflow || !collapsed_)"
              role="button"
              tabindex="0"
              size="sm"
              :aria-expanded="!collapsed_"
              :class="classes(n('collapse'))"
              @click="toggleCollapsed"
              @keydown.enter.prevent="toggleCollapsed"
              @keydown.space.prevent
              @keyup.space.prevent="toggleCollapsed"
            >
              <template #icon>
                <IconDownCircle v-if="collapsed_" />
                <IconUpCircle v-else />
              </template>
              {{ collapsed_ ? t('filterForm.expandMore') : t('filterForm.collapseMore') }}
            </Link>
            <div v-if="$slots.actions" :class="classes(n('action-slot'))">
              <slot name="actions" />
            </div>
          </div>
        </FormItem>
      </GridItem>
    </Grid>
  </Form>
</template>

<script lang="ts" setup>
import { computed, onActivated, onBeforeUnmount, onDeactivated, ref, watch } from 'vue'
import { IconDownCircle, IconUpCircle } from '@cedar-design/icons-vue'
import { getValueByPath, setValueByPath } from '../_utils/get-value-by-path'
import { createNamespace } from '../_utils/global-config'
import { isString } from '../_utils/is'
import { cloneDeep, isEqual } from '../_utils/model-snapshot'
import { useElementResize } from '../_utils/resize-observer'
import Form, { FormItem, type FormInstance } from '../form'
import Grid, { GridItem } from '../grid'
import { useResponsiveState } from '../grid/hook/use-responsive-state'
import type { ResponsiveValue } from '../grid/types'
import { resolveGridCols } from '../grid/validation'
import Link from '../link'
import { filterFormDefaultLocale } from '../locale/defaults/filter-form'
import { useI18n } from '../locale/runtime'
import { filterFormProps } from './props'
import {
  normalizeFieldRegistration,
  type FilterFormEmits,
  type FilterFormField,
  type FilterFormFieldRegistration,
  type FilterFormSlots,
} from './types'

defineOptions({
  name: createNamespace('filter-form').name,
})

const { n, classes } = createNamespace('filter-form')
const props = defineProps(filterFormProps)
const emit = defineEmits<FilterFormEmits>()
const { t } = useI18n(filterFormDefaultLocale)
const slots = defineSlots<FilterFormSlots>()
const formRef = ref<FormInstance>()
const innerModel = ref<Record<string, unknown>>(cloneModel(props.defaultValue))
const collapsed_ = ref(props.collapsed)
/** Grid measures numeric gaps; callers customize this with gridProps.colGap. */
const colGap = 16
const responsiveCols = useResponsiveState(
  computed(() => (props.gridProps?.cols as number | ResponsiveValue | undefined) ?? props.cols),
  1,
)

const showSuffixItem = computed(() => props.collapsible || Boolean(slots.actions))

const actionsRef = ref<HTMLElement>()
const actionSpan = ref(1)

function measureActions() {
  const actions = actionsRef.value
  const grid = actions?.closest<HTMLElement>('.c-grid')
  const view = grid?.ownerDocument.defaultView
  if (!actions || !grid || !view) return
  const width = grid.getBoundingClientRect().width
  if (width <= 0) return
  const cols = resolveGridCols(responsiveCols.value)
  const colGap = parseFloat(view.getComputedStyle(grid).columnGap) || 0
  const actionGap = parseFloat(view.getComputedStyle(actions).columnGap) || 0
  const children = Array.from(actions.children)
  const requiredWidth =
    children.reduce((width, child) => width + child.getBoundingClientRect().width, 0) +
    Math.max(0, children.length - 1) * actionGap
  const columnWidth = (width - (cols - 1) * colGap) / cols
  // Include internal column gaps and tolerate subpixel layout rounding.
  actionSpan.value = Math.min(cols, Math.max(1, Math.ceil((requiredWidth + colGap - 0.5) / (columnWidth + colGap))))
}

useElementResize(
  () => [actionsRef.value?.closest('.c-grid'), actionsRef.value, ...Array.from(actionsRef.value?.children ?? [])],
  () => showSuffixItem.value,
  measureActions,
)
watch(responsiveCols, measureActions, { flush: 'post' })

type PendingChange = { value: Record<string, unknown>; field: string }
let pendingChange: PendingChange | undefined
let changeTimer: ReturnType<typeof setTimeout> | undefined
let active = true
function cancelChange() {
  if (changeTimer !== undefined) clearTimeout(changeTimer)
  changeTimer = undefined
  pendingChange = undefined
}
function emitChange(value: Record<string, unknown>, field: string) {
  cancelChange()
  if (!active) return
  const current = { value, field }
  pendingChange = current
  const publish = () => {
    if (!active || pendingChange !== current) return
    pendingChange = undefined
    changeTimer = undefined
    emit('change', value, field)
  }
  const delay = Number.isFinite(props.changeDebounce) ? Math.max(0, props.changeDebounce) : 0
  if (delay === 0) publish()
  else changeTimer = setTimeout(publish, delay)
}
watch(
  () => props.changeDebounce,
  () => {
    const current = pendingChange
    if (current) emitChange(current.value, current.field)
  },
)
watch(
  innerModel,
  (value) => {
    // Accepted v-model echoes preserve ownership; a different model invalidates the snapshot.
    if (pendingChange && !isEqual(value, pendingChange.value)) cancelChange()
  },
  { deep: true, flush: 'sync' },
)
const stopChange = () => {
  active = false
  cancelChange()
}
onActivated(() => {
  active = true
})
onDeactivated(stopChange)
onBeforeUnmount(stopChange)

watch(
  () => props.modelValue,
  (value) => {
    if (value !== undefined) innerModel.value = cloneModel(value)
  },
  { immediate: true, deep: true },
)

watch(
  () => props.collapsed,
  (value) => {
    collapsed_.value = value
  },
)

/** Match Form's data snapshot policy, including reactive models and Date values. */
function cloneModel(value: Record<string, unknown> | undefined): Record<string, unknown> {
  return cloneDeep(value ?? {})
}

function emitModel() {
  emit('update:modelValue', cloneModel(innerModel.value))
}

function resolveRegistration(field: FilterFormField): FilterFormFieldRegistration | undefined {
  const component = field.component
  if (isString(component)) {
    return normalizeFieldRegistration(props.fieldMap?.[component])
  }
  return normalizeFieldRegistration(component)
}

type ResolvedField = {
  field: FilterFormField
  registration: FilterFormFieldRegistration
}

const resolvedFields = computed((): ResolvedField[] => {
  return (props.fields || [])
    .map((field) => {
      const registration = resolveRegistration(field)
      if (!registration || field.visible === false) {
        return null
      }
      return {
        field,
        registration,
      }
    })
    .filter((item): item is ResolvedField => Boolean(item))
})

function getFieldBind(item: ResolvedField) {
  const { field, registration } = item
  const bind: Record<string, unknown> = {
    ...(registration.defaultProps || {}),
    ...(field.props || {}),
    modelValue: getValueByPath(innerModel.value, field.field),
  }
  return bind
}

function patchFieldValue(fieldPath: string, value: unknown) {
  setValueByPath(innerModel.value, fieldPath, value, { addPath: true })
  emitModel()
}

function onFieldValue(item: ResolvedField, value: unknown) {
  if (!active) return
  patchFieldValue(item.field.field, value)
  if (item.field.autoEmitChange !== false) {
    emitChange(cloneModel(innerModel.value), item.field.field)
  }
}

function onFieldEnter(item: ResolvedField) {
  if (!active) return
  cancelChange()
  emit('change', cloneModel(innerModel.value), item.field.field)
}

function onFieldBlur(item: ResolvedField) {
  if (item.field.autoEmitChange === false) {
    emitChange(cloneModel(innerModel.value), item.field.field)
  }
}

function toggleCollapsed() {
  collapsed_.value = !collapsed_.value
  emit('update:collapsed', collapsed_.value)
}

defineExpose({
  formRef,
})
</script>
