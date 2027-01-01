import { h, nextTick } from 'vue'
import enSubpathUpper, { cedarEnUS } from '@cedar-design/ui-vue/locale/en-US'
import * as enSubpathLower from '@cedar-design/ui-vue/locale/en-us'
import faSubpathUpper, { cedarFaIR } from '@cedar-design/ui-vue/locale/fa-IR'
import * as faSubpathLower from '@cedar-design/ui-vue/locale/fa-ir'
import jaSubpathUpper, { cedarJaJP } from '@cedar-design/ui-vue/locale/ja-JP'
import * as enSubpathLang from '@cedar-design/ui-vue/locale/lang/en-us'
import * as zhSubpathLang from '@cedar-design/ui-vue/locale/lang/zh-cn'
import zhSubpathUpper, { cedarZhCN } from '@cedar-design/ui-vue/locale/zh-CN'
import * as zhSubpathLower from '@cedar-design/ui-vue/locale/zh-cn'
import zhHKSubpathUpper, { cedarZhHK } from '@cedar-design/ui-vue/locale/zh-HK'
import zhTWSubpathUpper, { cedarZhTW } from '@cedar-design/ui-vue/locale/zh-TW'
import * as zhTWSubpathLower from '@cedar-design/ui-vue/locale/zh-tw'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import Alert from '../../alert'
import ConfigProvider from '../../config-provider'
import CDate, { DatePicker } from '../../date'
import Empty from '../../empty'
import Form, { FormItem } from '../../form'
import Input from '../../input'
import Scheduler from '../../scheduler'
import { addI18nMessages, getLocale, useLocale } from '../runtime'

// NOTE: This test file deliberately never imports `src/locale/index.ts` or root `src/index.ts`,
// ensuring `I18N_MESSAGES` starts completely empty in this isolated worker.
const wrappers: VueWrapper[] = []

afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount())
  useLocale('zh-CN')
  document.body.innerHTML = ''
})

