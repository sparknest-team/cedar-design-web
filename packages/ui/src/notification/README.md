---
permalink: /components/notification/
---

# Notification 通知提醒框

全局展示通知提醒，将信息及时有效的传达给用户。

## 基础示例

### 基本用法

自定义弹层主题时，把变量设在弹层实际挂载的容器上。

基本用法。

<demo src="./__demos__/basic.vue"></demo>

## 外观与状态

### 外观

RTL 布局中，指定左、右角仍对应屏幕的左、右侧；文字、图标和操作按钮随阅读方向排列。

调用方法决定状态：`Notification.default()`、`.info()`、`.success()`、`.warning()` 或 `.error()`（`.error()` 对应 `status: 'danger'`）。选项 `variant` 可取 `default`、`standard`、`text`、`outline`、`tonal`，默认 `'standard'`。

<demo src="./__demos__/variants.vue"></demo>

## API

clear 同步移除条目并释放 ID；随后重新添加相同 ID 会创建新条目，并从完整展示时长开始计时。活动条目的普通更新保持原位，clear 不额外触发业务 onClose。启用减少动态效果时，关闭内置进出场过渡和位移，保留静态布局、颜色及业务展示时长。

duration（默认 3000ms，0 持续显示）是业务展示计时，不是 CSS 动效时长。close 每个挂载实例只通知一次，立即取消计时器；离场期间的更新／重复关闭不再安排自动关闭。reset-on-update 只重启活动且未关闭实例的计时。KeepAlive 停用取消计时，重新激活从完整配置时长计时；卸载和已失效回调不会补发 close。列表仍通过实际 TransitionGroup 的离场完成卸载，不按 duration 等待 CSS 动画。现有六项 transition-* Token 控制 opacity／左右进入／离开效果，不改变自动关闭期限。

### Notification Methods

`Notification` 提供的全局方法，可以通过以下三种方法使用：

1. 通过 `this.$notification` 调用
2. 在 Composition API 中，通过 `getCurrentInstance().appContext.config.globalProperties.$notification` 调用
3. 导入 `Notification`，通过 `Notification` 本身调用

以上入口都支持 `remove` 和 `clear`。服务端没有可用的 DOM 时，通知方法返回可安全调用 `close()` 的空句柄，不创建通知，也不会在客户端自动补发。

当通过 `import` 方式使用时，组件没有办法获取当前的 Vue Context，如 i18n 或 route 等注入在 AppContext
上的内容无法在内部使用，需要在调用时手动传入 AppContext，或者为组件全局指定 AppContext

```ts
import { createApp } from 'vue'
import { Notification } from '@cedar-design/ui-vue'

const app = createApp(App)
Notification._context = app._context
```

## Types

```ts
import { Notification, type NotificationProps, type NotificationInstance } from '@cedar-design/ui-vue'
```

### NotificationMethod

| 参数名  | 描述                   | 类型                                                                                             | 默认值 |
| ------- | ---------------------- | ------------------------------------------------------------------------------------------------ | :----: |
| default | 显示普通通知 | `(config: string \| NotificationConfig, appContext?: AppContext) => NotificationReturn` | `-` |
| info    | 显示信息提醒框         | `(    config: string \| NotificationConfig,    appContext?: AppContext  ) => NotificationReturn` |  `-`   |
| success | 显示成功提醒框         | `(    config: string \| NotificationConfig,    appContext?: AppContext  ) => NotificationReturn` |  `-`   |
| warning | 显示警告提醒框         | `(    config: string \| NotificationConfig,    appContext?: AppContext  ) => NotificationReturn` |  `-`   |
| error   | 显示错误提醒框         | `(    config: string \| NotificationConfig,    appContext?: AppContext  ) => NotificationReturn` |  `-`   |
| remove  | 清除对应 `id` 的提醒框 | `(id: string) => void`                                                                           |  `-`   |
| clear   | 清除全部提醒框         | `(position?: NotificationPosition) => void`<br>`NotificationPosition: 'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` |  `-`   |

### NotificationConfig

| 参数名           | 描述                        | 类型                                                 | 默认值  | 版本   |
| ---------------- | --------------------------- | ---------------------------------------------------- | :-----: | :----- |
| content          | 内容                        | `RenderContent`                                      |   `-`   |        |
| title            | 标题                        | `RenderContent`                                      |   `-`   |        |
| icon             | 图标                        | `RenderFunction`                                     |   `-`   |        |
| id               | 唯一id                      | `string`                                             |   `-`   |        |
| style            | 样式                        | `CSSProperties`                                      |   `-`   |        |
| class            | 样式类名                    | `ClassName`                                          |   `-`   |        |
| position         | 通知自身在可视区域中的物理角落，默认 top-right；四角使用上下在前的 kebab-case 拼写 | `'top-left'\|'top-right'\|'bottom-left'\|'bottom-right'` | `top-right` |        |
| status | 语义状态（`.error()` 快捷方法默认映射为 `'danger'`） | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | |
| variant | 视觉变体 | `NotificationVariant` | `'standard'` | |
| showIcon         | 是否显示图标                | `boolean`                                            | `true`  |        |
| closable         | 是否可关闭                  | `boolean`                                            | `false` |        |
| duration         | 显示的持续时间，单位为 `ms` | `number`                                             | `3000`  |        |
| footer           | 底部内容                    | `RenderFunction`                                     |   `-`   | 2.25.0 |
| closeIcon        | 关闭按钮图标                | `RenderFunction`                                     |   `-`   |        |
| closeIconElement | 关闭按钮元素                | `RenderFunction`                                     |   `-`   |        |
| closeButtonAriaLabel | 关闭按钮的无障碍名称 | `string` | `Close notification` | |
| onClose          | 关闭时的回调函数            | `(id: number \| string) => void`                     |   `-`   |        |

