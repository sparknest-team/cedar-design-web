---
permalink: /themes/
---

# 主题定制

使用 ThemeProvider 统一管理应用根部和局部区域的主题。theme 接收 light/dark 或品牌预设，style-vars 接收自定义变量；不修改 html。

统一管理主题与 CSS 变量。包裹整个应用时是应用全局主题，包裹子树时是局部主题；两者使用相同的继承规则，不修改 html，也不会影响其他应用根节点。

## 内置主题

| 品牌 | 亮色 | 暗色 |
| --- | --- | --- |
| 默认青绿色 | Themes.default.light | Themes.default.dark |

## 基础示例

### 预设切换

<demo src="./__demos__/toggle.vue"></demo>

### 变量覆盖

<demo src="../theme-provider/__demos__/basic.vue"></demo>

## 局部主题

### 根部与嵌套

<demo src="../theme-provider/__demos__/local-theme.vue"></demo>

```vue
<template>
  <c-theme-provider :theme="mode">
    <App />
    <c-theme-provider theme="light">
      <Preview />
    </c-theme-provider>
  </c-theme-provider>
</template>
```

`theme` 支持 light/dark 或 Themes 预设对象；省略时继承外层。显式主题替换继承的预设，style-vars 定制仍向内继承。`style-vars` 覆盖主题默认变量，内层同名变量优先，null 清除本层覆盖。显式主题边界会重新计算已加载组件的变量别名。Provider 保留真实包裹元素，可通过 tag 修改；放入已有 Flex/Grid 布局时，可选择合适容器或设置 display: contents。

库内声明式菜单、对话框和浮动内容通过 Vue 上下文继承所属 Provider，挂到 body、自定义 popup-container 或行内都适用。脱离 Provider 创建的命令式服务需要将 popup-container 指向主题区域；第三方 Teleport 需要自行放置主题宿主。跨文档目标需加载该库样式。

## 主题预设

```vue
<script setup lang="ts">
import { Themes } from '@cedar-design/ui-vue'
</script>

<c-theme-provider :theme="Themes.default.dark">
  <App />
</c-theme-provider>
```

从库根入口导入 Themes。预设和自定义变量通过响应式 Props 更新，不提供直接修改文档根节点的静态方法。显式 style-vars 的优先级高于主题默认值，固定颜色覆盖也会向内继承。

## 圆角与几何形状分层

Cedar 将控件圆角拆分为三层正交职责，使品牌皮肤切换与局部组件造型互不耦合：

| 层级 | 控制方式 | 设计意图与适用场景 |
| --- | --- | --- |
| 皮肤默认圆角 | `--c-sys-radius-sm / md / lg / pill` 与 `--c-button-border-radius`、`--c-tag-border-radius`、`--c-search-field-border-radius` | 统一定义应用或局部主题区域的默认圆角风格。需要整套界面偏锐利或偏圆润时，在 `ThemeProvider` 的主题预设或 `style-vars` 中调整变量即可。 |
| 局部几何形态 | 组件 `shape` 属性（`Button` 支持 `'default' \| 'rounded' \| 'pill' \| 'circle'`；`ButtonGroup`、`Tag`、`Search` 支持 `'default' \| 'rounded' \| 'pill'`） | `'default'` 继承当前主题圆角变量；需要胶囊操作钮、纯图标圆形按钮或在胶囊主题内局部回退为圆角矩形时，显式传入 `shape="pill"`、`shape="circle"` 或 `shape="rounded"`。 |
| 视觉填充层级 | 组件 `variant` 属性（`default`、`outline`、`tonal`、`text` 等） | 仅控制底色、描边与文字对比层级，不改变外轮廓圆角，可与任意 `shape` 和主题圆角自由组合。 |

## 变量分层与覆盖边界

| 层级 | 示例 | 职责与覆盖约束 |
| --- | --- | --- |
| 品牌与语义色阶 | `--c-primary-1…10`、`--c-sys-color-content-primary`、`--c-sys-color-accent` | 构建品牌色板、通用文字／表面语义及跨控件交互强调色 |
| 共享组件原型 | `--c-sys-popup-border-radius`、`--c-sys-popup-shadow`、`--c-sys-option-border-radius`、`--c-sys-control-border-radius`、`--c-sys-surface-card-border-radius` | **一行全局联动**所有下拉弹层、Popover、列表选项、卡片容器及内部共享编辑面板，无需逐个组件重复书写 |
| 公开组件变量 | `--c-button-border-radius`、`--c-dialog-background-color`、`--c-field-border-radius` | 定向定制单个组件或输入外壳外观 |
| 内部实现变量 | `--c-internal-*` 及私有 `_components/*` 寄存器 | **严禁覆盖**：用于内部状态寄存器、父子节点联动计算与 JS 测量传参，`StyleVars` 类型与契约检查均会拦截 |

完整 System 原型目录见 [Design Token 与 CSS 变量](/guide/design-tokens/)，各组件可覆盖变量清单见对应组件文档底部的 `CSS Variables` 章节。

## 安装与默认值

```ts
import { ThemeProvider } from '@cedar-design/ui-vue'
app.use(ThemeProvider)
ThemeProvider.setPropsDefaults({ theme: 'light', tag: 'section', styleVars: () => ({}) })
```

默认值用于之后创建的实例，显式 Props 优先。对象变量为每个实例复制；SSR 输出与客户端相同的主题边界，不持有跨请求的主题状态。

## API

### ThemeProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 亮暗模式或主题预设，省略时继承 | `ThemeProviderTheme` | — |
| style-vars | 本层 CSS 变量，null 清空覆盖 | `StyleVars \| null` | `{}` |
| tag | 包裹元素标签 | `string` | `'div'` |

默认插槽为组件内容，无事件。

## Types

```ts
import { Themes } from '@cedar-design/ui-vue'
```

导出 ThemeProvider、themeProviderProps、ThemeProviderProps、ThemeProviderInstance、ThemeProviderDefaults、ThemeProviderTheme、ThemeProviderMode、StyleVarName、StyleVars。变量支持完整 --c- 名称及库前缀驼峰名称；值为 CSS 字符串，尺寸需要单位。

## CSS Variables

| 变量名 | 说明 |
| --- | --- |
| `--c-primary-1` … `--c-primary-10` | 主色阶（映射 brand） |
| `--c-brand-1` … `--c-brand-10` | Brand 色阶 |
| `--c-success-*` / `--c-danger-*` / `--c-warning-*` / `--c-link-*` | 功能色阶 |
| `--c-gray-1` … `--c-gray-10` | 中性色阶 |
| `--c-sys-color-content-primary` … `--c-sys-color-content-decorative` | 文本语义（`c-content-primary` … `c-content-decorative`） |
| `--c-sys-color-surface-page` … `--c-sys-color-surface-overlay` | 背景语义 |
| `--c-sys-color-surface-muted` … `--c-sys-color-fill-strong` | 填充语义 |
| `--c-sys-color-border-subtle` … `--c-sys-color-border-strong` | 边框语义 |
| `--c-color-scheme` / `--c-sys-color-surface-page` / `--c-sys-color-content-primary` | 主题切换 / body |

完整色阶见 [色板 Palette](/guide/style/palette/)，语义工具类见 [颜色 Color](/guide/style/color/)。

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
