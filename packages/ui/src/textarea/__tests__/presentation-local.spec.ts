import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, test } from 'vitest'
import Textarea from '..'

const owners: ReturnType<typeof mount>[] = []
afterEach(() => {
  owners.splice(0).forEach((owner) => owner.unmount())
})
test('supported local editor reports one open-change notification per transition', async () => {
  const owner = mount(Textarea, { attachTo: document.body, props: { editMode: 'click', defaultValue: 'draft' } })
  owners.push(owner)
  await owner.get('[role="button"].c-field-presentation__reference').trigger('click')
  await flushPromises()
  expect(owner.emitted('open-change')).toEqual([[true]])
  const cancel = document.body.querySelector('[role="dialog"] footer button:last-child') as HTMLButtonElement
  expect(cancel).toBeTruthy()
  cancel.click()
  await flushPromises()
  expect(owner.emitted('open-change')).toEqual([[true], [false]])
})
test('click and dblclick references use div[role="button"], preserve c-textarea host root, and clear dblclick selection', async () => {
  const owner = mount(Textarea, {
    attachTo: document.body,
    props: { editMode: 'dblclick', size: 'sm', defaultValue: 'hello world' },
  })
  owners.push(owner)
  expect(owner.element.tagName).toBe('DIV')
  expect(owner.classes()).toContain('c-textarea')
  expect(owner.classes()).toContain('c-textarea--dblclick')
  expect(owner.classes()).toContain('c-field-presentation-host')
  const trigger = owner.get('div.c-field-presentation__reference[role="button"]')
  expect(trigger.classes()).toContain('c-field-presentation__reference--size-sm')
  expect(trigger.classes()).not.toContain('c-textarea__reference')

  const range = document.createRange()
  range.selectNodeContents(trigger.element)
  const selection = window.getSelection()!
  selection.removeAllRanges()
  selection.addRange(range)
  expect(selection.isCollapsed).toBe(false)

  await trigger.trigger('dblclick')
  await flushPromises()
  expect(owner.emitted('open-change')).toEqual([[true]])
  expect(selection.isCollapsed).toBe(true)

  const readOwner = mount(Textarea, { props: { readPretty: true, size: 'sm', defaultValue: 'hello world' } })
  owners.push(readOwner)
  expect(readOwner.get('.c-field-presentation__read').classes()).toContain('c-field-presentation__read--size-sm')
})
test('direct native selection and element reference remain exposed', async () => {
  const owner = mount(Textarea, { attachTo: document.body, props: { editMode: 'direct', defaultValue: 'direct' } })
  owners.push(owner)
  await flushPromises()
  owner.vm.focus()
  owner.vm.select()
  const input = owner.get('textarea').element
  expect(owner.vm.textareaRef).toBe(input)
  expect([input.selectionStart, input.selectionEnd]).toEqual([0, 6])
  owner.vm.blur()
})
