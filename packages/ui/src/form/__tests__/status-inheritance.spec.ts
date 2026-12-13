import { h, reactive } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import { semanticStatuses } from '../../_utils/constant'
import AutoComplete from '../../auto-complete'
import Cascader from '../../cascader'
import Checkbox, { CheckboxGroup } from '../../checkbox'
import Color from '../../color'
import ColorPicker from '../../color-picker'
import DateField from '../../date'
import DateRange from '../../date-range'
import FieldDecorator from '../../field-decorator'
import Input, { InputGroup } from '../../input'
import InputNumber from '../../input-number'
import InputTag from '../../input-tag'
import Mention from '../../mention'
import PeopleSelect from '../../people-select'
import Radio, { RadioGroup } from '../../radio'
import Rate from '../../rate'
import Search from '../../search'
import Select from '../../select'
import Slider from '../../slider'
import Switch from '../../switch'
import Textarea from '../../textarea'
import Time from '../../time'
import TimeRange from '../../time-range'
import TreeSelect from '../../tree-select'
import Upload from '../../upload'
import VerificationCode from '../../verification-code'
import Form from '../Form.vue'
import FormItem from '../FormItem.vue'
import { formItemProps } from '../item-props'
import { formProps } from '../props'

test('Form and FormItem omit theme status props while FormItem validateStatus propagates across all form controls', async () => {
  expect('status' in formProps).toBe(false)
  expect('status' in formItemProps).toBe(false)

  const wrapper = mount(Form, {
    props: { editMode: 'direct' },
    slots: {
      default: () => [
        h(FormItem, { label: 'Input', validateStatus: 'warning' }, () => h(Input)),
        h(FormItem, { label: 'Textarea', validateStatus: 'warning' }, () => h(Textarea)),
        h(FormItem, { label: 'InputNumber', validateStatus: 'warning' }, () => h(InputNumber)),
        h(FormItem, { label: 'InputTag', validateStatus: 'warning' }, () => h(InputTag)),
        h(FormItem, { label: 'Mention', validateStatus: 'warning' }, () => h(Mention)),
        h(FormItem, { label: 'Search', validateStatus: 'warning' }, () => h(Search)),
        h(FormItem, { label: 'AutoComplete', validateStatus: 'warning' }, () => h(AutoComplete)),
        h(FormItem, { label: 'Select', validateStatus: 'warning' }, () => h(Select)),
        h(FormItem, { label: 'Cascader', validateStatus: 'warning' }, () => h(Cascader)),
        h(FormItem, { label: 'TreeSelect', validateStatus: 'warning' }, () => h(TreeSelect)),
        h(FormItem, { label: 'PeopleSelect', validateStatus: 'warning' }, () => h(PeopleSelect)),
        h(FormItem, { label: 'Date', validateStatus: 'warning' }, () => h(DateField)),
        h(FormItem, { label: 'DateRange', validateStatus: 'warning' }, () => h(DateRange)),
        h(FormItem, { label: 'Time', validateStatus: 'warning' }, () => h(Time)),
        h(FormItem, { label: 'TimeRange', validateStatus: 'warning' }, () => h(TimeRange)),
        h(FormItem, { label: 'RadioGroup', validateStatus: 'warning' }, () =>
          h(RadioGroup, { options: [{ label: 'A', value: 'a' }] }),
        ),
        h(FormItem, { label: 'CheckboxGroup', validateStatus: 'warning' }, () =>
          h(CheckboxGroup, { options: [{ label: 'A', value: 'a' }] }),
        ),
        h(FormItem, { label: 'Switch', validateStatus: 'warning' }, () => h(Switch)),
        h(FormItem, { label: 'VerificationCode', validateStatus: 'warning' }, () => h(VerificationCode, { length: 4 })),
        h(FormItem, { label: 'Slider', validateStatus: 'warning' }, () => h(Slider)),
        h(FormItem, { label: 'Rate', validateStatus: 'warning' }, () => h(Rate)),
        h(FormItem, { label: 'Upload', validateStatus: 'warning' }, () => h(Upload)),
        h(FormItem, { label: 'Color', validateStatus: 'warning' }, () => h(Color)),
        h(FormItem, { label: 'ColorPicker', validateStatus: 'warning' }, () => h(ColorPicker)),
      ],
    },
  })
  try {
    await flushPromises()
    expect(wrapper.findAll('.c-field-decorator--status-warning').length).toBeGreaterThanOrEqual(15)
    expect(wrapper.find('.c-radio--status-warning').exists()).toBe(true)
    expect(wrapper.find('.c-checkbox--status-warning').exists()).toBe(true)
    expect(wrapper.find('.c-switch--status-warning').exists()).toBe(true)
    expect(wrapper.find('.c-verification-code--status-warning').exists()).toBe(true)
    expect(wrapper.find('.c-slider--status-warning').exists()).toBe(true)
    expect(wrapper.find('.c-rate--status-warning').exists()).toBe(true)
    expect(wrapper.find('.c-upload--status-warning').exists()).toBe(true)
    expect(wrapper.find('.c-color-picker--status-warning').exists()).toBe(true)
    expect(wrapper.find('.c-color-picker-panel--status-warning').exists()).toBe(true)
  } finally {
    wrapper.unmount()
  }
})

