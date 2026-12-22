---
permalink: /components/result/
---

# Result 结果

用于反馈一系列操作任务的处理结果，当有重要操作需告知用户处理结果，且反馈内容较为复杂时使用。

## 基础示例

### 基础用法

Next status 循环六种本地结果状态并更新标题/图形，Reset status 恢复 info；按钮不发请求或导航。Result 只展示传入的 status，不根据标题文字推断成功/失败。

展示结果状态。

<demo src="./__demos__/basic.vue"></demo>

## 内容与展示

### 成功、警告与失败

对比语义状态如何影响图形、标题和操作区；HTTP 状态与自定义图形另行展示。

<details>
<summary>配置说明与使用限制</summary>

#### 成功状态

展示成功状态。

#### 警告状态

展示警告状态。

#### 错误状态

展示错误状态。

</details>

<demo src="./__demos__/status-comparison.vue"></demo>

### HTTP 结果状态对比

比较无权限、资源不存在和服务器错误的内容层级，按业务恢复路径选择操作文案。

<details>
<summary>配置说明与使用限制</summary>

#### HTTP状态码 403

没有当前页面的访问权限。

#### HTTP状态码 404

页面未找到

#### HTTP状态码 500

通常表示服务器错误

</details>

<demo src="./__demos__/http-status-comparison.vue"></demo>

### 完整功能

完整功能

<demo src="./__demos__/all.vue"></demo>

## 自定义与插槽

### 自定义状态

自定义状态。需要传入指定的图标

<demo src="./__demos__/custom.vue"></demo>

## API

### Result Props

| 参数名   | 描述             | 类型                                                                             |  默认值  |
| -------- | ---------------- | -------------------------------------------------------------------------------- | :------: |
| status   | 结果页显示的状态 | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` |
| title    | 标题内容         | `string`                                                                         |   `-`    |
| subtitle | 子标题内容       | `string`                                                                         |   `-`    |
| image-size | 状态图形尺寸，数字表示 px | `string \| number` | `-` |
| animation | 是否启用状态图形动画 | `boolean` | `true` |

### Result Slots

| 插槽名   |   描述   | 参数 | 版本  |
| -------- | :------: | ---- | :---- |
| icon     |   自定义状态图形   | `{ size?: string }` |       |
| title    |   标题   | -    |       |
| subtitle |  副标题  | -    |       |
| extra    |  操作区  | -    | 2.8.0 |
| default  | 默认插槽 | -    | 2.8.0 |

## Types

```ts
import { Result, type ResultProps, type ResultInstance } from '@cedar-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-result-background-color` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-result-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-result-content-margin` | `var(--c-sys-space-7) 0 0` | `margin` |
| `--c-result-danger-border-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) 30%, transparent)` | `border-color` |
| `--c-result-danger-color` | `var(--c-sys-color-content-danger)` | `fill` |
| `--c-result-empty-border-color` | `color-mix(in srgb, var(--c-sys-color-content-tertiary) 24%, transparent)` | `border-color` |
| `--c-result-empty-color` | `var(--c-sys-color-content-tertiary)` | `fill` |
| `--c-result-extra-margin` | `var(--c-sys-space-7) 0 0` | `margin` |
| `--c-result-image-size` | `80px` | `border`, `height`, `width` |
| `--c-result-info-border-color` | `color-mix(in srgb, var(--c-sys-color-status-info) 30%, transparent)` | `border-color` |
| `--c-result-info-color` | `var(--c-sys-color-content-info)` | `fill` |
| `--c-result-padding` | `var(--c-spacing-10)` | `padding` |
| `--c-result-question-border-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) 24%, transparent)` | `border-color` |
| `--c-result-question-color` | `var(--c-sys-color-content-secondary)` | `fill` |
| `--c-result-subtitle-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-result-subtitle-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-result-subtitle-line-height` | `1.5715` | `line-height` |
| `--c-result-subtitle-margin` | `var(--c-sys-space-4) 0 0` | `margin` |
| `--c-result-success-border-color` | `color-mix(in srgb, var(--c-sys-color-status-success) 30%, transparent)` | `border-color` |
| `--c-result-success-color` | `var(--c-sys-color-content-success)` | `fill` |
| `--c-result-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-result-title-font-size` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-result-title-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-result-title-margin` | `var(--c-sys-space-6) 0 0` | `margin` |
| `--c-result-warning-border-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) 30%, transparent)` | `border-color` |
| `--c-result-warning-color` | `var(--c-sys-color-content-warning)` | `fill` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-result-background-color: var(--c-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
