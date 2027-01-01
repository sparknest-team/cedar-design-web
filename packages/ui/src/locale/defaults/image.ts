import type { CedarLang } from '../types'

export const imageDefaultLocale: Pick<CedarLang, 'image' | 'imagePreview'> = {
  image: {
    preview: '预览图片',
    loading: '加载中',
  },
  imagePreview: {
    prev: '上一张图片',
    next: '下一张图片',
    download: '下载图片',
    close: '关闭图片预览',
    fullScreen: '全屏',
    rotateRight: '向右旋转',
    rotateLeft: '向左旋转',
    zoomIn: '放大',
    zoomOut: '缩小',
    originalSize: '原始尺寸',
  },
}
