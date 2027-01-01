import type {
  Image,
  ImagePreview,
  ImagePreviewAction,
  ImagePreviewGroup,
  ImagePreviewGroupSlots,
  ImagePreviewImageSlotProps,
  ImagePreviewInstance,
  ImagePreviewSlots,
  ImageSlots,
} from '@cedar-design/ui-vue'
import type { ImageSlots as EntryImageSlots } from '@cedar-design/ui-vue/image'

const imageSlots: ImageSlots = { 'preview-actions': () => [], placeholder: () => [] }
const previewScope: ImagePreviewImageSlotProps = {
  src: 'a',
  scale: 1,
  rotate: 0,
  translateX: 0,
  translateY: 0,
  moving: false,
}
const previewSlots: ImagePreviewSlots = {
  image: (scope) => {
    scope.scale.toFixed()
    return []
  },
}
const groupSlots: ImagePreviewGroupSlots = {
  indicator: (scope) => {
    scope.index.toFixed()
    scope.length.toFixed()
    return []
  },
  extra: (scope) => {
    scope.index.toFixed()
    scope.url?.toUpperCase()
    return []
  },
  actions: (scope) => {
    scope.index.toFixed()
    scope.url?.toUpperCase()
    return []
  },
}
const actualImage = {} as InstanceType<typeof Image>
const actualAction = {} as InstanceType<typeof ImagePreviewAction>
actualImage.$slots.placeholder?.()
actualImage.$slots['preview-actions']?.()
actualAction.$slots.default?.()
const actualPreview = {} as InstanceType<typeof ImagePreview>
const actualGroup = {} as InstanceType<typeof ImagePreviewGroup>
actualPreview.$slots.image?.(previewScope)
actualGroup.$slots.indicator?.({ index: 0, length: 2 })
actualGroup.$slots.extra?.({ url: 'a', index: 0 })
actualGroup.$slots.actions?.({ url: undefined, index: 1 })
// @ts-expect-error Image indices are numeric.
actualGroup.$slots.indicator?.({ index: 'bad', length: 2 })
// @ts-expect-error Group extra slot requires numeric index.
actualGroup.$slots.extra?.({ url: 'a', index: 'bad' })
// @ts-expect-error Group actions slot requires numeric index.
actualGroup.$slots.actions?.({ url: 'a', index: 'bad' })
const instance = {} as ImagePreviewInstance
const fullscreen: Promise<void> | undefined = instance.toggleFullscreen()
const entrySlots: EntryImageSlots = imageSlots
void [imageSlots, entrySlots, previewSlots, groupSlots, fullscreen]
