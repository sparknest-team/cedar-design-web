<template>
  <c-alert>
    Click an event for its summary, then open advanced details. The page loads attendance, tasks and check-ins by
    metadata ID Search, Scheduler Save only the display field and business ID.
  </c-alert>
  <c-scheduler
    v-model="events"
    :editable="false"
    :resources="resources"
    default-date="2026-09-09"
    default-mode="resource-day"
    :start-hour="0"
    :end-hour="24"
    :initial-scroll-minute="420"
    :modes="['resource-day']"
    :show-sidebar="false"
    @editor-request="activate"
  >
    <template #event="{ event }">
      <EventSummaryPopover
        :open="previewId === event.id"
        :title="event.title"
        @update:open="!$event && (previewId = undefined)"
        @click-outside="previewId = undefined"
      >
        <span :class="{ 'completed-event': event.readonly }"> {{ event.title }} · {{ personLabel(event) }} </span>
        <template #content>
          <c-space v-if="orderOf(event)" direction="column" block>
            <c-space>
              <c-tag>{{ statusLabel(orderOf(event)!) }}</c-tag>
              <c-tag>{{ orderOf(event)!.source }}</c-tag>
            </c-space>
            <strong>{{ timeRange(event) }}</strong>
            <span>
              {{ orderOf(event)!.tasks.length }} tasks · {{ totalMinutes(orderOf(event)!) }} minutes · 1 people
            </span>
            <span>Device: {{ deviceLabels(orderOf(event)!) }}</span>
            <span>Last check-in: {{ latestPunch(orderOf(event)!) }}</span>
            <c-space>
              <c-button status="primary" @click.stop="openDetails(event)"> Advanced details </c-button>
              <c-button @click.stop="previewId = undefined">Close</c-button>
            </c-space>
          </c-space>
        </template>
      </EventSummaryPopover>
    </template>
  </c-scheduler>

  <c-dialog v-model:open="detailsOpen" title="Advanced attendance details" :footer="false">
    <template v-if="activeOrder">
      <c-space direction="column" block>
        <c-space>
          <c-tag>{{ statusLabel(activeOrder) }}</c-tag>
          <c-tag>{{ activeOrder.source }}</c-tag>
        </c-space>
        <p>Assignee: {{ resourceLabel(activeOrder.personId) }} · Headcount: 1</p>
        <p>
          Scheduled time: {{ displayTime(activeOrder.plannedStart) }} –
          {{ displayTime(activeOrder.plannedEnd) }}
        </p>
        <p v-if="activeOrder.actualStart">
          Actual time: {{ displayTime(activeOrder.actualStart) }} –
          {{ displayTime(activeOrder.actualEnd) }}
        </p>
        <c-divider />
        <strong>Tasks and tickets</strong>
        <div v-for="task in activeOrder.tasks" :key="task.id">
          <c-link :href="`#work-order-${task.id}`">{{ task.title }}</c-link>
          · Skills {{ skillLabel(task.skill) }} · {{ task.standardMinutes }} minutes
        </div>
        <p>Total standard hours: {{ totalMinutes(activeOrder) }} minutes</p>
        <c-divider />
        <strong>Check-in log</strong>
        <div v-for="record in activeOrder.punchRecords" :key="record.id">
          {{ resourceLabel(record.deviceId) }}： {{ displayTime(record.checkedInAt) }} –
          {{ displayTime(record.checkedOutAt) }}
        </div>
        <c-empty v-if="!activeOrder.punchRecords.length" description="No check-ins" />
        <c-space>
          <c-button @click="detailsOpen = false">Close</c-button>
          <c-button
            v-if="activeOrder.status !== 'closed' && activeOrder.kind !== 'rest'"
            status="primary"
            @click="closeOrder(activeOrder)"
          >
            Close with actual check-in time
          </c-button>
        </c-space>
      </c-space>
    </template>
  </c-dialog>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import {
  getLocale,
  type PopoverPlacement,
  type SchedulerEditorRequest,
  type SchedulerEvent,
  type SchedulerResource,
} from '@cedar-design/ui-vue'
import { Popover } from '@cedar-design/ui-vue/popover'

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

type TaskCalendarTask = {
  id: string
  title: string
  deviceId: string
  skill: string
  standardMinutes: number
}

type TaskCalendarPunchRecord = {
  id: string
  deviceId: string
  checkedInAt: string
  checkedOutAt?: string
}

type TaskCalendarOrder = {
  id: string
  kind: 'work' | 'rest'
  status: 'planned' | 'active' | 'review' | 'closed'
  source?: string
  personId: string
  plannedStart: string
  plannedEnd: string
  actualStart?: string
  actualEnd?: string
  tasks: TaskCalendarTask[]
  punchRecords: TaskCalendarPunchRecord[]
  color: string
}

