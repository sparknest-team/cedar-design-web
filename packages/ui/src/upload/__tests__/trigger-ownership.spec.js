import { defineComponent, h, KeepAlive, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, test, vi } from 'vitest'
import Upload from '..'

const owners = []
afterEach(() => {
  owners.splice(0).forEach((w) => w.unmount())
  vi.restoreAllMocks()
})

const render = (props, slots) => {
  const w = mount(Upload, { attachTo: document.body, props: { editMode: 'direct', ripple: false, ...props }, slots })
  owners.push(w)
  const click = vi.spyOn(w.get('input[type=file]').element, 'click').mockImplementation(() => {})
  return { w, click }
}

test('a scoped chooser and bubbling default produce one native request', async () => {
  const { w, click } = render(
    {},
    { trigger: ({ chooseFile }) => h('button', { type: 'button', onClick: () => chooseFile() }, 'Choose once') },
  )
  await w.get('button').trigger('click')
  await flushPromises()
  expect(click).toHaveBeenCalledTimes(1)
})

test('interactive custom children own one keyboard entry while decorative custom content retains the wrapper entry', async () => {
  const child = render({}, { trigger: () => h('button', { type: 'button' }, 'Choose') })
  await flushPromises()
  const root = child.w.get('.c-upload__trigger')
  expect(root.attributes('role')).toBeUndefined()
  expect(root.attributes('tabindex')).toBeUndefined()
  await child.w.get('button').trigger('click')
  await flushPromises()
  expect(child.click).toHaveBeenCalledTimes(1)
  child.w.unmount()
  owners.splice(owners.indexOf(child.w), 1)

  const display = render(
    {},
    { trigger: () => [h('svg', { tabindex: -1, 'aria-hidden': 'true' }), h('span', 'Decorative')] },
  )
  await flushPromises()
  const fallback = display.w.get('.c-upload__trigger')
  expect(fallback.attributes('role')).toBe('button')
  expect(fallback.attributes('tabindex')).toBe('0')
  await fallback.trigger('keydown', { key: 'Enter' })
  await flushPromises()
  await fallback.trigger('keydown', { key: ' ' })
  await flushPromises()
  expect(display.click).toHaveBeenCalledTimes(2)
})

test('beforeChoose async guard locks duplicate clicks, shows busy feedback, vetoes on false/reject, and opens picker once on true/void', async () => {
  let resolveGuard
  const beforeChoose = vi.fn(
    () =>
      new Promise((resolve) => {
        resolveGuard = resolve
      }),
  )
  const { w, click } = render({
    beforeChoose,
    reupload: true,
    defaultValue: [{ uid: 'f1', name: 'doc.txt', status: 'success', percent: 100 }],
  })

  await w.get('.c-upload__trigger').trigger('click')
  await w.get('.c-upload__trigger').trigger('click')
  await flushPromises()
  expect(beforeChoose).toHaveBeenCalledTimes(1)
  expect(w.attributes('aria-busy')).toBe('true')

  // Veto with false
  resolveGuard(false)
  await flushPromises()
  expect(w.attributes('aria-busy')).toBeUndefined()
  expect(click).not.toHaveBeenCalled()

  // Veto with rejection
  beforeChoose.mockRejectedValueOnce(new Error('denied'))
  await w.get('.c-upload__trigger').trigger('click')
  await flushPromises()
  expect(click).not.toHaveBeenCalled()

  // Allow with undefined/true on trigger and replacement button
  beforeChoose.mockResolvedValueOnce(undefined)
  await w.get('.c-upload__trigger').trigger('click')
  await flushPromises()
  expect(click).toHaveBeenCalledTimes(1)

  beforeChoose.mockResolvedValueOnce(false)
  await w.get('button[aria-label="替换"]').trigger('click')
  await flushPromises()
  expect(click).toHaveBeenCalledTimes(1)

  beforeChoose.mockResolvedValueOnce(true)
  await w.get('button[aria-label="替换"]').trigger('click')
  await flushPromises()
  expect(click).toHaveBeenCalledTimes(2)
})

test('a child can cancel the fallback and choose after an explicit asynchronous decision', async () => {
  const { w, click } = render(
    {},
    {
      trigger: ({ chooseFile }) =>
        h(
          'button',
          {
            type: 'button',
            onClick: async (event) => {
              event.preventDefault()
              await Promise.resolve()
              await chooseFile()
            },
          },
          'Decide then choose',
        ),
    },
  )
  await w.get('button').trigger('click')
  await flushPromises()
  expect(click).toHaveBeenCalledTimes(1)
})

test('locally changing a custom component updates wrapper semantics', async () => {
  const interactive = ref(true)
  const Child = defineComponent({
    setup: () => () => (interactive.value ? h('button', 'Action') : h('span', 'Display')),
  })
  const { w } = render({}, { trigger: () => h(Child) })
  await flushPromises()
  const trigger = w.get('.c-upload__trigger')
  expect(trigger.attributes('role')).toBeUndefined()
  interactive.value = false
  await flushPromises()
  expect(trigger.attributes('role')).toBe('button')
  interactive.value = true
  await flushPromises()
  expect(trigger.attributes('role')).toBeUndefined()
})

test('an in-flight beforeChoose guard expires across KeepAlive deactivation and cannot open picker late', async () => {
  const shown = ref(true)
  let resolveGuard
  const w = mount(
    {
      render: () =>
        h(KeepAlive, null, () =>
          shown.value
            ? h(Upload, {
                editMode: 'direct',
                ripple: false,
                beforeChoose: () =>
                  new Promise((resolve) => {
                    resolveGuard = resolve
                  }),
              })
            : h('span'),
        ),
    },
    { attachTo: document.body },
  )
  owners.push(w)
  const click = vi.spyOn(w.get('input[type=file]').element, 'click').mockImplementation(() => {})
  await w.get('.c-upload__trigger').trigger('click')
  await flushPromises()
  expect(resolveGuard).toBeTypeOf('function')
  shown.value = false
  await flushPromises()
  shown.value = true
  await flushPromises()
  resolveGuard(true)
  await flushPromises()
  expect(click).not.toHaveBeenCalled()
})

test('a scoped chooser owns the click without also running beforeChoose', async () => {
  const beforeChoose = vi.fn(() => true)
  const { w, click } = render(
    { beforeChoose },
    { trigger: ({ chooseFile }) => h('button', { onClick: () => chooseFile() }, 'Own selection') },
  )
  await w.get('button').trigger('click')
  await flushPromises()
  expect(click).toHaveBeenCalledTimes(1)
  expect(beforeChoose).not.toHaveBeenCalled()
})
