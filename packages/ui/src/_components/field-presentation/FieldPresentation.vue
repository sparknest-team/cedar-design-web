<template>
  <div
    v-if="readPretty"
    v-bind="$attrs"
    :class="[n('read'), n(`read--size-${size ?? 'md'}`)]"
    :aria-busy="loading || undefined"
  >
    <slot name="read">{{ (empty ?? !text) ? (emptyText ?? '-') : text }}</slot>
    <PendingFeedback :loading="loading" />
  </div>
  <slot v-else-if="editMode === 'direct'" />
  <template v-else>
    <span ref="anchor" :class="n('anchor')" :style="{ visibility: open ? 'hidden' : undefined }">
      <FieldReference
        v-bind="$attrs"
        :id="open && !retainReferenceIdWhenOpen ? undefined : ($attrs.id as string | undefined)"
        ref="reference"
        :class="n(`reference--size-${size ?? 'md'}`)"
        :edit-mode="editMode"
        :label="label || placeholder"
        :text="empty ? '' : text"
        :placeholder="placeholder"
        :open="open"
        :loading="loading || pending"
        :open-trigger-target="openTriggerTarget"
        :disabled="disabled || readonly || pending"
        :unavailable="!!(disabled || pending)"
        :aria-hidden="open || undefined"
        :tabindex="open ? -1 : undefined"
        @open="requestOpen"
      />
    </span>
    <Teleport v-if="open && position" :to="target" :disabled="popupContainer === false">
      <div
        v-bind="themeScope"
        ref="overlay"
        :dir="readingDirection"
        :class="n('overlay')"
        :style="[position, { zIndex }]"
        @keydown.capture="onKeydownCapture"
        @keydown="onEditorKeydown"
        role="dialog"
        :aria-label="dialogLabel"
        :aria-labelledby="typeof $attrs['aria-labelledby'] === 'string' ? $attrs['aria-labelledby'] : undefined"
        aria-modal="false"
      >
        <EditorPanel
          :popup-container="popupContainer"
          ref="panel"
          compact
          defer-escape
          :intent="intent"
          :label="label"
          :pending="pending"
          :clearable="clearable"
          @clear="$emit('clear')"
          :disabled="disabled || readonly || confirmDisabled"
          :need-confirm="needConfirm"
          :error="error"
          :count="count"
          :limit="limit"
          @confirm="save(false, $event)"
          @cancel="$emit('cancel')"
          ><slot
        /></EditorPanel>
      </div>
    </Teleport>
  </template>
</template>
<script setup lang="ts">
import {
  computed,
  mergeProps,
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  ref,
  watch,
  type CSSProperties,
} from 'vue'
import type { ComponentSize } from '../../_utils/constant'
import { useDirection } from '../../_utils/direction'
import { createNamespace } from '../../_utils/global-config'
import { usePopupContainer, type PopupContainer } from '../../_utils/popup-container'
import { usePopupLayer } from '../../_utils/popup-layer'
import { useVisualSurface } from '../../_utils/visual-surface'
import { useZIndex } from '../../context/zIndex'
import { useThemeScope } from '../../theme-provider/context'
import { provideTriggerInteractionScope } from '../../trigger/interaction'
import PendingFeedback from '../pending-feedback/PendingFeedback.vue'
import type { FieldEditMode } from './context'
import { claimEditing, editingOwner, withEditingTurn } from './editing-owner'
import EditorPanel from './EditorPanel.vue'
import FieldReference from './FieldReference.vue'
import { useFieldTexts } from './texts'

const themeScope = useThemeScope()

