import { defineComponent, h, KeepAlive, nextTick, ref } from 'vue'
import type { PropType } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { useUploader } from '../composables/use-uploader'
import type { UploadUseUploaderOptions } from '../composables/use-uploader'
import type { UploadFileItem, UploadProgressEvent } from '../interfaces'

const wrappers: Array<{ exists(): boolean; unmount(): void }> = []
const OriginalURL = URL
let serial = 0
beforeEach(() => {
  serial = 0
  class TestURL extends OriginalURL {
    static createObjectURL = vi.fn(() => 'blob:owned-' + ++serial)
    static revokeObjectURL = vi.fn()
  }
  vi.stubGlobal('URL', TestURL)
})
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) if (wrapper.exists()) wrapper.unmount()
  vi.stubGlobal('URL', OriginalURL)
  vi.restoreAllMocks()
})
function deferred<T = void>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((yes, no) => {
    resolve = yes
    reject = no
  })
  return { promise, resolve, reject }
}
function item(uid: string, file = new File(['x'], uid + '.txt', { type: 'text/plain' })): UploadFileItem {
  return { uid, file, name: file.name, type: file.type, size: file.size, percent: 0, status: 'ready' }
}
function host(options: UploadUseUploaderOptions = {}, initial?: UploadFileItem[]) {
  let api!: ReturnType<typeof useUploader>
  const wrapper = mount(
    defineComponent({
      props: { modelValue: { type: Array as PropType<UploadFileItem[]>, default: undefined } },
      setup(props) {
        api = useUploader({ ...options, modelValue: () => props.modelValue })
        return () => h('div')
      },
    }),
    { props: { modelValue: initial } },
  )
  wrappers.push(wrapper)
  return { api, wrapper }
}

