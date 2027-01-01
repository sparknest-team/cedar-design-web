import { defineComponent, h, nextTick, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import Image, { ImagePreview, ImagePreviewGroup, previewImage } from '..'

const wrappers: Array<{ unmount: () => void }> = []
const OriginalIntersectionObserver = globalThis.IntersectionObserver

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((yes, no) => {
    resolve = yes
    reject = no
  })
  return { promise, resolve, reject }
}

afterEach(() => {
  wrappers.splice(0).forEach((w) => w.unmount())
  globalThis.IntersectionObserver = OriginalIntersectionObserver
  vi.restoreAllMocks()
})

describe('Image, ImagePreview, ImagePreviewGroup & previewImage resolveUrl and beforeDownload', () => {
  test('Image with initial src makes zero initial resolveUrl calls and retries once on 403 error', async () => {
    const resolveUrl = vi
      .fn()
      .mockResolvedValueOnce('https://cdn.example.test/fresh-thumb.jpg')
      .mockResolvedValueOnce('https://cdn.example.test/second-try.jpg')
    const w = mount(Image, {
      props: {
        src: 'https://cdn.example.test/expired-thumb.jpg',
        fallbackSrc: 'https://cdn.example.test/fallback.jpg',
        resolveUrl,
      },
    })
    wrappers.push(w)

    expect(resolveUrl).not.toHaveBeenCalled()
    expect(w.get('img').attributes('src')).toBe('https://cdn.example.test/expired-thumb.jpg')

    // First error triggers single thumbnail refresh without emitting error
    await w.get('img').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(resolveUrl).toHaveBeenCalledWith({
      src: 'https://cdn.example.test/expired-thumb.jpg',
      action: 'thumbnail',
    })
    expect(w.emitted('error')).toBeUndefined()
    expect(w.get('img').attributes('src')).toBe('https://cdn.example.test/fresh-thumb.jpg')

    // Subsequent error does not loop resolveUrl; falls back to fallbackSrc
    await w.get('img').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(w.get('img').attributes('src')).toBe('https://cdn.example.test/fallback.jpg')
    expect(w.emitted('error')).toHaveLength(1)
  })

  test('Image without src resolves thumbnail on mount, respects lazy IntersectionObserver, and handles empty failures', async () => {
    let intersectCallback:
      ((entries: Array<{ isIntersecting: boolean; intersectionRatio: number }>) => void) | undefined
    const disconnect = vi.fn()
    globalThis.IntersectionObserver = class {
      constructor(cb: any) {
        intersectCallback = cb
      }
      observe = vi.fn()
      disconnect = disconnect
    } as any

    const resolveUrl = vi.fn().mockResolvedValue('https://cdn.example.test/lazy-key.jpg')
    const w = mount(Image, {
      props: {
        lazy: true,
        resolveUrl,
      },
    })
    wrappers.push(w)

    expect(resolveUrl).not.toHaveBeenCalled()
    expect(w.get('img').attributes('role')).toBe('button')

    intersectCallback?.([{ isIntersecting: true, intersectionRatio: 1 }])
    await flushPromises()
    expect(disconnect).toHaveBeenCalled()
    expect(resolveUrl).toHaveBeenCalledWith({ src: undefined, action: 'thumbnail' })
    expect(w.get('img').attributes('src')).toBe('https://cdn.example.test/lazy-key.jpg')

    // Empty resolution without fallback transitions to error state
    const failing = mount(Image, {
      props: {
        resolveUrl: () => Promise.resolve(undefined),
      },
    })
    wrappers.push(failing)
    await flushPromises()
    expect(failing.classes()).toContain('c-image--loading-error')
    expect(failing.emitted('error')).toHaveLength(1)
  })

  test('Image standalone preview proactively refreshes preview URL and enforces async beforeDownload guard', async () => {
    let clickedAnchor: HTMLAnchorElement | undefined
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clickedAnchor = this
    })
    const downloadGate = deferred<boolean>()
    const resolveUrl = vi.fn(({ action }) => {
      if (action === 'preview') return Promise.resolve('https://cdn.example.test/hd-preview.jpg')
      if (action === 'download') return Promise.resolve('https://cdn.example.test/signed-download.jpg')
      return 'https://cdn.example.test/thumb.jpg'
    })
    const beforeDownload = vi.fn(() => downloadGate.promise)

    const w = mount(Image, {
      attachTo: document.body,
      props: {
        src: 'https://cdn.example.test/short-thumb.jpg',
        popupContainer: false,
        previewProps: { interaction: 'desktop', actionsLayout: ['download'] },
        resolveUrl,
        beforeDownload,
      },
    })
    wrappers.push(w)

    await w.get('img').trigger('click')
    await flushPromises()

    expect(resolveUrl).toHaveBeenCalledWith({
      src: 'https://cdn.example.test/short-thumb.jpg',
      action: 'preview',
    })
    const previewImg = w.get('[data-image-preview-image]')
    expect(previewImg.attributes('src')).toBe('https://cdn.example.test/hd-preview.jpg')

    const downloadBtn = w.get('[data-image-preview-action="download"]')
    await downloadBtn.trigger('click')
    await nextTick()
    await flushPromises()

    // Locked while beforeDownload Promise is pending
    expect(downloadBtn.attributes('disabled')).toBeDefined()
    await downloadBtn.trigger('click')
    expect(beforeDownload).toHaveBeenCalledTimes(1)
    expect(beforeDownload).toHaveBeenCalledWith({ url: 'https://cdn.example.test/signed-download.jpg' })

    // Vetoing returns false: unlocks without clicking anchor or emitting download
    downloadGate.resolve(false)
    await flushPromises()
    expect(downloadBtn.attributes('disabled')).toBeUndefined()
    expect(clickSpy).not.toHaveBeenCalled()
    expect(w.emitted('download')).toBeUndefined()

    // Allowing triggers native download and emits download once
    beforeDownload.mockResolvedValueOnce(true)
    await downloadBtn.trigger('click')
    await flushPromises()
    expect(clickSpy).toHaveBeenCalledTimes(1)
    expect(clickedAnchor?.target).toBe('_blank')
    expect(clickedAnchor?.rel).toBe('noopener noreferrer')
    expect(w.emitted('download')).toEqual([[{ url: 'https://cdn.example.test/signed-download.jpg' }]])
  })

  test('ImagePreview retries preview once on 403 error and cancels pending download on close', async () => {
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const resolveUrl = vi
      .fn()
      .mockResolvedValueOnce('https://cdn.example.test/expired-preview.jpg')
      .mockResolvedValueOnce('https://cdn.example.test/refreshed-preview.jpg')
      .mockResolvedValueOnce('https://cdn.example.test/download.jpg')
    const gate = deferred<boolean>()
    const open = ref(true)

    const w = mount(ImagePreview, {
      attachTo: document.body,
      props: {
        src: 'key-1',
        open: open.value,
        'onUpdate:open': (v: boolean) => {
          open.value = v
          void w.setProps({ open: v })
        },
        popupContainer: false,
        interaction: 'desktop',
        actionsLayout: ['download'],
        resolveUrl,
        beforeDownload: () => gate.promise,
      },
    })
    wrappers.push(w)
    await flushPromises()

    const img = w.get('[data-image-preview-image]')
    expect(resolveUrl).toHaveBeenNthCalledWith(1, {
      src: 'key-1',
      action: 'preview',
    })
    expect(img.attributes('src')).toBe('https://cdn.example.test/expired-preview.jpg')

    await img.trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenNthCalledWith(2, {
      src: 'https://cdn.example.test/expired-preview.jpg',
      action: 'preview',
    })
    expect(img.attributes('src')).toBe('https://cdn.example.test/refreshed-preview.jpg')

    await w.get('[data-image-preview-action="download"]').trigger('click')
    await flushPromises()
    expect(resolveUrl).toHaveBeenNthCalledWith(3, {
      src: 'https://cdn.example.test/refreshed-preview.jpg',
      action: 'download',
    })
    await w.setProps({ open: false })
    gate.resolve(true)
    await flushPromises()
    expect(clickSpy).not.toHaveBeenCalled()
    expect(w.emitted('download')).toBeUndefined()
  })

  test('ImagePreviewGroup passes 0-based index to extra/actions slots, resolves per slide, and prioritizes child Image handlers', async () => {
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const groupResolve = vi.fn(({ src, index, action }) =>
      Promise.resolve(`https://group.test/${action}-${index}-${src}`),
    )
    const childResolve = vi.fn(({ src, action }) => Promise.resolve(`https://child.test/${action}-${src}`))
    const childBeforeDownload = vi.fn(() => true)
    const groupBeforeDownload = vi.fn(() => true)
    const childDownloaded = vi.fn()
    const groupDownloaded = vi.fn()
    const extraSnapshots: Array<{ url: string | undefined; index: number }> = []
    const actionSnapshots: Array<{ url: string | undefined; index: number }> = []

    const Host = defineComponent({
      setup() {
        return () =>
          h(
            ImagePreviewGroup,
            {
              popupContainer: false,
              interaction: 'desktop',
              actionsLayout: ['download'],
              resolveUrl: groupResolve,
              beforeDownload: groupBeforeDownload,
              onDownload: groupDownloaded,
            },
            {
              default: () => [
                h(Image, {
                  src: 'child-0.jpg',
                  resolveUrl: childResolve,
                  beforeDownload: childBeforeDownload,
                  onDownload: childDownloaded,
                }),
                h(Image, { src: 'child-1.jpg' }),
              ],
              extra: (scope: { url: string | undefined; index: number }) => {
                extraSnapshots.push({ ...scope })
                return h('div', { class: 'custom-extra' }, `${scope.index}:${scope.url}`)
              },
              actions: (scope: { url: string | undefined; index: number }) => {
                actionSnapshots.push({ ...scope })
                return h('span', { class: 'custom-action' }, String(scope.index))
              },
            },
          )
      },
    })

    const w = mount(Host, { attachTo: document.body })
    wrappers.push(w)
    await nextTick()

    // Open at first child (index 0) -> uses childResolve & childBeforeDownload
    await w.findAllComponents(Image)[0].get('img').trigger('click')
    await flushPromises()

    expect(childResolve).toHaveBeenCalledWith({ src: 'child-0.jpg', action: 'preview' })
    expect(groupResolve).not.toHaveBeenCalled()
    expect(extraSnapshots.at(-1)).toEqual({ url: 'https://child.test/preview-child-0.jpg', index: 0 })
    expect(actionSnapshots.at(-1)).toEqual({ url: 'https://child.test/preview-child-0.jpg', index: 0 })

    await w.get('[data-image-preview-action="download"]').trigger('click')
    await flushPromises()
    expect(childResolve).toHaveBeenCalledWith({
      src: 'https://child.test/preview-child-0.jpg',
      action: 'download',
    })
    expect(childBeforeDownload).toHaveBeenCalledWith({
      url: 'https://child.test/download-https://child.test/preview-child-0.jpg',
    })
    expect(groupBeforeDownload).not.toHaveBeenCalled()
    expect(childDownloaded).toHaveBeenCalledTimes(1)
    expect(groupDownloaded).toHaveBeenCalledWith({
      url: 'https://child.test/download-https://child.test/preview-child-0.jpg',
      index: 0,
    })
    expect(clickSpy).toHaveBeenCalledTimes(1)

    // Switch to second child (index 1) -> falls back to groupResolve & groupBeforeDownload
    w.findComponent(ImagePreviewGroup).vm.next()
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledWith({
      src: 'child-1.jpg',
      index: 1,
      action: 'preview',
    })
    expect(extraSnapshots.at(-1)).toEqual({ url: 'https://group.test/preview-1-child-1.jpg', index: 1 })

    // Slide 403 error retries once
    groupResolve.mockResolvedValueOnce('https://group.test/preview-1-refreshed.jpg')
    await w.findAll('[data-image-preview-image]')[1].trigger('error')
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledWith({
      src: 'https://group.test/preview-1-child-1.jpg',
      index: 1,
      action: 'preview',
    })

    await w.get('[data-image-preview-action="download"]').trigger('click')
    await flushPromises()
    expect(groupBeforeDownload).toHaveBeenCalledWith({
      url: 'https://group.test/download-1-https://group.test/preview-1-refreshed.jpg',
      index: 1,
    })
    expect(groupDownloaded).toHaveBeenLastCalledWith({
      url: 'https://group.test/download-1-https://group.test/preview-1-refreshed.jpg',
      index: 1,
    })
  })

  test('previewImage adapts index: 0 for single image and passes slide index for multi-image calls', async () => {
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const resolveSingle = vi.fn(({ index, action }) => `https://single.test/${action}-${index}`)
    const beforeSingle = vi.fn(() => true)
    const onSingleDownload = vi.fn()

    const handle = previewImage({
      src: 'only.jpg',
      popupContainer: false,
      interaction: 'desktop',
      actionsLayout: ['download'],
      resolveUrl: resolveSingle,
      beforeDownload: beforeSingle,
      onDownload: onSingleDownload,
    })
    await flushPromises()

    expect(resolveSingle).toHaveBeenCalledWith({
      src: 'only.jpg',
      index: 0,
      action: 'preview',
    })
    const btn = document.body.querySelector<HTMLButtonElement>('[data-image-preview-action="download"]')!
    btn.click()
    await flushPromises()

    expect(resolveSingle).toHaveBeenCalledWith({
      src: 'https://single.test/preview-0',
      index: 0,
      action: 'download',
    })
    expect(beforeSingle).toHaveBeenCalledWith({ url: 'https://single.test/download-0', index: 0 })
    expect(onSingleDownload).toHaveBeenCalledWith({ url: 'https://single.test/download-0', index: 0 })
    handle?.close()
    await flushPromises()
  })

  test('ImagePreview and ImagePreviewGroup retain resolved preview URLs across close/reopen without redundant calls, while allowing 403 retry on reopen', async () => {
    const singleResolve = vi
      .fn()
      .mockResolvedValueOnce('https://cdn.example.test/single-v1.jpg')
      .mockResolvedValueOnce('https://cdn.example.test/single-v2.jpg')

    const singleW = mount(ImagePreview, {
      attachTo: document.body,
      props: {
        src: 'single-key',
        open: true,
        popupContainer: false,
        resolveUrl: singleResolve,
      },
    })
    wrappers.push(singleW)
    await flushPromises()
    const singleImg = singleW.get('[data-image-preview-image]')
    await singleImg.trigger('load')
    expect(singleResolve).toHaveBeenCalledTimes(1)
    expect(singleImg.attributes('src')).toBe('https://cdn.example.test/single-v1.jpg')

    // Close and reopen -> reuses single-v1.jpg with 0 extra resolveUrl calls
    await singleW.setProps({ open: false })
    await flushPromises()
    await singleW.setProps({ open: true })
    await flushPromises()
    expect(singleResolve).toHaveBeenCalledTimes(1)
    expect(singleImg.attributes('src')).toBe('https://cdn.example.test/single-v1.jpg')

    // Subsequent 403 error after reopen triggers single retry
    await singleImg.trigger('error')
    await flushPromises()
    expect(singleResolve).toHaveBeenCalledTimes(2)
    expect(singleResolve).toHaveBeenLastCalledWith({
      src: 'https://cdn.example.test/single-v1.jpg',
      action: 'preview',
    })
    expect(singleImg.attributes('src')).toBe('https://cdn.example.test/single-v2.jpg')

    // Group close/reopen retains per-slide resolvedUrls and resets retry budget per open session
    const groupResolve = vi
      .fn()
      .mockResolvedValueOnce('https://cdn.example.test/group-0-v1.jpg')
      .mockResolvedValueOnce('https://cdn.example.test/group-0-v2.jpg')
    const groupW = mount(ImagePreviewGroup, {
      attachTo: document.body,
      props: {
        images: ['g0', 'g1'],
        open: true,
        popupContainer: false,
        resolveUrl: groupResolve,
      },
    })
    wrappers.push(groupW)
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledTimes(1)

    await groupW.setProps({ open: false })
    await flushPromises()
    await groupW.setProps({ open: true })
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledTimes(1)

    await groupW.findAll('[data-image-preview-image]')[0].trigger('error')
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledTimes(2)
    expect(groupResolve).toHaveBeenLastCalledWith({
      src: 'https://cdn.example.test/group-0-v1.jpg',
      index: 0,
      action: 'preview',
    })
  })
})
