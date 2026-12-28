import { h } from 'vue'
import { Message } from '@cedar-design/ui-vue'

export const columns = [
  {
    title: 'Class',
    dataIndex: 'class',
    render: (data: any) => {
      const cls = data.record.class
      return h(
        'code',
        {
          style: { cursor: 'pointer' },
          onClick: () => {
            navigator.clipboard
              .writeText(cls)
              .then(() => Message.success('Copied: ' + cls))
              .catch(() => Message.error('Copy failed'))
          },
        },
        cls,
      )
    },
  },
  {
    title: 'CSS 变量 / 实时效果',
    dataIndex: 'effective',
    render: (data: any) => {
      const cls: string = data.record.class
      const prop: string = data.record.properties
      const isBorder = cls.includes('-border-')
      const isSurfaceOrFill = cls.includes('-surface-') || cls.includes('-fill-') || cls.includes('-bg-')
      const previewStyle: Record<string, string> = {
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px 10px',
        borderRadius: '4px',
        marginTop: '4px',
        fontSize: '12px',
      }
      if (isBorder) {
        previewStyle.borderWidth = '2px'
        previewStyle.borderStyle = 'solid'
      } else if (isSurfaceOrFill) {
        previewStyle.border = '1px solid var(--c-sys-color-border-subtle)'
      }
      if (data.record.previewBg) {
        previewStyle.background = data.record.previewBg
      }
      return h(
        'div',
        {
          style: { cursor: 'pointer' },
          onClick: () => {
            navigator.clipboard
              .writeText(prop)
              .then(() => Message.success('Copied: ' + prop))
              .catch(() => Message.error('Copy failed'))
          },
        },
        [h('div', { class: cls, style: previewStyle }, prop)],
      )
    },
  },
  {
    title: '说明',
    dataIndex: 'description',
  },
]
