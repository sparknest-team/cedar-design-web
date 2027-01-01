<template>
  <slot />
  <ImagePreview
    v-if="previewImages.length"
    ref="previewRef"
    data-group-managed
    v-bind="previewBindings"
    :open="mergedOpen"
    :src="currentUrl"
    :resolve-url="bridgedDownloadResolveUrl"
    :before-download="bridgedBeforeDownload"
    @update:open="mergedOpen = $event"
    @prev="prev"
    @next="next"
    @open="$emit('open')"
    @opened="$emit('opened')"
    @close="$emit('close')"
    @closed="$emit('closed')"
    @key-escape="$emit('key-escape')"
    @long-press="$emit('long-press', mergedCurrent)"
    @download="handleGroupDownload"
  >
    <template #image="{ scale, rotate, translateX, translateY, moving, previewedImgProps }">
      <div
        ref="trackRef"
        :class="[
          n('track'),
          {
            [n('track-moving')]: moving && scale <= 1,
            [n('track-instant')]: trackInstant,
          },
        ]"
        data-image-preview-track
        :style="trackStyle(translateX, scale)"
        @transitionend="handleTrackTransitionEnd"
      >
        <div
          v-for="(image, index) in trackImages"
          :key="`${index}-${image}`"
          :class="n('slide')"
          data-image-preview-slide
        >
          <img
            v-bind="previewedImgProps"
            data-image-preview-image
            :src="image || undefined"
            :alt="previewedImgProps?.alt ?? image"
            :class="[previewedImgProps?.class, n('image'), { [n('--prevent')]: imagePreventDefault }]"
            :style="[previewedImgProps?.style, slideImageStyle(index, scale, rotate, translateX, translateY)]"
            :draggable="false"
            @click.stop
            @error="handleSlideError(index)"
            @dragstart.prevent
            @contextmenu="imagePreventDefault && $event.preventDefault()"
          />
        </div>
      </div>
    </template>
    <template v-if="$slots['close-icon']" #close-icon><slot name="close-icon" /></template>
    <template #overlay>
      <button
        v-if="previewImages.length > 1"
        type="button"
        :class="n('arrow-left')"
        data-image-preview-arrow-left
        data-image-preview-interactive
        :disabled="!loop && mergedCurrent === 0"
        :aria-label="actionLabels.prev"
        @click="prev"
      >
        ‹
      </button>
      <button
        v-if="previewImages.length > 1"
        type="button"
        :class="n('arrow-right')"
        data-image-preview-arrow-right
        data-image-preview-interactive
        :disabled="!loop && mergedCurrent === previewImages.length - 1"
        :aria-label="actionLabels.next"
        @click="next"
      >
        ›
      </button>
      <slot name="indicator" :index="mergedCurrent" :length="previewImages.length">
        <div v-if="previewImages.length > 1" :class="n('indicator')" dir="ltr">
          {{ mergedCurrent + 1 }} / {{ previewImages.length }}
        </div>
      </slot>
    </template>
    <template v-if="$slots.extra" #extra><slot name="extra" :url="currentUrl" :index="mergedCurrent" /></template>
    <template v-if="$slots.actions" #actions><slot name="actions" :url="currentUrl" :index="mergedCurrent" /></template>
  </ImagePreview>
</template>

<script lang="ts">
import type { SlotsType } from 'vue'
import {
  computed,
  defineComponent,
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onUpdated,
  provide,
  ref,
  toRef,
  watch,
} from 'vue'
import { useDirection } from '../_utils/direction'
import { createNamespace } from '../_utils/global-config'
import type {
  ImageDownloadContext,
  ImagePreviewBeforeDownload,
  ImagePreviewGroupSlots,
  ImagePreviewInstance,
  ImagePreviewResolveUrl,
} from './api'
import { useImagePreviewGroupState } from './composables/useImagePreviewGroup'
import { PreviewGroupInjectionKey } from './context'
import { imagePreviewGroupProps } from './groupProps'
import { useActionLabels } from './platform'
import ImagePreview from './Preview.vue'

const { name, n } = createNamespace('image-preview')

