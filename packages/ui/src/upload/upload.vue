<template>
  <div
    :class="classes(n(), n('--' + listType), [mergedStatus, n('--status-' + mergedStatus)])"
    :aria-busy="busy || undefined"
  >
    <input
      ref="inputRef"
      :aria-describedby="describeError($attrs['aria-describedby'])"
      :aria-invalid="mergedStatus === 'danger' ? true : ($attrs['aria-invalid'] as HTMLAttributes['aria-invalid'])"
      :class="n('input')"
      type="file"
      :accept="accept"
      :capture="(capture === false ? undefined : capture === true ? '' : capture) as UploadCapture"
      :multiple="!replacementTarget && (multiple || directory)"
      :disabled="disabledState"
      :webkitdirectory="(!replacementTarget && directory) || undefined"
      @change="handleInputChange"
      @cancel="cancelChoose"
    />
    <div :class="n('content')">
      <PendingFeedback :loading="busy" />
      <template
        v-for="section in triggerPosition === 'after' ? ['list', 'trigger'] : ['trigger', 'list']"
        :key="section"
      >
        <template v-if="section === 'trigger'">
          <div
            v-if="showUploadButton && !maxReached"
            :ref="setTriggerRef"
            v-ripple="{ disabled: disabledState || hasInteractiveTrigger || !ripple }"
            :class="
              classes(
                n('trigger'),
                formatElevation(elevation, 2),
                [draggable, n('trigger--draggable')],
                [dragOver, n('trigger--dragover')],
              )
            "
            :role="hasInteractiveTrigger ? (describeError($attrs['aria-describedby']) ? 'group' : undefined) : 'button'"
            :aria-describedby="describeError($attrs['aria-describedby'])"
            :tabindex="disabledState || hasInteractiveTrigger ? undefined : 0"
            :aria-disabled="disabledState"
            @click.capture="captureClick"
            @click="choose($event)"
            @keydown="handleKeydown"
            @dragover="draggable && handleDragOver($event)"
            @dragleave="handleDragLeave"
            @drop="draggable && handleDrop($event)"
          >
            <slot
              name="trigger"
              :choose-file="chooseFile"
              :disabled="disabledState"
              :drag-over="dragOver"
              :described-by="describeError($attrs['aria-describedby'])"
            >
              <IconPlus v-if="listType === 'picture-card' && !draggable" :class="n('trigger-icon')" />
              <IconUpload v-else :class="n('trigger-icon')" />
              <span :class="n('trigger-text')">{{
                draggable ? (dragOver ? text.dragHover : `${text.dropFiles} ${text.click}`) : text.upload
              }}</span>
            </slot>
          </div>
        </template>
        <div v-if="section === 'list' && showFileList" :class="n('list')">
          <template v-for="(file, index) in fileList" :key="file.uid">
            <slot name="item" v-bind="itemScope(file, index)">
              <div :class="classes(n('item'), n('item--' + file.status), formatElevation(elevation, 2))">
                <button
                  v-if="listType !== 'text'"
                  type="button"
                  :class="n('thumb')"
                  :disabled="mergedDisabled || !preview"
                  :aria-label="text.preview"
                  @click="uploader.preview(file, $event)"
                >
                  <img
                    v-if="hasThumbImage(file)"
                    :src="resolvedThumbs.get(file.uid) || file.thumbnailUrl || file.url"
                    :alt="file.name"
                    :style="{ objectFit: file.fit || imageFit }"
                    @error="handleThumbError(file)"
                  /><span v-else>{{ file.name?.slice(0, 1) || 'F' }}</span>
                  <span
                    v-if="isVideo(file) && formatVideoDuration(file.duration)"
                    :class="n('duration')"
                    :aria-label="`${text.duration} ${formatVideoDuration(file.duration)}`"
                    >{{ formatVideoDuration(file.duration) }}</span
                  >
                </button>
                <div :class="n('meta')">
                  <span :class="n('name')">{{ file.name }}</span><span :class="n('size')">{{
                    formatSize(file.size)
                  }}</span>
                  <span
                    v-if="listType === 'text' && isVideo(file) && formatVideoDuration(file.duration)"
                    :aria-label="`${text.duration} ${formatVideoDuration(file.duration)}`"
                    >{{ formatVideoDuration(file.duration) }}</span
                  >
                  <progress
                    v-if="file.status === 'uploading'"
                    :class="n('progress')"
                    :value="file.percent"
                    max="100"
                    :aria-label="file.name"
                  />
                  <span v-if="file.status === 'error'" role="status">{{ text.retry }}</span>
                </div>
                <div :class="n('actions')">
                  <button
                    v-if="showPreviewButton && preview && canPreviewFile(file)"
                    type="button"
                    :class="n('action')"
                    :disabled="mergedDisabled"
                    :aria-label="text.preview"
                    @click="uploader.preview(file, $event)"
                  >
                    <IconEye />
                  </button>
                  <a
                    v-if="showDownloadButton && !resolveUrl && !beforeDownload && file.url"
                    :class="n('action')"
                    :href="mergedDisabled ? undefined : file.url"
                    :role="mergedDisabled ? 'link' : undefined"
                    :tabindex="mergedDisabled ? -1 : undefined"
                    :aria-disabled="mergedDisabled || undefined"
                    :download="file.name"
                    :aria-label="text.download"
                    @click="handleNativeDownloadClick(file, $event)"
                    ><IconDownload
                  /></a>
                  <button
                    v-else-if="showDownloadButton && (resolveUrl || beforeDownload) && canDownloadFile(file)"
                    type="button"
                    :class="n('action')"
                    :disabled="mergedDisabled || downloadingUids.has(file.uid)"
                    :aria-label="text.download"
                    @click="handleManagedDownload(file)"
                  >
                    <IconDownload />
                  </button>
                  <button
                    v-if="showCancelButton && file.status === 'uploading'"
                    type="button"
                    :class="n('action')"
                    :disabled="disabledState"
                    :aria-label="text.cancel"
                    @click="uploader.abort(file)"
                  >
                    <IconClose />
                  </button>
                  <button
                    v-if="showRetryButton && ['error', 'canceled'].includes(file.status)"
                    type="button"
                    :class="n('action')"
                    :disabled="disabledState"
                    :aria-label="text.retry"
                    @click="uploader.retry(file)"
                  >
                    <IconRefresh />
                  </button>
                  <button
                    v-if="reupload"
                    type="button"
                    :class="n('action')"
                    :disabled="disabledState"
                    :aria-label="text.replace"
                    @click="chooseReplacement(file, $event)"
                  >
                    <IconRefresh />
                  </button>
                  <slot v-if="showRemoveButton" name="remove-button" v-bind="itemScope(file, index)"
                    ><button
                      type="button"
                      :class="n('action')"
                      :disabled="disabledState"
                      :aria-label="text.remove"
                      @click="uploader.remove(file)"
                    >
                      <IconClose /></button
                  ></slot>
                </div>
              </div>
            </slot>
          </template>
        </div>
      </template>
    </div>
    <PreviewPresentation
      :popup-container="popupContainer"
      :file="video"
      :label="text.preview"
      @close="closePreview"
      @closed="releaseClosedVideos"
    />
  </div>
