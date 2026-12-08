import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { expect, test } from 'vitest'
import Tree from '../Tree.vue'
import ChineseDemo from '../__demos__/draggable.vue'
import EnglishDemo from '../__demos__/draggable.en-US.vue'

test.each([ChineseDemo, EnglishDemo])('moving a leaf into another branch preserves both roots', async Demo => {
  const owner = mount(Demo)
  try {
    const source = () => owner.findAll('[draggable="true"]').map(node => node.text())
    const before = source()
    owner.getComponent(Tree).vm.$emit('drop', {
      dragNode: { value: '0-0-1' },
      dropNode: { value: '0-1-1' },
      dropPosition: 0,
    })
    await nextTick()
    expect(source()).toEqual([before[0], before[2], before[3], before[4], before[5], before[6], before[1], before[7]])
  } finally {
    owner.unmount()
  }
})
