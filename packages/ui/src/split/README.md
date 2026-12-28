---
permalink: /components/split/
---

# Split 面板分割

将面板分割成两部分。

## 基础示例

### 基础用法

拖动手柄调整导航宽度。第一个面板初始占一半，最窄 80px；横向 RTL 布局中它位于右侧。按 Tab 聚焦手柄，用方向键每次移动 10px，按住 Shift 移动 50px，Home 和 End 跳到两端。

<demo src="./__demos__/basic.vue"></demo>

## 布局与排列

### 面板分割嵌套

面板分割可以嵌套使用。

<demo src="./__demos__/nested.vue"></demo>

## API

### Split Props

| 参数名             | 描述                                                              | 类型                         |     默认值     |
| ------------------ | ----------------------------------------------------------------- | ---------------------------- | :------------: |
| aria-label | 分隔手柄的可访问名称，例如“调整导航面板宽度”。留空时使用当前语言的默认名称。 | `string` | 当前语言 |
| component          | 分割框的 html 标签                                                | `string`                     |    `'div'`     |
| orientation          | 两个面板的排列轴向，默认 horizontal 表示左右面板；此时分割手柄自身为竖直 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| size **(v-model)** | 第一面板尺寸。0～1 的无单位值表示比例（0.5 等于 50%），大于 1 表示像素。也可显式传 px 或 %，如 1px。 | `number\|string`             |      `-`       |
| default-size       | 第一面板的初始尺寸，单位同 size。 | `number\|string`             |     `0.5`      |
| min                | 第一面板的最小尺寸，单位同 size；优先于 max，并受容器尺寸限制。 | `number\|string`             |      `-`       |
| max                | 第一面板的最大尺寸，单位同 size。 | `number\|string`             |      `-`       |
| disabled           | 隐藏手柄并保留两个面板的内容。 | `boolean`                    |    `false`     |

### Split Events

| 事件名 | 描述 | 参数 |
| --- | --- | --- |
| update:size | 拖拽、键盘或有效边界修正请求；用于 v-model:size | `size: number\|string` |
| move-start | 接受拖拽后开始通知；容器没有可测尺寸时不触发 | `event: MouseEvent` |
| moving | 有效拖拽移动通知 | `event: MouseEvent` |
| move-end | 释放或取消拖动时触发一次，保留已调整的尺寸。 | `event: MouseEvent` |

指针拖拽参数可以是继承 MouseEvent 的 PointerEvent。没有原生终止事件时，结束参数使用按下事件。键盘只发 update:size，普通事件不收集或等待监听器返回的 Promise。

### Split Slots

| 插槽名              |       描述       | 参数 |
| ------------------- | :--------------: | ---- |
| first               | 第一个面板的内容 | -    |
| resize-trigger      | 自定义手柄内容，保留分隔条角色、可访问名称及键盘操作。 | -    |
| resize-trigger-icon |   伸缩杆的图标   | -    |
| second              | 第二个面板的内容 | -    |

## Types

```ts
import { Split, type SplitProps, type SplitInstance } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-split-trigger-background-color` | `var(--c-color-neutral-3)` | `background-color` |
| `--c-split-trigger-icon-font-size` | `12px` | `font-size`, `margin` |
| `--c-split-trigger-icon-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-split-trigger-icon-wrapper-size` | `6px` | `height`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-split-trigger-icon-font-size: 12px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
