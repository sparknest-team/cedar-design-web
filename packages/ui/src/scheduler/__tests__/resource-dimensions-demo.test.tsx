import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Demo from '../__demos__/resource-dimensions.vue'
import Alert from '../../alert'
import Button from '../../button'
import { RadioGroup } from '../../radio'
import Space from '../../space'
import Tag from '../../tag'
import Picker from '../components/SchedulerResourceSelect.vue'
import Scheduler from '../index'

test('station and person demo combines filters and changes display dimension independently', async () => {
  const w = mount(Demo, {
    global: {
      components: Object.fromEntries([Scheduler, Button, RadioGroup, Space, Alert, Tag].map((c) => [c.name!, c])),
    },
  })
  const click = async (label: string) => {
    const button = w.findAll('button').find((b) => b.text() === label)
    if (button) {
      await button.trigger('click')
    } else {
      await w
        .findAll('label.c-radio')
        .find((r) => r.text() === label)!
        .get('input[type="radio"]')
        .setValue(true)
    }
    await flushPromises()
  }
  try {
    await flushPromises()
    expect(w.text()).toContain('匹配 2 / 5 条任务')
    await click('两站 + 小陈')
    expect(w.text()).toContain('匹配 3 / 5 条任务')
    await click('按人展示')
    expect(w.getComponent(Scheduler).props('resourceDimension')).toBe('person')
    expect(w.getComponent(Scheduler).props('modelValue')).toHaveLength(5)
    await click('清空维度筛选')
    expect(w.text()).toContain('匹配 5 / 5 条任务')
    w.findAllComponents(Picker)
      .find((p) => p.props('dimensionId') === 'station')!
      .vm.$emit('update:modelValue', ['station:south'])
    await flushPromises()
    expect(w.text()).toContain('匹配 2 / 5 条任务')
    expect(w.getComponent(Scheduler).props('resourceFilters')).toEqual({
      station: ['station:south'],
    })
  } finally {
    w.unmount()
    document.body.innerHTML = ''
  }
})