describe('Upload controller concurrency and ownership', () => {
  test('a refusing parent keeps a frozen file model unchanged throughout request proposals', async () => {
    const gate = deferred<{ ok: boolean }>()
    const frozen = Object.freeze(item('a'))
    const accepted = Object.freeze([frozen]) as unknown as UploadFileItem[]
    const proposals: UploadFileItem[][] = []
    const result = host(
      {
        request: () => () => gate.promise,
        onUpdateModelValue: (files) => proposals.push(files),
      },
      accepted,
    )
    const submitting = result.api.submit()
    await flushPromises()
    gate.resolve({ ok: true })
    await submitting
    await nextTick()
    expect(frozen.status).toBe('ready')
    expect(frozen.percent).toBe(0)
    expect(result.api.getFiles()[0]).toBe(frozen)
    expect(proposals.at(-1)?.[0].status).toBe('success')
    expect(proposals.at(-1)?.[0]).not.toBe(frozen)
  })

  test('a preview lease delays owned URL revocation until its idempotent release', async () => {
    const result = host({ autoUpload: () => false })
    await result.api.addFiles([item('a').file!])
    const file = result.api.getFiles()[0]
    const release = result.api.retainUrls([file.uid])
    await result.api.remove(file)
    await nextTick()
    expect(URL.revokeObjectURL).not.toHaveBeenCalled()
    release()
    release()
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1)
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:owned-1')
    result.wrapper.unmount()
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1)
  })

  test('request resolution without url never restores stale externally replaced metadata on the same File', async () => {
    const gate = deferred<{ ok: boolean }>()
    const initial = { ...item('a'), url: 'https://example.test/old' }
    const result = host(
      {
        request: () => () => gate.promise,
        onUpdateModelValue: (files) => {
          void result.wrapper.setProps({ modelValue: files })
        },
      },
      [initial],
    )
    const submitting = result.api.submit()
    await flushPromises()
    await result.wrapper.setProps({
      modelValue: [{ ...result.api.getFiles()[0], name: 'renamed.txt', url: 'https://example.test/new' }],
    })
    gate.resolve({ ok: true })
    await submitting
    await nextTick()
    expect(result.api.getFiles()[0].name).toBe('renamed.txt')
    expect(result.api.getFiles()[0].url).toBe('https://example.test/new')
  })

  test.each(['file', 'blob'] as const)('valid beforeUpload %s replacement remains a live request', async (kind) => {
    const replacement =
      kind === 'file' ? new File(['new'], 'new.txt', { type: 'text/plain' }) : new Blob(['new'], { type: 'text/plain' })
    const gate = deferred<{ ok: boolean }>()
    let receivedFile!: UploadFileItem
    let receivedSignal!: AbortSignal
    const success = vi.fn()
    const result = host({
      defaultValue: () => [item('a')],
      beforeUpload: () => () => replacement,
      onSuccess: success,
      request:
        () =>
        (file, { signal }) => {
          receivedFile = file
          receivedSignal = signal
          return gate.promise
        },
    })
    const submitting = result.api.submit()
    await flushPromises()
    expect(receivedSignal.aborted).toBe(false)
    expect(receivedFile.file?.size).toBe(3)
    gate.resolve({ ok: true })
    await submitting
    await nextTick()
    expect(success).toHaveBeenCalledTimes(1)
    expect(result.api.getFiles()[0].status).toBe('success')
  })

  test('concurrent controlled replacement sizes reserve the combined total', async () => {
    const request = vi.fn(async () => undefined)
    const rejected = vi.fn()
    const result = host(
      {
        maxTotalSize: () => 3,
        beforeUpload: () => () => new File(['xx'], 'new.txt', { type: 'text/plain' }),
        request: () => request,
        onRejected: rejected,
        onUpdateModelValue: (files) => {
          void result.wrapper.setProps({ modelValue: files })
        },
      },
      [item('a'), item('b')],
    )
    await result.api.submit()
    await nextTick()
    expect(request).toHaveBeenCalledTimes(1)
    expect(rejected.mock.calls.flatMap((call) => call[0]).map((file) => file.reason)).toContain('max-total-size')
    expect(result.api.getFiles().reduce((total, file) => total + (file.size ?? 0), 0)).toBeLessThanOrEqual(3)
  })

  test.each(['reset', 'disabled'] as const)(
    'a %s-interrupted removal does not lock future removal',
    async (interruption) => {
      const gate = deferred<boolean>()
      let calls = 0
      const disabled = ref(false)
      const result = host(
        { disabled: () => disabled.value, beforeRemove: () => () => (++calls === 1 ? gate.promise : true) },
        [item('a')],
      )
      const first = result.api.remove(result.api.getFiles()[0])
      if (interruption === 'reset') result.api.reset()
      else disabled.value = true
      gate.resolve(true)
      await first
      disabled.value = false
      await result.api.remove(result.api.getFiles()[0])
      expect(calls).toBe(2)
    },
  )

  test('KeepAlive deactivation invalidates preparation before a request can start', async () => {
    const shown = ref(true)
    const gate = deferred<boolean>()
    const request = vi.fn(async () => undefined)
    let api!: ReturnType<typeof useUploader>
    const Child = defineComponent({
      setup() {
        api = useUploader({
          defaultValue: () => [item('a')],
          beforeUpload: () => () => gate.promise,
          request: () => request,
        })
        return () => h('div')
      },
    })
    wrappers.push(mount({ render: () => h(KeepAlive, null, () => (shown.value ? h(Child) : null)) }))
    const submitting = api.submit()
    await flushPromises()
    shown.value = false
    await nextTick()
    gate.resolve(true)
    await submitting
    expect(request).not.toHaveBeenCalled()
    shown.value = true
    await nextTick()
    await api.submit()
    expect(request).toHaveBeenCalledTimes(1)
  })

  test('a synchronous parent abort on uploading proposal prevents the request executor', async () => {
    const request = vi.fn(async () => undefined)
    const result = host({
      defaultValue: () => [item('a')],
      request: () => request,
      onUpdateModelValue: (files) => {
        if (files[0]?.status === 'uploading') result.api.abort(files[0])
      },
    })
    const api = result.api
    await api.submit()
    expect(request).not.toHaveBeenCalled()
    expect(api.getFiles()[0].status).toBe('canceled')
  })

  test('same-tick controlled state proposals compose rather than restore another file', async () => {
    const proposals: UploadFileItem[][] = []
    const gate = deferred<void>()
    const request = vi.fn(() => gate.promise)
    const result = host(
      {
        request: () => request,
        onUpdateModelValue: (files) => {
          proposals.push(files)
          void result.wrapper.setProps({ modelValue: files })
        },
      },
      [item('a'), item('b')],
    )
    const submitting = result.api.submit()
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(2)
    expect(proposals.at(-1)?.map((file) => file.status)).toEqual(['uploading', 'uploading'])
    expect(result.api.getFiles().map((file) => file.status)).toEqual(['uploading', 'uploading'])
    gate.resolve()
    await submitting
  })

  test('serialized adds recheck the accepted list and enforce maxFiles', async () => {
    const rejected = vi.fn()
    const result = host(
      {
        autoUpload: () => false,
        maxFiles: () => 1,
        onRejected: rejected,
        onUpdateModelValue: (files) => {
          void result.wrapper.setProps({ modelValue: files })
        },
      },
      [],
    )
    await Promise.all([result.api.addFiles([item('a').file!]), result.api.addFiles([item('b').file!])])
    await nextTick()
    expect(result.api.getFiles()).toHaveLength(1)
    expect(rejected.mock.calls.flatMap((call) => call[0]).map((file) => file.reason)).toContain('max-files')
  })

  test('a rejected controlled append does not start work; later acceptance starts exactly once', async () => {
    const proposals: UploadFileItem[][] = []
    const request = vi.fn(async () => undefined)
    const result = host({ request: () => request, onUpdateModelValue: (files) => proposals.push(files) }, [])
    await result.api.addFiles([item('a').file!])
    expect(result.api.getFiles()).toEqual([])
    expect(request).not.toHaveBeenCalled()
    await result.wrapper.setProps({ modelValue: proposals[0] })
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(1)
    await result.wrapper.setProps({ modelValue: [...proposals[0]] })
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(1)
  })

  test('concurrent removes of one uid commit and emit once', async () => {
    const gate = deferred<boolean>()
    const removed = vi.fn()
    const changes = vi.fn()
    const result = host({
      defaultValue: () => [item('a')],
      beforeRemove: () => () => gate.promise,
      onRemove: removed,
      onChange: changes,
    })
    const file = result.api.getFiles()[0]
    const first = result.api.remove(file)
    const second = result.api.remove(file)
    gate.resolve(true)
    await Promise.all([first, second])
    expect(result.api.getFiles()).toEqual([])
    expect(removed).toHaveBeenCalledTimes(1)
    expect(changes).toHaveBeenCalledTimes(1)
  })

  test('a pending remove cannot remove an external same-uid replacement', async () => {
    const gate = deferred<boolean>()
    const removed = vi.fn()
    const old = item('a')
    const fresh = item('a', new File(['replacement'], 'new.txt', { type: 'text/plain' }))
    const result = host({ beforeRemove: () => () => gate.promise, onRemove: removed }, [old])
    const removing = result.api.remove(old)
    await result.wrapper.setProps({ modelValue: [fresh] })
    gate.resolve(true)
    await removing
    expect(result.api.getFiles()[0].file).toBe(fresh.file)
    expect(removed).not.toHaveBeenCalled()
  })

  test('old request resolution cannot overwrite an external same-uid replacement and its signal is aborted', async () => {
    const gate = deferred<{ url: string }>()
    let receivedSignal!: AbortSignal
    const success = vi.fn()
    const proposals: UploadFileItem[][] = []
    const old = item('a')
    const fresh = item('a', new File(['new'], 'new.txt', { type: 'text/plain' }))
    const result = host(
      {
        request:
          () =>
          (_file, { signal }) => {
            receivedSignal = signal
            return gate.promise
          },
        onSuccess: success,
        onUpdateModelValue: (files) => proposals.push(files),
      },
      [old],
    )
    const submitting = result.api.submit()
    await flushPromises()
    await result.wrapper.setProps({ modelValue: [fresh] })
    expect(receivedSignal.aborted).toBe(true)
    const count = proposals.length
    gate.resolve({ url: 'https://stale.test/a' })
    await submitting
    await flushPromises()
    expect(success).not.toHaveBeenCalled()
    expect(proposals).toHaveLength(count)
    expect(result.api.getFiles()[0].file).toBe(fresh.file)
  })

  test('removing a rejected proposal releases its owned URL but never an external URL', async () => {
    const proposals: UploadFileItem[][] = []
    const result = host({ autoUpload: () => false, onUpdateModelValue: (files) => proposals.push(files) }, [])
    await result.api.addFiles([item('a').file!])
    const proposal = proposals[0][0]
    expect(proposal.url).toBe('blob:owned-1')
    await result.api.remove(proposal)
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:owned-1')
    await result.wrapper.setProps({ modelValue: [{ ...item('external'), url: 'blob:external' }] })
    await result.api.remove(result.api.getFiles()[0])
    result.wrapper.unmount()
    expect(URL.revokeObjectURL).not.toHaveBeenCalledWith('blob:external')
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1)
  })

  test('same-uid external URL replacement releases a superseded owned URL', async () => {
    const result = host(
      {
        autoUpload: () => false,
        onUpdateModelValue: (files) => {
          void result.wrapper.setProps({ modelValue: files })
        },
      },
      [],
    )
    await result.api.addFiles([item('a').file!])
    await result.wrapper.setProps({
      modelValue: [{ ...result.api.getFiles()[0], url: 'https://example.test/a', thumbnailUrl: undefined }],
    })
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:owned-1')
    result.wrapper.unmount()
    expect(URL.revokeObjectURL).not.toHaveBeenCalledWith('https://example.test/a')
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1)
  })

  test.each(['accept', 'max-file-size', 'max-total-size'] as const)(
    'beforeUpload replacement is revalidated: %s',
    async (reason) => {
      const request = vi.fn(async () => undefined)
      const rejected = vi.fn()
      const replacement = new File(['too large'], 'new.bin', { type: 'application/octet-stream' })
      const result = host({
        defaultValue: () => [item('a')],
        request: () => request,
        accept: () => (reason === 'accept' ? 'text/plain' : undefined),
        maxFileSize: () => (reason === 'max-file-size' ? 2 : undefined),
        maxTotalSize: () => (reason === 'max-total-size' ? 2 : undefined),
        beforeUpload: () => () => replacement,
        onRejected: rejected,
      })
      await result.api.submit()
      expect(request).not.toHaveBeenCalled()
      expect(rejected.mock.calls.flatMap((call) => call[0]).map((file) => file.reason)).toContain(reason)
    },
  )

  test('KeepAlive deactivation invalidates reading and request preparation, then permits fresh work', async () => {
    const shown = ref(true)
    const gate = deferred<boolean>()
    const read = vi.fn()
    const request = vi.fn(async () => undefined)
    let api!: ReturnType<typeof useUploader>
    let first = true
    const Child = defineComponent({
      setup() {
        api = useUploader({
          beforeRead: () => () => {
            if (first) {
              first = false
              return gate.promise
            }
            return true
          },
          onRead: read,
          request: () => request,
        })
        return () => h('div')
      },
    })
    wrappers.push(mount({ render: () => h(KeepAlive, null, () => (shown.value ? h(Child) : null)) }))
    const adding = api.addFiles([item('a').file!])
    await flushPromises()
    shown.value = false
    await nextTick()
    expect(read).not.toHaveBeenCalled()
    expect(request).not.toHaveBeenCalled()
    shown.value = true
    await nextTick()
    const fresh = api.addFiles([item('b').file!])
    await flushPromises()
    expect(read).toHaveBeenCalledTimes(1)
    expect(request).toHaveBeenCalledTimes(1)
    gate.resolve(true)
    await adding
    await fresh
    expect(read).toHaveBeenCalledTimes(1)
    expect(request).toHaveBeenCalledTimes(1)
  })
})