</template>
<script setup lang="ts">
import type { ComponentPublicInstance, HTMLAttributes } from 'vue'
import {
  computed,
  getCurrentInstance,
  inject,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  reactive,
  ref,
  watch,
} from 'vue'
import { IconClose, IconDownload, IconEye, IconPlus, IconRefresh, IconUpload } from '@cedar-design/icons-vue'
import { fieldEditorControlPending } from '../_components/field-presentation/editor-pending'
import PendingFeedback from '../_components/pending-feedback/PendingFeedback.vue'
import { usePendingFeedback } from '../_hooks/use-pending-feedback'
import { createNamespace, formatElevation } from '../_utils/global-config'
import { useFormErrorDescription } from '../form/error-description'
// Keep preview types erased from runtime dependencies.
import type { ImagePreviewExpose } from '../image/api'
// Internal controls depend on the preview service, not the installed Image family.
import { previewImage } from '../image/preview-api'
import Ripple from '../ripple'
import { useUploader } from './composables/use-uploader'
import { useUploadForm } from './form-adapter'
// Vue's input type omits the empty-attribute form used for capture=true.
import type {
  UploadCapture,
  UploadEmits,
  UploadExpose,
  UploadFileItem,
  UploadPreviewEvent,
  UploadSlots,
} from './interfaces'
import PreviewPresentation from './preview-presentation.vue'
import { uploadProps } from './props'
import { useUploadTrigger } from './use-trigger'
import { useUploadLocale } from './use-upload-locale'
import { formatVideoDuration, isVideo } from './utils/video-duration'