describe('3-layer on-demand i18n governance', () => {
  test('renders standalone components with modular zh-CN default slices BEFORE locale/index is imported', async () => {
    expect(getLocale()).toBe('zh-CN')

    const emptyWrapper = mount(Empty)
    wrappers.push(emptyWrapper)
    expect(emptyWrapper.text()).toContain('暂无数据')

    const alertWrapper = mount(Alert, { props: { closable: true }, slots: { default: '通知' } })
    wrappers.push(alertWrapper)
    expect(alertWrapper.get('[role="button"]').attributes('aria-label')).toBe('关闭')

    const schedulerWrapper = mount(Scheduler, {
      props: {
        defaultMode: 'agenda',
        defaultDate: '2026-09-09',
        defaultValue: [],
      },
    })
    wrappers.push(schedulerWrapper)
    expect(schedulerWrapper.attributes('aria-label')).toBe('任务日程')
    expect(schedulerWrapper.text()).toContain('新建日程')

    const dateFieldWrapper = mount(CDate)
    wrappers.push(dateFieldWrapper)
    expect(dateFieldWrapper.get('input').attributes('placeholder')).toBe('请选择日期')

    const datePanelWrapper = mount(DatePicker)
    wrappers.push(datePanelWrapper)
    expect(datePanelWrapper.text()).toContain('此刻')

    const model = { username: '' }
    const formWrapper = mount({
      render: () =>
        h(
          Form,
          { model },
          {
            default: () =>
              h(
                FormItem,
                { field: 'username', label: '用户名', rules: [{ required: true }] },
                { default: () => h(Input, { modelValue: model.username }) },
              ),
          },
        ),
    })
    wrappers.push(formWrapper)
    const formVm = formWrapper.findComponent(Form).vm as any
    await formVm.validate()
    await flushPromises()
    expect(formWrapper.text()).toContain('username 是必填项')
  })

  test('supports subpath language pack imports with ConfigProvider without importing locale/index', async () => {
    expect(enSubpathUpper).toBe(cedarEnUS)
    expect(enSubpathLower.cedarEnUS).toBe(cedarEnUS)
    expect(enSubpathLang.cedarEnUS).toBe(cedarEnUS)
    expect(zhSubpathUpper).toBe(cedarZhCN)
    expect(zhSubpathLower.cedarZhCN).toBe(cedarZhCN)
    expect(zhSubpathLang.cedarZhCN).toBe(cedarZhCN)
    expect(zhTWSubpathUpper).toBe(cedarZhTW)
    expect(zhTWSubpathLower.cedarZhTW).toBe(cedarZhTW)
    expect(zhHKSubpathUpper).toBe(cedarZhHK)
    expect(jaSubpathUpper).toBe(cedarJaJP)
    expect(faSubpathUpper).toBe(cedarFaIR)
    expect(faSubpathLower.cedarFaIR).toBe(cedarFaIR)

    const rtlWrapper = mount({
      render: () =>
        h(
          ConfigProvider,
          { locale: cedarFaIR, dir: 'rtl' },
          {
            default: () => [
              h(Empty),
              h(Alert, { closable: true }, { default: () => 'اعلان' }),
              h(Scheduler, { defaultMode: 'agenda', defaultDate: '2026-09-09', defaultValue: [] }),
            ],
          },
        ),
    })
    wrappers.push(rtlWrapper)
    expect(rtlWrapper.findComponent(Empty).text()).toContain('داده‌ای وجود ندارد')
    expect(rtlWrapper.findComponent(Alert).get('[role="button"]').attributes('aria-label')).toBe('بستن')
    expect(rtlWrapper.findComponent(Scheduler).attributes('aria-label')).toBe('برنامه زمان‌بندی')

    const model = { username: '' }
    const wrapper = mount({
      render: () =>
        h(
          ConfigProvider,
          { locale: cedarEnUS },
          {
            default: () => [
              h(Empty),
              h(Alert, { closable: true }, { default: () => 'Notice' }),
              h(Scheduler, { defaultMode: 'agenda', defaultDate: '2026-09-09', defaultValue: [] }),
              h(CDate),
              h(DatePicker),
              h(
                Form,
                { model },
                {
                  default: () =>
                    h(
                      FormItem,
                      { field: 'username', label: 'username', rules: [{ required: true }] },
                      { default: () => h(Input, { modelValue: model.username }) },
                    ),
                },
              ),
            ],
          },
        ),
    })
    wrappers.push(wrapper)

    expect(wrapper.findComponent(Empty).text()).toContain('No Data')
    expect(wrapper.findComponent(Alert).get('[role="button"]').attributes('aria-label')).toBe('Close')
    expect(wrapper.findComponent(Scheduler).attributes('aria-label')).toBe('Task schedule')
    expect(wrapper.findComponent(Scheduler).text()).toContain('New event')
    expect(wrapper.findComponent(CDate).get('input').attributes('placeholder')).toBe('Please select date')
    expect(wrapper.findComponent(DatePicker).text()).toContain('Now')

    const formVm = wrapper.findComponent(Form).vm as any
    await formVm.validate()
    await flushPromises()
    expect(wrapper.findComponent(Form).text()).toContain('username is required')

    // Partial custom CedarLang without scheduler still falls back safely to default slice
    const partialLocale = { ...cedarEnUS }
    delete partialLocale.scheduler
    const fallbackWrapper = mount({
      render: () =>
        h(
          ConfigProvider,
          { locale: partialLocale },
          {
            default: () => h(Scheduler, { defaultMode: 'agenda', defaultDate: '2026-09-09', defaultValue: [] }),
          },
        ),
    })
    wrappers.push(fallbackWrapper)
    expect(fallbackWrapper.findComponent(Scheduler).attributes('aria-label')).toBe('任务日程')
  })

  test('supports global addI18nMessages + useLocale reactivity in standalone runtime', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    try {
      useLocale('en-US')
      expect(warnSpy).toHaveBeenCalledWith('use en-US failed! Please add en-US first')
      expect(getLocale()).toBe('zh-CN')

      const wrapper = mount({
        render: () => [h(Empty), h(Scheduler, { defaultMode: 'agenda', defaultDate: '2026-09-09', defaultValue: [] })],
      })
      wrappers.push(wrapper)

      expect(wrapper.findComponent(Empty).text()).toContain('暂无数据')
      expect(wrapper.findComponent(Scheduler).attributes('aria-label')).toBe('任务日程')

      addI18nMessages({ 'en-US': cedarEnUS })
      useLocale('en-US')
      await nextTick()

      expect(getLocale()).toBe('en-US')
      expect(wrapper.findComponent(Empty).text()).toContain('No Data')
      expect(wrapper.findComponent(Scheduler).attributes('aria-label')).toBe('Task schedule')

      useLocale('zh-CN')
      await nextTick()

      expect(getLocale()).toBe('zh-CN')
      expect(wrapper.findComponent(Empty).text()).toContain('暂无数据')
      expect(wrapper.findComponent(Scheduler).attributes('aria-label')).toBe('任务日程')
    } finally {
      warnSpy.mockRestore()
    }
  })
})