defineOptions({
  name: createNamespace('field-presentation').name,
  inheritAttrs: false,
})
const props = defineProps<{
  clearable?: boolean
  commit?: (event?: Event) => unknown | Promise<unknown>
  retainReferenceIdWhenOpen?: boolean
  size?: ComponentSize
  openTriggerTarget?: 'field' | 'icon'
  editMode: FieldEditMode
  empty?: boolean
  emptyText?: string
  readPretty?: boolean
  loading?: boolean
  text?: string
  placeholder?: string
  intent?: 'input' | 'select'
  label?: string
  open?: boolean
  popupContainer?: PopupContainer
  confirmDisabled?: boolean
  pending?: boolean
  disabled?: boolean
  readonly?: boolean
  needConfirm?: boolean
  error?: string
  count?: number
  limit?: number
}>()
const emit = defineEmits<{
  open: [value: boolean]
  confirm: [event?: Event]
  cancel: []
  clear: []
  'editor-ready': []
}>()
const { n } = createNamespace('field-presentation')
const texts = useFieldTexts()
const dialogLabel = computed(() =>
  [props.label, props.placeholder, props.intent === 'input' ? texts.input.value : texts.select.value, 'Edit'].find(
    (value) => typeof value === 'string' && value.trim(),
  ),
)
const target = usePopupContainer(() => props.popupContainer)
const reference = ref<InstanceType<typeof FieldReference>>()
const anchor = ref<HTMLElement>()
const { dir: readingDirection, isRtl } = useDirection(() => anchor.value)
const panel = ref<InstanceType<typeof EditorPanel>>()
const position = ref<CSSProperties>()
const overlay = ref<HTMLElement>()
let observer: ResizeObserver | undefined
let generation = 0
let disposed = false
const active = ref(true)
const layerActive = () => Boolean(props.open && active.value && !props.readPretty && props.editMode !== 'direct')
const { zIndex } = useZIndex(layerActive, 1)
useVisualSurface(
  () => overlay.value,
  () => zIndex.value,
  'positioned',
)
usePopupLayer(layerActive, zIndex, () => anchor.value?.ownerDocument)
const view = () => anchor.value?.ownerDocument.defaultView
let restoreFocus = true
let releaseOwner: (() => void) | undefined
let saving: Promise<boolean> | undefined
let opening = false
const interaction = provideTriggerInteractionScope(computed(layerActive), (event) => {
  if ('composedPath' in event) {
    const path = event.composedPath()
    if ((overlay.value && path.includes(overlay.value)) || (anchor.value && path.includes(anchor.value))) return true
  }
  const node = 'composedPath' in event ? (event.target as Node | null) : event
  return Boolean(node && (overlay.value?.contains(node) || anchor.value?.contains(node)))
})
const owner = { save: () => save(true), focus: () => panel.value?.focus() }
async function requestOpen() {
  if (opening || disposed || props.disabled || props.readonly || props.pending) return
  opening = true
  try {
    const document = anchor.value?.ownerDocument ?? (typeof window !== 'undefined' ? window.document : undefined)
    if (!document) return
    await withEditingTurn(document, async () => {
      const previous = editingOwner(document)
      if (previous && previous !== owner && !(await previous.save())) {
        previous.focus()
        return
      }
      if (!disposed && active.value && !props.disabled && !props.readonly && !props.pending && !props.readPretty) {
        releaseOwner = claimEditing(document, owner)
        emit('open', true)
        await nextTick()
      }
    })
  } finally {
    opening = false
  }
}
function save(outside: boolean, event?: Event): Promise<boolean> {
  if (saving) return saving
  if (!props.open) return Promise.resolve(true)
  if (props.pending || props.disabled || props.readonly || props.confirmDisabled) return Promise.resolve(false)
  restoreFocus = !outside
  saving = (async () => {
    try {
      const result = props.commit ? await props.commit(event) : emit('confirm', event)
      await nextTick()
      const saved = result !== false && !props.open
      if (!saved) {
        restoreFocus = true
        if (!disposed && active.value && props.open) {
          panel.value?.focus()
          await nextTick()
          if (!disposed && props.open) interaction.dismissPopups()
        }
      }
      return saved
    } catch {
      restoreFocus = true
      if (!disposed && active.value && props.open) {
        panel.value?.focus()
        await nextTick()
        if (!disposed && props.open) interaction.dismissPopups()
      }
      return false
    } finally {
      saving = undefined
    }
  })()
  return saving
}
const shadowInsideEvents = new WeakSet<Event>()
let shadowRoots: ShadowRoot[] = []
function markShadowInside(event: Event) {
  if (interaction.contains(event)) shadowInsideEvents.add(event)
}
function refreshShadowRoots() {
  for (const root of shadowRoots) {
    root.removeEventListener('click', markShadowInside, true)
    root.removeEventListener('focusin', markShadowInside, true)
  }
  const roots = new Set<ShadowRoot>()
  for (const element of [anchor.value, overlay.value]) {
    let root = element?.getRootNode()
    while (root && root.nodeType === 11 && 'host' in root) {
      const shadow = root as ShadowRoot
      roots.add(shadow)
      root = shadow.host.getRootNode()
    }
  }
  shadowRoots = [...roots]
  for (const root of shadowRoots) {
    root.addEventListener('click', markShadowInside, true)
    root.addEventListener('focusin', markShadowInside, true)
  }
}
watch([anchor, overlay], refreshShadowRoots, { flush: 'sync' })
// Teleport can move an existing overlay without changing its template ref.
watch([target, () => props.popupContainer], refreshShadowRoots, { flush: 'post' })
function onOutside(event: Event) {
  if (!layerActive() || interaction.contains(event)) return
  // A document listener cannot see a closed shadow root's internal event path.
  // Let its capture listener classify the event before treating it as outside.
  if (shadowRoots.some((root) => event.composedPath().includes(root.host))) {
    const current = generation
    setTimeout(() => {
      if (!disposed && current === generation && layerActive() && !shadowInsideEvents.has(event)) void save(true, event)
    }, 0)
    return
  }
  void save(true, event)
}
function onKeydownCapture(event: KeyboardEvent) {
  if (props.pending) onKeydown(event)
}
function onEditorKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' || event.key === 'Enter') onKeydown(event)
}
function onKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return
  if (event.key === 'Escape') {
    if (props.pending) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    if (interaction.hasOpenPopup()) {
      interaction.escapePopup(event)
      event.preventDefault()
      event.stopPropagation()
      const current = generation
      nextTick(async () => {
        if (disposed || current !== generation || !props.open || interaction.hasOpenPopup()) return
        panel.value?.focus()
        await nextTick()
        if (!disposed && current === generation && props.open) interaction.dismissPopups()
      })
      return
    }
    event.preventDefault()
    event.stopPropagation()
    emit('cancel')
    return
  }
  if (event.key !== 'Enter' || interaction.hasOpenPopup()) return
  const target = event.target as HTMLElement
  if (target.closest('button, [role=button], [type=checkbox], [type=radio]')) return
  if (target.closest('textarea, [contenteditable=true]') && !event.ctrlKey && !event.metaKey) return
  event.preventDefault()
  event.stopPropagation()
  void save(false, event)
}
function place() {
  const element = anchor.value
  const win = view()
  if (!props.open || !element || !win) return
  const rect = element.getBoundingClientRect()
  const style = win.getComputedStyle(element)
  const metric = (name: string, fallback: number) =>
    parseFloat(style.getPropertyValue(`--c-field-presentation-${name}`)) || fallback
  const margin = metric('editor-edge-gap', 8)
  const width = Math.min(
    Math.max(rect.width + metric('editor-action-width', 88), metric('min-width', 280)),
    win.innerWidth - margin * 2,
  )
  const height = overlay.value?.getBoundingClientRect().height || rect.height
  const left = Math.max(margin, Math.min(isRtl.value ? rect.right - width : rect.left, win.innerWidth - width - margin))
  position.value = {
    left: `${left}px`,
    top: `${Math.max(margin, Math.min(rect.top, win.innerHeight - height - margin))}px`,
    width: `${width}px`,
  }
}
function cleanup() {
  generation++
  view()?.removeEventListener('resize', place)
  view()?.removeEventListener('scroll', place, true)
  observer?.disconnect()
  observer = undefined
}
watch(
  [() => props.open, active],
  async ([open, isActive], previous) => {
    cleanup()
    const current = generation
    if (!open || !isActive) {
      releaseOwner?.()
      releaseOwner = undefined
    }
    if (open && isActive && !props.readPretty) {
      restoreFocus = true
      await nextTick()
      if (disposed || current !== generation || !props.open) return
      const document = anchor.value?.ownerDocument ?? (typeof window !== 'undefined' ? window.document : undefined)
      if (document) {
        let admitted = false
        await withEditingTurn(document, async () => {
          if (disposed || current !== generation || !props.open) return
          const previousOwner = editingOwner(document)
          if (previousOwner && previousOwner !== owner && !(await previousOwner.save())) {
            emit('open', false)
            previousOwner.focus()
            return
          }
          if (disposed || current !== generation || !props.open) return
          releaseOwner = claimEditing(document, owner)
          admitted = true
        })
        if (!admitted) return
      }
      await nextTick()
      if (disposed || current !== generation || !props.open) return
      place()
      view()?.addEventListener('resize', place, { passive: true })
      view()?.addEventListener('scroll', place, {
        capture: true,
        passive: true,
      })
      const Observer = view()?.ResizeObserver
      if (Observer && anchor.value) {
        observer = new Observer(place)
        observer.observe(anchor.value)
      }
      await nextTick()
      if (!disposed && current === generation && props.open) {
        if (overlay.value) observer?.observe(overlay.value)
        place()
        panel.value?.focus()
        emit('editor-ready')
      }
    } else {
      position.value = undefined
      if (previous?.[0] && isActive) {
        let consumed = false
        nextTick(() => {
          if (consumed) return
          consumed = true
          if (
            restoreFocus &&
            !disposed &&
            active.value &&
            current === generation &&
            !props.open &&
            !props.readPretty &&
            !props.disabled &&
            !props.readonly
          )
            reference.value?.focus()
        })
      }
    }
  },
  { immediate: true, flush: 'post' },
)
function onOwnedKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && layerActive() && interaction.contains(event)) onKeydown(event)
}
let document: Document | undefined
onMounted(() => {
  document = anchor.value?.ownerDocument ?? (typeof window !== 'undefined' ? window.document : undefined)
  document?.addEventListener('click', onOutside, true)
  document?.addEventListener('focusin', onOutside)
  document?.addEventListener('keydown', onOwnedKeydown)
  if (props.open) place()
})
onActivated(() => {
  active.value = true
})
onDeactivated(() => {
  active.value = false
  cleanup()
})
onBeforeUnmount(() => {
  disposed = true
  for (const root of shadowRoots) {
    root.removeEventListener('click', markShadowInside, true)
    root.removeEventListener('focusin', markShadowInside, true)
  }
  shadowRoots = []
  releaseOwner?.()
  document?.removeEventListener('click', onOutside, true)
  document?.removeEventListener('focusin', onOutside)
  document?.removeEventListener('keydown', onOwnedKeydown)
  cleanup()
})
defineExpose({
  focus: () => (props.open ? panel.value?.focus() : reference.value?.focus()),
  blur: () => panel.value?.blur(),
})
</script>
