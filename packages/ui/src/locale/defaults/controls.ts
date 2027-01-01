import type { CedarLang } from '../types'

export const tabsDefaultLocale: Required<Pick<CedarLang, 'tabs'>> = {
  tabs: { close: '关闭', add: '新增标签', previous: '上一组标签', next: '下一组标签' },
}

export const breadcrumbDefaultLocale: Required<Pick<CedarLang, 'breadcrumb'>> = {
  breadcrumb: { label: '面包屑导航', ellipsis: '省略的路径' },
}

export const navMenuDefaultLocale: Required<Pick<CedarLang, 'navMenu'>> = {
  navMenu: { more: '更多' },
}

export const splitButtonDefaultLocale: Required<Pick<CedarLang, 'splitButton'>> = {
  splitButton: { moreActions: '更多操作' },
}

export const peopleSelectDefaultLocale: Required<Pick<CedarLang, 'peopleSelect'>> = {
  peopleSelect: { call: '拨打电话', chat: '聊天' },
}

export const searchDefaultLocale: Pick<CedarLang, 'search'> = {
  search: { search: '搜索', cancel: '取消', history: '搜索历史' },
}

export const resizeBoxDefaultLocale: Pick<CedarLang, 'resizeBox'> = {
  resizeBox: { left: '左边宽度', right: '右边宽度', top: '上边高度', bottom: '下边高度', valueText: '{0} 像素' },
}

export const splitDefaultLocale: Pick<CedarLang, 'split'> = {
  split: { resizeLabel: '调整面板大小' },
}

export const layoutDefaultLocale: Pick<CedarLang, 'layout'> = {
  layout: { expandSider: '展开侧栏', collapseSider: '收起侧栏' },
}

export const infiniteScrollDefaultLocale: Pick<CedarLang, 'infiniteScroll'> = {
  infiniteScroll: {
    loading: '加载中',
    error: '加载失败，点击重试',
    finished: '没有更多了',
  },
}

export const carouselDefaultLocale: Pick<CedarLang, 'carousel'> = {
  carousel: {
    label: '轮播',
    previous: '上一页',
    next: '下一页',
    slide: '第 {index} 页，共 {total} 页',
    goto: '切换到第 {index} 页',
  },
}

export const typographyDefaultLocale: Pick<CedarLang, 'typography'> = {
  typography: {
    copied: '已复制',
    copy: '复制',
    expand: '展开',
    collapse: '折叠',
    edit: '编辑',
  },
}

export const transferDefaultLocale: Pick<CedarLang, 'transfer'> = {
  transfer: { clear: '清空已选', actions: '选项操作' },
}
