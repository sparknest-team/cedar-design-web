import { nextTick } from 'vue'
import { mount as rawMount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { formItemInjectionKey } from '../../form/context'
import Select from '../../select'
import FieldSelect from '../FieldSelect.vue'
import Search from '../index'

const wrappers = []
const mount = (...args) => {
  const wrapper = rawMount(...args)
  wrappers.push(wrapper)
  return wrapper
}
afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => {
    if (wrapper.exists()) wrapper.unmount()
  })
  document.body.innerHTML = ''
})
function formContext(onChange) {
  return { [formItemInjectionKey]: { disabled: false, readonly: false, eventHandlers: { onChange } } }
}
describe('Search form interaction', () => {
  test('cancel consumes an uncommitted edit without a second blur change', async () => {
    const onChange = vi.fn()
    const wrapper = mount(Search, {
      attachTo: document.body,
      props: { defaultValue: 'before', showAction: true },
      global: { provide: formContext(onChange) },
    })
    const input = wrapper.get('input.c-input__inner')
    input.element.focus()
    await input.setValue('draft')
    await wrapper.vm.$.setupState.state.handleCancel(new Event('click'))
    expect(wrapper.emitted('change').map((args) => args[0])).toEqual([''])
    expect(onChange).toHaveBeenCalledTimes(1)
  })
  test('native attributes and danger status reach the keyword input', async () => {
    const wrapper = mount(Search, {
      attachTo: document.body,
      props: {
        editMode: 'direct',
        recentSearches: ['x'],
        status: 'danger',
        name: 'query',
        autocomplete: 'off',
        'aria-describedby': 'query-help',
      },
    })
    const outer = wrapper.get('input.c-input__inner')
    expect(outer.attributes('name')).toBe('query')
    expect(outer.attributes('aria-invalid')).toBe('true')
    await outer.trigger('focus')
    await nextTick()
    expect(outer.attributes('autocomplete')).toBe('off')
    expect(outer.attributes('aria-describedby')).toBe('query-help')
  })

  test('typing, cancel, fields and history notify the Form once per committed action', async () => {
    const onChange = vi.fn()
    const wrapper = mount(Search, {
      props: {
        defaultValue: 'before',
        showAction: true,
        fields: [
          { value: 'name', label: 'Name' },
          { value: 'id', label: 'ID' },
        ],
        editMode: 'direct',
      },
      global: { provide: formContext(onChange) },
    })
    const state = wrapper.vm.$.setupState.state
    const input = wrapper.get('input.c-input__inner')
    await input.trigger('focus')
    await input.setValue('typed')
    await input.trigger('blur')
    expect(onChange).toHaveBeenCalledTimes(1)
    state.handleCancel(new Event('click'))
    expect(onChange).toHaveBeenCalledTimes(2)
    state.handleFieldChange('id', new Event('change'))
    await nextTick()
    expect(onChange).toHaveBeenCalledTimes(3)
    await state.handleHistorySelect('history', new Event('click'))
    expect(onChange).toHaveBeenCalledTimes(4)
    expect(wrapper.emitted('change').map((args) => args[0])).toEqual(['typed', '', '', 'history'])
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(wrapper.emitted('search')).toHaveLength(1)
    const child = wrapper.findComponent(FieldSelect).findComponent(Select)
    const childContext = child.vm.$.provides[formItemInjectionKey]
    expect(childContext.eventHandlers.onChange).toBeUndefined()
  })
  test('public focus and blur target the keyword input; cancel clears once', async () => {
    const onChange = vi.fn()
    const wrapper = mount(Search, {
      attachTo: document.body,
      props: { defaultValue: 'before', showAction: true, editMode: 'direct', recentSearches: ['before'] },
      global: { provide: formContext(onChange) },
    })
    await wrapper.get('input.c-input__inner').trigger('focus')
    await nextTick()
    const inner = wrapper.get('input').element
    expect(inner).toBeTruthy()
    wrapper.vm.focus()
    await nextTick()
    expect(document.activeElement).toBe(inner)
    const before = wrapper.emitted('blur')?.length ?? 0
    wrapper.vm.blur()
    await nextTick()
    expect(document.activeElement).not.toBe(inner)
    expect(wrapper.emitted('blur')).toHaveLength(before + 1)
    expect(wrapper.emitted('focus').some(([event]) => event.target === inner)).toBe(true)
    await wrapper.get('.c-search__action').trigger('click')
    await nextTick()
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toEqual([['']])
    expect(wrapper.emitted('change')).toHaveLength(1)
    expect(onChange).toHaveBeenCalledTimes(1)
  })
})
