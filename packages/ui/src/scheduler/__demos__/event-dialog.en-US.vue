<template>
  <c-alert
    >{{
      preview
        ? 'Click an event or empty cell to open Popover, Choose Advanced edit for the full editor. Add on the toolbar opens it directly.'
        : 'Click a stacked event once to open its editor.'
    }}
    Save through Scheduler validation. Cancel keeps the existing event.</c-alert
  >
  <c-checkbox v-model="readonly">Read-only view</c-checkbox>
  <c-checkbox v-model="reject">Simulate API save failure</c-checkbox>
  <div @pointerdown.capture="previewId = undefined" @click.capture="captureCell">
    <c-scheduler
      ref="scheduler"
      v-model="events"
      :editable="false"
      default-date="2026-09-22"
      default-mode="week"
      :modes="['week']"
      event-layout="stack"
      :show-sidebar="false"
      :readonly="readonly"
      :preview-event="request?.action === 'create' && (cellOpen || open) ? draft : undefined"
      @range-change="closePreviews"
      :before-change="beforeChange"
      @editor-request="activate"
      @change-error="showError"
    >
      <template v-if="preview" #event="{ event }">
        <EventSummaryPopover
          :open="previewId === event.id"
          :title="event.title"
          @update:open="
            (value) => {
              if (!value && previewId === event.id) previewId = undefined
            }
          "
          @click-outside="previewId === event.id && (previewId = undefined)"
        >
          <span>{{ event.title }}</span>
          <template #content>
            <c-space direction="column" block>
              <c-tag>{{ readonly || event.readonly ? 'Read-only event' : 'Scheduled' }}</c-tag>
              <span>{{ timeRange(event) }}</span>
              <span>{{ event.description || 'No instructions yet' }}</span>
              <span>Station: Shanghai · Owner: Xia Lin</span>
              <c-space>
                <c-button status="primary" @click.stop="advanced(event)">{{
                  readonly || event.readonly ? 'View full details' : 'Advanced edit'
                }}</c-button>
                <c-button @click.stop="previewId = undefined">Close summary</c-button>
              </c-space>
            </c-space>
          </template>
        </EventSummaryPopover>
      </template>
    </c-scheduler>
  </div>
  <EventSummaryPopover
    v-if="preview && draft && request?.action === 'create'"
    :open="cellOpen"
    :target="cellAnchor"
    title="New event"
    @update:open="
      (value) => {
        if (!saving) cellOpen = value
      }
    "
    @click-outside="!saving && (cellOpen = false)"
  >
    <template #content>
      <c-form :model="draft" layout="vertical" @submit="submit()">
        <c-alert v-if="errorMessage" status="danger">{{ errorMessage }}</c-alert>
        <c-form-item label="Task name"><c-input v-model="draft.title" :disabled="saving || readonly" /></c-form-item>
        <p>{{ timeRange(draft) }}</p>
        <c-space>
          <c-button
            :disabled="saving"
            @click="
              () => {
                cellOpen = false
                open = true
              }
            "
            >Advanced edit</c-button
          >
          <c-button :disabled="saving" @click="cellOpen = false">Cancel creation</c-button>
          <c-button status="primary" html-type="submit" :loading="saving" :disabled="readonly">Create event</c-button>
        </c-space>
      </c-form>
    </template>
  </EventSummaryPopover>
  <c-dialog
    v-model:open="open"
    :title="request?.action === 'create' ? 'Create window' : 'Details window'"
    :footer="false"
    :closable="!saving"
    :overlay-closable="!saving"
    :esc-to-close="!saving"
  >
    <template v-if="draft">
      <p>Request source: {{ request?.source }}; Application pages can handle the same request.</p>
      <c-alert v-if="errorMessage" status="danger">{{ errorMessage }}</c-alert>
      <c-form :model="draft" layout="vertical" @submit="submit()">
        <c-form-item label="Task name"
          ><c-input v-model="draft.title" :disabled="request?.readonly || readonly || saving"
        /></c-form-item>
        <c-form-item label="Start"
          ><c-date
            :model-value="draft.start == null ? undefined : schedulerDate(draft.start)"
            @update:model-value="draft.start = $event"
            :show-time="!draft.allDay"
            value-format="Date"
            :disabled="request?.readonly || readonly || saving"
        /></c-form-item>
        <c-form-item label="End (exclusive)"
          ><c-date
            :model-value="draft.end == null ? undefined : schedulerDate(draft.end)"
            @update:model-value="draft.end = $event"
            :show-time="!draft.allDay"
            value-format="Date"
            :disabled="request?.readonly || readonly || saving"
        /></c-form-item>
        <c-form-item label="Work instructions"
          ><c-textarea v-model="draft.description" :disabled="request?.readonly || readonly || saving"
        /></c-form-item>
        <c-space>
          <c-button :disabled="saving" @click="open = false">Cancel</c-button>
          <c-button
            v-if="request?.action === 'edit' && !request.readonly"
            status="danger"
            :disabled="saving"
            @click="submit(true)"
            >Remove</c-button
          >
          <c-button v-if="!request?.readonly" status="primary" html-type="submit" :loading="saving"
            >Confirm save</c-button
          >
        </c-space>
      </c-form>
    </template>
  </c-dialog>
