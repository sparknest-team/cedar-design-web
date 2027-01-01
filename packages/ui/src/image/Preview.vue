<template>
  <Overlay
    ref="overlayRef"
    :open="mergedOpen"
    :class="n()"
    :style="wrapperStyles"
    :overlay-closable="overlayClosable"
    :esc-to-close="escToClose"
    :lock-scroll="lockScroll"
    :popup-container="popupContainer"
    :unmount-on-close="false"
    @update:open="mergedOpen = $event"
    @open="$emit('open')"
    @opened="$emit('opened')"
    @close="$emit('close')"
    @closed="$emit('closed')"
    @key-escape="$emit('key-escape')"
  >
    <div
      ref="refWrapper"
      :class="n('stage')"
      data-image-preview-stage
      @wheel="onWheel"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @click="onOverlayClick"
      @dblclick="onDoubleClick"
    >
      <div :class="n('backdrop')" data-image-preview-backdrop />
      <div
        :class="n('image-container')"
        data-image-preview-container
        @load.capture="handlePreviewSettled"
        @error.capture="handlePreviewSettled"
      >
        <slot
          name="image"
          v-bind="{ src: activeSrc, scale, rotate, translateX, translateY, moving, previewedImgProps }"
        >
          <div :class="n('image-frame')">
            <img
              v-bind="previewedImgProps"
              data-image-preview-image
              :src="activeSrc"
              :alt="previewedImgProps?.alt ?? activeSrc"
              :draggable="false"
              :class="[
                previewedImgProps?.class,
                n('image'),
                { [n('image-moving')]: moving, [n('--prevent')]: imagePreventDefault },
              ]"
              :style="[
                previewedImgProps?.style,
                { transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale})` },
              ]"
              @click.stop
              @load="handleImgLoad"
              @error="handleImgError"
              @dragstart.prevent
              @contextmenu="imagePreventDefault && $event.preventDefault()"
            />
          </div>
        </slot>
      </div>
      <div v-if="isPreviewLoading" :class="n('loading')">
        <ImageLoadingIcon />
      </div>
      <PreviewToolbar v-if="showToolbar && mergedActions.length" :actions="actions" :actions-layout="mergedActions">
        <slot name="actions" />
      </PreviewToolbar>
      <button
        v-if="closable"
        type="button"
        :aria-label="labels.close"
        :class="n('close-btn')"
        data-image-preview-close
        data-image-preview-interactive
        @click="close"
      >
        <slot name="close-icon"><PreviewCloseIcon /></slot>
      </button>
      <slot name="overlay" />
      <slot name="extra" />
    </div>
  </Overlay>
</template>

<script lang="ts">
import type { SlotsType } from 'vue'
import { computed, defineComponent, nextTick, onBeforeUnmount, ref, toRefs, watch, type CSSProperties } from 'vue'
import { useDirection } from '../_utils/direction'
import { createNamespace } from '../_utils/global-config'
import { usePopupContainer } from '../_utils/popup-container'
import Overlay from '../overlay'
import type { ImagePreviewActionName, ImagePreviewSlots } from './api'
import { usePreviewController } from './composables/usePreviewController'
import {
  IconDownload,
  IconFullscreen,
  IconNext,
  IconOriginalSize,
  IconPrev,
  IconRotateLeft,
  IconRotateRight,
  IconZoomIn,
  IconZoomOut,
  ImageLoadingIcon,
  PreviewCloseIcon,
  useActionLabels,
} from './platform'
import { imagePreviewProps } from './previewProps'
import PreviewToolbar, { type ActionType } from './PreviewToolbar.vue'

const { name, n } = createNamespace('image-preview')

export default defineComponent({
  name,
  slots: Object as SlotsType<ImagePreviewSlots>,
  components: { Overlay, PreviewToolbar, ImageLoadingIcon, PreviewCloseIcon },
  inheritAttrs: false,
  props: imagePreviewProps,
  emits: [
    'update:open',
    'open-change',
    'open',
    'opened',
    'close',
    'closed',
    'key-escape',
    'long-press',
    'prev',
    'next',
    'download',
  ],
  setup(props, { attrs, emit }) {
    const refs = toRefs(props)
    const refWrapper = ref<HTMLElement>()
    const overlayRef = ref<{ _isTopLayer: (event?: Event) => boolean }>()
    let focusBeforeOpen: HTMLElement | null = null
    const { isRtl } = useDirection(() => refWrapper.value)
    const controller = usePreviewController({
      canHandleKeyboard: (event) => overlayRef.value?._isTopLayer(event) ?? false,
      isRtl,
      open: refs.open,
      defaultOpen: props.defaultOpen,
      src: refs.src,
      interaction: refs.interaction,
      defaultScale: refs.defaultScale,
      minScale: refs.minScale,
      maxScale: refs.maxScale,
      scaleStep: refs.scaleStep,
      wheelZoom: refs.wheelZoom,
      keyboard: refs.keyboard,
      draggable: refs.draggable,
      keepDragOffset: refs.keepDragOffset,
      overlayClosable: refs.overlayClosable,
      onOpenChange: (open) => {
        emit('update:open', open)
        emit('open-change', open)
      },
      onLongPress: () => emit('long-press'),
      onPrev: () => emit('prev'),
      onNext: () => emit('next'),
    })
    watch(
      controller.mergedOpen,
      (open, previous) => {
        const owner = refWrapper.value?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined)
        if (open) {
          focusBeforeOpen =
            owner?.activeElement && 'focus' in owner.activeElement ? (owner.activeElement as HTMLElement) : null
        } else if (previous && owner) {
          const target = focusBeforeOpen
          const active = owner.activeElement
          if (target?.isConnected && (active === owner.body || refWrapper.value?.contains(active))) {
            nextTick(() => {
              if (
                !controller.mergedOpen.value &&
                target.isConnected &&
                (owner.activeElement === active || owner.activeElement === owner.body)
              )
                target.focus({ preventScroll: true })
            })
          }
          focusBeforeOpen = null
        }
      },
      { flush: 'sync', immediate: true },
    )

    const isGroupManaged = () => 'data-group-managed' in attrs
    const resolvedSrc = ref<string | undefined>()
    const downloading = ref(false)
    let retriedPreview = false
    let sessionGeneration = 0
    let downloadGeneration = 0
    let resolvingPreview = false
    let mounted = true
    let lastSettledSrc: string | undefined
    let lastSettledError = false
    const activeSrc = computed(() => resolvedSrc.value ?? props.src)
    const isPreviewLoading = ref(Boolean(props.src || (props.resolveUrl && !isGroupManaged())))

    function settleIfImageComplete(targetSrc: string | undefined) {
      if (!targetSrc) {
        isPreviewLoading.value = false
        return
      }
      if (lastSettledSrc === targetSrc) {
        if (lastSettledError && props.resolveUrl && !isGroupManaged() && !retriedPreview) {
          retriedPreview = true
          runPreviewResolve(targetSrc, true)
          return
        }
        isPreviewLoading.value = false
        return
      }
      const images = refWrapper.value?.querySelectorAll<HTMLImageElement>('[data-image-preview-image]')
      if (images && Array.from(images).some((image) => image.getAttribute('src') === targetSrc && image.complete)) {
        isPreviewLoading.value = false
      }
    }

    function runPreviewResolve(source: string | undefined, isRetry: boolean) {
      if (!props.resolveUrl || isGroupManaged()) return
      const gen = ++sessionGeneration
      resolvingPreview = true
      isPreviewLoading.value = true
      let task: Promise<string | undefined>
      try {
        task = Promise.resolve(props.resolveUrl({ src: source, action: 'preview' }))
      } catch (err) {
        task = Promise.reject(err)
      }
      task
        .then((nextUrl) => {
          if (!mounted || gen !== sessionGeneration) return
          resolvingPreview = false
          if (nextUrl) {
            const previousActive = activeSrc.value
            if (!isRetry || nextUrl !== previousActive) {
              resolvedSrc.value = nextUrl
            }
            if (nextUrl === previousActive) {
              if (isRetry) {
                isPreviewLoading.value = false
              } else {
                settleIfImageComplete(nextUrl)
              }
            }
          } else if (isRetry || !activeSrc.value) {
            isPreviewLoading.value = false
          } else {
            settleIfImageComplete(activeSrc.value)
          }
        })
        .catch(() => {
          if (!mounted || gen !== sessionGeneration) return
          resolvingPreview = false
          if (isRetry || !activeSrc.value) {
            isPreviewLoading.value = false
          } else {
            settleIfImageComplete(activeSrc.value)
          }
        })
    }

    function resetOpenSession() {
      sessionGeneration++
      downloadGeneration++
      resolvingPreview = false
      downloading.value = false
      retriedPreview = false
      if (lastSettledError) {
        resolvedSrc.value = undefined
        lastSettledSrc = undefined
        lastSettledError = false
      }
    }

    function resetPreviewResolution() {
      sessionGeneration++
      downloadGeneration++
      resolvingPreview = false
      downloading.value = false
      resolvedSrc.value = undefined
      retriedPreview = false
      lastSettledSrc = undefined
      lastSettledError = false
    }

    function handlePreviewSettled(event: Event) {
      const image = event.target as HTMLImageElement
      if (!resolvingPreview && image.getAttribute('src') === activeSrc.value) {
        if (event.type === 'error' && props.resolveUrl && !isGroupManaged() && !retriedPreview) {
          return
        }
        isPreviewLoading.value = false
      }
    }

    function handleImgLoad() {
      lastSettledSrc = activeSrc.value
      lastSettledError = false
      if (!resolvingPreview) {
        isPreviewLoading.value = false
      }
    }

    function handleImgError() {
      lastSettledSrc = activeSrc.value
      lastSettledError = true
      if (resolvingPreview) {
        return
      }
      if (props.resolveUrl && !isGroupManaged() && !retriedPreview) {
        retriedPreview = true
        runPreviewResolve(activeSrc.value, true)
        return
      }
      isPreviewLoading.value = false
    }

    const popupTarget = usePopupContainer(() => props.popupContainer)
    const wrapperStyles = computed<CSSProperties>(() => ({
      position:
        props.popupContainer === false
          ? 'absolute'
          : popupTarget.value === 'body' || (typeof document !== 'undefined' && popupTarget.value === document.body)
            ? 'fixed'
            : 'absolute',
    }))
    const labels = useActionLabels()
    const desktopActions: ImagePreviewActionName[] = [
      'fullScreen',
      'rotateRight',
      'rotateLeft',
      'zoomIn',
      'zoomOut',
      'originalSize',
      'download',
    ]
    const mergedActions = computed(() => props.actionsLayout ?? (controller.isDesktop.value ? desktopActions : []))
    const toggleFullscreen = () => {
      const element = refWrapper.value
      const owner = element?.ownerDocument
      if (!element || !owner) return undefined
      return owner.fullscreenElement ? owner.exitFullscreen?.() : element.requestFullscreen?.()
    }
    const download = async () => {
      if (downloading.value) {
        return
      }
      let url = activeSrc.value
      if (!url && !props.resolveUrl && !props.beforeDownload) {
        return
      }
      const gen = ++downloadGeneration
      const isCurrent = () => mounted && controller.mergedOpen.value && gen === downloadGeneration
      downloading.value = true
      try {
        if (props.resolveUrl) {
          const next = await props.resolveUrl({ src: url, action: 'download' })
          if (!isCurrent()) return
          if (next) {
            url = next
          }
        }
        if (props.beforeDownload) {
          const allow = await props.beforeDownload({ url })
          if (!isCurrent() || allow === false) return
        }
        if (!isCurrent()) return
        if (url) {
          const ownerDoc = refWrapper.value?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined)
          if (ownerDoc) {
            const anchor = ownerDoc.createElement('a')
            anchor.href = url
            anchor.download = ''
            anchor.target = '_blank'
            anchor.rel = 'noopener noreferrer'
            anchor.click()
          }
        }
        emit('download', { url })
      } catch {
        /* Rejected resolveUrl or beforeDownload vetoes built-in download and analytics event. */
      } finally {
        if (gen === downloadGeneration) {
          downloading.value = false
        }
      }
    }
    const actions = computed<ActionType[]>(() => [
      { key: 'prev', name: labels.value.prev, content: IconPrev, onClick: () => emit('prev') },
      { key: 'next', name: labels.value.next, content: IconNext, onClick: () => emit('next') },
      { key: 'fullScreen', name: labels.value.fullScreen, content: IconFullscreen, onClick: toggleFullscreen },
      { key: 'rotateLeft', name: labels.value.rotateLeft, content: IconRotateLeft, onClick: controller.rotateLeft },
      { key: 'rotateRight', name: labels.value.rotateRight, content: IconRotateRight, onClick: controller.rotateRight },
      { key: 'originalSize', name: labels.value.originalSize, content: IconOriginalSize, onClick: controller.reset },
      { key: 'zoomOut', name: labels.value.zoomOut, content: IconZoomOut, onClick: controller.zoomOut },
      { key: 'zoomIn', name: labels.value.zoomIn, content: IconZoomIn, onClick: controller.zoomIn },
      {
        key: 'download',
        name: labels.value.download,
        content: IconDownload,
        disabled: downloading.value,
        onClick: download,
      },
      { key: 'close', name: labels.value.close, content: PreviewCloseIcon, onClick: controller.close },
    ])

    watch(
      controller.mergedOpen,
      (open) => {
        resetOpenSession()
        if (open) {
          if (props.resolveUrl && !isGroupManaged() && resolvedSrc.value === undefined) {
            runPreviewResolve(props.src, false)
          } else {
            isPreviewLoading.value = Boolean(activeSrc.value)
            nextTick(() => settleIfImageComplete(activeSrc.value))
          }
        }
      },
      { immediate: true },
    )

    watch(
      () => [props.src, props.resolveUrl] as const,
      () => {
        resetPreviewResolution()
        if (controller.mergedOpen.value && props.resolveUrl && !isGroupManaged()) {
          runPreviewResolve(props.src, false)
          return
        }
        isPreviewLoading.value = Boolean(activeSrc.value)
        // A group keeps its slides mounted; cached images do not emit load again.
        const images = refWrapper.value?.querySelectorAll<HTMLImageElement>('[data-image-preview-image]')
        if (
          images &&
          Array.from(images).some((image) => image.getAttribute('src') === activeSrc.value && image.complete)
        ) {
          isPreviewLoading.value = false
        }
      },
      { flush: 'post' },
    )

    watch(
      resolvedSrc,
      (next) => {
        if (next === undefined) return
        isPreviewLoading.value = Boolean(next)
        const images = refWrapper.value?.querySelectorAll<HTMLImageElement>('[data-image-preview-image]')
        if (images && Array.from(images).some((image) => image.getAttribute('src') === next && image.complete)) {
          isPreviewLoading.value = false
        }
      },
      { flush: 'post' },
    )

    onBeforeUnmount(() => {
      mounted = false
      resetPreviewResolution()
    })

    return {
      ...controller,
      n,
      refWrapper,
      overlayRef,
      wrapperStyles,
      activeSrc,
      isPreviewLoading,
      handlePreviewSettled,
      handleImgLoad,
      handleImgError,
      mergedActions,
      labels,
      actions,
      toggleFullscreen,
    }
  },
})
</script>
