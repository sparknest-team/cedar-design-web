import { defineComponent, h, KeepAlive, nextTick, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import Tabs, { TabPane } from '..'

const wrappers: Array<{ unmount: () => void }> = []

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((yes, no) => {
    resolve = yes
    reject = no
  })
  return { promise, resolve, reject }
}

function renderTabs(props: Record<string, unknown> = {}) {
  const w = mount(Tabs, {
    attachTo: document.body,
    props,
    slots: {
      default: () => [
        h(TabPane, { name: 'a', title: 'Tab A' }, () => 'Panel A'),
        h(TabPane, { name: 'b', title: 'Tab B' }, () => 'Panel B'),
        h(TabPane, { name: 'c', title: 'Tab C' }, () => 'Panel C'),
      ],
    },
  })
  wrappers.push(w)
  return w
}

function activeTabText(w: ReturnType<typeof mount>) {
  return w
    .findAll('[role="tab"]')
    .filter((tab) => tab.attributes('aria-selected') === 'true')
    .map((tab) => tab.text())
}

afterEach(() => {
  wrappers.splice(0).forEach((w) => w.unmount())
  vi.restoreAllMocks()
})

describe('Tabs beforeChange guard', () => {
  test('vetoes switching synchronously or asynchronously via false or rejection without emitting update:modelValue or change', async () => {
    const beforeChange = vi
      .fn()
      .mockReturnValueOnce(false)
      .mockRejectedValueOnce(new Error('unsaved'))
      .mockResolvedValueOnce(true)

    const w = renderTabs({ defaultValue: 'a', beforeChange })
    const tabs = w.findAll('[role="tab"]')

    await tabs[1].trigger('click')
    await flushPromises()
    expect(beforeChange).toHaveBeenCalledWith('b', 'a')
    expect(activeTabText(w)).toEqual(['Tab A'])
    expect(w.emitted('update:modelValue')).toBeUndefined()
    expect(w.emitted('change')).toBeUndefined()

    await tabs[1].trigger('click')
    await flushPromises()
    expect(activeTabText(w)).toEqual(['Tab A'])
    expect(w.emitted('change')).toBeUndefined()
    expect(w.attributes('aria-busy')).toBeUndefined()

    await tabs[1].trigger('click')
    await flushPromises()
    expect(activeTabText(w)).toEqual(['Tab B'])
    expect(w.emitted('update:modelValue')).toEqual([['b']])
    expect(w.emitted('change')).toEqual([['b']])
  })

  test('sets aria-busy while pending, ignores duplicate clicks to the same target, and allows newer target to supersede', async () => {
    const gateB = deferred<boolean>()
    const gateC = deferred<boolean>()
    const beforeChange = vi.fn((target: string | number) => (target === 'b' ? gateB.promise : gateC.promise))

    const w = renderTabs({ defaultValue: 'a', beforeChange })
    const tabs = w.findAll('[role="tab"]')

    await tabs[1].trigger('click')
    expect(w.attributes('aria-busy')).toBe('true')
    expect(beforeChange).toHaveBeenCalledTimes(1)

    // Clicking the same pending target 'b' again does not invoke beforeChange again
    await tabs[1].trigger('click')
    expect(beforeChange).toHaveBeenCalledTimes(1)

    // Clicking a newer target 'c' supersedes 'b'
    await tabs[2].trigger('click')
    expect(beforeChange).toHaveBeenCalledTimes(2)
    expect(beforeChange).toHaveBeenLastCalledWith('c', 'a')

    // Stale resolution of 'b' is ignored and keeps aria-busy active for 'c'
    gateB.resolve(true)
    await flushPromises()
    expect(activeTabText(w)).toEqual(['Tab A'])
    expect(w.attributes('aria-busy')).toBe('true')
    expect(w.emitted('change')).toBeUndefined()

    // Resolving 'c' completes the switch
    gateC.resolve(true)
    await flushPromises()
    expect(activeTabText(w)).toEqual(['Tab C'])
    expect(w.attributes('aria-busy')).toBeUndefined()
    expect(w.emitted('change')).toEqual([['c']])
  })

  test('cancels pending guard when controlled modelValue updates externally or KeepAlive deactivates', async () => {
    const gate = deferred<boolean>()
    const beforeChange = vi.fn(() => gate.promise)
    const controlled = renderTabs({ modelValue: 'a', beforeChange })

    await controlled.findAll('[role="tab"]')[1].trigger('click')
    expect(controlled.attributes('aria-busy')).toBe('true')

    await controlled.setProps({ modelValue: 'c' })
    expect(controlled.attributes('aria-busy')).toBeUndefined()

    gate.resolve(true)
    await flushPromises()
    expect(controlled.emitted('change')).toBeUndefined()
    expect(activeTabText(controlled)).toEqual(['Tab C'])

    // KeepAlive deactivation cancels pending guard
    const shown = ref(true)
    const keepGate = deferred<boolean>()
    const changed = vi.fn()
    const Child = defineComponent({
      setup: () => () =>
        h(Tabs, { defaultValue: 'a', beforeChange: () => keepGate.promise, onChange: changed }, () => [
          h(TabPane, { name: 'a', title: 'A' }),
          h(TabPane, { name: 'b', title: 'B' }),
        ]),
    })
    const host = mount({ render: () => h(KeepAlive, null, () => (shown.value ? h(Child) : null)) })
    wrappers.push(host)

    await host.findAll('[role="tab"]')[1].trigger('click')
    expect(host.get('.c-tabs').attributes('aria-busy')).toBe('true')
    shown.value = false
    await nextTick()
    keepGate.resolve(true)
    await flushPromises()
    shown.value = true
    await nextTick()
    expect(host.get('.c-tabs').attributes('aria-busy')).toBeUndefined()
    expect(changed).not.toHaveBeenCalled()
  })
})