defineOptions({ name: createNamespace('upload').name })
const props = defineProps(uploadProps)
const { describe: describeError } = useFormErrorDescription()
const emit = defineEmits<UploadEmits>()
const slots = defineSlots<UploadSlots>()
const vRipple = Ripple
const { n, classes } = createNamespace('upload')
const text = useUploadLocale()
const { mergedDisabled, mergedReadonly, mergedStatus, eventHandlers } = useUploadForm(props)
const instance = getCurrentInstance()
const uiFeedback = usePendingFeedback()
let uiActive = true
let uiEpoch = 0
let chooseToken: object | undefined
const resolvedThumbs = reactive(new Map<string, string>())
const resolvedPreviews = new Map<string, string>()
const handedToPreviewGroup = new Map<string, string>()
const resolvingThumbs = new Set<string>()
const attemptedEmptyThumbs = new Set<string>()
const retriedThumbs = new Set<string>()
const failedThumbUids = reactive(new Set<string>())
const thumbOrigins = new Map<string, string>()
const downloadingUids = reactive(new Set<string>())
const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico|jfif|heic|heif)$/i

const video = ref<UploadFileItem>()
let imageHandle: ImagePreviewExpose | undefined
const previewReleases = new Set<() => void>()
let videoRelease: (() => void) | undefined
const closedVideos: Array<() => void> = []