export default defineComponent({
  name: createNamespace('image-preview-group').name,
  slots: Object as SlotsType<ImagePreviewGroupSlots>,
  components: { ImagePreview },
  inheritAttrs: false,
  props: imagePreviewGroupProps,
  emits: [
    'update:open',
    'update:modelValue',
    'change',
    'open-change',
    'open',
    'opened',
    'close',
    'closed',
    'key-escape',
    'long-press',
    'download',
  ],
  setup(props, { emit }) {
    const actionLabels = useActionLabels()
    const previousIndex = ref(props.modelValue ?? props.defaultValue)
    const group = useImagePreviewGroupState({
      images: toRef(props, 'images'),
      open: toRef(props, 'open'),
      defaultOpen: props.defaultOpen,
      modelValue: toRef(props, 'modelValue'),
      defaultValue: props.defaultValue,
      onOpenChange: (open) => {
        emit('update:open', open)
        emit('open-change', open)
      },
      onCurrentChange: (index) => {
        const previous = previousIndex.value
        previousIndex.value = index
        emit('update:modelValue', index)
        emit('change', index, previous)
      },
    })
    watch(
      () => props.modelValue,
      (value) => {
        if (value !== undefined) previousIndex.value = value
      },
      { flush: 'sync' },
    )
    const previewRef = ref<ImagePreviewInstance>()
    onUpdated(() => group.refreshOrder())
    const resolvedUrls = ref<Record<number, string>>({})
    const retriedIndices = new Set<number>()
    const resolvingIndices = new Set<number>()
    let groupResolveGeneration = 0

    function clearResolvedUrls() {
      groupResolveGeneration++
      resolvedUrls.value = {}
      retriedIndices.clear()
      resolvingIndices.clear()
    }

    const effectiveImages = computed(() => group.previewImages.value.map((url, idx) => resolvedUrls.value[idx] ?? url))
    const currentUrl = computed(() => effectiveImages.value[group.mergedCurrent.value])
    const visualCurrent = ref(0)
    const trackInstant = ref(false)
    const trackImages = computed(() =>
      props.loop && effectiveImages.value.length > 1
        ? [...effectiveImages.value, ...effectiveImages.value, ...effectiveImages.value]
        : effectiveImages.value,
    )
    const trackRef = ref<HTMLElement>()
    const { isRtl } = useDirection(() => trackRef.value)
    let active = true
    let disposed = false
    const available = () => active && !disposed
    let instantGeneration = 0
    let recenterGeneration = 0
    let frameOwner: Window | undefined
    let timerOwner: Window | undefined
    let recenterNode: HTMLElement | undefined
    let recenterStarted: number | undefined
    let recenterTimer: number | undefined
    let releaseFrame: number | undefined
    let paintFrame: number | undefined
    const previewBindings = computed(() => {
      const {
        images,
        modelValue,
        defaultValue,
        loop,
        open,
        defaultOpen,
        resolveUrl: _resolveUrl,
        beforeDownload: _beforeDownload,
        ...shared
      } = props
      return shared
    })

    function resolveSlideAtIndex(realIndex: number, isRetry: boolean) {
      if (!available() || !group.mergedOpen.value || realIndex < 0 || realIndex >= group.previewImages.value.length) {
        return
      }
      if (!isRetry && (resolvedUrls.value[realIndex] !== undefined || resolvingIndices.has(realIndex))) {
        return
      }
      const childRecord = group.registeredRecords.value[realIndex]
      const hasResolver = Boolean(childRecord?.resolveUrl || props.resolveUrl)
      if (!hasResolver) return
      const sourceUrl = isRetry ? effectiveImages.value[realIndex] : group.previewImages.value[realIndex]
      const gen = groupResolveGeneration
      if (!isRetry) resolvingIndices.add(realIndex)
      let task: Promise<string | undefined>
      try {
        task = Promise.resolve(
          childRecord?.resolveUrl
            ? childRecord.resolveUrl({
                src: sourceUrl || undefined,
                action: 'preview',
              })
            : props.resolveUrl!({
                src: sourceUrl || undefined,
                index: realIndex,
                action: 'preview',
              }),
        )
      } catch (err) {
        task = Promise.reject(err)
      }
      task
        .then((nextUrl) => {
          resolvingIndices.delete(realIndex)
          if (!available() || !group.mergedOpen.value || gen !== groupResolveGeneration) return
          if (nextUrl && (!isRetry || nextUrl !== sourceUrl)) {
            resolvedUrls.value = { ...resolvedUrls.value, [realIndex]: nextUrl }
          }
        })
        .catch(() => {
          resolvingIndices.delete(realIndex)
        })
    }

    function handleSlideError(trackIndex: number) {
      const length = group.previewImages.value.length
      if (!length) return
      const realIndex = ((trackIndex % length) + length) % length
      if (retriedIndices.has(realIndex)) return
      const childRecord = group.registeredRecords.value[realIndex]
      if (!childRecord?.resolveUrl && !props.resolveUrl) return
      retriedIndices.add(realIndex)
      resolveSlideAtIndex(realIndex, true)
    }

    const bridgedDownloadResolveUrl = computed<ImagePreviewResolveUrl | undefined>(() => {
      const idx = group.mergedCurrent.value
      const childRecord = group.registeredRecords.value[idx]
      if (!childRecord?.resolveUrl && !props.resolveUrl) {
        return undefined
      }
      return ({ src, action }) => {
        if (action !== 'download') return src
        const currentIdx = group.mergedCurrent.value
        const record = group.registeredRecords.value[currentIdx]
        if (record?.resolveUrl) {
          return record.resolveUrl({ src, action: 'download' })
        }
        return props.resolveUrl?.({ src, index: currentIdx, action: 'download' })
      }
    })

    const bridgedBeforeDownload = computed<ImagePreviewBeforeDownload | undefined>(() => {
      const idx = group.mergedCurrent.value
      const childRecord = group.registeredRecords.value[idx]
      if (!childRecord?.beforeDownload && !props.beforeDownload) {
        return undefined
      }
      return ({ url }) => {
        const currentIdx = group.mergedCurrent.value
        const record = group.registeredRecords.value[currentIdx]
        if (record?.beforeDownload) {
          return record.beforeDownload({ url })
        }
        return props.beforeDownload?.({ url, index: currentIdx })
      }
    })

    function handleGroupDownload({ url }: ImageDownloadContext) {
      const idx = group.mergedCurrent.value
      const childRecord = group.registeredRecords.value[idx]
      childRecord?.onDownload?.({ url })
      emit('download', { url, index: idx })
    }

    watch(group.previewImages, (nextList, prevList) => {
      if (
        prevList &&
        nextList.length === prevList.length &&
        nextList.every((item, index) => item === prevList[index])
      ) {
        return
      }
      clearResolvedUrls()
      if (group.mergedOpen.value && nextList.length) {
        resolveSlideAtIndex(group.mergedCurrent.value, false)
      }
    })

    watch(
      () => [props.resolveUrl, ...group.registeredRecords.value.map((record) => record.resolveUrl)] as const,
      (nextResolvers, prevResolvers) => {
        if (
          prevResolvers &&
          nextResolvers.length === prevResolvers.length &&
          nextResolvers.every((fn, index) => fn === prevResolvers[index])
        ) {
          return
        }
        clearResolvedUrls()
        if (group.mergedOpen.value && group.previewImages.value.length) {
          resolveSlideAtIndex(group.mergedCurrent.value, false)
        }
      },
    )

    watch(
      [group.mergedOpen, group.mergedCurrent],
      ([open, current], prev) => {
        if (!open) {
          if (prev?.[0]) {
            groupResolveGeneration++
            resolvingIndices.clear()
          }
          return
        }
        if (!prev?.[0]) {
          retriedIndices.clear()
        }
        resolveSlideAtIndex(current, false)
      },
      { immediate: true },
    )

    provide(PreviewGroupInjectionKey, {
      registerImageUrl: group.registerImageUrl,
      canPreviewImage: () => !group.isDataMode.value,
      refreshOrder: group.refreshOrder,
      preview: (id: number) => {
        if (available()) group.previewByImageId(id)
      },
    })

    function canonicalVisual(index = group.mergedCurrent.value) {
      const length = group.previewImages.value.length
      return props.loop && length > 1 ? length + index : index
    }
    function cancelFrames() {
      instantGeneration++
      if (releaseFrame !== undefined) frameOwner?.cancelAnimationFrame(releaseFrame)
      if (paintFrame !== undefined) frameOwner?.cancelAnimationFrame(paintFrame)
      releaseFrame = paintFrame = undefined
      frameOwner = undefined
    }
    function cancelRecenter() {
      recenterGeneration++
      if (recenterTimer !== undefined) timerOwner?.clearTimeout(recenterTimer)
      recenterTimer = undefined
      timerOwner = undefined
      recenterNode = undefined
      recenterStarted = undefined
    }
    function setVisualInstant(index = group.mergedCurrent.value) {
      cancelRecenter()
      cancelFrames()
      visualCurrent.value = canonicalVisual(index)
      trackInstant.value = available() && group.mergedOpen.value
      if (!trackInstant.value) return
      const generation = instantGeneration
      nextTick(() => {
        if (!available() || !group.mergedOpen.value || generation !== instantGeneration) return
        const track = trackRef.value
        const view = track?.ownerDocument.defaultView
        if (!track || !view || typeof view.requestAnimationFrame !== 'function') {
          trackInstant.value = false
          return
        }
        const current = () =>
          available() &&
          group.mergedOpen.value &&
          generation === instantGeneration &&
          trackRef.value === track &&
          track.ownerDocument.defaultView === view
        frameOwner = view
        let released = false
        releaseFrame = view.requestAnimationFrame(() => {
          if (!current() || released) return
          released = true
          releaseFrame = undefined
          let painted = false
          paintFrame = view.requestAnimationFrame(() => {
            if (!current() || painted) return
            painted = true
            trackInstant.value = false
            paintFrame = undefined
            frameOwner = undefined
          })
        })
      })
    }
    function needsRecenter() {
      const length = group.previewImages.value.length
      return props.loop && length > 1 && (visualCurrent.value < length || visualCurrent.value >= length * 2)
    }
    function recenterIfNeeded() {
      if (!available() || !group.mergedOpen.value || !needsRecenter()) return
      setVisualInstant()
    }
    function transitionTime(track: HTMLElement) {
      const style = track.ownerDocument.defaultView?.getComputedStyle(track)
      if (!style?.transitionProperty) return undefined
      const properties = style.transitionProperty.split(',').map((value) => value.trim())
      if (properties.every((value) => value === 'none')) return 0
      const durations = style.transitionDuration.split(',')
      const delays = style.transitionDelay.split(',')
      const time = (value: string) => {
        const match = value.trim().match(/^(-?\d*\.?\d+)(ms|s)$/)
        return match ? Number(match[1]) * (match[2] === 's' ? 1000 : 1) : undefined
      }
      let result = 0
      for (let index = 0; index < properties.length; index++) {
        if (properties[index] !== 'transform' && properties[index] !== 'all') continue
        const duration = time(durations[index % durations.length])
        const delay = time(delays[index % delays.length])
        if (duration === undefined || delay === undefined) return undefined
        result = Math.max(0, duration) + (delay ?? 0)
      }
      return Math.max(0, result)
    }
    function scheduleRecenter() {
      cancelRecenter()
      if (!available() || !group.mergedOpen.value || !needsRecenter()) return
      const generation = recenterGeneration
      const initialTrack = trackRef.value
      let scheduled = false
      recenterNode = initialTrack
      recenterStarted = initialTrack?.ownerDocument.defaultView?.performance.now()
      nextTick(() => {
        if (
          !available() ||
          !group.mergedOpen.value ||
          generation !== recenterGeneration ||
          scheduled ||
          !needsRecenter()
        )
          return
        const track = trackRef.value
        const view = track?.ownerDocument.defaultView
        if (!track || !view || (initialTrack && track !== initialTrack)) return
        scheduled = true
        const duration = transitionTime(track) ?? 400
        if (
          !available() ||
          !group.mergedOpen.value ||
          generation !== recenterGeneration ||
          trackRef.value !== track ||
          track.ownerDocument.defaultView !== view ||
          !needsRecenter()
        )
          return
        const started = recenterStarted ?? view.performance.now()
        if (
          !available() ||
          !group.mergedOpen.value ||
          generation !== recenterGeneration ||
          trackRef.value !== track ||
          track.ownerDocument.defaultView !== view ||
          !needsRecenter()
        )
          return
        recenterNode = track
        recenterStarted = started
        timerOwner = view
        // 400ms is only an unavailable/unresolved-style fallback, not a duration cap.
        recenterTimer = view.setTimeout(() => {
          if (
            !available() ||
            !group.mergedOpen.value ||
            generation !== recenterGeneration ||
            trackRef.value !== track ||
            track.ownerDocument.defaultView !== view
          )
            return
          recenterGeneration++
          recenterTimer = undefined
          timerOwner = undefined
          recenterIfNeeded()
        }, duration)
      })
    }
    function handleTrackTransitionEnd(event: TransitionEvent) {
      if (
        !available() ||
        !group.mergedOpen.value ||
        event.target !== event.currentTarget ||
        event.propertyName !== 'transform' ||
        (recenterNode && event.target !== recenterNode)
      )
        return
      // A previously created event can be delivered after a newer navigation.
      if (recenterStarted !== undefined && event.timeStamp > 0 && event.timeStamp < recenterStarted) return
      recenterIfNeeded()
    }

    // Child registration runs in a watchEffect; settle content after that effect.
    watch([group.previewImages, () => props.loop], () => setVisualInstant(), {
      immediate: true,
      deep: true,
      flush: 'post',
    })
    watch(
      group.mergedCurrent,
      (index) => {
        const length = group.previewImages.value.length
        const represented = length ? ((visualCurrent.value % length) + length) % length : 0
        if (represented !== index) setVisualInstant(index)
      },
      { flush: 'sync' },
    )
    watch(isRtl, () => setVisualInstant(), { flush: 'sync' })
    watch(group.mergedOpen, () => setVisualInstant(), { flush: 'sync' })
    function suspend() {
      active = false
      cancelRecenter()
      cancelFrames()
      trackInstant.value = false
    }
    onDeactivated(suspend)
    onActivated(() => {
      if (!disposed && !active) {
        active = true
        setVisualInstant()
      }
    })
    onBeforeUnmount(() => {
      disposed = true
      clearResolvedUrls()
      suspend()
    })

    function trackStyle(translateX: number, scale: number) {
      const offset = scale <= 1 ? translateX : 0
      return {
        transform: `translate3d(calc(${(isRtl.value ? 1 : -1) * visualCurrent.value * 100}% + ${offset}px), 0, 0)`,
      }
    }
    function slideImageStyle(index: number, scale: number, rotate: number, x: number, y: number) {
      const isCurrent = index === visualCurrent.value
      const panX = isCurrent && scale > 1 ? x : 0
      const panY = isCurrent && scale > 1 ? y : 0
      return {
        transform: `translate(${panX}px, ${panY}px) rotate(${rotate}deg) scale(${scale})`,
      }
    }

    function toIndex(index: number, direction?: 'prev' | 'next') {
      if (!available()) return
      const length = group.previewImages.value.length
      if (!Number.isInteger(index) || index < 0 || index >= length) {
        return
      }
      if (index === group.mergedCurrent.value) {
        return
      }
      cancelRecenter()
      cancelFrames()
      trackInstant.value = false
      const command = recenterGeneration
      if (props.loop && group.previewImages.value.length > 1 && direction) {
        visualCurrent.value += direction === 'next' ? 1 : -1
      } else {
        visualCurrent.value = index
      }
      group.mergedCurrent.value = index
      if (!available() || !group.mergedOpen.value || command !== recenterGeneration) return
      previewRef.value?.reset()
      if (!available() || !group.mergedOpen.value || command !== recenterGeneration) return
      scheduleRecenter()
    }
    function to(index: number) {
      toIndex(index)
    }
    function open(index = 0) {
      if (!available() || !Number.isInteger(index) || index < 0 || index >= group.previewImages.value.length) return
      toIndex(index)
      if (available()) group.mergedOpen.value = true
    }
    function close() {
      if (!available()) return
      group.close()
    }
    function prev() {
      if (!available()) return
      const index = group.mergedCurrent.value - 1
      if (index >= 0) {
        toIndex(index, 'prev')
      } else if (props.loop && group.previewImages.value.length) {
        toIndex(group.previewImages.value.length - 1, 'prev')
      }
    }
    function next() {
      if (!available()) return
      const index = group.mergedCurrent.value + 1
      if (index < group.previewImages.value.length) {
        toIndex(index, 'next')
      } else if (props.loop && group.previewImages.value.length) {
        toIndex(0, 'next')
      }
    }
    function reset() {
      if (!available()) return
      previewRef.value?.reset()
    }
    function zoomTo(scale: number) {
      if (!available()) return
      previewRef.value?.zoomTo(scale)
    }
    function zoomIn() {
      if (!available()) return
      previewRef.value?.zoomIn()
    }
    function zoomOut() {
      if (!available()) return
      previewRef.value?.zoomOut()
    }
    function rotateLeft() {
      if (!available()) return
      previewRef.value?.rotateLeft()
    }
    function rotateRight() {
      if (!available()) return
      previewRef.value?.rotateRight()
    }
    function toggleFullscreen() {
      if (!available()) return
      return previewRef.value?.toggleFullscreen()
    }

    return {
      n,
      actionLabels,
      trackRef,
      ...group,
      previewRef,
      currentUrl,
      trackImages,
      trackInstant,
      trackStyle,
      slideImageStyle,
      handleTrackTransitionEnd,
      handleSlideError,
      previewBindings,
      bridgedDownloadResolveUrl,
      bridgedBeforeDownload,
      handleGroupDownload,
      open,
      close,
      prev,
      next,
      to,
      reset,
      zoomTo,
      zoomIn,
      zoomOut,
      rotateLeft,
      rotateRight,
      toggleFullscreen,
    }
  },
})
</script>