describe('Upload Promise + AbortSignal request contract', () => {
  test('merges non-empty resolved url and thumbnailUrl, revokes superseded owned blob URL, and preserves response', async () => {
    const onSuccess = vi.fn()
    const result = host({
      autoUpload: () => false,
      onSuccess,
      request: () => async (file) => ({
        url: `https://cdn.example.test/${file.name}`,
        thumbnailUrl: `https://cdn.example.test/thumb/${file.name}`,
        fileKey: 'oss-key-1',
      }),
    })
    await result.api.addFiles([new File(['img'], 'photo.png', { type: 'image/png' })])
    expect(result.api.getFiles()[0].url).toBe('blob:owned-1')
    expect(result.api.getFiles()[0].thumbnailUrl).toBe('blob:owned-1')

    await result.api.submit()
    await flushPromises()

    const uploaded = result.api.getFiles()[0]
    expect(uploaded.status).toBe('success')
    expect(uploaded.percent).toBe(100)
    expect(uploaded.url).toBe('https://cdn.example.test/photo.png')
    expect(uploaded.thumbnailUrl).toBe('https://cdn.example.test/thumb/photo.png')
    expect(uploaded.response).toEqual({
      url: 'https://cdn.example.test/photo.png',
      thumbnailUrl: 'https://cdn.example.test/thumb/photo.png',
      fileKey: 'oss-key-1',
    })
    expect(onSuccess).toHaveBeenCalledTimes(1)
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:owned-1')
  })

  test('clears auto-mirrored local blob thumbnailUrl when request resolves only url and revokes it', async () => {
    const onSuccess = vi.fn()
    const result = host({
      autoUpload: () => false,
      onSuccess,
      request: () => async () => ({
        url: 'https://cdn.example.test/only-url.png',
      }),
    })
    await result.api.addFiles([new File(['img'], 'only-url.png', { type: 'image/png' })])
    expect(result.api.getFiles()[0].url).toBe('blob:owned-1')
    expect(result.api.getFiles()[0].thumbnailUrl).toBe('blob:owned-1')

    await result.api.submit()
    await flushPromises()

    const uploaded = result.api.getFiles()[0]
    expect(uploaded.status).toBe('success')
    expect(uploaded.url).toBe('https://cdn.example.test/only-url.png')
    expect(uploaded.thumbnailUrl).toBeUndefined()
    expect(onSuccess).toHaveBeenCalledTimes(1)
    expect(onSuccess.mock.calls[0][0].thumbnailUrl).toBeUndefined()
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:owned-1')
  })

  test('preserves distinct custom thumbnailUrl when request resolves only url', async () => {
    const customItem: UploadFileItem = {
      uid: 'custom-thumb',
      name: 'photo.png',
      type: 'image/png',
      file: new File(['img'], 'photo.png', { type: 'image/png' }),
      url: 'https://local.example.test/original.png',
      thumbnailUrl: 'https://local.example.test/custom-thumb.png',
      status: 'ready',
      percent: 0,
    }
    const result = host({
      autoUpload: () => false,
      defaultValue: () => [customItem],
      request: () => async () => ({
        url: 'https://cdn.example.test/only-url.png',
      }),
    })

    await result.api.submit()
    await flushPromises()

    const uploaded = result.api.getFiles()[0]
    expect(uploaded.status).toBe('success')
    expect(uploaded.url).toBe('https://cdn.example.test/only-url.png')
    expect(uploaded.thumbnailUrl).toBe('https://local.example.test/custom-thumb.png')
  })

  test('onProgress normalizes percentages, forwards UploadProgressEvent, and ignores updates after abort', async () => {
    const progressEvents: Array<{ percent: number; loaded?: number; total?: number }> = []
    let reportProgress!: (percent: number, event?: ProgressEvent) => void
    const gate = deferred<void>()
    const result = host({
      defaultValue: () => [item('p')],
      onProgress: (_file, event) => {
        const pe = event as UploadProgressEvent
        progressEvents.push({ percent: pe.percent, loaded: pe.loaded, total: pe.total })
      },
      request:
        () =>
        (_file, { onProgress }) => {
          reportProgress = onProgress
          return gate.promise
        },
    })

    const submitting = result.api.submit()
    await flushPromises()
    reportProgress(-10)
    expect(result.api.getFiles()[0].percent).toBe(0)
    reportProgress(45, new ProgressEvent('progress', { lengthComputable: true, loaded: 45, total: 100 }))
    expect(result.api.getFiles()[0].percent).toBe(45)
    reportProgress(180)
    expect(result.api.getFiles()[0].percent).toBe(100)
    reportProgress(Number.NaN)
    expect(result.api.getFiles()[0].percent).toBe(0)

    result.api.abort()
    reportProgress(80)
    await submitting
    expect(result.api.getFiles()[0].status).toBe('canceled')
    expect(result.api.getFiles()[0].percent).toBe(0)
    expect(progressEvents).toEqual([
      { percent: 0, loaded: 0, total: 0 },
      { percent: 45, loaded: 45, total: 100 },
      { percent: 100, loaded: 0, total: 0 },
      { percent: 0, loaded: 0, total: 0 },
    ])
  })

  test('aborting aborts AbortSignal and ignores subsequent AbortError rejection without overwriting canceled', async () => {
    const onError = vi.fn()
    const onSuccess = vi.fn()
    let capturedSignal!: AbortSignal
    const result = host({
      defaultValue: () => [item('abort-target')],
      onError,
      onSuccess,
      request:
        () =>
        (_file, { signal }) => {
          capturedSignal = signal
          return new Promise((_resolve, reject) => {
            signal.addEventListener(
              'abort',
              () => {
                reject(new DOMException('The operation was aborted.', 'AbortError'))
              },
              { once: true },
            )
          })
        },
    })

    const submitting = result.api.submit()
    await flushPromises()
    expect(capturedSignal.aborted).toBe(false)
    expect(result.api.getFiles()[0].status).toBe('uploading')

    result.api.abort()
    await submitting
    await flushPromises()

    expect(capturedSignal.aborted).toBe(true)
    expect(result.api.getFiles()[0].status).toBe('canceled')
    expect(onError).not.toHaveBeenCalled()
    expect(onSuccess).not.toHaveBeenCalled()
  })

  test.each(['async-reject', 'sync-throw'] as const)(
    'request %s transitions item to error with cause and emits onError once',
    async (failureKind) => {
      const cause = new Error(`transport failed (${failureKind})`)
      const onError = vi.fn()
      const result = host({
        defaultValue: () => [item('err-item')],
        onError,
        request:
          () =>
          (_file, { onProgress }) => {
            onProgress(60)
            if (failureKind === 'sync-throw') {
              throw cause
            }
            return Promise.reject(cause)
          },
      })

      await result.api.submit()
      await flushPromises()

      const failed = result.api.getFiles()[0]
      expect(failed.status).toBe('error')
      expect(failed.percent).toBe(0)
      expect(failed.error).toBe(cause)
      expect(onError).toHaveBeenCalledTimes(1)
      expect(onError.mock.calls[0][0]).toMatchObject({ uid: 'err-item', status: 'error', error: cause })
    },
  )

  test('submit without request configured is a no-op and keeps ready status', async () => {
    const result = host({ defaultValue: () => [item('local-only')] })
    await result.api.submit()
    await flushPromises()
    expect(result.api.getFiles()[0].status).toBe('ready')
  })
})