</template>
<script setup lang="ts">
import { computed, defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { getLocale, type PopoverPlacement } from '@cedar-design/ui-vue'
import { Popover } from '@cedar-design/ui-vue/popover'
import type {
  SchedulerBeforeChange,
  SchedulerEditorRequest,
  SchedulerEvent,
  SchedulerInstance,
} from '@cedar-design/ui-vue/scheduler'
import { cloneSchedulerEvent, schedulerDate } from '@cedar-design/ui-vue/scheduler/core'

interface Rect {
  left: number
  top: number
  right: number
  bottom: number
}

function getEventSummaryPosition(
  card: Rect,
  popup: { width: number; height: number },
  viewport: Rect,
  gap = 10,
  margin = 8,
) {
  const left = viewport.left + margin,
    top = viewport.top + margin
  const right = Math.max(left, viewport.right - margin),
    bottom = Math.max(top, viewport.bottom - margin)
  const width = Math.min(popup.width, Math.max(0, right - left)),
    height = Math.min(popup.height, Math.max(0, bottom - top))
  const candidates: { placement: PopoverPlacement; x: number; y: number }[] = [
    { placement: 'right-start', x: card.right + gap, y: card.top },
    { placement: 'left-start', x: card.left - gap - width, y: card.top },
    { placement: 'right-end', x: card.right + gap, y: card.bottom - height },
    {
      placement: 'left-end',
      x: card.left - gap - width,
      y: card.bottom - height,
    },
  ]
  const fitsX = (c: { x: number }) => c.x >= left && c.x + width <= right
  const fitsY = (c: { y: number }) => c.y >= top && c.y + height <= bottom
  let chosen = candidates.find((c) => fitsX(c) && fitsY(c))
  if (!chosen) {
    const sides = candidates.filter(fitsX)
    if (sides.length) {
      const overflow = (c: { y: number }) => Math.max(0, top - c.y) + Math.max(0, c.y + height - bottom)
      chosen = sides.reduce((best, c) => (overflow(c) < overflow(best) ? c : best))
    } else {
      const below = {
        placement: 'bottom-start' as const,
        x: card.left,
        y: card.bottom + gap,
      }
      const above = {
        placement: 'top-start' as const,
        x: card.left,
        y: card.top - gap - height,
      }
      chosen = fitsY(below) ? below : fitsY(above) ? above : bottom - card.bottom >= card.top - top ? below : above
    }
  }
  return {
    ...chosen,
    x: Math.min(Math.max(chosen.x, left), right - width),
    y: Math.min(Math.max(chosen.y, top), bottom - height),
    width,
    height,
  }
}

const EventSummaryPopover = defineComponent({
  props: { open: Boolean, title: String, target: Object as import('vue').PropType<HTMLElement> },
  emits: ['update:open', 'click-outside'],
  setup(props, { emit, slots }) {
    const anchor = shallowRef<HTMLElement>(),
      content = shallowRef<HTMLElement>(),
      reference = shallowRef<HTMLElement>()
    const placement = ref<PopoverPlacement>('right-start'),
      left = ref(0),
      top = ref(0),
      ready = ref(false)
    const maxWidth = ref(360),
      maxHeight = ref(600)
    const popupStyle = computed<import('vue').CSSProperties>(() => ({
      position: 'fixed' as const,
      left: `${left.value}px`,
      top: `${top.value}px`,
      width: '360px',
      maxWidth: `${maxWidth.value}px`,
      maxHeight: `${maxHeight.value}px`,
      overflow: 'auto',
      overflowWrap: 'anywhere' as const,
      boxSizing: 'border-box' as const,
      overscrollBehavior: 'contain',
      visibility: ready.value ? ('visible' as const) : ('hidden' as const),
    }))
    let cleanup = () => {},
      generation = 0
    function stop() {
      generation++
      cleanup()
      cleanup = () => {}
      ready.value = false
    }
    async function start() {
      stop()
      if (!props.open) return
      const version = generation
      await nextTick()
      if (version !== generation) return
      const card = props.target ?? anchor.value?.closest<HTMLElement>('.c-scheduler__event') ?? anchor.value
      const view = card?.ownerDocument.defaultView
      const popup = content.value?.closest<HTMLElement>('[trigger-placement]')
      if (!card || !view || !popup) return
      reference.value = card
      let frame = 0,
        active = true
      const measure = () => {
        if (!active) return
        const viewport = view.visualViewport
        const x = viewport?.offsetLeft ?? 0,
          y = viewport?.offsetTop ?? 0
        const width = viewport?.width ?? view.innerWidth,
          height = viewport?.height ?? view.innerHeight
        maxWidth.value = Math.max(0, width - 16)
        maxHeight.value = Math.max(0, height - 16)
        const result = getEventSummaryPosition(
          card.getBoundingClientRect(),
          {
            width: Math.min(360, maxWidth.value),
            height: Math.min(popup.offsetHeight, maxHeight.value),
          },
          { left: x, top: y, right: x + width, bottom: y + height },
        )
        left.value = result.x
        top.value = result.y
        placement.value = result.placement
        ready.value = true
      }
      const schedule = () => {
        view.cancelAnimationFrame(frame)
        frame = view.requestAnimationFrame(measure)
      }
      const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule)
      observer?.observe(card)
      observer?.observe(popup)
      observer?.observe(content.value!)
      view.addEventListener('resize', schedule)
      view.addEventListener('scroll', schedule, true)
      view.visualViewport?.addEventListener('resize', schedule)
      view.visualViewport?.addEventListener('scroll', schedule)
      cleanup = () => {
        active = false
        view.cancelAnimationFrame(frame)
        observer?.disconnect()
        view.removeEventListener('resize', schedule)
        view.removeEventListener('scroll', schedule, true)
        view.visualViewport?.removeEventListener('resize', schedule)
        view.visualViewport?.removeEventListener('scroll', schedule)
      }
      measure()
      await nextTick()
      if (active) schedule()
    }
    watch(
      () => [props.open, props.target],
      () => (props.open ? void start() : stop()),
    )
    watch(content, () => {
      if (props.open && content.value) void start()
    })
    onMounted(() => {
      if (props.open) void start()
    })
    onBeforeUnmount(stop)
    return () =>
      h(
        Popover,
        {
          open: props.open,
          title: props.title,
          trigger: [],
          reference: reference.value,
          placement: placement.value,
          popupStyle: popupStyle.value,
          showArrow: false,
          autoFitPosition: false,
          'onUpdate:open': (value: boolean) => emit('update:open', value),
          onClickOutside: (event: Event) => emit('click-outside', event),
        },
        {
          default: () => h('span', { ref: anchor }, slots.default?.()),
          content: () => h('div', { ref: content }, slots.content?.()),
        },
      )
  },
})