`NotificationConfig` 是服务调用配置；`NotificationProps` 对应底层视图的 `status`（默认 `default`）、`variant`（默认 `standard`）、`showIcon`、`closable`、`duration`、`resetOnUpdate` 和 `closeButtonAriaLabel`，不等同于服务配置。同一 ID 的通知更新时，仅显式传入 `duration` 会重启计时；未传时继续当前计时。

### NotificationReturn

| 参数名 | 描述               | 类型         | 默认值 |
| ------ | ------------------ | ------------ | :----: |
| close  | 关闭当前通知提醒框 | `() => void` |  `-`   |

组件导出以下类型定义

```ts
import type { NotificationInstance, NotificationConfig, NotificationReturn, NotificationStatus, NotificationVariant } from '@cedar-design/ui-vue'
```

## CSS Variables

省略 variant 时，面板使用 surface-overlay，正文／标题使用 content-primary，关闭按钮使用 content-secondary，边框使用 border-default。状态图标使用可读 content 状态色；info 使用信息状态色，default 使用中性内容色。颜色变量按状态分组；自定义背景须同时检查内容、图标与关闭按钮。纯文本 action／footer 继承面板正文色；自带样式的插槽内容由业务负责。

wrapper-* 控制列表位置／留白；padding-*、margin-* 控制面板布局；icon-*、title-*、content-* 控制各部分排版；close-* 控制关闭按钮；border-*、box-shadow 控制边框／阴影；transition-* 控制动效；z-index 控制层级。本阶段保留几何与动效默认值。下表列出实际声明，未声明所有历史几何变量均已验证消费。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-notification-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-notification-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-notification-border-style` | `solid` | `border` |
| `--c-notification-border-width` | `var(--c-sys-popup-border-width)` | `border` |
| `--c-notification-box-shadow` | `var(--c-sys-popup-shadow)` | `box-shadow` |
| `--c-notification-close-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-notification-close-icon-font-size` | `12px` | `font-size` |
| `--c-notification-close-icon-hover-size` | `20px` | `height`, `width` |
| `--c-notification-close-icon-right` | `var(--c-sys-space-5)` | `inset-inline-end` |
| `--c-notification-close-icon-top` | `var(--c-sys-space-5)` | `top` |
| `--c-notification-content-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-notification-danger-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-danger-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-notification-danger-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-danger-icon-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-notification-danger-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-default-danger-background-color` | `var(--c-sys-color-status-danger)` | `background-color` |
| `--c-notification-default-default-background-color` | `var(--c-color-black)`<br>`var(--c-gray-9)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-default-default-color` | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme='dark']`) | `color` |
| `--c-notification-default-info-background-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-notification-default-success-background-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-notification-default-warning-background-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-notification-footer-margin-top` | `var(--c-sys-space-6)` | `margin-top` |
| `--c-notification-icon-font-size` | `24px` | `font-size` |
| `--c-notification-icon-margin-right` | `var(--c-sys-space-6)` | `padding-inline-end` |
| `--c-notification-info-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-info-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-notification-info-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-info-icon-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-notification-info-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-margin-bottom` | `var(--c-sys-space-7)` | `margin-bottom` |
| `--c-notification-normal-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-normal-border-color` | `var(--c-sys-color-border-default)` | `border` |
| `--c-notification-normal-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-normal-icon-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-normal-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-padding-bottom` | `var(--c-sys-space-7)` | `padding` |
| `--c-notification-padding-left` | `var(--c-sys-space-7)` | `padding`, `width` |
| `--c-notification-padding-right` | `var(--c-sys-space-7)` | `padding`, `width` |
| `--c-notification-padding-top` | `var(--c-sys-space-7)` | `padding` |
| `--c-notification-success-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-success-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-notification-success-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-success-icon-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-notification-success-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-title-font-size` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-notification-title-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-notification-title-margin-bottom` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-notification-tonal-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-danger) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-tonal-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 12%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-tonal-info-background-color` | `color-mix(in srgb, var(--c-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-info) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-tonal-success-background-color` | `color-mix(in srgb, var(--c-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-success) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-tonal-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-warning) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-transition-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-notification-transition-duration-enter` | `var(--c-transition-duration-4)` | `transition` |
| `--c-notification-transition-duration-leave` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-notification-transition-timing-function` | `var(--c-transition-timing-function-linear)` | `transition` |
| `--c-notification-transition-timing-function-enter` | `var(--c-transition-timing-function-overshoot)` | `transition` |
| `--c-notification-transition-timing-function-leave` | `var(--c-transition-timing-function-standard)` | `transition` |
| `--c-notification-warning-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-warning-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-notification-warning-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-warning-icon-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-notification-warning-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-width` | `300px` | `width` |
| `--c-notification-wrapper-margin-bottom` | `var(--c-sys-space-7)` | `bottom` |
| `--c-notification-wrapper-margin-left` | `var(--c-sys-space-7)` | `left` |
| `--c-notification-wrapper-margin-right` | `var(--c-sys-space-7)` | `right` |
| `--c-notification-wrapper-margin-top` | `var(--c-sys-space-7)` | `top` |
| `--c-notification-z-index` | `var(--c-z-index-notification)` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-notification-border-radius: var(--c-sys-popup-border-radius);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