describe('atomic file replacement', () => {
  test('replacement excludes the old file from count/total limits and aborts its active request', async () => {
    const gates: Array<ReturnType<typeof deferred<{ tag: string }>>> = []
    const signals: AbortSignal[] = []
    const previous = item('old')
    const result = host({
      defaultValue: () => [previous],
      maxFiles: () => 1,
      maxTotalSize: () => 3,
      request:
        () =>
        (_file, { signal }) => {
          const gate = deferred<{ tag: string }>()
          gates.push(gate)
          signals.push(signal)
          return gate.promise
        },
    })
    const firstSubmit = result.api.submit(previous)
    await flushPromises()
    await result.api.replace(previous, new File(['new'], 'new.txt', { type: 'text/plain' }))
    await flushPromises()
    expect(result.api.getFiles()).toHaveLength(1)
    expect(result.api.getFiles()[0].name).toBe('new.txt')
    expect(signals[0].aborted).toBe(true)
    await firstSubmit
    gates[0].resolve({ tag: 'late old success' })
    gates[1].resolve({ tag: 'new success' })
    await flushPromises()
    expect(result.api.getFiles()[0]).toMatchObject({
      name: 'new.txt',
      status: 'success',
      response: { tag: 'new success' },
    })
  })

  test('validation failure and an asynchronous removal veto preserve the original file and release prepared URLs', async () => {
    const previous = item('old')
    const guard = deferred<boolean>()
    const result = host({
      defaultValue: () => [previous],
      maxFileSize: () => 3,
      beforeRemove: () => () => guard.promise,
    })
    await result.api.replace(previous, new File(['large'], 'oversize.txt'))
    expect(result.api.getFiles()[0].uid).toBe(previous.uid)
    const replacing = result.api.replace(previous, new File(['ok'], 'ok.txt'))
    await flushPromises()
    expect(result.api.getFiles()[0].uid).toBe(previous.uid)
    guard.resolve(false)
    await replacing
    expect(result.api.getFiles()[0].uid).toBe(previous.uid)
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1)
  })

  test('controlled refusal keeps the original transport active and discards replacement resources', async () => {
    const previous = item('old')
    let capturedSignal!: AbortSignal
    const gate = deferred<void>()
    const request = vi.fn((_file: UploadFileItem, { signal }: { signal: AbortSignal }) => {
      capturedSignal = signal
      return gate.promise
    })
    const result = host({ request: () => request }, [previous])
    void result.api.submit(previous)
    await flushPromises()
    await result.api.replace(previous, new File(['new'], 'new.txt'))
    await flushPromises()
    expect(result.api.getFiles()[0].uid).toBe(previous.uid)
    expect(capturedSignal.aborted).toBe(false)
    expect(request).toHaveBeenCalledTimes(1)
    result.wrapper.unmount()
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1)
  })

  test('an externally removed target cannot be restored by a late replacement read', async () => {
    const previous = item('old')
    const read = deferred<boolean>()
    const result = host({ beforeRead: () => () => read.promise }, [previous])
    const replacing = result.api.replace(previous, new File(['new'], 'new.txt'))
    await flushPromises()
    await result.wrapper.setProps({ modelValue: [] })
    read.resolve(true)
    await replacing
    expect(result.api.getFiles()).toHaveLength(0)
  })

  test('readonly and canceled native replacement choices preserve the original file', async () => {
    let readonly = true
    const previous = item('old')
    const result = host({ defaultValue: () => [previous], readonly: () => readonly })
    await result.api.replace(previous, new File(['new'], 'new.txt'))
    expect(result.api.getFiles()[0].uid).toBe(previous.uid)
    readonly = false
    await result.api.replace(previous)
    result.api.cancelChoose()
    expect(result.api.replacementTarget.value).toBeUndefined()
    expect(result.api.getFiles()[0].uid).toBe(previous.uid)
  })
})

