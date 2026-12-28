---
permalink: /components/resize-box/
---

# ResizeBox 伸缩框

## 基础示例

### 基础用法

`ResizeBox` 伸缩框组件的基础使用。通过设置 `directions`，可以指定四条边中的哪几条边可以进行伸缩。

<demo src="./__demos__/basic.vue"></demo>

## 布局与排列

### 在布局中使用

[Layout](/components/layout/) 组件中集成了 `ResizeBox` 组件，可以在 Layout 中使用可伸缩的侧边栏。

<demo src="./__demos__/layout.vue"></demo>

## 交互与控制

### 受控的高宽

绑定的宽高遵循 CSS 的 box-sizing。border-box 包含边框和内边距，content-box 只计算内容区。

`ResizeBox` 的 `width` 和 `height` 都支持 `v-model`。

<demo src="./__demos__/controlled.vue"></demo>

### 定制伸缩杆内容

手柄可聚焦，使用 spinbutton 表示有限非负、无固定上限的像素尺寸，aria-valuemin 为 0，不设置虚构的 aria-valuemax。名称与像素值文本跟随 Locale/ConfigProvider。鼠标和触摸指针保持物理边缘调整。

聚焦手柄后用 ↑/↓ 调整 10px；Shift 或 PageUp/PageDown 调整 50px，Home 缩到 0。左右手柄也支持 ←/→。

可通过插槽 `resize-trigger` 定制各个方向的伸缩杆的内容。

<demo src="./__demos__/custom-triggers.vue"></demo>

## API

### ResizeBox Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| width **(v-model)** | 当前盒模型的 CSS 宽度；有限非负像素数 | `number` | `undefined` |
| height **(v-model)** | 当前盒模型的 CSS 高度；有限非负像素数 | `number` | `undefined` |
| component | 根 HTML 标签，需提供有效标签名称 | `string` | `'div'` |
| directions | 显示手柄的物理边，左右位置在 RTL 中保持不变；空数组隐藏所有手柄。 | `ResizeBoxDirection[]`<br>`ResizeBoxDirection: 'left' \| 'right' \| 'bottom' \| 'top'` | `['right']` |

### ResizeBox Events

| 事件名       | 描述           | 参数                                                           |
| ------------ | -------------- | -------------------------------------------------------------- |
| update:width | 宽度更新请求；受控模式等待父级回写 | width: `number` |
| update:height | 高度更新请求；受控模式等待父级回写 | height: `number` |
| moving-start | 拖拽开始时触发 | ev: `MouseEvent`                                               |
| moving       | 拖拽时触发     | size: `{ width: number; height: number; }`<br>ev: `MouseEvent` |
| moving-end   | 释放或取消一次拖动时触发一次，保留已调整的尺寸。键盘调节只触发尺寸更新。 | ev: `MouseEvent`                                               |

### ResizeBox Slots

| 插槽名              |     描述     | 参数                                                |
| ------------------- | :----------: | --------------------------------------------------- |
| default | 无参数的伸缩框内容 | - |
| resize-trigger      | 伸缩杆的内容 | direction: `'left' \| 'right' \| 'top' \| 'bottom'` |
| resize-trigger-icon | 伸缩杆的图标 | direction: `'left' \| 'right' \| 'top' \| 'bottom'` |

## Types

```ts
import { ResizeBox, type ResizeBoxProps, type ResizeBoxInstance } from '@cedar-design/ui-vue'
```

```ts
import type { ResizeBoxProps, ResizeBoxDirection } from '@cedar-design/ui-vue'
const edge: ResizeBoxDirection = 'right'
const props: ResizeBoxProps = { width: 200, directions: [edge], 'onUpdate:width': (width) => console.log(width) }
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-resize-box-trigger-background-color` | `var(--c-color-neutral-3)` | `background-color` |
| `--c-resize-box-trigger-icon-font-size` | `12px` | `font-size`, `margin` |
| `--c-resize-box-trigger-icon-color` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-resize-box-trigger-background-color: var(--c-color-neutral-3);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