function isFileReady(file: UploadFileItem) {
  return !['reading', 'uploading', 'error', 'canceled'].includes(file.status)
}
function hasPreviewListener() {
  const vp = instance?.vnode.props
  return Boolean(vp?.onPreview || vp?.onPreviewOnce)
}
function classifyExt(input: string, isUrl: boolean): 'image' | 'non-image' | 'unknown' {
  const clean = input.split(/[?#]/)[0] || ''
  const pathOnly =
    isUrl && /^[a-z][a-z0-9+.-]*:\/\//i.test(clean) ? clean.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i, '') : clean
  const base = pathOnly.split('/').pop() || ''
  if (IMAGE_EXT_RE.test(base)) {
    return 'image'
  }
  if (base.indexOf('.') > 0 && /\.[a-z][a-z0-9]{0,7}$/i.test(base)) {
    return 'non-image'
  }
  return 'unknown'
}
function isImageFile(file: UploadFileItem, extraUrl?: string): boolean {
  if (isVideo(file)) return false
  if (typeof file.isImage === 'boolean') return file.isImage
  if (typeof props.isImage === 'boolean') return props.isImage
  if (typeof props.isImage === 'function') return Boolean(props.isImage(file))
  if (file.thumbnailUrl) return true
  if (file.type) return file.type.startsWith('image/')
  const candidateUrls = [extraUrl, resolvedThumbs.get(file.uid), resolvedPreviews.get(file.uid), file.url].filter(
    Boolean,
  ) as string[]
  for (const u of candidateUrls) {
    if (u.startsWith('data:')) {
      return u.startsWith('data:image/')
    }
  }
  if (file.name) {
    const c = classifyExt(file.name, false)
    if (c === 'image') return true
    if (c === 'non-image') return false
  }
  for (const u of candidateUrls) {
    const c = classifyExt(u, true)
    if (c === 'image') return true
    if (c === 'non-image') return false
  }
  if (props.listType !== 'text') {
    return !failedThumbUids.has(file.uid)
  }
  return false
}
function hasThumbImage(file: UploadFileItem) {
  const thumbSrc = resolvedThumbs.get(file.uid) || file.thumbnailUrl || file.url
  if (!thumbSrc) return false
  if (isVideo(file)) {
    return Boolean(file.thumbnailUrl || resolvedThumbs.get(file.uid))
  }
  return isImageFile(file)
}
function canPreviewFile(file: UploadFileItem) {
  return Boolean(
    file.url ||
    file.thumbnailUrl ||
    resolvedThumbs.get(file.uid) ||
    (isFileReady(file) && (props.resolveUrl || props.beforePreview || hasPreviewListener())),
  )
}
function canDownloadFile(file: UploadFileItem) {
  return Boolean(file.url || (isFileReady(file) && (props.resolveUrl || props.beforeDownload)))
}
function createPreviewEvent(originalEvent: MouseEvent | undefined, url: string | undefined): UploadPreviewEvent {
  let prevented = false
  return {
    originalEvent,
    url,
    get defaultPrevented() {
      return prevented
    },
    preventDefault() {
      prevented = true
    },
  }
}
function retainPreview(uids: string[]) {
  const release = uploader.retainUrls(uids)
  const done = () => {
    release()
    previewReleases.delete(done)
  }
  previewReleases.add(done)
  return done
}
function releaseClosedVideos() {
  closedVideos.splice(0).forEach((release) => release())
}
function closePreview() {
  if (videoRelease) {
    closedVideos.push(videoRelease)
    videoRelease = undefined
  }
  video.value = undefined
  imageHandle?.close()
  imageHandle = undefined
}
function openBuiltInViewer(file: UploadFileItem, targetUrl: string | undefined) {
  closePreview()
  if (isVideo(file)) {
    if (!targetUrl && !file.url) return
    videoRelease = retainPreview([file.uid])
    video.value = targetUrl && targetUrl !== file.url ? { ...file, url: targetUrl } : file
    return
  }
  if (!isImageFile(file, targetUrl)) {
    if (targetUrl && typeof window !== 'undefined') {
      window.open(targetUrl, '_blank', 'noopener,noreferrer')
    }
    return
  }
  const media = uploader.fileList.value.filter(
    (item) =>
      !isVideo(item) &&
      isImageFile(item, item.uid === file.uid ? targetUrl : undefined) &&
      (Boolean(item.url || item.thumbnailUrl || resolvedThumbs.get(item.uid)) ||
        (isFileReady(item) && Boolean(props.resolveUrl))),
  )
  const activeIndex = media.findIndex((item) => item.uid === file.uid)
  if (activeIndex < 0 && !targetUrl) {
    return
  }
  const previewItems = activeIndex >= 0 ? media : [file]
  const startIndex = activeIndex >= 0 ? activeIndex : 0
  const images = previewItems.map((item, idx) =>
    idx === startIndex
      ? (targetUrl ??
        resolvedPreviews.get(item.uid) ??
        item.url ??
        item.thumbnailUrl ??
        resolvedThumbs.get(item.uid) ??
        '')
      : resolvedPreviews.get(item.uid) || item.url || item.thumbnailUrl || resolvedThumbs.get(item.uid) || '',
  )
  handedToPreviewGroup.clear()
  const releaseImage = retainPreview(previewItems.map((item) => item.uid))
  const userPreviewProps = props.previewProps ?? {}
  try {
    imageHandle = previewImage({
      ...userPreviewProps,
      images,
      modelValue: startIndex,
      resolveUrl:
        props.resolveUrl || userPreviewProps.resolveUrl
          ? ({ src, index, action }) => {
              const targetItem = previewItems[index]
              if (action === 'preview' && targetItem) {
                const cached = resolvedPreviews.get(targetItem.uid)
                if (cached && handedToPreviewGroup.get(targetItem.uid) !== cached) {
                  handedToPreviewGroup.set(targetItem.uid, cached)
                  return cached
                }
              }
              if (props.resolveUrl && targetItem) {
                let task: Promise<string | undefined>
                try {
                  task = Promise.resolve(props.resolveUrl(targetItem, { action }))
                } catch (err) {
                  task = Promise.reject(err)
                }
                if (action === 'preview') {
                  return task
                    .then((next) => {
                      if (!uiActive) return next
                      if (next && isImageFile(targetItem, next)) {
                        resolvedPreviews.set(targetItem.uid, next)
                        handedToPreviewGroup.set(targetItem.uid, next)
                      } else {
                        resolvedPreviews.delete(targetItem.uid)
                        handedToPreviewGroup.delete(targetItem.uid)
                      }
                      return next
                    })
                    .catch((err) => {
                      resolvedPreviews.delete(targetItem.uid)
                      handedToPreviewGroup.delete(targetItem.uid)
                      throw err
                    })
                }
                return task
              }
              return userPreviewProps.resolveUrl?.({ src, index, action })
            }
          : undefined,
      beforeDownload:
        props.beforeDownload || userPreviewProps.beforeDownload
          ? async ({ url, index }) => {
              const targetItem = previewItems[index]
              if (props.beforeDownload && targetItem) {
                const allow = await props.beforeDownload(targetItem, { url })
                if (allow === false) return false
              }
              if (userPreviewProps.beforeDownload) {
                return userPreviewProps.beforeDownload({ url, index })
              }
            }
          : undefined,
      onDownload: ({ url, index }) => {
        const targetItem = previewItems[index]
        if (targetItem) {
          emit('download', targetItem, { url })
        }
        userPreviewProps.onDownload?.({ url, index })
      },
      onClosed: () => {
        releaseImage()
        userPreviewProps.onClosed?.()
      },
    })
  } finally {
    if (!imageHandle) {
      releaseImage()
    }
  }
}
const uploader = useUploader({
  modelValue: () => (props.modelValue === null ? [] : props.modelValue),
  defaultValue: () => props.defaultValue,
  accept: () => props.accept,
  capture: () => props.capture,
  multiple: () => props.multiple,
  directory: () => props.directory,
  draggable: () => props.draggable,
  disabled: () => mergedDisabled.value,
  readonly: () => mergedReadonly.value,
  request: () => props.request,
  autoUpload: () => props.autoUpload,
  maxFiles: () => props.maxFiles,
  maxFileSize: () => props.maxFileSize,
  maxTotalSize: () => props.maxTotalSize,
  resolveType: () => props.resolveType,
  createThumbnailUrl: () => props.createThumbnailUrl,
  beforeAdd: (files) => (props.beforeAdd ? props.beforeAdd(files) : files),
  beforeRead: () => props.beforeRead,
  beforeUpload: () => props.beforeUpload,
  beforeRemove: () => props.beforeRemove,
  onRead: (file) => emit('read', file),
  onUpdateModelValue: (files) => emit('update:modelValue', files),
  onChange: (files, file) => {
    emit('change', files, file)
    eventHandlers.value?.onChange?.()
  },
  onRejected: (files) => emit('rejected', files),
  onExceed: (files, list) => emit('exceed', files, list),
  onProgress: (file, event) => emit('progress', file, event),
  onSuccess: (file) => emit('success', file),
  onError: (file) => emit('error', file),
  onReplace: (file, previous) => emit('replace', file, previous),
  onRemove: (file) => emit('remove', file),
  onPreview: (file, baseEvent, isCurrent) => {
    if (!props.resolveUrl && !props.beforePreview) {
      const targetUrl = file.url || file.thumbnailUrl
      const event = createPreviewEvent(baseEvent.originalEvent, targetUrl)
      emit('preview', file, event)
      if (event.defaultPrevented || !props.preview || !isCurrent()) {
        return
      }
      openBuiltInViewer(file, targetUrl)
      return
    }
    const epoch = uiEpoch
    const activePreview = () => uiActive && epoch === uiEpoch && isCurrent()
    void (async () => {
      try {
        const cachedPreview = isImageFile(file) ? resolvedPreviews.get(file.uid) : undefined
        let targetUrl = cachedPreview || file.url || file.thumbnailUrl || resolvedThumbs.get(file.uid)
        if (props.resolveUrl && !cachedPreview) {
          const next = await uiFeedback.track(() => props.resolveUrl!(file, { action: 'preview' }))
          if (!activePreview()) return
          if (next) {
            targetUrl = next
            if (isImageFile(file, next)) {
              resolvedPreviews.set(file.uid, next)
            }
          }
        }
        if (props.beforePreview) {
          const allow = await uiFeedback.track(() => props.beforePreview!(file, { url: targetUrl }))
          if (!activePreview() || allow === false) return
        }
        if (!activePreview()) return
        const event = createPreviewEvent(baseEvent.originalEvent, targetUrl)
        emit('preview', file, event)
        if (event.defaultPrevented || !props.preview || !activePreview()) {
          return
        }
        openBuiltInViewer(file, targetUrl)
      } catch {
        /* Rejected resolveUrl or beforePreview vetoes built-in preview and preview notification. */
      }
    })()
  },
})
const busy = computed(() => uploader.guardPending.value || uiFeedback.pending.value)
const mergedEditorPending = computed(() => uploader.editorPending.value || uiFeedback.pending.value)
const editorPending = inject(fieldEditorControlPending, undefined)
watch(
  mergedEditorPending,
  (value) => {
    if (editorPending) editorPending.value = value
  },
  { flush: 'sync' },
)
onBeforeUnmount(() => {
  if (editorPending) editorPending.value = false
})
const {
  fileList,
  maxReached,
  disabled: disabledState,
  inputRef,
  dragOver,
  chooseFile: chooseNativeFile,
  replacementTarget,
  cancelChoose,
  handleInputChange,
  handleDragOver,
  handleDragLeave,
  handleDrop,
} = uploader
const { triggerRef, hasInteractiveTrigger, captureClick, claim, chooser, isClaimed } = useUploadTrigger(
  Boolean(slots.trigger && props.initialTriggerInteractive),
)
function setTriggerRef(element: Element | ComponentPublicInstance | null) {
  triggerRef.value = element ? (element as HTMLElement) : undefined
}
function chooseFile() {
  return claim() ? chooseNativeFile() : Promise.resolve()
}
function itemScope(file: UploadFileItem, index: number) {
  return {
    file,
    index,
    remove: () => uploader.remove(file),
    retry: () => uploader.retry(file),
    abort: () => uploader.abort(file),
    replace: () => uploader.replace(file),
  }
}
async function chooseReplacement(file: UploadFileItem, event: Event) {
  if (disabledState.value || chooseToken) return
  const chooseOp = chooser(() => uploader.replace(file), event)
  const token = {}
  const epoch = uiEpoch
  if (props.beforeChoose) {
    chooseToken = token
  }
  try {
    if (props.beforeChoose) {
      const allow = await uiFeedback.track(() => props.beforeChoose!(event))
      if (allow === false || !uiActive || epoch !== uiEpoch || disabledState.value || chooseToken !== token) {
        return
      }
    }
    await chooseOp()
  } catch {
    /* A rejected chooser guard preserves the previous attachment. */
  } finally {
    if (chooseToken === token) {
      chooseToken = undefined
    }
  }
}
async function choose(event: Event, ownKeydown = false) {
  if (disabledState.value || isClaimed(event) || (!ownKeydown && event.defaultPrevented) || chooseToken) {
    return
  }
  const chooseOp = chooser(chooseNativeFile, event)
  const token = {}
  const epoch = uiEpoch
  if (props.beforeChoose) {
    chooseToken = token
  }
  try {
    if (props.beforeChoose) {
      const allow = await uiFeedback.track(() => props.beforeChoose!(event))
      if (allow === false || !uiActive || epoch !== uiEpoch || disabledState.value || chooseToken !== token) {
        return
      }
    }
    await chooseOp()
  } catch {
    /* A rejected chooser guard does not open the native picker. */
  } finally {
    if (chooseToken === token) {
      chooseToken = undefined
    }
  }
}
function handleThumbError(file: UploadFileItem) {
  if (!props.resolveUrl || retriedThumbs.has(file.uid)) {
    failedThumbUids.add(file.uid)
    return
  }
  retriedThumbs.add(file.uid)
  const failedSrc = resolvedThumbs.get(file.uid) || file.thumbnailUrl || file.url
  const epoch = uiEpoch
  let task: Promise<string | undefined>
  try {
    task = Promise.resolve(props.resolveUrl(file, { action: 'thumbnail' }))
  } catch (err) {
    task = Promise.reject(err)
  }
  task
    .then((nextUrl) => {
      if (!uiActive || epoch !== uiEpoch) return
      if (!fileList.value.some((item) => item.uid === file.uid)) return
      if (nextUrl && nextUrl !== failedSrc) {
        resolvedThumbs.set(file.uid, nextUrl)
      } else {
        failedThumbUids.add(file.uid)
      }
    })
    .catch(() => {
      if (!uiActive || epoch !== uiEpoch) return
      if (!fileList.value.some((item) => item.uid === file.uid)) return
      failedThumbUids.add(file.uid)
    })
}
function handleNativeDownloadClick(file: UploadFileItem, event: MouseEvent) {
  if (mergedDisabled.value) {
    event.preventDefault()
    return
  }
  emit('download', file, { url: file.url })
}
async function handleManagedDownload(file: UploadFileItem) {
  if (mergedDisabled.value || downloadingUids.has(file.uid)) {
    return
  }
  const epoch = uiEpoch
  const isCurrent = () => uiActive && epoch === uiEpoch && !mergedDisabled.value
  downloadingUids.add(file.uid)
  try {
    let url = file.url
    if (props.resolveUrl) {
      const next = await uiFeedback.track(() => props.resolveUrl!(file, { action: 'download' }))
      if (!isCurrent()) return
      if (next) {
        url = next
      }
    }
    if (props.beforeDownload) {
      const allow = await uiFeedback.track(() => props.beforeDownload!(file, { url }))
      if (!isCurrent() || allow === false) return
    }
    if (!isCurrent()) return
    if (url && typeof document !== 'undefined') {
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = file.name ?? ''
      anchor.target = '_blank'
      anchor.rel = 'noopener noreferrer'
      anchor.click()
    }
    emit('download', file, { url })
  } catch {
    /* Rejected resolveUrl or beforeDownload vetoes built-in download and analytics event. */
  } finally {
    downloadingUids.delete(file.uid)
  }
}
function handleKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || hasInteractiveTrigger.value || event.target !== event.currentTarget) {
    return
  }
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    void choose(event, true)
  }
}
function formatSize(size?: number) {
  return size === undefined
    ? ''
    : size < 1024
      ? size + ' B'
      : size < 1048576
        ? (size / 1024).toFixed(1) + ' KB'
        : (size / 1048576).toFixed(1) + ' MB'
}
watch(
  () => props.resolveUrl,
  () => {
    uiEpoch++
    resolvedThumbs.clear()
    resolvedPreviews.clear()
    handedToPreviewGroup.clear()
    resolvingThumbs.clear()
    attemptedEmptyThumbs.clear()
    retriedThumbs.clear()
    failedThumbUids.clear()
    thumbOrigins.clear()
  },
)
watch(
  () => props.isImage,
  () => {
    attemptedEmptyThumbs.clear()
    failedThumbUids.clear()
  },
)
watch(
  () => [
    props.listType,
    props.resolveUrl,
    props.isImage,
    fileList.value.map(
      (file) => [file.uid, file.status, file.url, file.thumbnailUrl, file.name, file.type, file.isImage] as const,
    ),
  ],
  () => {
    const currentUids = new Set(fileList.value.map((file) => file.uid))
    for (const uid of [...thumbOrigins.keys()]) {
      if (!currentUids.has(uid)) {
        resolvedThumbs.delete(uid)
        resolvedPreviews.delete(uid)
        handedToPreviewGroup.delete(uid)
        resolvingThumbs.delete(uid)
        attemptedEmptyThumbs.delete(uid)
        retriedThumbs.delete(uid)
        failedThumbUids.delete(uid)
        thumbOrigins.delete(uid)
      }
    }
    for (const file of fileList.value) {
      const origin = `${file.url ?? ''}\0${file.thumbnailUrl ?? ''}\0${file.name ?? ''}\0${file.type ?? ''}\0${String(file.isImage)}`
      const prevOrigin = thumbOrigins.get(file.uid)
      if (prevOrigin !== undefined && prevOrigin !== origin) {
        resolvedThumbs.delete(file.uid)
        resolvedPreviews.delete(file.uid)
        handedToPreviewGroup.delete(file.uid)
        resolvingThumbs.delete(file.uid)
        attemptedEmptyThumbs.delete(file.uid)
        retriedThumbs.delete(file.uid)
        failedThumbUids.delete(file.uid)
      }
      thumbOrigins.set(file.uid, origin)
    }
    if (typeof window === 'undefined' || !uiActive || props.listType === 'text' || !props.resolveUrl) {
      return
    }
    const epoch = uiEpoch
    for (const file of fileList.value) {
      if (
        isFileReady(file) &&
        isImageFile(file) &&
        !file.thumbnailUrl &&
        !file.url &&
        !resolvedThumbs.has(file.uid) &&
        !resolvingThumbs.has(file.uid) &&
        !attemptedEmptyThumbs.has(file.uid)
      ) {
        resolvingThumbs.add(file.uid)
        attemptedEmptyThumbs.add(file.uid)
        let task: Promise<string | undefined>
        try {
          task = Promise.resolve(props.resolveUrl(file, { action: 'thumbnail' }))
        } catch (err) {
          task = Promise.reject(err)
        }
        task
          .then((nextUrl) => {
            resolvingThumbs.delete(file.uid)
            if (!uiActive || epoch !== uiEpoch) return
            if (!fileList.value.some((item) => item.uid === file.uid && !item.url && !item.thumbnailUrl)) return
            if (nextUrl) {
              resolvedThumbs.set(file.uid, nextUrl)
            }
          })
          .catch(() => {
            resolvingThumbs.delete(file.uid)
          })
      }
    }
  },
  { immediate: true, flush: 'post' },
)
watch(
  () => fileList.value.map((file) => file.uid),
  (ids) => {
    if (video.value && !ids.includes(video.value.uid)) {
      closePreview()
    }
  },
)
onActivated(() => {
  uiActive = true
})
onDeactivated(() => {
  uiActive = false
  uiEpoch++
  chooseToken = undefined
  downloadingUids.clear()
})
function handleReset() {
  if (disabledState.value) return
  uiEpoch++
  chooseToken = undefined
  uiFeedback.cancel()
  failedThumbUids.clear()
  attemptedEmptyThumbs.clear()
  retriedThumbs.clear()
  resolvedThumbs.clear()
  resolvedPreviews.clear()
  handedToPreviewGroup.clear()
  uploader.reset()
}
onBeforeUnmount(() => {
  uiActive = false
  uiEpoch++
  chooseToken = undefined
  downloadingUids.clear()
  failedThumbUids.clear()
  resolvedPreviews.clear()
  handedToPreviewGroup.clear()
  closePreview()
  previewReleases.forEach((release) => release())
  releaseClosedVideos()
})
defineExpose<UploadExpose>({
  replace: uploader.replace,
  chooseFile,
  submit: uploader.submit,
  abort: uploader.abort,
  retry: uploader.retry,
  remove: uploader.remove,
  reset: handleReset,
  clearSuccess: uploader.clearSuccess,
  clearError: uploader.clearError,
  getFiles: uploader.getFiles,
  closePreview,
  preview: uploader.preview,
})
</script>