test.each([
  ['remove', 'disabled'],
  ['upload', 'disabled'],
  ['remove', 'readonly'],
  ['upload', 'readonly'],
] as const)('%s guard survives reset while %s', async (kind, restriction) => {
  const disabled = ref(false)
  const gate = deferred<boolean>()
  const file = item('pending')
  const request = vi.fn(async () => undefined)
  const result = host({
    disabled: () => restriction === 'disabled' && disabled.value,
    readonly: () => restriction === 'readonly' && disabled.value,
    defaultValue: () => [file],
    beforeRemove: () => () => gate.promise,
    beforeUpload: () => () => gate.promise,
    request: () => request,
  })
  const work = kind === 'remove' ? result.api.remove(file) : result.api.submit()
  await flushPromises()
  expect(result.api.guardPending.value).toBe(true)
  disabled.value = true
  result.api.reset()
  expect(result.api.guardPending.value).toBe(true)
  disabled.value = false
  expect(result.api.editorPending.value).toBe(true)
  gate.resolve(true)
  await work
  await flushPromises()
  expect(result.api.guardPending.value).toBe(false)
  if (kind === 'remove') expect(result.api.getFiles()).toEqual([])
  else expect(request).toHaveBeenCalledTimes(1)
})

test.each([
  ['add', 'disabled'],
  ['read', 'disabled'],
  ['add', 'readonly'],
  ['read', 'readonly'],
] as const)('%s preparation survives reset while %s', async (kind, restriction) => {
  const blocked = ref(false)
  const addGate = deferred<File[]>()
  const readGate = deferred<boolean>()
  const file = new File(['x'], 'pending.txt', { type: 'text/plain' })
  const result = host({
    disabled: () => restriction === 'disabled' && blocked.value,
    readonly: () => restriction === 'readonly' && blocked.value,
    autoUpload: () => false,
    beforeAdd: kind === 'add' ? () => addGate.promise : undefined,
    beforeRead: kind === 'read' ? () => () => readGate.promise : undefined,
  })
  const work = result.api.addFiles([file])
  await flushPromises()
  expect(result.api.guardPending.value).toBe(true)
  blocked.value = true
  result.api.reset()
  expect(result.api.guardPending.value).toBe(true)
  blocked.value = false
  expect(result.api.editorPending.value).toBe(true)
  if (kind === 'add') {
    addGate.resolve([file])
  } else {
    readGate.resolve(true)
  }
  await work
  await flushPromises()
  expect(result.api.guardPending.value).toBe(false)
  expect(result.api.getFiles().map((item) => item.name)).toEqual(['pending.txt'])
})

