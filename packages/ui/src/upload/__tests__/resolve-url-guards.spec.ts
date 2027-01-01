import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import Upload from '..'
import { previewImage } from '../../image/preview-api'
import type { UploadFileItem } from '../interfaces'

vi.mock('../../image/preview-api', () => ({
  previewImage: vi.fn(() => ({ close: vi.fn() })),
}))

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

beforeEach(() => {
  vi.mocked(previewImage).mockClear()
})

afterEach(() => {
  wrappers.splice(0).forEach((w) => w.unmount())
  vi.restoreAllMocks()
})

describe('Upload resolveUrl, beforePreview, beforeDownload, and url priority', () => {
  test('prioritizes original file.url over file.thumbnailUrl for built-in image preview and forwards previewProps', () => {
    const file: UploadFileItem = {
      uid: 'img-1',
      name: 'cover.png',
      type: 'image/png',
      url: 'https://cdn.example.test/original-hd.png',
      thumbnailUrl: 'https://cdn.example.test/small-thumb.png',
      status: 'success',
      percent: 100,
    }
    const onPreview = vi.fn()
    const w = mount(Upload, {
      props: {
        editMode: 'direct',
        listType: 'picture-card',
        defaultValue: [file],
        previewProps: { loop: true, maxScale: 12 },
        onPreview,
      },
    })
    wrappers.push(w)

    // Thumbnail in list uses thumbnailUrl first
    expect(w.get('.c-upload__thumb img').attributes('src')).toBe('https://cdn.example.test/small-thumb.png')

    // Synchronous preview prioritizes original file.url
    w.vm.preview(file)
    expect(onPreview).toHaveBeenCalledTimes(1)
    expect(onPreview.mock.calls[0][1].url).toBe('https://cdn.example.test/original-hd.png')
    expect(previewImage).toHaveBeenCalledTimes(1)
    const options = vi.mocked(previewImage).mock.calls[0][0] as any
    expect(options.images).toEqual(['https://cdn.example.test/original-hd.png'])
    expect(options.loop).toBe(true)
    expect(options.maxScale).toBe(12)
  })

  test('resolves key-only image thumbnails in picture-card mode without mutating frozen model items, and retries 403 once', async () => {
    const frozenItem = Object.freeze({
      uid: 'key-img',
      name: 'private-photo.jpg',
      response: { fileKey: 'oss://bucket/private-photo.jpg' },
      status: 'success' as const,
      percent: 100,
    })
    const resolveUrl = vi
      .fn()
      .mockResolvedValueOnce('https://oss.example.test/signed-thumb-v1.jpg')
      .mockResolvedValueOnce('https://oss.example.test/signed-thumb-v2.jpg')

    const w = mount(Upload, {
      props: {
        editMode: 'direct',
        listType: 'picture-card',
        modelValue: [frozenItem],
        resolveUrl,
      },
    })
    wrappers.push(w)
    await flushPromises()

    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(resolveUrl).toHaveBeenCalledWith(frozenItem, { action: 'thumbnail' })
    expect(frozenItem.url).toBeUndefined()
    expect(w.get('.c-upload__thumb img').attributes('src')).toBe('https://oss.example.test/signed-thumb-v1.jpg')

    // 403 error triggers single retry
    await w.get('.c-upload__thumb img').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(2)
    expect(resolveUrl).toHaveBeenLastCalledWith(frozenItem, { action: 'thumbnail' })
    expect(w.get('.c-upload__thumb img').attributes('src')).toBe('https://oss.example.test/signed-thumb-v2.jpg')

    // Second error does not infinite-loop
    await w.get('.c-upload__thumb img').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(2)
  })

  test('key-only document item makes zero idle calls and runs resolveUrl -> beforePreview -> preview closed loop', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    const docItem: UploadFileItem = {
      uid: 'doc-1',
      name: 'statement.pdf',
      status: 'success',
      percent: 100,
    }
    const guardGate = deferred<boolean>()
    const resolveUrl = vi.fn().mockResolvedValue('https://oss.example.test/signed-statement.pdf')
    const beforePreview = vi.fn(() => guardGate.promise)
    const onPreview = vi.fn()

    const w = mount(Upload, {
      props: {
        editMode: 'direct',
        defaultValue: [docItem],
        showPreviewButton: true,
        resolveUrl,
        beforePreview,
        onPreview,
      },
    })
    wrappers.push(w)
    await flushPromises()

    // Ordinary document in text list makes zero idle requests, yet renders preview action button
    expect(resolveUrl).not.toHaveBeenCalled()
    const previewBtn = w.get('button[aria-label]')
    await previewBtn.trigger('click')
    await flushPromises()

    expect(resolveUrl).toHaveBeenCalledWith(docItem, { action: 'preview' })
    expect(beforePreview).toHaveBeenCalledWith(docItem, { url: 'https://oss.example.test/signed-statement.pdf' })
    expect(w.attributes('aria-busy')).toBe('true')
    expect(w.find('.c-pending-feedback').exists()).toBe(true)

    // Vetoing via false suppresses preview event and clears pending state
    guardGate.resolve(false)
    await flushPromises()
    expect(w.attributes('aria-busy')).toBeUndefined()
    expect(onPreview).not.toHaveBeenCalled()
    expect(openSpy).not.toHaveBeenCalled()

    // Allowing emits preview event carrying resolved event.url and opens PDF in a new tab without calling previewImage
    beforePreview.mockResolvedValueOnce(true)
    await previewBtn.trigger('click')
    await flushPromises()
    expect(onPreview).toHaveBeenCalledTimes(1)
    expect(onPreview.mock.calls[0][1].url).toBe('https://oss.example.test/signed-statement.pdf')
    expect(openSpy).toHaveBeenCalledTimes(1)
    expect(openSpy).toHaveBeenCalledWith(
      'https://oss.example.test/signed-statement.pdf',
      '_blank',
      'noopener,noreferrer',
    )
    expect(previewImage).not.toHaveBeenCalled()
  })

  test('managed download pipeline locks against double clicks, respects beforeDownload veto, and emits post-download analytics', async () => {
    let clickedAnchor: HTMLAnchorElement | undefined
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clickedAnchor = this
    })
    const docItem: UploadFileItem = {
      uid: 'doc-dl',
      name: 'invoice.pdf',
      status: 'success',
      percent: 100,
    }
    const dlGate = deferred<boolean>()
    const resolveUrl = vi.fn().mockResolvedValue('https://oss.example.test/signed-invoice.pdf')
    const beforeDownload = vi.fn(() => dlGate.promise)
    const onDownload = vi.fn()

    const w = mount(Upload, {
      props: {
        editMode: 'direct',
        defaultValue: [docItem],
        showPreviewButton: false,
        showRemoveButton: false,
        showUploadButton: false,
        showDownloadButton: true,
        resolveUrl,
        beforeDownload,
        onDownload,
      },
    })
    wrappers.push(w)

    const dlBtn = w.get('.c-upload__actions button')
    await dlBtn.trigger('click')
    await flushPromises()

    expect(dlBtn.attributes('disabled')).toBeDefined()
    await dlBtn.trigger('click')
    expect(resolveUrl).toHaveBeenCalledWith(docItem, { action: 'download' })
    expect(beforeDownload).toHaveBeenCalledTimes(1)
    expect(beforeDownload).toHaveBeenCalledWith(docItem, { url: 'https://oss.example.test/signed-invoice.pdf' })

    // Vetoing suppresses anchor download and download emit
    dlGate.resolve(false)
    await flushPromises()
    expect(dlBtn.attributes('disabled')).toBeUndefined()
    expect(clickSpy).not.toHaveBeenCalled()
    expect(onDownload).not.toHaveBeenCalled()

    // Allowing triggers download and emits download(file, { url })
    beforeDownload.mockResolvedValueOnce(true)
    await dlBtn.trigger('click')
    await flushPromises()
    expect(clickSpy).toHaveBeenCalledTimes(1)
    expect(clickedAnchor?.target).toBe('_blank')
    expect(clickedAnchor?.rel).toBe('noopener noreferrer')
    expect(onDownload).toHaveBeenCalledTimes(1)
    expect(onDownload).toHaveBeenCalledWith(docItem, { url: 'https://oss.example.test/signed-invoice.pdf' })
  })

  test('native anchor download emits download event when enabled and bridges previewImage download callbacks by index', async () => {
    const first: UploadFileItem = {
      uid: 'p1',
      name: 'a.jpg',
      url: 'https://cdn.example.test/a.jpg',
      status: 'success',
      percent: 100,
    }
    const second: UploadFileItem = {
      uid: 'p2',
      name: 'b.jpg',
      status: 'success',
      percent: 100,
    }
    const onDownload = vi.fn()

    const nativeW = mount(Upload, {
      props: {
        editMode: 'direct',
        defaultValue: [first],
        showDownloadButton: true,
        onDownload,
      },
    })
    wrappers.push(nativeW)
    const anchor = nativeW.get('a')
    anchor.element.addEventListener('click', (e) => e.preventDefault())
    await anchor.trigger('click')
    expect(onDownload).toHaveBeenCalledWith(first, { url: 'https://cdn.example.test/a.jpg' })

    const resolveUrl = vi.fn((item: UploadFileItem, { action }) =>
      Promise.resolve(`https://signed.test/${item.uid}/${action}`),
    )
    const beforeDownload = vi.fn(() => true)
    const managedDownload = vi.fn()
    const managedW = mount(Upload, {
      props: {
        editMode: 'direct',
        defaultValue: [first, second],
        resolveUrl,
        beforeDownload,
        onDownload: managedDownload,
      },
    })
    wrappers.push(managedW)

    managedW.vm.preview(first)
    await flushPromises()
    expect(previewImage).toHaveBeenCalledTimes(1)
    const options = vi.mocked(previewImage).mock.calls[0][0] as any
    expect(options.images).toEqual(['https://signed.test/p1/preview', ''])

    // Initial proactive resolve on index 0 returns cached targetUrl without duplicate resolveUrl call
    resolveUrl.mockClear()
    expect(options.resolveUrl({ src: options.images[0], index: 0, action: 'preview' })).toBe(
      'https://signed.test/p1/preview',
    )
    expect(resolveUrl).not.toHaveBeenCalled()

    // Second preview call on index 0 in the same viewer session (403 <img @error> retry) bypasses handed cache and calls resolveUrl
    resolveUrl.mockImplementationOnce((item: UploadFileItem) =>
      Promise.resolve(`https://signed.test/${item.uid}/preview-refreshed`),
    )
    await expect(options.resolveUrl({ src: options.images[0], index: 0, action: 'preview' })).resolves.toBe(
      'https://signed.test/p1/preview-refreshed',
    )
    expect(resolveUrl).toHaveBeenCalledWith(first, { action: 'preview' })

    // Sibling slide index 1 resolves p2 on demand
    await expect(options.resolveUrl({ src: '', index: 1, action: 'preview' })).resolves.toBe(
      'https://signed.test/p2/preview',
    )
    expect(resolveUrl).toHaveBeenCalledWith(second, { action: 'preview' })

    // Built-in viewer download bridges to Upload's beforeDownload & download emit for index 1
    await expect(options.beforeDownload({ url: 'https://signed.test/p2/download', index: 1 })).resolves.toBeUndefined()
    expect(beforeDownload).toHaveBeenCalledWith(second, { url: 'https://signed.test/p2/download' })
    options.onDownload({ url: 'https://signed.test/p2/download', index: 1 })
    expect(managedDownload).toHaveBeenCalledWith(second, { url: 'https://signed.test/p2/download' })

    // Closing and reopening preview on p1 or p2 reuses cached preview URLs with 0 extra resolveUrl calls
    managedW.vm.closePreview()
    resolveUrl.mockClear()
    vi.mocked(previewImage).mockClear()

    managedW.vm.preview(first)
    await flushPromises()
    expect(resolveUrl).not.toHaveBeenCalled()
    expect(previewImage).toHaveBeenCalledTimes(1)
    const reopenedOptions = vi.mocked(previewImage).mock.calls[0][0] as any
    expect(reopenedOptions.images).toEqual([
      'https://signed.test/p1/preview-refreshed',
      'https://signed.test/p2/preview',
    ])
    expect(reopenedOptions.resolveUrl({ src: reopenedOptions.images[1], index: 1, action: 'preview' })).toBe(
      'https://signed.test/p2/preview',
    )
    expect(resolveUrl).not.toHaveBeenCalled()

    // A subsequent 403 retry on index 1 in the reopened session invokes resolveUrl fresh
    resolveUrl.mockImplementationOnce((item: UploadFileItem) =>
      Promise.resolve(`https://signed.test/${item.uid}/preview-v2`),
    )
    await expect(
      reopenedOptions.resolveUrl({ src: reopenedOptions.images[1], index: 1, action: 'preview' }),
    ).resolves.toBe('https://signed.test/p2/preview-v2')
    expect(resolveUrl).toHaveBeenCalledWith(second, { action: 'preview' })
  })

  test('extensionless ID-only items in picture-card and picture mode probe as images, open previewImage, and fall back to span on terminal img error', async () => {
    for (const listType of ['picture-card', 'picture'] as const) {
      vi.mocked(previewImage).mockClear()
      const idItem: UploadFileItem = {
        uid: 'id-1',
        name: '身份证正面',
        status: 'success',
        percent: 100,
      }
      const resolveUrl = vi.fn((file: UploadFileItem) => `https://api.example.com/stream?id=${file.uid}`)

      const w = mount(Upload, {
        props: {
          editMode: 'direct',
          listType,
          defaultValue: [idItem],
          resolveUrl,
        },
      })
      wrappers.push(w)
      await flushPromises()

      expect(resolveUrl).toHaveBeenCalledWith(idItem, { action: 'thumbnail' })
      expect(w.find('.c-upload__thumb img').exists()).toBe(true)
      expect(w.get('.c-upload__thumb img').attributes('src')).toBe('https://api.example.com/stream?id=id-1')

      // Previewing opens previewImage rather than window.open
      w.vm.preview(idItem)
      await flushPromises()
      expect(previewImage).toHaveBeenCalledTimes(1)
      expect((vi.mocked(previewImage).mock.calls[0][0] as any).images).toEqual([
        'https://api.example.com/stream?id=id-1',
      ])

      // Terminal thumbnail load failure (single retry returns same failed stream URL) falls back to text placeholder span
      await w.get('.c-upload__thumb img').trigger('error')
      await flushPromises()
      expect(w.find('.c-upload__thumb img').exists()).toBe(false)
      expect(w.get('.c-upload__thumb span').text()).toBe('身')
    }
  })

  test('respects file.isImage > component isImage (boolean and predicate) > built-in inference', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    const streamImg: UploadFileItem = {
      uid: 'stream-1',
      name: '附件1',
      status: 'success',
      percent: 100,
    }
    const forcedDoc: UploadFileItem = {
      uid: 'stream-2',
      name: 'photo.jpg',
      isImage: false,
      status: 'success',
      percent: 100,
    }
    const resolveUrl = vi.fn((file: UploadFileItem) => `https://api.example.com/stream?id=${file.uid}`)

    // Component-level isImage=true in text mode routes extensionless stream to previewImage, while file.isImage=false overrides it
    const w = mount(Upload, {
      props: {
        editMode: 'direct',
        listType: 'text',
        isImage: true,
        defaultValue: [streamImg, forcedDoc],
        resolveUrl,
      },
    })
    wrappers.push(w)

    w.vm.preview(streamImg)
    await flushPromises()
    expect(previewImage).toHaveBeenCalledTimes(1)
    expect((vi.mocked(previewImage).mock.calls[0][0] as any).images).toEqual([
      'https://api.example.com/stream?id=stream-1',
    ])

    vi.mocked(previewImage).mockClear()
    w.vm.preview(forcedDoc)
    await flushPromises()
    expect(previewImage).not.toHaveBeenCalled()
    expect(openSpy).toHaveBeenCalledWith('https://api.example.com/stream?id=stream-2', '_blank', 'noopener,noreferrer')

    // Component-level predicate function isImage=(file) => ...
    vi.mocked(previewImage).mockClear()
    openSpy.mockClear()
    const predW = mount(Upload, {
      props: {
        editMode: 'direct',
        listType: 'picture-card',
        isImage: (file) => file.uid === 'only-img',
        defaultValue: [
          { uid: 'only-img', status: 'success', percent: 100 },
          { uid: 'other-bin', status: 'success', percent: 100 },
        ],
        resolveUrl,
      },
    })
    wrappers.push(predW)
    await flushPromises()

    // Only 'only-img' triggers auto thumbnail resolution
    expect(resolveUrl.mock.calls.filter(([_f, ctx]) => ctx.action === 'thumbnail').map(([f]) => f.uid)).toEqual([
      'only-img',
    ])
    expect(predW.findAll('.c-upload__thumb img')).toHaveLength(1)
  })
})
