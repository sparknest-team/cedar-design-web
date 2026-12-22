import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Planning from '../__demos__/advanced-planning.vue'
import Assignment from '../__demos__/assignment-load.vue'
import Integration from '../__demos__/calendar-integration.vue'
import Independent from '../__demos__/independent-assignments.vue'
import Interaction from '../__demos__/interaction-completion.vue'
import Zoned from '../__demos__/zoned-recurrence.vue'
import Alert from '../../alert'
import Button from '../../button'
import { RadioGroup } from '../../radio'
import Space from '../../space'
import Tag from '../../tag'
import Textarea from '../../textarea'
import Scheduler from '../index'

const global = {
  components: Object.fromEntries([Scheduler, Button, RadioGroup, Space, Alert, Tag, Textarea].map((c) => [c.name!, c])),
}
test.each([Interaction, Assignment, Independent, Planning, Zoned, Integration])(
  'completion demo renders the shared Scheduler without runtime errors',
  async (Demo) => {
    const w = mount(Demo, { global })
    try {
      await flushPromises()
      expect(w.findComponent(Scheduler).exists()).toBe(true)
      expect(w.text().length).toBeGreaterThan(20)
    } finally {
      w.unmount()
    }
  },
)
test('calendar demo exports/imports text and receives a simulated remote revision', async () => {
  const w = mount(Integration, { global })
  const click = async (text: string) => {
    await w
      .findAll('button')
      .find((b) => b.text() === text)!
      .trigger('click')
    await flushPromises()
  }
  try {
    await click('导出 ICS 文本')
    expect(w.getComponent(Textarea).props('modelValue')).toContain('BEGIN:VCALENDAR')
    await click('导入 ICS 文本')
    expect(w.text()).toContain('版本 1')
    await click('模拟远端更新')
    expect(w.text()).toContain('版本 2')
  } finally {
    w.unmount()
  }
})