test.each(['reset', 'disabled', 'readonly'] as const)(
  'late beforeAdd rejection is ignored after %s',
  async (interruption) => {
    const blocked = ref(false)
    const gate = deferred<File[]>()
    const rejected = vi.fn()
    const result = host({
      disabled: () => interruption === 'disabled' && blocked.value,
      readonly: () => interruption === 'readonly' && blocked.value,
      beforeAdd: () => gate.promise,
      onRejected: rejected,
    })
    const work = result.api.addFiles([new File(['x'], 'pending.txt', { type: 'text/plain' })])
    await flushPromises()
    expect(result.api.guardPending.value).toBe(true)
    if (interruption === 'reset') result.api.reset()
    else blocked.value = true
    gate.reject(new Error('late failure'))
    await work
    await flushPromises()
    expect(rejected).not.toHaveBeenCalled()
    expect(result.api.getFiles()).toEqual([])
    expect(result.api.guardPending.value).toBe(false)
  },
)

test('active beforeAdd rejection still reports before-add exactly once', async () => {
  const gate = deferred<File[]>()
  const rejected = vi.fn()
  const result = host({ beforeAdd: () => gate.promise, onRejected: rejected })
  const file = new File(['x'], 'pending.txt', { type: 'text/plain' })
  const work = result.api.addFiles([file])
  await flushPromises()
  gate.reject(new Error('active failure'))
  await work
  await flushPromises()
  expect(rejected).toHaveBeenCalledTimes(1)
  expect(rejected.mock.calls[0][0]).toEqual([{ file, reason: 'before-add' }])
  expect(result.api.guardPending.value).toBe(false)
})

