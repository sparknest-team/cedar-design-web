import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { Avatar } from '../index'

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

describe('Avatar resolveUrl', () => {
  test('resolves missing imageUrl on demand while rendering loading placeholder, and handles rejection', async () => {
    const gate = deferred<string | undefined>()
    const resolveUrl = vi.fn(() => gate.promise)

    const w = mount(Avatar, {
      props: {
        alt: 'User avatar',
        resolveUrl,
      },
    })
    wrappers.push(w)

    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(resolveUrl).toHaveBeenCalledWith({ src: undefined })
    expect(w.find('.c-avatar__image').exists()).toBe(true)
    expect(w.find('.c-avatar__image-icon').exists()).toBe(true)
    expect(w.find('img').exists()).toBe(false)

    gate.resolve('https://cdn.example.test/avatar.png')
    await flushPromises()
    const img = w.get('img')
    expect(img.attributes('src')).toBe('https://cdn.example.test/avatar.png')
    await img.trigger('load')
    expect(w.emitted('load')).toHaveLength(1)

    // Rejection transitions to error fallback
    const rejectedW = mount(Avatar, {
      props: {
        alt: 'Broken avatar',
        resolveUrl: () => Promise.reject(new Error('403')),
      },
    })
    wrappers.push(rejectedW)
    await flushPromises()
    expect(rejectedW.emitted('error')).toHaveLength(1)
    expect(rejectedW.get('[role="img"]').attributes('aria-label')).toBe('Broken avatar')
  })

  test('defers initial resolveUrl until IntersectionObserver fires when lazy is enabled', async () => {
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

    const resolveUrl = vi.fn().mockResolvedValue('https://cdn.example.test/lazy-avatar.png')
    const w = mount(Avatar, {
      props: {
        lazy: true,
        resolveUrl,
      },
    })
    wrappers.push(w)

    expect(resolveUrl).not.toHaveBeenCalled()
    intersectCallback?.([{ isIntersecting: true, intersectionRatio: 1 }])
    await flushPromises()

    expect(disconnect).toHaveBeenCalled()
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(resolveUrl).toHaveBeenCalledWith({ src: undefined })
    expect(w.get('img').attributes('src')).toBe('https://cdn.example.test/lazy-avatar.png')
  })

  test('makes zero initial calls when imageUrl exists, retries once on 403 error, and cancels stale resolutions', async () => {
    const firstRetry = deferred<string | undefined>()
    const resolveUrl = vi.fn(() => firstRetry.promise)

    const w = mount(Avatar, {
      props: {
        imageUrl: 'https://cdn.example.test/expired-avatar.png',
        alt: 'Member',
        resolveUrl,
      },
    })
    wrappers.push(w)

    expect(resolveUrl).not.toHaveBeenCalled()
    await w.get('img').trigger('error')
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(resolveUrl).toHaveBeenCalledWith({
      src: 'https://cdn.example.test/expired-avatar.png',
    })
    expect(w.emitted('error')).toBeUndefined()

    firstRetry.resolve('https://cdn.example.test/fresh-avatar.png')
    await flushPromises()
    expect(w.get('img').attributes('src')).toBe('https://cdn.example.test/fresh-avatar.png')

    // Second failure does not retry again; transitions to error state
    await w.get('img').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(w.emitted('error')).toHaveLength(1)

    // Prop update resets retry budget and invalidates stale pending resolution
    const staleGate = deferred<string | undefined>()
    resolveUrl.mockImplementationOnce(() => staleGate.promise)
    await w.setProps({ imageUrl: 'https://cdn.example.test/second-expired.png' })
    await w.get('img').trigger('error')
    expect(resolveUrl).toHaveBeenCalledTimes(2)
    await w.setProps({ imageUrl: 'https://cdn.example.test/current.png' })
    staleGate.resolve('https://cdn.example.test/stale.png')
    await flushPromises()
    expect(w.get('img').attributes('src')).toBe('https://cdn.example.test/current.png')
  })
})
