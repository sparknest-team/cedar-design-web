<template>
  <div ref="host" class="workbench-shell" @pointerdown.capture="captureDrag" @dragend="endDrag">
    <nav v-if="navigationOpen" class="workbench-nav" aria-label="App navigation">
      <c-button variant="text">Task calendar</c-button>
      <c-button variant="text" @click="navigationOpen = false">Collapse navigation</c-button>
    </nav>
    <c-scheduler
      ref="scheduler"
      class="task-calendar-workbench"
      :model-value="events"
      v-model:date="date"
      mode="week"
      show-now-indicator
      :snap-duration="1"
      :modes="['week']"
      :step="60"
      :start-hour="0"
      :end-hour="24"
      :initial-scroll-minute="420"
      :resources="data.resources"
      :event-layout="workbenchLayout"
      :editable="false"
      :readonly="role === 'viewer'"
      :disabled="saving"
      :preview-event="preview"
      :before-change="prepareMove"
      @change="finishMove"
      @change-error="moveError"
      @editor-request="openEditor"
    >
      <template #toolbar="{ navigate, create }">
        <c-space wrap>
          <c-button :aria-expanded="navigationOpen" @click="navigationOpen = !navigationOpen">Navigation</c-button>
          <c-button aria-label="Previous week" :disabled="saving" @click="navigate(-1)">‹</c-button>
          <c-popover
            trigger="click"
            placement="bottom-start"
            :open="datePickerOpen"
            @update:open="datePickerOpen = $event"
          >
            <c-button :disabled="saving">{{ weekLabel(date) }}</c-button>
            <template #content
              ><c-date-picker :model-value="date" value-format="Date" @update:model-value="chooseDate"
            /></template>
          </c-popover>
          <c-button aria-label="Next week" :disabled="saving" @click="navigate(1)">›</c-button>
          <c-button :disabled="saving" @click="goToday">Today</c-button>
        </c-space>
        <c-button status="primary" :disabled="saving || role === 'viewer'" @click="create"
          >Add attendance record</c-button
        >
      </template>
      <template #sidebar="{ startDrag, cancelDrag, disabled }">
        <div class="workbench-panels">
          <section class="source-panel" aria-label="Select people and devices">
            <strong class="panel-title">People and devices</strong>
            <c-input v-model="query" placeholder="Search people, accounts or devices" clearable :disabled="saving" />
            <div class="panel-scroll source-scroll">
              <c-tree
                :data="sourceTree"
                :checked-values="sourceKeys"
                :expanded-values="expandedSources"
                checkable
                only-check-leaf
                block-node
                :selectable="false"
                :disabled="saving"
                @update:expanded-values="expandedSources = $event"
                @check="checkSources"
              >
                <template #label="node">
                  <span v-if="node.resourceId" class="source-object" :data-owner="node.resourceId">
                    {{ resource(node.resourceId)?.label }}
                    <small v-if="resource(node.resourceId)?.account">{{ resource(node.resourceId)?.account }}</small>
                    <span v-if="resource(node.resourceId)?.managers" class="quick-actions">
                      <c-button
                        v-for="id in resource(node.resourceId)?.managers"
                        :key="id"
                        size="xs"
                        :disabled="saving"
                        :aria-pressed="selected.includes(id)"
                        @click.stop="toggleResource(id)"
                        >{{ resource(id)?.label }} {{ selected.includes(id) ? '−' : '+' }}</c-button
                      >
                    </span>
                  </span>
                  <span v-else>{{ node.label }}</span>
                </template>
              </c-tree>
            </div>
          </section>
          <section class="pending-panel" aria-label="Unassigned tasks">
            <strong
              >Unassigned tasks <c-tag>{{ pending.length }}</c-tag></strong
            >
            <div class="panel-scroll">
              <c-tree
                :data="pendingTree"
                :checked-values="pendingKeys"
                :expanded-values="expandedPending"
                checkable
                only-check-leaf
                block-node
                :selectable="false"
                :disabled="disabled"
                @update:expanded-values="expandedPending = $event"
                @check="checkPending"
              >
                <template #label="node">
                  <div
                    v-if="node.taskId"
                    class="pending-task"
                    :class="deadlineClass(task(node.taskId))"
                    :draggable="!disabled"
                    @dragstart="beginPending(node.taskId, startDrag, $event)"
                    @dragend="
                      () => {
                        cancelDrag()
                        endDrag()
                      }
                    "
                  >
                    <strong>{{ task(node.taskId)?.title }}</strong>
                    <span>{{ resource(task(node.taskId)?.deviceId)?.label }}</span>
                    <span>{{ deadlineText(task(node.taskId)) }}</span>
                    <span
                      >{{ task(node.taskId)?.skill }} / {{ task(node.taskId)?.people }} people /
                      {{ task(node.taskId)?.minutes }} minutes</span
                    >
                    <small>{{ task(node.taskId)?.source }}</small>
                  </div>
                  <span v-else>{{ node.label }}</span>
                </template>
              </c-tree>
              <c-empty v-if="!pendingTree.length" description="No unassigned tasks" />
            </div>
          </section>
        </div>
      </template>
      <template #resource-header="{ date: day }">
        {{ day.toLocaleDateString(getLocale(), { weekday: 'short' }) }}
        {{ day.getDate() }}
      </template>
      <template #column-background="{ date: day }">
        <div
          v-if="dragDeadline && schedulerDateKey(day) > dragDeadline"
          class="deadline-mask"
          aria-label="later than the task deadline"
        />
      </template>
      <template #event="{ event }">
        <div
          class="task-card"
          :data-order-id="event.metadata?.orderId"
          :data-edge="event.metadata?.edge"
          :class="{
            linked: activeOrder === event.metadata?.orderId,
            closed: event.metadata?.closed,
            rest: event.metadata?.kind === 'rest',
          }"
          @mouseenter="hoverOrder = String(event.metadata?.orderId ?? '')"
          @mouseleave="hoverOrder = ''"
          @dragover="allowMerge($event, event)"
          @drop="dropMerge($event, event)"
        >
          <strong>{{ event.title }}</strong>
          <span v-if="event.metadata?.kind !== 'rest'">{{ event.metadata?.counterpart }}</span>
          <span v-if="!event.allDay">{{ time(event.start) }}–{{ time(event.end) }}</span>
        </div>
      </template>
    </c-scheduler>
  </div>
  <c-alert v-if="notice" :status="noticeError ? 'danger' : 'warning'" class="workbench-notice" role="status">{{
    notice
  }}</c-alert>
  <c-space wrap class="workbench-test-controls">
    <span>Integration demo</span>
    <c-select v-model="role" :options="roles" :disabled="saving" style="width: 170px" />
    <c-checkbox v-model="rejectSave" :disabled="saving">Simulate save failure</c-checkbox>
    <c-checkbox v-model="conflict" :disabled="saving">Simulate version conflict</c-checkbox>
    <c-button :disabled="saving" @click="reload">Reload</c-button>
    <c-popover trigger="click" title="Last submitted record DTO" placement="top">
      <c-button>Submit data</c-button>
      <template #content>
        <pre class="payload">{{ lastPayload || 'Not submitted' }}</pre>
      </template>
    </c-popover>
  </c-space>
  <c-dialog
    v-model:open="editorOpen"
    :title="
      draft?.kind === 'rest' ? 'Break schedule' : draft?.version ? 'Attendance details' : 'Create attendance record'
    "
    :footer="false"
    :closable="!saving"
    :overlay-closable="!saving"
    :esc-to-close="!saving"
    @update:open="onEditorVisibility"
  >
    <template v-if="draft">
      <c-alert v-if="editorError" status="danger">{{ editorError }}</c-alert>
      <template v-if="draft.kind === 'rest'">
        <p>{{ resource(draft.personId)?.label }}</p>
        <p>{{ format(draft.start) }} – {{ format(draft.end) }}</p>
        <c-button @click="closeEditor">Close</c-button>
      </template>
      <c-form v-else :model="draft" layout="vertical" @submit="saveDraft()">
        <c-space
          ><c-tag>{{ statuses[draft.status] }}</c-tag
          ><span>{{ draft.id }}</span></c-space
        >
        <c-form-item label="Assignee"
          ><c-select v-model="draft.personId" :options="personOptions" :disabled="readOnly || saving"
        /></c-form-item>
        <c-form-item label="Start"
          ><c-date
            :model-value="new Date(draft.start)"
            value-format="Date"
            :show-time="!draft.allDay"
            :disabled="readOnly || saving"
            @update:model-value="setStart"
        /></c-form-item>
        <c-form-item v-if="draft.allDay" label="End date (exclusive)"
          ><c-date
            :model-value="new Date(draft.end)"
            value-format="Date"
            :disabled="readOnly || saving"
            @update:model-value="setAllDayEnd"
        /></c-form-item>
        <p v-else>Plan end: {{ format(calculatedEnd) }}</p>
        <c-form-item label="Task">
          <div class="detail-task-list">
            <div v-for="(entry, index) in draftTasks" :key="entry.id" class="detail-task" :data-task-id="entry.id">
              <WorkbenchPunches :data="data" :task="entry" :start="taskStart(index)" />
              <div>
                <c-tag>{{ entry.source }}</c-tag> ·
                {{ resource(entry.deviceId)?.label }}
              </div>
              <c-button variant="text" @click="workOrderTask = entry">Ticket details</c-button>
              <c-button v-if="!readOnly" variant="text" :disabled="saving" @click="removeDraftTask(entry.id)"
                >Remove task</c-button
              >
            </div>
            <c-select
              v-if="!readOnly"
              v-model="addTaskId"
              :options="availableTaskOptions"
              placeholder="Select pending tasks for the same device."
              :disabled="saving"
              @update:model-value="addTask"
            />
            <c-button v-if="!readOnly" :disabled="saving || !selectedTasks.length" @click="addSelected"
              >Add checked tasks ({{ selectedTasks.length }})</c-button
            >
          </div>
        </c-form-item>
        <template v-if="draft.status === 'closed'">
          <p v-for="record in linkedPunches" :key="record.id">
            Actual: {{ format(record.start) }} – {{ format(record.end) }}
          </p>
        </template>
        <template v-if="closing && !readOnly">
          <c-divider />
          <c-form-item label="Link check-in">
            <div class="detail-task-list">
              <c-checkbox
                v-for="record in eligiblePunches"
                :key="record.id"
                :model-value="draft.punchIds.includes(record.id)"
                :disabled="saving"
                @update:model-value="togglePunch(record.id, $event)"
                >{{ format(record.start) }} – {{ time(record.end) }}</c-checkbox
              >
              <c-empty v-if="!eligiblePunches.length" description="No matching check-in. Add one manually." />
            </div>
          </c-form-item>
          <c-checkbox v-model="manualPunch" :disabled="saving">Add a check-in manually</c-checkbox>
          <c-form-item v-if="manualPunch" label="Sign in"
            ><c-date v-model="punchStart" value-format="Date" show-time :disabled="saving"
          /></c-form-item>
          <c-form-item v-if="manualPunch" label="Sign out"
            ><c-date v-model="punchEnd" value-format="Date" show-time :disabled="saving"
          /></c-form-item>
        </template>
        <c-space wrap>
          <c-button v-if="!readOnly" html-type="submit" status="primary" :loading="saving">{{
            closing ? 'Confirm closure' : 'Save'
          }}</c-button>
          <c-button
            v-if="!readOnly && draft.version && !closing"
            :disabled="saving || !draft.taskIds.length"
            @click="closing = true"
            >Link check-in and close ticket</c-button
          >
          <c-button v-if="!readOnly && draft.version" status="danger" :disabled="saving" @click="saveDraft(true)"
            >Delete attendance record</c-button
          >
          <c-button :disabled="saving" @click="closeEditor">{{ readOnly ? 'Close' : 'Cancel' }}</c-button>
        </c-space>
      </c-form>
    </template>
  </c-dialog>
  <c-dialog
    :open="!!workOrderTask"
    title="Ticket details"
    :footer="false"
    @update:open="!$event && (workOrderTask = undefined)"
  >
    <template v-if="workOrderTask"
      ><h3>{{ workOrderTask.id }} · {{ workOrderTask.title }}</h3>
      <p>{{ resource(workOrderTask.deviceId)?.label }}</p>
      <p>{{ workOrderTask.skill }} / {{ workOrderTask.people }} people / {{ workOrderTask.minutes }} minutes</p>
      <p>Source: {{ workOrderTask.source }}; Due: {{ workOrderTask.deadline }}</p></template
    >
  </c-dialog>