test('a stale beforeAdd rejection does not notify or clear a newer pending operation', async () => {
  const first = deferred<File[]>()
  const second = deferred<File[]>()
  const rejected = vi.fn()
  let calls = 0
  const result = host({
    beforeAdd: () => (++calls === 1 ? first.promise : second.promise),
    onRejected: rejected,
    autoUpload: () => false,
  })
  const oldWork = result.api.addFiles([new File(['x'], 'old.txt', { type: 'text/plain' })])
  await flushPromises()
  result.api.reset()
  const newFile = new File(['x'], 'new.txt', { type: 'text/plain' })
  const newWork = result.api.addFiles([newFile])
  await flushPromises()
  expect(result.api.guardPending.value).toBe(true)
  first.reject(new Error('stale'))
  await oldWork
  await flushPromises()
  expect(rejected).not.toHaveBeenCalled()
  expect(result.api.guardPending.value).toBe(true)
  second.resolve([newFile])
  await newWork
  await flushPromises()
  expect(result.api.guardPending.value).toBe(false)
  expect(result.api.getFiles().map((item) => item.name)).toEqual(['new.txt'])
})

test.each(['reactivated', 'unmounted'] as const)(
  'a beforeAdd rejection after %s does not notify',
  async (lifecycle) => {
    const shown = ref(true)
    const gate = deferred<File[]>()
    const rejected = vi.fn()
    let api!: ReturnType<typeof useUploader>
    const Child = defineComponent({
      setup() {
        api = useUploader({ beforeAdd: () => gate.promise, onRejected: rejected })
        return () => h('div')
      },
    })
    const wrapper = mount({ render: () => h(KeepAlive, null, () => (shown.value ? h(Child) : null)) })
    wrappers.push(wrapper)
    const work = api.addFiles([new File(['x'], 'pending.txt')])
    await flushPromises()
    expect(api.guardPending.value).toBe(true)
    if (lifecycle === 'unmounted') {
      wrapper.unmount()
    } else {
      shown.value = false
      await nextTick()
      shown.value = true
      await nextTick()
    }
    gate.reject(new Error('late'))
    await work
    await flushPromises()
    expect(rejected).not.toHaveBeenCalled()
    expect(api.guardPending.value).toBe(false)
  },
)

