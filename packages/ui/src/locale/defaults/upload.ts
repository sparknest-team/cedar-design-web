import type { CedarLang } from '../types'

export const uploadDefaultLocale: Pick<CedarLang, 'upload'> = {
  upload: {
    replace: '替换',
    duration: '视频时长',
    download: '下载',
    close: '关闭',
    drag: '将文件拖拽到此处，或',
    click: '上传',
    start: '开始',
    cancel: '取消',
    delete: '删除',
    retry: '点击重试',
    buttonText: '上传',
    preview: '预览',
    dragHover: '释放文件并开始上传',
    error: '上传失败',
  },
}