test('status precedence follows Control > Group > FormItem(validateStatus) and updates dynamically on validation', async () => {
  const model = reactive({ username: '' })
  const wrapper = mount(Form, {
    props: { model, editMode: 'direct' },
    slots: {
      default: () => [
        h(FormItem, { field: 'username', label: 'Username', required: true }, () => h(Input)),
        h(FormItem, { label: 'ValidationWarning', validateStatus: 'warning' }, () => [
          h(Input),
          h(Input, { status: 'info' }),
          h(Input, { status: 'default' }),
        ]),
        h(FormItem, { label: 'InputGroupOverride', validateStatus: 'warning' }, () =>
          h(InputGroup, { status: 'tertiary' }, () => [h(Input), h(Input, { status: 'danger' })]),
        ),
        h(FormItem, { label: 'ValidationSuccess', validateStatus: 'success' }, () => h(Input)),
        h(FormItem, { label: 'ValidationError', validateStatus: 'error' }, () => [
          h(Input),
          h(Radio, { value: 'a' }, () => 'A'),
          h(Checkbox, { value: 'a' }, () => 'A'),
        ]),
      ],
    },
  })
  try {
    await flushPromises()
    const inputs = wrapper.findAllComponents(Input)
    expect(inputs[0].find('.c-field-decorator--status-danger').exists()).toBe(false)
    expect(inputs[0].find('.c-field-decorator--status-success').exists()).toBe(false)

    await wrapper.vm.validate()
    await flushPromises()
    expect(inputs[0].find('.c-field-decorator--status-danger').exists()).toBe(true)

    model.username = 'Lin'
    await wrapper.vm.validate()
    await flushPromises()
    expect(inputs[0].find('.c-field-decorator--status-success').exists()).toBe(true)

    wrapper.vm.clearValidate('username')
    await flushPromises()
    expect(inputs[0].find('.c-field-decorator--status-success').exists()).toBe(false)

    expect(inputs[1].find('.c-field-decorator--status-warning').exists()).toBe(true)
    expect(inputs[1].get('input').attributes('aria-invalid')).toBeUndefined()
    expect(inputs[2].find('.c-field-decorator--status-info').exists()).toBe(true)
    expect(inputs[3].find('.c-field-decorator--status-default').exists()).toBe(true)
    expect(inputs[4].find('.c-field-decorator--status-tertiary').exists()).toBe(true)
    expect(inputs[5].find('.c-field-decorator--status-danger').exists()).toBe(true)
    expect(inputs[6].find('.c-field-decorator--status-success').exists()).toBe(true)
    expect(inputs[7].find('.c-field-decorator--status-danger').exists()).toBe(true)
    expect(inputs[7].get('input').attributes('aria-invalid')).toBe('true')
    expect(wrapper.find('.c-radio--status-danger').exists()).toBe(true)
    expect(wrapper.find('.c-checkbox--status-danger').exists()).toBe(true)
  } finally {
    wrapper.unmount()
  }
})

test('FieldDecorator omits status modifier when unset and applies all SemanticStatus modifiers', () => {
  const plain = mount(FieldDecorator)
  expect(plain.classes().some((cls) => cls.includes('--status-'))).toBe(false)
  plain.unmount()

  for (const status of semanticStatuses) {
    const decorated = mount(FieldDecorator, { props: { status } })
    expect(decorated.classes()).toContain(`c-field-decorator--status-${status}`)
    decorated.unmount()
  }
})