</template>
<script setup lang="ts">
import { computed, defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue'
import { Empty, getLocale, Popover } from '@cedar-design/ui-vue'
import type {
  SchedulerChangeContext,
  SchedulerEditorRequest,
  SchedulerEventTemplate,
} from '@cedar-design/ui-vue/scheduler'
import {
  addSchedulerDays,
  schedulerDateKey,
  schedulerDay,
  type SchedulerEvent,
  type SchedulerEventLayout,
  type SchedulerResource,
} from '@cedar-design/ui-vue/scheduler/core'
import type { TreeNodeData } from '@cedar-design/ui-vue/tree'

interface WorkbenchResource extends SchedulerResource {
  dimensionId: 'person' | 'device'
  account?: string
  background: string
  skills?: string[]
  managers?: string[]
}

interface WorkbenchTask {
  id: string
  title: string
  deviceId: string
  skill: string
  people: number
  minutes: number
  deadline: string
  source: string
}

interface WorkbenchPunch {
  id: string
  personId: string
  deviceId: string
  start: string
  end: string
}

interface WorkbenchOrder {
  id: string
  version: number
  personId: string
  taskIds: string[]
  start: string
  end: string
  kind: 'work' | 'rest'
  status: 'planned' | 'active' | 'submit' | 'review' | 'closed'
  allDay?: boolean
  rejected?: boolean
  punchIds: string[]
}

interface WorkbenchData {
  resources: WorkbenchResource[]
  tasks: WorkbenchTask[]
  orders: WorkbenchOrder[]
  punches: WorkbenchPunch[]
}

const copyData = <T,>(value: T): T => JSON.parse(JSON.stringify(value))

function weekStart(value: Date) {
  return addSchedulerDays(schedulerDay(value), -((value.getDay() + 6) % 7))
}

function weekLabel(value: Date) {
  const start = weekStart(value),
    end = addSchedulerDays(start, 6)
  const thursday = addSchedulerDays(start, 3)
  const first = weekStart(new Date(thursday.getFullYear(), 0, 4))
  // UTC calendar dates avoid DST skew in ISO week numbering.
  const utc = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const week = Math.round((utc(start) - utc(first)) / 604800000) + 1
  return `${start.getFullYear()} year ${start.getMonth() + 1} Month ${start.getDate()} Day – ${end.getMonth() + 1} Month ${end.getDate()} day (number ${week} Week)`
}

function orderTasks(order: WorkbenchOrder, data: WorkbenchData) {
  return order.taskIds
    .map((id) => data.tasks.find((task) => task.id === id))
    .filter((task): task is WorkbenchTask => !!task)
}

function orderEnd(start: string, tasks: WorkbenchTask[]) {
  return new Date(+new Date(start) + tasks.reduce((sum, task) => sum + task.minutes, 0) * 60000).toISOString()
}

const workbenchLayout: SchedulerEventLayout = ({ column, columns }) => {
  const left = (column * 0.9) / columns
  return {
    left,
    width: Math.min(0.9, Math.max(0.45, 1 - columns * 0.1), 0.9 - left),
  }
}

function projectWorkbench(data: WorkbenchData, selected: readonly string[]): SchedulerEvent[] {
  return data.orders.flatMap((order) => {
    const tasks = orderTasks(order, data)
    const owners = data.resources.filter(
      (resource) =>
        selected.includes(resource.id) &&
        (resource.id === order.personId || tasks.some((task) => task.deviceId === resource.id)),
    )
    const punches = data.punches.filter((punch) => order.punchIds.includes(punch.id))
    const closed = order.status === 'closed'
    const start =
      closed && punches.length ? Math.min(...punches.map((p) => +new Date(p.start))) : +new Date(order.start)
    const end = closed && punches.length ? Math.max(...punches.map((p) => +new Date(p.end))) : +new Date(order.end)
    const acrossDays = schedulerDateKey(new Date(start)) !== schedulerDateKey(new Date(end - 1))
    const allDay = !!order.allDay || acrossDays
    const total = tasks.reduce((sum, task) => sum + task.minutes, 0)
    const blocks: { task?: WorkbenchTask; start: number; end: number }[] = []
    if (allDay || order.kind === 'rest' || !tasks.length) blocks.push({ start, end })
    else {
      let cursor = start
      tasks.forEach((task, index) => {
        const next =
          index === tasks.length - 1
            ? end
            : cursor + (closed ? ((end - start) * task.minutes) / total : task.minutes * 60000)
        blocks.push({ task, start: cursor, end: next })
        cursor = next
      })
    }
    return owners.flatMap((owner) => {
      const visible = blocks.filter(
        (block) => !block.task || owner.dimensionId === 'person' || block.task.deviceId === owner.id,
      )
      return visible.map((block, index): SchedulerEvent => ({
        id: JSON.stringify([order.id, owner.id, block.task?.id ?? 'order']),
        layoutGroupId: JSON.stringify([order.id, owner.id]),
        title: order.kind === 'rest' ? `${owner.label} Rest` : (block.task?.title ?? `Attendance record ${order.id}`),
        start: allDay ? schedulerDateKey(new Date(start)) : new Date(block.start).toISOString(),
        end: allDay
          ? schedulerDateKey(addSchedulerDays(schedulerDay(new Date(end - 1)), 1))
          : new Date(block.end).toISOString(),
        allDay,
        resourceIds: [order.personId, ...new Set(tasks.map((task) => task.deviceId))],
        color: owner.color,
        accentColor: order.rejected ? '#c43d4a' : owner.color,
        backgroundColor: owner.background,
        backgroundPattern: order.kind === 'rest' ? 'diagonal-stripes' : 'solid',
        readonly: closed || order.kind === 'rest',
        resizable: false,
        metadata: {
          orderId: order.id,
          taskId: block.task?.id,
          ownerId: owner.id,
          version: order.version,
          kind: order.kind,
          closed,
          edge:
            visible.length === 1 ? 'single' : index === 0 ? 'first' : index === visible.length - 1 ? 'last' : 'middle',
          counterpart:
            owner.dimensionId === 'person'
              ? (data.resources.find((r) => r.id === block.task?.deviceId)?.label ?? '')
              : (data.resources.find((r) => r.id === order.personId)?.label ?? ''),
        },
      }))
    })
  })
}

function moveWorkbenchOrder(data: WorkbenchData, event: SchedulerEvent, previous: SchedulerEvent) {
  const current = data.orders.find((order) => order.id === event.metadata?.orderId)
  if (!current || event.start == null || previous.start == null)
    throw new Error('Event no longer exists. Refresh to continue.')
  const draft = copyData(current)
  const delta = +new Date(event.start) - +new Date(previous.start)
  draft.start = new Date(+new Date(current.start) + delta).toISOString()
  draft.end = current.allDay
    ? new Date(+new Date(current.end) + delta).toISOString()
    : orderEnd(draft.start, orderTasks(draft, data))
  draft.version = Number(event.metadata?.version)
  return draft
}

function remainingDays(task: WorkbenchTask, now: Date) {
  const a = schedulerDay(task.deadline),
    b = schedulerDay(now)
  return Math.round(
    (Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) /
      86400000,
  )
}

function pendingWorkbenchTasks(data: WorkbenchData, now: Date) {
  const assigned = new Set(data.orders.flatMap((order) => order.taskIds))
  return data.tasks
    .filter((task) => !assigned.has(task.id))
    .sort((a, b) => remainingDays(a, now) - remainingDays(b, now) || a.id.localeCompare(b.id))
}

function nearestPunch(task: WorkbenchTask, start: string, punches: WorkbenchPunch[]) {
  return punches
    .filter((punch) => punch.deviceId === task.deviceId)
    .sort(
      (a, b) => Math.abs(+new Date(a.start) - +new Date(start)) - Math.abs(+new Date(b.start) - +new Date(start)),
    )[0]?.id
}

function createWorkbenchMock(today = new Date()): WorkbenchData {
  const monday = weekStart(today)
  const at = (days: number, hours = 9, minutes = 0) => {
    const date = addSchedulerDays(monday, days)
    date.setHours(hours, minutes, 0, 0)
    return date.toISOString()
  }
  const deadline = (days: number) => schedulerDateKey(addSchedulerDays(today, days))
  const resources: WorkbenchResource[] = [
    {
      id: 'me',
      label: 'Shuai Meng',
      account: 'shuai.meng',
      dimensionId: 'person',
      color: '#466caa',
      background: '#e7eef9',
      skills: ['Inspection', 'Battery', 'Alert'],
    },
    {
      id: 'li',
      label: 'Weidong Li',
      account: 'weidong.li',
      dimensionId: 'person',
      color: '#ad813c',
      background: '#faf1df',
      skills: ['Inspection', 'Battery'],
    },
    {
      id: 'zhang',
      label: 'Zhiqiang Zhang',
      account: 'zhiqiang.zhang',
      dimensionId: 'person',
      color: '#4b8d70',
      background: '#e6f4eb',
      skills: ['Inspection', 'Alert'],
    },
    {
      id: 'station-a',
      label: 'Shanghai Xuhui Station',
      dimensionId: 'device',
      color: '#8670ac',
      background: '#efeaf7',
      managers: ['me', 'li'],
    },
    {
      id: 'station-b',
      label: 'Shanghai Xinzhuang Station',
      dimensionId: 'device',
      color: '#a1657e',
      background: '#f8e9ef',
      managers: ['me', 'zhang'],
    },
    {
      id: 'station-c',
      label: 'Shanghai Hongqiao Station',
      dimensionId: 'device',
      color: '#458c98',
      background: '#e4f2f5',
      managers: ['li', 'zhang'],
    },
  ]
  const tasks: WorkbenchTask[] = Array.from({ length: 15 }, (_, index) => ({
    id: `WO-${101 + index}`,
    title: [
      'Monthly inspection',
      'Bimonthly inspection',
      'Inspect battery scratches',
      'Alert handling',
      'Equipment inspection',
    ][index % 5],
    deviceId: index < 4 ? 'station-a' : index < 7 ? 'station-b' : `station-${['a', 'b', 'c'][index % 3]}`,
    skill: index % 5 === 2 ? 'Battery' : index % 5 === 3 ? 'Alert' : 'Inspection',
    people: 1,
    minutes: [60, 90, 45, 30][index % 4],
    deadline: deadline(index < 7 ? 3 : [-2, 0, 2, 6][index % 4]),
    source: ['Inspection plan', 'Create manually', 'System alert'][index % 3],
  }))
  const order = (
    id: string,
    personId: string,
    taskIds: string[],
    days: number,
    hour: number,
    extra: Partial<WorkbenchOrder> = {},
  ): WorkbenchOrder => ({
    id,
    version: 1,
    personId,
    taskIds,
    kind: 'work',
    status: 'planned',
    start: at(days, hour),
    end: orderEnd(
      at(days, hour),
      tasks.filter((task) => taskIds.includes(task.id)),
    ),
    punchIds: [],
    ...extra,
  })
  const day = (today.getDay() + 6) % 7
  const punches: WorkbenchPunch[] = [
    {
      id: 'punch-1',
      personId: 'me',
      deviceId: 'station-a',
      start: at(day, 8, 12),
      end: at(day, 10, 41),
    },
    {
      id: 'punch-2',
      personId: 'me',
      deviceId: 'station-a',
      start: at(day, 13, 3),
      end: at(day, 14, 30),
    },
    {
      id: 'punch-3',
      personId: 'li',
      deviceId: 'station-b',
      start: at(day, 8, 40),
      end: at(day, 10, 5),
    },
  ]
  const orders = [
    order('ATT-101', 'me', ['WO-101', 'WO-102'], day, 9),
    order('ATT-102', 'me', ['WO-103'], day, 10, {
      rejected: true,
      status: 'active',
    }),
    order('ATT-103', 'me', ['WO-104'], day, 8, {
      status: 'closed',
      punchIds: ['punch-1'],
    }),
    order('ATT-104', 'li', ['WO-105', 'WO-106'], 7, 9),
    order('ATT-105', 'me', ['WO-107'], 1, 0, { allDay: true, end: at(3, 0) }),
    ...[0, 2, 4].map((d, index) =>
      order(`REST-${index}`, ['me', 'li', 'zhang'][index], [], d, 13, {
        kind: 'rest',
        end: at(d, 17),
      }),
    ),
  ]
  return { resources, tasks, orders, punches }
}

interface SaveOptions {
  role: 'dispatcher' | 'viewer'
  fail?: boolean
  conflict?: boolean
}

interface SaveResult {
  data: WorkbenchData
  warnings: string[]
}

function createWorkbenchApi(seed: WorkbenchData, delay = 180) {
  let data = copyData(seed)
  const validate = (draft: WorkbenchOrder, options: SaveOptions, remove = false, manual?: WorkbenchPunch) => {
    if (options.role !== 'dispatcher') throw new Error('This account has view-only access.')
    const old = data.orders.find((order) => order.id === draft.id)
    if ((old?.version ?? 0) !== draft.version) throw new Error('Version out of date. Reload before editing.')
    if (old?.status === 'closed' || old?.kind === 'rest')
      throw new Error('Completed events and breaks cannot be edited.')
    if (remove) return []
    if (draft.kind !== 'work') throw new Error('Break records come from the scheduling system.')
    if (!draft.taskIds.length || new Set(draft.taskIds).size !== draft.taskIds.length)
      throw new Error('Select tasks without duplicates.')
    const tasks = orderTasks(draft, data)
    if (tasks.length !== draft.taskIds.length) throw new Error('Task no longer exists.')
    if (new Set(tasks.map((task) => task.deviceId)).size !== 1)
      throw new Error('An attendance record can contain tasks for only one device.')
    if (data.orders.some((order) => order.id !== draft.id && order.taskIds.some((id) => draft.taskIds.includes(id))))
      throw new Error('Another attendance record already includes this task. Refresh to continue.')
    const person = data.resources.find(
      (resource) => resource.id === draft.personId && resource.dimensionId === 'person',
    )
    if (!person || tasks.some((task) => !person.skills?.includes(task.skill)))
      throw new Error('Assignee lacks the required skill.')
    if (
      !Number.isFinite(+new Date(draft.start)) ||
      !Number.isFinite(+new Date(draft.end)) ||
      +new Date(draft.end) <= +new Date(draft.start)
    )
      throw new Error('Invalid start or end time')
    if (!draft.allDay && draft.end !== orderEnd(draft.start, tasks))
      throw new Error('Calculate the end time using standard working hours.')
    if (draft.status === 'closed') {
      const records = [...data.punches, ...(manual ? [manual] : [])].filter((punch) =>
        draft.punchIds.includes(punch.id),
      )
      if (
        !records.length ||
        records.length !== new Set(draft.punchIds).size ||
        records.some(
          (punch) =>
            punch.personId !== draft.personId ||
            punch.deviceId !== tasks[0].deviceId ||
            !Number.isFinite(+new Date(punch.start)) ||
            !Number.isFinite(+new Date(punch.end)) ||
            +new Date(punch.end) <= +new Date(punch.start),
        )
      )
        throw new Error('Link valid sign-in and sign-out records for this assignee and device.')
      if (manual && data.punches.some((punch) => punch.id === manual.id)) throw new Error('Check-in already exists.')
    }
    const warnings: string[] = []
    if (
      data.orders.some(
        (order) =>
          order.id !== draft.id &&
          order.personId === draft.personId &&
          +new Date(order.start) < +new Date(draft.end) &&
          +new Date(order.end) > +new Date(draft.start),
      )
    )
      warnings.push('Assignments overlap. This assignment has been retained.')
    const minutes =
      tasks.reduce((sum, task) => sum + task.minutes, 0) +
      data.orders
        .filter(
          (order) =>
            order.id !== draft.id &&
            order.personId === draft.personId &&
            schedulerDateKey(order.start) === schedulerDateKey(draft.start),
        )
        .reduce((sum, order) => sum + orderTasks(order, data).reduce((total, task) => total + task.minutes, 0), 0)
    if (minutes > 480) warnings.push('Daily schedule exceeds 8 hours. Assignment retained.')
    if (tasks.some((task) => schedulerDateKey(draft.start) > task.deadline))
      warnings.push('Scheduled after the task deadline. Assignment retained.')
    return warnings
  }
  async function prepare(draftInput: WorkbenchOrder, options: SaveOptions, remove = false, manual?: WorkbenchPunch) {
    const draft = copyData(draftInput),
      record = manual ? copyData(manual) : undefined
    await new Promise((resolve) => setTimeout(resolve, delay))
    if (options.fail) throw new Error('Save failed. Draft and selection retained.')
    if (options.conflict) {
      const old = data.orders.find((order) => order.id === draft.id)
      if (old) old.version++
      throw new Error('Version out of date. Reload before editing.')
    }
    validate(draft, options, remove, record)
    // Commit only after Scheduler accepts the gesture; a canceled/stale gesture has no server side effect.
    return (): SaveResult => {
      const warnings = validate(draft, options, remove, record)
      const next = copyData(data)
      next.orders = next.orders.filter((order) => order.id !== draft.id)
      if (!remove) next.orders.push({ ...draft, version: draft.version + 1 })
      if (record) next.punches.push(record)
      data = next
      return { data: copyData(data), warnings }
    }
  }
  return {
    load: () => copyData(data),
    prepare,
    save: async (draft: WorkbenchOrder, options: SaveOptions, remove = false, manual?: WorkbenchPunch) =>
      (await prepare(draft, options, remove, manual))(),
  }
}

const WorkbenchPunches = defineComponent({
  props: {
    data: { type: Object as PropType<WorkbenchData>, required: true },
    task: { type: Object as PropType<WorkbenchTask>, required: true },
    start: { type: String, required: true },
  },
  setup(props) {
    const list = ref<HTMLElement>()
    const records = computed(() =>
      props.data.punches
        .filter((record) => record.deviceId === props.task.deviceId)
        .sort((a, b) => a.start.localeCompare(b.start)),
    )
    const nearest = computed(() => nearestPunch(props.task, props.start, records.value))
    const format = (value: string) =>
      new Date(value).toLocaleString(getLocale(), {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
    async function reveal(open: boolean) {
      if (!open) return
      await nextTick()
      const item = list.value?.querySelector<HTMLElement>('[data-nearest="true"]')
      if (item && list.value) list.value.scrollTop = item.offsetTop - list.value.offsetTop
    }
    return () =>
      h(
        Popover,
        {
          trigger: ['hover', 'focus'],
          placement: 'right-start',
          title: 'Equipment check-ins',
          'onUpdate:open': reveal,
        },
        {
          default: () =>
            h(
              'span',
              { tabindex: 0, class: 'punch-trigger' },
              `${props.task.title} · ${props.task.skill} / ${props.task.people} people / ${props.task.minutes} minutes`,
            ),
          content: () =>
            h(
              'div',
              { ref: list, class: 'punch-list' },
              records.value.length
                ? records.value.map((record) =>
                    h(
                      'div',
                      {
                        key: record.id,
                        'data-nearest': record.id === nearest.value,
                        class: { nearest: record.id === nearest.value },
                      },
                      [
                        h('strong', props.data.resources.find((person) => person.id === record.personId)?.label),
                        h('div', `Sign in ${format(record.start)}`),
                        h('div', `Sign out ${format(record.end)}`),
                      ],
                    ),
                  )
                : [h(Empty, { description: 'No check-ins' })],
            ),
        },
      )
  },
})

const today = new Date()
const api = createWorkbenchApi(createWorkbenchMock(today))
const data = ref(api.load())
const date = ref(new Date(today))
const role = ref<'dispatcher' | 'viewer'>('dispatcher')
const roles = [
  { value: 'dispatcher', label: 'Dispatcher (editable)' },
  { value: 'viewer', label: 'Viewer (read only)' },
]
const statuses = {
  planned: 'Awaiting departure',
  active: 'Active',
  submit: 'Draft',
  review: 'Pending review',
  closed: 'Completed',
}
const rejectSave = ref(false),
  conflict = ref(false),
  saving = ref(false),
  navigationOpen = ref(false),
  datePickerOpen = ref(false)
const query = ref(''),
  recent = ref<string[]>(['li', 'station-a']),
  selected = ref<string[]>(['me'])
const selectedTasks = ref<string[]>([]),
  draggingTasks = ref<string[]>([]),
  dragDeadline = ref<string>()
const notice = ref(''),
  noticeError = ref(false),
  editorError = ref(''),
  lastPayload = ref('')
const editorOpen = ref(false),
  draft = ref<WorkbenchOrder>(),
  hoverOrder = ref('')
const closing = ref(false),
  manualPunch = ref(false),
  punchStart = ref<Date>(),
  punchEnd = ref<Date>()
const addTaskId = ref<string>(),
  workOrderTask = ref<WorkbenchTask>()
const host = ref<HTMLElement>()
const scheduler = ref()
let opener: HTMLElement | undefined
let sequence = 0
let staged: (() => SaveResult) | undefined
const events = computed(() => projectWorkbench(data.value, selected.value))
const pending = computed(() => pendingWorkbenchTasks(data.value, today))
const resource = (id: unknown) => data.value.resources.find((item) => item.id === id)
const task = (id: unknown) => data.value.tasks.find((item) => item.id === id)
const draftTasks = computed(() => (draft.value ? orderTasks(draft.value, data.value) : []))
const calculatedEnd = computed(() => (draft.value ? orderEnd(draft.value.start, draftTasks.value) : ''))
const readOnly = computed(
  () => role.value === 'viewer' || draft.value?.kind === 'rest' || draft.value?.status === 'closed',
)
const activeOrder = computed(() => (editorOpen.value ? draft.value?.id : hoverOrder.value))
const personOptions = computed(() =>
  data.value.resources.filter((r) => r.dimensionId === 'person').map((r) => ({ value: r.id, label: r.label })),
)
const availableTaskOptions = computed(() =>
  pending.value
    .filter(
      (entry) =>
        !draft.value?.taskIds.includes(entry.id) &&
        (!draftTasks.value.length || entry.deviceId === draftTasks.value[0].deviceId),
    )
    .map((entry) => ({
      value: entry.id,
      label: `${entry.title} · ${resource(entry.deviceId)?.label}`,
    })),
)
const eligiblePunches = computed(() =>
  data.value.punches.filter(
    (record) => record.personId === draft.value?.personId && record.deviceId === draftTasks.value[0]?.deviceId,
  ),
)
const linkedPunches = computed(() => data.value.punches.filter((record) => draft.value?.punchIds.includes(record.id)))
const preview = computed<SchedulerEvent | undefined>(() =>
  editorOpen.value && draft.value?.version === 0
    ? {
        id: 'workbench-draft',
        title: draftTasks.value.map((entry) => entry.title).join(', ') || 'New attendance record',
        start: draft.value.start,
        end: draft.value.allDay
          ? draft.value.end
          : draft.value.taskIds.length
            ? calculatedEnd.value
            : new Date(+new Date(draft.value.start) + 3600000).toISOString(),
        allDay: draft.value.allDay,
        color: resource(draft.value.personId)?.color,
        backgroundColor: resource(draft.value.personId)?.background,
      }
    : undefined,
)

interface Node extends TreeNodeData {
  resourceId?: string
  taskId?: string
  children?: Node[]
}
const group = (key: string, title: string, ids: string[]): Node => ({
  value: key,
  label: title,
  children: ids.map((id) => ({
    value: `${key}/${id}`,
    label: resource(id)?.label,
    resourceId: id,
  })),
})
const sourceTree = computed<Node[]>(() => [
  ...(query.value.trim()
    ? [
        group(
          'search',
          'Search results',
          data.value.resources
            .filter((r) => `${r.label} ${r.account ?? ''}`.toLowerCase().includes(query.value.trim().toLowerCase()))
            .map((r) => r.id),
        ),
      ]
    : []),
  group('self', 'Self', ['me']),
  group('stations', 'My station', ['station-a', 'station-b']),
  group('favorites', 'Favorite', ['station-a', 'station-c']),
  group('recent', 'Recently used', recent.value),
])
const expandedSources = ref<Array<string | number>>(['self', 'stations', 'favorites', 'recent', 'search'])
const sourceKeys = computed(() =>
  sourceTree.value
    .flatMap((node) => node.children ?? [])
    .filter((node) => selected.value.includes(node.resourceId!))
    .map((node) => node.value!),
)
function checkSources(_keys: Array<string | number>, context: { checked?: boolean; node?: Node }) {
  if (saving.value || !context.node) return
  const ids = context.node.resourceId
    ? [context.node.resourceId]
    : (context.node.children ?? []).map((node) => node.resourceId!)
  selected.value = context.checked
    ? [...new Set([...selected.value, ...ids])]
    : selected.value.filter((id) => !ids.includes(id))
  if (context.checked) recent.value = [...new Set([...ids, ...recent.value])].slice(0, 12)
}
function toggleResource(id: string) {
  selected.value = selected.value.includes(id)
    ? selected.value.filter((value) => value !== id)
    : [...selected.value, id]
  recent.value = [...new Set([id, ...recent.value])].slice(0, 12)
}
const pendingTree = computed<Node[]>(() =>
  selected.value.flatMap((id) => {
    const owner = resource(id)
    const ids =
      owner?.dimensionId === 'device'
        ? [id]
        : data.value.resources.filter((r) => r.managers?.includes(id)).map((r) => r.id)
    const tasks = pending.value.filter((entry) => ids.includes(entry.deviceId))
    return tasks.length
      ? [
          {
            value: `pending/${id}`,
            label: owner?.label,
            children: tasks.map((entry) => ({
              value: `pending/${id}/${entry.id}`,
              label: entry.title,
              taskId: entry.id,
            })),
          },
        ]
      : []
  }),
)
const expandedPending = ref<Array<string | number>>(data.value.resources.map((r) => `pending/${r.id}`))
const pendingKeys = computed(() =>
  pendingTree.value
    .flatMap((node) => node.children ?? [])
    .filter((node) => selectedTasks.value.includes(node.taskId!))
    .map((node) => node.value!),
)
function checkPending(_keys: Array<string | number>, context: { checked?: boolean; node?: Node }) {
  if (!context.node) return
  const ids = context.node.taskId ? [context.node.taskId] : (context.node.children ?? []).map((node) => node.taskId!)
  const next = context.checked
    ? [...new Set([...selectedTasks.value, ...ids])]
    : selectedTasks.value.filter((id) => !ids.includes(id))
  if (new Set(next.map((id) => task(id)?.deviceId)).size > 1)
    return showNotice('Select tasks for the same device.', true)
  selectedTasks.value = next
}
const deadlineClass = (entry?: WorkbenchTask) => ({
  overdue: entry && remainingDays(entry, today) < 0,
  urgent: entry && remainingDays(entry, today) >= 0 && remainingDays(entry, today) <= 3,
})
const deadlineText = (entry?: WorkbenchTask) => {
  if (!entry) return ''
  const days = remainingDays(entry, today)
  return days < 0 ? `Overdue ${-days} days` : days === 0 ? 'Due today' : `Remaining ${days} days`
}
function beginPending(
  id: string,
  startDrag: (template: SchedulerEventTemplate, event: DragEvent) => void,
  event: DragEvent,
) {
  const ids = selectedTasks.value.includes(id) ? [...selectedTasks.value] : [id]
  draggingTasks.value = ids
  dragDeadline.value = ids
    .map((key) => task(key)?.deadline ?? '')
    .filter(Boolean)
    .sort()[0]
  startDrag(
    {
      title: ids.map((key) => task(key)?.title).join('、'),
      duration: ids.reduce((sum, key) => sum + (task(key)?.minutes ?? 0), 0),
      metadata: { taskIds: ids },
    },
    event,
  )
}
function captureDrag(event: PointerEvent) {
  const node = (event.target as HTMLElement).closest<HTMLElement>('[data-order-id]')
  const order = data.value.orders.find((item) => item.id === node?.dataset.orderId)
  if (order && order.kind === 'work' && order.status !== 'closed' && role.value !== 'viewer')
    dragDeadline.value = orderTasks(order, data.value)
      .map((entry) => entry.deadline)
      .sort()[0]
}
function endDrag() {
  dragDeadline.value = undefined
  draggingTasks.value = []
}
function allowMerge(event: DragEvent, target: SchedulerEvent) {
  if (draggingTasks.value.length && !target.readonly && !saving.value && role.value !== 'viewer') event.preventDefault()
}
async function dropMerge(event: DragEvent, target: SchedulerEvent) {
  if (!draggingTasks.value.length) return
  event.preventDefault()
  event.stopPropagation()
  const ids = [...draggingTasks.value]
  endDrag()
  const current = data.value.orders.find((order) => order.id === target.metadata?.orderId)
  if (!current || target.readonly || saving.value || role.value === 'viewer')
    return showNotice('Current record cannot be merged.', true)
  const next = copyData(current)
  next.taskIds = [...new Set([...next.taskIds, ...ids])]
  if (!next.allDay) next.end = orderEnd(next.start, orderTasks(next, data.value))
  await persist(next)
}
function openEditor(request: SchedulerEditorRequest) {
  editorError.value = ''
  closing.value = false
  manualPunch.value = false
  addTaskId.value = undefined
  opener = document.activeElement instanceof HTMLElement ? document.activeElement : undefined
  if (request.action === 'edit') {
    const order = data.value.orders.find((item) => item.id === request.event.metadata?.orderId)
    if (!order) return
    draft.value = copyData(order)
  } else {
    const templateIds = request.event.metadata?.taskIds
    const ids = Array.isArray(templateIds)
      ? templateIds.filter((id): id is string => typeof id === 'string')
      : [...selectedTasks.value]
    const start = new Date(request.event.start ?? date.value)
    if (request.source === 'toolbar') start.setHours(9, 0, 0, 0)
    else if (request.source === 'cell') start.setMinutes(0, 0, 0)
    draft.value = {
      id: `ATT-${Date.now()}-${++sequence}`,
      version: 0,
      personId: selected.value.find((id) => resource(id)?.dimensionId === 'person') ?? 'me',
      taskIds: ids,
      start: start.toISOString(),
      end: request.event.allDay
        ? new Date(request.event.end!).toISOString()
        : orderEnd(
            start.toISOString(),
            ids.map(task).filter((entry): entry is WorkbenchTask => !!entry),
          ),
      allDay: request.event.allDay,
      kind: 'work',
      status: 'planned',
      punchIds: [],
    }
  }
  punchStart.value = new Date(draft.value.start)
  punchEnd.value = new Date(draft.value.end)
  editorOpen.value = true
  endDrag()
}
function setStart(value: Date | undefined) {
  if (draft.value && value && Number.isFinite(+value)) draft.value.start = value.toISOString()
}
function setAllDayEnd(value: Date | undefined) {
  if (draft.value && value && Number.isFinite(+value)) draft.value.end = value.toISOString()
}
function addTask(id: string) {
  if (draft.value && id) draft.value.taskIds = [...new Set([...draft.value.taskIds, id])]
  addTaskId.value = undefined
}
function addSelected() {
  if (!draft.value) return
  const ids = [...new Set([...draft.value.taskIds, ...selectedTasks.value])]
  if (new Set(ids.map((id) => task(id)?.deviceId)).size > 1) {
    editorError.value = 'An attendance record can contain tasks for only one device.'
    return
  }
  draft.value.taskIds = ids
}
function removeDraftTask(id: string) {
  if (draft.value) draft.value.taskIds = draft.value.taskIds.filter((value) => value !== id)
}
function taskStart(index: number) {
  return draft.value ? orderEnd(draft.value.start, draftTasks.value.slice(0, index)) : ''
}
function togglePunch(id: string, checked: boolean) {
  if (draft.value)
    draft.value.punchIds = checked
      ? [...new Set([...draft.value.punchIds, id])]
      : draft.value.punchIds.filter((key) => key !== id)
}
function options() {
  const value = {
    role: role.value,
    fail: rejectSave.value,
    conflict: conflict.value,
  }
  conflict.value = false
  return value
}
function accept(result: SaveResult) {
  data.value = result.data
  selectedTasks.value = selectedTasks.value.filter((id) => pending.value.some((entry) => entry.id === id))
  showNotice(result.warnings.join('; ') || 'Saved', false)
}
async function persist(value: WorkbenchOrder, remove = false, manual?: WorkbenchPunch) {
  saving.value = true
  editorError.value = ''
  lastPayload.value = JSON.stringify(
    {
      operation: remove ? 'remove' : 'save',
      order: value,
      manualPunch: manual,
    },
    null,
    2,
  )
  try {
    accept(await api.save(value, options(), remove, manual))
    return true
  } catch (error) {
    editorError.value = error instanceof Error ? error.message : 'Save failed'
    showNotice(editorError.value, true)
    return false
  } finally {
    saving.value = false
  }
}
async function saveDraft(remove = false) {
  if (!draft.value || saving.value || readOnly.value) return
  const value = copyData(draft.value)
  const dissolve = !!value.version && !value.taskIds.length
  if (!value.allDay && value.taskIds.length) value.end = orderEnd(value.start, orderTasks(value, data.value))
  let manual: WorkbenchPunch | undefined
  if (closing.value && !remove && !dissolve) {
    value.status = 'closed'
    if (manualPunch.value) {
      if (
        !punchStart.value ||
        !punchEnd.value ||
        !Number.isFinite(+punchStart.value) ||
        !Number.isFinite(+punchEnd.value)
      ) {
        editorError.value = 'Enter sign-in and sign-out times.'
        return
      }
      manual = {
        id: `punch-${Date.now()}-${++sequence}`,
        personId: value.personId,
        deviceId: draftTasks.value[0]?.deviceId ?? '',
        start: punchStart.value.toISOString(),
        end: punchEnd.value.toISOString(),
      }
      value.punchIds = [...value.punchIds, manual.id]
    }
  }
  if (await persist(value, remove || dissolve, manual)) closeEditor()
}
async function prepareMove(context: SchedulerChangeContext) {
  if (!context.previous || context.type !== 'move') throw new Error('Edit this in attendance details.')
  if (context.event.allDay !== context.previous.allDay) throw new Error('Change all-day events in Details.')
  const next = moveWorkbenchOrder(data.value, context.event, context.previous)
  lastPayload.value = JSON.stringify({ operation: 'move', order: next }, null, 2)
  staged = await api.prepare(next, options())
  return true
}
function finishMove() {
  try {
    if (staged) accept(staged())
  } catch (error) {
    moveError(error)
  } finally {
    staged = undefined
    endDrag()
  }
}
function moveError(error: unknown) {
  staged = undefined
  showNotice(error instanceof Error ? error.message : 'Save failed', true)
  endDrag()
}
function showNotice(message: string, error: boolean) {
  notice.value = message
  noticeError.value = error
}
function reload() {
  data.value = api.load()
  if (draft.value?.version)
    draft.value = copyData(data.value.orders.find((item) => item.id === draft.value?.id) ?? draft.value)
  editorError.value = ''
  showNotice('Reloaded', false)
}
async function onEditorVisibility(open: boolean) {
  if (open) return
  hoverOrder.value = ''
  await nextTick()
  if (opener?.isConnected) opener.focus({ preventScroll: true })
}
function closeEditor() {
  editorOpen.value = false
  void onEditorVisibility(false)
}
async function chooseDate(value: Date | undefined) {
  if (value && Number.isFinite(+value)) date.value = value
  datePickerOpen.value = false
}
async function goToday() {
  date.value = new Date()
  await nextTick()
  const container = host.value?.querySelector<HTMLElement>('.c-scheduler__main')
  const heading = [...(host.value?.querySelectorAll<HTMLElement>('[data-scheduler-heading-date]') ?? [])].find(
    (element) => schedulerDateKey(element.dataset.schedulerHeadingDate!) === schedulerDateKey(new Date()),
  )
  const cell = host.value?.querySelector<HTMLElement>('.c-scheduler__time-cell')
  if (container && cell) {
    container.scrollTop = (cell.getBoundingClientRect().height || 36) * 7
    if (heading) container.scrollLeft = Math.max(0, heading.offsetLeft - 64)
  }
}
const time = (value: SchedulerEvent['start']) =>
  value == null
    ? ''
    : new Date(value).toLocaleTimeString(getLocale(), {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
const format = (value: string) =>
  new Date(value).toLocaleString(getLocale(), {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
const cancelWithEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') endDrag()
}
onMounted(() => {
  window.addEventListener('pointerup', endDrag)
  window.addEventListener('pointercancel', endDrag)
  window.addEventListener('blur', endDrag)
  window.addEventListener('keydown', cancelWithEscape)
})
onBeforeUnmount(() => {
  window.removeEventListener('pointerup', endDrag)
  window.removeEventListener('pointercancel', endDrag)
  window.removeEventListener('blur', endDrag)
  window.removeEventListener('keydown', cancelWithEscape)
})
watch(query, () => {
  if (!expandedSources.value.includes('search')) expandedSources.value.push('search')
})
</script>
<style scoped>
.workbench-shell {
  display: flex;
  min-width: 0;
}
.workbench-nav {
  flex: 0 0 88px;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--c-sys-color-border-default);
}
.task-calendar-workbench {
  min-width: 0;
  flex: 1;
  --c-scheduler-sidebar-width: 420px;
  --c-scheduler-max-height: 650px;
  --c-scheduler-min-height: 650px;
  --c-scheduler-column-min-width: 110px;
  --c-scheduler-gap: 8px;
  --c-scheduler-padding: 10px;
}
.task-calendar-workbench :deep(.c-scheduler__sidebar) {
  padding: 0;
  overflow: hidden;
}
.workbench-panels {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  height: 650px;
  min-height: 0;
}
.source-panel,
.pending-panel {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 12px;
  gap: 12px;
}
.source-panel {
  border-right: 1px solid var(--c-sys-color-border-default);
}
.panel-scroll {
  min-height: 0;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}
.source-object {
  color: var(--c-sys-color-content-primary);
  position: relative;
  display: block;
  white-space: nowrap;
}
.source-object small {
  display: block;
  font-size: 11px;
  color: var(--c-sys-color-content-tertiary);
}
.quick-actions {
  display: none;
  position: absolute;
  right: 0;
  bottom: 100%;
  z-index: 5;
  background: var(--c-sys-color-surface-default);
  box-shadow: 0 2px 8px #0002;
}
.source-object:hover .quick-actions,
.source-object:focus-within .quick-actions,
.source-scroll :deep(.c-tree-node:focus-within) .quick-actions {
  display: flex;
}
.source-scroll :deep(.c-tree-node:has([data-owner='me'])) {
  --c-checkbox-control-color-checked: #466caa;
}
.source-scroll :deep(.c-tree-node:has([data-owner='li'])) {
  --c-checkbox-control-color-checked: #ad813c;
}
.source-scroll :deep(.c-tree-node:has([data-owner='zhang'])) {
  --c-checkbox-control-color-checked: #4b8d70;
}
.source-scroll :deep(.c-tree-node:has([data-owner='station-a'])) {
  --c-checkbox-control-color-checked: #8670ac;
}
.source-scroll :deep(.c-tree-node:has([data-owner='station-b'])) {
  --c-checkbox-control-color-checked: #a1657e;
}
.source-scroll :deep(.c-tree-node:has([data-owner='station-c'])) {
  --c-checkbox-control-color-checked: #458c98;
}
.pending-task {
  color: var(--c-sys-color-content-secondary);
  display: flex;
  flex-direction: column;
  white-space: normal;
  font-size: 12px;
  line-height: 1.5;
  padding: 8px 0;
  cursor: grab;
}
.pending-task.overdue {
  color: #b8434b;
}
.pending-task.urgent {
  color: #a7782d;
}
.task-card {
  color: var(--c-scheduler-event-color);
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-align: left;
}
.task-card > * {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: clip;
  flex-shrink: 0;
  line-height: 16px;
}
.task-card.closed::after {
  content: '';
  position: absolute;
  inset: 0;
  background: #ffffff66;
  pointer-events: none;
}
.task-calendar-workbench :deep(.c-scheduler__event) {
  border: 1px solid var(--c-scheduler-event-color);
  border-left-width: 4px;
  color: var(--c-scheduler-event-color);
  margin-bottom: 0;
}
.task-calendar-workbench :deep(.c-scheduler__event--static) {
  border-left-width: 1px;
}
.task-calendar-workbench :deep(.c-scheduler__positioned-event) {
  padding-top: 0;
  padding-bottom: 0;
}
.task-calendar-workbench :deep(.c-scheduler__event:has([data-edge='first'])) {
  border-bottom: 0;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.task-calendar-workbench :deep(.c-scheduler__event:has([data-edge='middle'])) {
  border-block: 0;
  border-radius: 0;
}
.task-calendar-workbench :deep(.c-scheduler__event:has([data-edge='last'])) {
  border-top: 0;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
.task-calendar-workbench :deep(.c-scheduler__event:has(.linked)) {
  box-shadow: inset 0 0 0 2px currentColor;
}
.task-calendar-workbench :deep(.c-scheduler__event:has(.rest)) {
  border-style: dashed;
}
.task-calendar-workbench :deep(.c-scheduler__event-button) {
  height: 100%;
  align-items: flex-start;
  padding-block: 0;
}
.deadline-mask {
  position: absolute;
  inset: 0;
  background: #66708526;
  pointer-events: none;
}
.detail-task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}
.detail-task {
  padding: 8px 0;
  border-bottom: 1px solid var(--c-sys-color-border-default);
}
.workbench-test-controls,
.workbench-notice {
  margin-top: 12px;
}
.payload {
  max-width: 480px;
  max-height: 300px;
  overflow: auto;
}

.task-calendar-workbench :deep(.c-scheduler__toolbar) {
  padding: 14px 16px;
}
.task-calendar-workbench :deep(.c-scheduler__toolbar .c-button) {
  box-shadow: none;
}
.task-calendar-workbench :deep(.c-scheduler__time-heading) {
  font-weight: 500;
}
.panel-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--c-sys-color-content-primary);
}
.panel-scroll {
  scrollbar-width: thin;
  scrollbar-color: var(--c-sys-color-border-default) transparent;
}
.source-scroll :deep(.c-tree-node-title-text),
.pending-panel :deep(.c-tree-node-title-text) {
  color: var(--c-sys-color-content-secondary);
}
.pending-task {
  border-bottom: 1px solid var(--c-sys-color-border-default);
}
.pending-task > small {
  color: var(--c-sys-color-content-tertiary);
}
.pending-task:active {
  cursor: grabbing;
}
.task-card > :first-child {
  font-weight: 600;
}
.task-card > :not(:first-child) {
  opacity: 0.85;
}
.quick-actions {
  border: 1px solid var(--c-sys-color-border-default);
  border-radius: 6px;
  padding: 4px;
}
.workbench-test-controls {
  padding: 12px 16px;
  background: var(--c-sys-color-surface-muted);
  border-radius: 8px;
}
</style>

<style scoped>
.punch-trigger {
  display: inline-block;
  cursor: help;
}
.punch-list {
  max-height: 240px;
  overflow: auto;
  min-width: 220px;
}
.punch-list > div {
  padding: 8px;
  border-radius: 4px;
}
.nearest {
  background: var(--c-color-primary-light-1);
  outline: 1px solid var(--c-primary-6);
}
</style>