function toTaskCalendarEvent(order: TaskCalendarOrder): SchedulerEvent {
  const closed = order.status === 'closed'
  const rest = order.kind === 'rest'
  const deviceIds = [...new Set(order.tasks.map((task) => task.deviceId))]
  return {
    id: order.id,
    title: rest ? 'Rest' : order.tasks.map((task) => task.title).join(', ') || 'No theme',
    start: closed && order.actualStart ? order.actualStart : order.plannedStart,
    end: closed && order.actualEnd ? order.actualEnd : order.plannedEnd,
    resourceIds: [order.personId, ...deviceIds],
    readonly: closed || rest,
    color: order.color,
    backgroundColor: rest ? '#f0fff4' : '#e6f4ff',
    backgroundPattern: rest ? 'diagonal-stripes' : 'solid',
    metadata: {
      attendanceOrderId: order.id,
      taskIds: order.tasks.map((task) => task.id),
      typeId: order.kind,
      status: order.status,
    },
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

const resources: SchedulerResource[] = [
  { id: 'person-li', label: 'Weidong Li' },
  { id: 'person-zhang', label: 'Zhiqiang Zhang' },
  { id: 'device-a', label: 'Monthly inspection station A' },
  { id: 'device-c', label: 'Alert dashboard C' },
]
const orders = ref<TaskCalendarOrder[]>([
  {
    id: 'detail-101',
    kind: 'work',
    status: 'review',
    source: 'Device backlog',
    personId: 'person-li',
    plannedStart: '2026-09-09T09:00:00',
    plannedEnd: '2026-09-09T11:00:00',
    tasks: [
      {
        id: 'WO-301',
        title: 'Monthly inspection and parameter review',
        deviceId: 'device-a',
        skill: 'inspection',
        standardMinutes: 120,
      },
    ],
    punchRecords: [
      {
        id: 'punch-1',
        deviceId: 'device-a',
        checkedInAt: '2026-09-09T09:12:00',
        checkedOutAt: '2026-09-09T10:48:00',
      },
    ],
    color: '#1677ff',
  },
  {
    id: 'detail-102',
    kind: 'work',
    status: 'closed',
    source: 'Station manager coverage',
    personId: 'person-zhang',
    plannedStart: '2026-09-09T13:00:00',
    plannedEnd: '2026-09-09T14:00:00',
    actualStart: '2026-09-09T13:08:00',
    actualEnd: '2026-09-09T13:52:00',
    tasks: [
      {
        id: 'WO-302',
        title: 'Alert handling',
        deviceId: 'device-c',
        skill: 'warning',
        standardMinutes: 60,
      },
    ],
    punchRecords: [
      {
        id: 'punch-2',
        deviceId: 'device-c',
        checkedInAt: '2026-09-09T13:08:00',
        checkedOutAt: '2026-09-09T13:52:00',
      },
    ],
    color: '#86909c',
  },
  {
    id: 'detail-rest',
    kind: 'rest',
    status: 'planned',
    source: 'Personal schedule',
    personId: 'person-li',
    plannedStart: '2026-09-09T12:00:00',
    plannedEnd: '2026-09-09T13:00:00',
    tasks: [],
    punchRecords: [],
    color: '#00a854',
  },
])
const events = ref<SchedulerEvent[]>(orders.value.map(toTaskCalendarEvent))
const previewId = ref<string>()
const activeOrderId = ref<string>()
const detailsOpen = ref(false)
const activeOrder = computed(() => orders.value.find((order) => order.id === activeOrderId.value))

function activate(request: SchedulerEditorRequest) {
  if (request.action !== 'edit') return
  previewId.value = request.event.id
  activeOrderId.value = businessId(request.event)
}
function openDetails(event: SchedulerEvent) {
  activeOrderId.value = businessId(event)
  previewId.value = undefined
  detailsOpen.value = true
}
function closeOrder(order: TaskCalendarOrder) {
  const punches = order.punchRecords
  const first = punches[0]?.checkedInAt
  const last = punches.at(-1)?.checkedOutAt
  if (!first || !last) return
  orders.value = orders.value.map((item) =>
    item.id === order.id ? { ...item, status: 'closed', actualStart: first, actualEnd: last } : item,
  )
  events.value = orders.value.map(toTaskCalendarEvent)
}
function businessId(event: SchedulerEvent) {
  return String(event.metadata?.attendanceOrderId ?? event.id)
}
function orderOf(event: SchedulerEvent) {
  return orders.value.find((order) => order.id === businessId(event))
}
function totalMinutes(order: TaskCalendarOrder) {
  return order.tasks.reduce((total, task) => total + task.standardMinutes, 0)
}
function deviceLabels(order: TaskCalendarOrder) {
  return [...new Set(order.tasks.map((task) => resourceLabel(task.deviceId)))].join('、') || 'None'
}
function personLabel(event: SchedulerEvent) {
  return resourceLabel(orderOf(event)?.personId)
}
function resourceLabel(id?: string) {
  return resources.find((resource) => resource.id === id)?.label ?? 'Unknown'
}
function skillLabel(skill: string) {
  return { inspection: 'Inspection', warning: 'Alert handling' }[skill] ?? skill
}
function statusLabel(order: TaskCalendarOrder) {
  if (order.kind === 'rest') return 'Rest'
  return {
    planned: 'Planned',
    active: 'Running',
    review: 'Awaiting closure',
    closed: 'Completed',
  }[order.status]
}
function latestPunch(order: TaskCalendarOrder) {
  const record = order.punchRecords.at(-1)
  return record ? `${displayTime(record.checkedInAt)} – ${displayTime(record.checkedOutAt)}` : 'None'
}
function timeRange(event: SchedulerEvent) {
  return `${displayTime(event.start)} – ${displayTime(event.end)}`
}
function displayTime(value?: string | number | Date) {
  return value == null
    ? 'Not recorded'
    : new Date(value).toLocaleString(getLocale(), {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
}
</script>

<style scoped>
.completed-event {
  opacity: 0.55;
}
</style>