const scheduler = ref<SchedulerInstance>()
const preview = false
const readonly = ref(false)
const previewId = ref<string>()
const cellOpen = ref(false)
const cellAnchor = shallowRef<HTMLElement>()
function captureCell(event: MouseEvent) {
  cellAnchor.value = (event.target as Element)?.closest<HTMLElement>('[data-scheduler-date]') ?? undefined
}
function closePreviews() {
  previewId.value = undefined
  cellOpen.value = false
}
const events = ref<SchedulerEvent[]>([
  {
    id: 'inspection',
    title: 'Station inspection',
    start: '2026-09-22T09:00:00',
    end: '2026-09-22T12:00:00',
    description: 'Check station parameters, record equipment status and arrange a follow-up.',
  },
  {
    id: 'maintenance',
    title: 'Equipment maintenance',
    start: '2026-09-22T09:30:00',
    end: '2026-09-22T11:30:00',
    description: 'Review the maintenance ticket and confirm downtime with the staff on duty.',
  },
  {
    id: 'training',
    title: 'Staff training',
    start: '2026-09-22T10:00:00',
    end: '2026-09-22T12:30:00',
    description: 'Training overlaps the site inspection. Check staffing.',
  },
])
function timeRange(event: SchedulerEvent) {
  return event.start == null
    ? 'Unscheduled'
    : `${schedulerDate(event.start).toLocaleString(getLocale())} — ${schedulerDate(event.end!).toLocaleTimeString(getLocale(), { hour: '2-digit', minute: '2-digit' })}`
}
function activate(value: SchedulerEditorRequest) {
  closePreviews()
  if (preview && value.action === 'edit') {
    previewId.value = value.event.id
    return
  }
  if (preview && value.action === 'create' && value.source === 'cell' && cellAnchor.value) {
    openEditor(value, false)
    cellOpen.value = true
    return
  }
  openEditor(value)
}
function advanced(event: SchedulerEvent) {
  previewId.value = undefined
  openEditor({
    action: 'edit',
    source: 'event',
    event,
    readonly: readonly.value || !!event.readonly,
  })
}
watch(readonly, () => {
  closePreviews()
  open.value = false
})
const request = ref<SchedulerEditorRequest>()
const draft = ref<SchedulerEvent>()
const open = ref(false)
const saving = ref(false)
const reject = ref(false)
const errorMessage = ref('')
let snapshot: string | undefined
function openEditor(value: SchedulerEditorRequest, showDialog = true) {
  if (open.value || saving.value) return
  request.value = value
  draft.value = cloneSchedulerEvent(value.event)
  snapshot = JSON.stringify(events.value.find((item) => item.id === value.event.id))
  errorMessage.value = ''
  open.value = showDialog
}
const beforeChange: SchedulerBeforeChange = async () => {
  if (reject.value) throw new Error('Simulated save failed. Disable the failure switch and retry.')
  return true
}
function showError(error: unknown) {
  errorMessage.value = error instanceof Error ? error.message : 'Save failed'
}
async function submit(remove = false) {
  if (!draft.value || !request.value || request.value.readonly || readonly.value || saving.value || !scheduler.value)
    return
  if (
    draft.value.id !== request.value.event.id ||
    JSON.stringify(events.value.find((item) => item.id === draft.value!.id)) !== snapshot
  ) {
    errorMessage.value = 'The original event changed. Close and reopen.'
    return
  }
  saving.value = true
  errorMessage.value = ''
  try {
    const success = await scheduler.value.change({
      type: remove ? 'remove' : request.value.action === 'create' ? 'create' : 'update',
      event: cloneSchedulerEvent(draft.value),
    })
    if (success) {
      open.value = false
      cellOpen.value = false
    } else if (!errorMessage.value) errorMessage.value = 'Save canceled or unavailable. Try again.'
  } finally {
    saving.value = false
  }
}
</script>
