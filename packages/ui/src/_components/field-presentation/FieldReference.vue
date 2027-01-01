<template>
  <div
    ref="groupEl"
    :class="n('reference-group')"
    :aria-busy="loading || undefined"
    :title="mergedDisabled ? undefined : hint"
  >
    <output
      v-if="openTriggerTarget === 'icon' && mergedDisabled"
      v-bind="$attrs"
      :id="id"
      :class="[n('reference'), n('reference--icon'), !text && n('reference-placeholder')]"
      :role="typeof $attrs.role === 'string' ? $attrs.role : 'textbox'"
      :aria-readonly="!$attrs.role || $attrs.role === 'textbox' ? true : undefined"
      :aria-disabled="
        unavailable || disabledByFieldset ? true : ($attrs['aria-disabled'] as boolean | 'true' | 'false' | undefined)
      "
      :aria-describedby="describeError($attrs['aria-describedby'])"
      >{{ text || placeholder || '—' }}</output
    >
    <div
      v-else-if="openTriggerTarget === 'icon'"
      v-bind="$attrs"
      :class="[n('reference'), n('reference--icon'), !text && n('reference-placeholder')]"
    >
      {{ text || placeholder || '—' }}
    </div>
    <div
      v-else
      v-bind="$attrs"
      ref="reference"
      :id="id"
      role="button"
      :tabindex="mergedDisabled ? undefined : (($attrs.tabindex as number | string | undefined) ?? 0)"
      :aria-disabled="mergedDisabled ? 'true' : undefined"
      :class="n('reference')"
      :aria-label="label"
      :aria-describedby="describeError($attrs['aria-describedby'])"
      :aria-expanded="open"
      aria-haspopup="dialog"
      :data-field-reference="editMode || 'click'"
      @click="editMode === 'click' && activateClick($event)"
      @dblclick="editMode === 'dblclick' && activateDblclick($event)"
      @keydown="onKeydown"
    >
      <span :class="!text ? n('reference-placeholder') : undefined">{{ text || placeholder || '—' }}</span>
    </div>
    <PendingFeedback :loading="loading" />
    <button
      v-if="!mergedDisabled"
      ref="editButton"
      :id="openTriggerTarget === 'icon' ? id : undefined"
      type="button"
      :class="n('edit')"
      :aria-label="label ? `${editText}：${label}` : editText"
      :aria-labelledby="externalLabelledby ? `${editActionId} ${externalLabelledby}` : undefined"
      :aria-describedby="describeError($attrs['aria-describedby'])"
      :title="editText"
      @click.stop="activateIcon"
      @dblclick.stop
    >
      <span v-if="externalLabelledby" :id="editActionId" :class="n('sr-only')">{{ editText }}</span>
      <IconEdit aria-hidden="true" />
    </button>
  </div>
</template>
<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue'
import { IconEdit } from '@cedar-design/icons-vue/icon-edit'
import { createNamespace } from '../../_utils/global-config'
import { fieldsetDisablesControl, useFieldsetDisabled } from '../../_utils/use-fieldset-disabled'
import { useId } from '../../_utils/vue-compat'
import { useFormErrorDescription } from '../../form/error-description'
import { fieldPresentationDefaultLocale } from '../../locale/defaults/field-presentation'
import { useI18n } from '../../locale/runtime'
import PendingFeedback from '../pending-feedback/PendingFeedback.vue'
import type { FieldEditMode } from './context'

defineOptions({
  name: createNamespace('field-reference').name,
  inheritAttrs: false,
})
const props = defineProps<{
  openTriggerTarget?: 'field' | 'icon'
  id?: string
  editMode?: FieldEditMode
  disabled?: boolean
  unavailable?: boolean
  loading?: boolean
  label?: string
  text?: string
  placeholder?: string
  open?: boolean
}>()
const emit = defineEmits<{ open: [] }>()
const { n } = createNamespace('field-presentation')
const { describe: describeError } = useFormErrorDescription()
const attrs = useAttrs()
const editActionId = `c-field-edit-${useId()}`
const externalLabelledby = computed(() =>
  typeof attrs['aria-labelledby'] === 'string' ? attrs['aria-labelledby'].trim() : '',
)
const groupEl = ref<HTMLDivElement>()
const reference = ref<HTMLDivElement>()
const editButton = ref<HTMLButtonElement>()
const disabledByFieldset = useFieldsetDisabled(groupEl)
const mergedDisabled = computed(() => Boolean(props.disabled || disabledByFieldset.value))
const { t } = useI18n(fieldPresentationDefaultLocale)
const editText = computed(() => t('fieldPresentation.edit'))
const hint = computed(() =>
  t(props.editMode === 'dblclick' ? 'fieldPresentation.doubleClickEdit' : 'fieldPresentation.clickEdit'),
)
function activateIcon() {
  if (mergedDisabled.value || fieldsetDisablesControl(groupEl.value)) return
  emit('open')
}
function activateClick(event: MouseEvent) {
  if (mergedDisabled.value || fieldsetDisablesControl(groupEl.value)) return
  const current = event.currentTarget as HTMLElement
  const selection = current.ownerDocument.getSelection()
  if (event.detail < 2 && selection && !selection.isCollapsed && selection.containsNode(current, true)) return
  emit('open')
}
function activateDblclick(event: MouseEvent) {
  if (mergedDisabled.value || fieldsetDisablesControl(groupEl.value)) return
  const current = event.currentTarget as HTMLElement
  const selection = current.ownerDocument.getSelection()
  if (selection && !selection.isCollapsed && selection.containsNode(current, true)) {
    selection.removeAllRanges()
  }
  emit('open')
}
function onKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || mergedDisabled.value || fieldsetDisablesControl(groupEl.value)) return
  if (event.key === 'Enter' || event.key === ' ' || event.key === 'F2') {
    event.preventDefault()
    emit('open')
  }
}
defineExpose({ focus: () => (reference.value ?? editButton.value)?.focus({ preventScroll: true }) })
</script>