test.each(['rejected', 'exceed'] as const)('reset from %s stops the old mixed preparation', async (callback) => {
  const read = vi.fn()
  const exceeded = vi.fn(() => {
    if (callback === 'exceed') result.api.reset()
  })
  const rejected = vi.fn(() => {
    if (callback === 'rejected') result.api.reset()
  })
  const result = host({
    maxFiles: () => 1,
    autoUpload: () => false,
    onRejected: rejected,
    onExceed: exceeded,
    onRead: read,
  })
  const files = [new File(['a'], 'a.txt'), new File(['b'], 'b.txt')]
  await result.api.addFiles(files)
  await flushPromises()
  expect(rejected).toHaveBeenCalledTimes(1)
  expect(exceeded).toHaveBeenCalledTimes(callback === 'rejected' ? 0 : 1)
  expect(read).not.toHaveBeenCalled()
  expect(result.api.getFiles()).toEqual([])
  expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1)
})

test.each(['update', 'change'] as const)('reset from %s stops stale queue notifications and read', async (callback) => {
  const changes: number[] = []
  const read = vi.fn()
  const result = host({
    autoUpload: () => false,
    onUpdateModelValue: (files) => {
      if (callback === 'update' && files.length) result.api.reset()
    },
    onChange: (files) => {
      changes.push(files.length)
      if (callback === 'change' && files.length) result.api.reset()
    },
    onRead: read,
  })
  await result.api.addFiles([new File(['a'], 'a.txt')])
  await flushPromises()
  expect(result.api.getFiles()).toEqual([])
  expect(changes).toEqual(callback === 'update' ? [0] : [1, 0])
  expect(read).not.toHaveBeenCalled()
})

test('reset during the first read stops notifications for the rest of the batch', async () => {
  const read = vi.fn(() => result.api.reset())
  const result = host({ autoUpload: () => false, onRead: read })
  await result.api.addFiles([new File(['a'], 'a.txt'), new File(['b'], 'b.txt')])
  await flushPromises()
  expect(read).toHaveBeenCalledTimes(1)
  expect(result.api.getFiles()).toEqual([])
})

test('reset during an unaccepted controlled proposal suppresses its old change', async () => {
  const change = vi.fn()
  const read = vi.fn()
  const result = host(
    {
      autoUpload: () => false,
      onUpdateModelValue: (files) => {
        if (files.length) result.api.reset()
      },
      onChange: change,
      onRead: read,
    },
    [],
  )
  await result.api.addFiles([new File(['a'], 'a.txt')])
  await flushPromises()
  expect(result.api.getFiles()).toEqual([])
  expect(change).not.toHaveBeenCalled()
  expect(read).not.toHaveBeenCalled()
})

test.each(['disabled', 'unmounted'] as const)(
  'update callback %s preserves committed change unless unmounted',
  async (lifecycle) => {
    const disabled = ref(false)
    const change = vi.fn()
    const read = vi.fn()
    const result = host({
      autoUpload: () => false,
      disabled: () => disabled.value,
      onUpdateModelValue: (files) => {
        if (!files.length) return
        if (lifecycle === 'disabled') disabled.value = true
        else result.wrapper.unmount()
      },
      onChange: change,
      onRead: read,
    })
    await result.api.addFiles([new File(['a'], 'a.txt')])
    await flushPromises()
    expect(change).toHaveBeenCalledTimes(lifecycle === 'disabled' ? 1 : 0)
    expect(read).not.toHaveBeenCalled()
  },
)
