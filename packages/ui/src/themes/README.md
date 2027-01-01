---
permalink: /themes/
---

# 主题定制

使用 `ThemeProvider` 统一管理应用根部和局部区域的主题。`theme` 接收 `'light' | 'dark'`、内置品牌预设或 `Themes.fromSeed` 生成的主题对象，`style-vars` 接收局部自定义 CSS 变量；不会修改 `html` 节点，也不会影响页面上其他独立应用根节点。

## 如何选择

| 定制场景 | 推荐做法 | 适用边界 |
| --- | --- | --- |
| 默认主题切换亮／暗模式 | `<c-theme-provider :theme="mode">`（`'light' \| 'dark'`）或 `Themes.default[mode]` | 直接复用内置默认青绿色体系，无需调用 `fromSeed` |
| 切换内置品牌皮肤（如 Firefly） | `<c-theme-provider :theme="Themes.firefly[mode]">` | 一键启用双品牌色（亮黄绿主按钮 + 辅助紫交互强调 + 胶囊圆角）及配套亮暗适配 |
| 自定义企业品牌主色／圆角／密度 | 预先用 `Themes.fromSeed({ primary, accent, mode, ... })` 生成亮／暗主题并传给 `:theme` | **全局换品牌色首选**：1 个种子色自动推导 OKLCH 10 阶色板、选中表面与实心按钮自动反差文字色 |
| 统一修改一类共享结构（所有弹层、选项） | 在 `ThemeProvider` 的 `:style-vars` 覆盖 `--c-sys-popup-border-radius` 等 System 共享原型变量 | 一行联动所有下拉框、Popover、列表选项与内部共享子面板 |
| 只改单个组件或局部区域外观 | 在 `:style-vars` 或局部容器覆盖 `--c-button-border-radius` 等公开 Component Token | 影响边界最清晰，不会波及其他组件 |

## 基础示例

### 预设切换

通过 `Themes.default` 与 `Themes.firefly` 在内置品牌及亮／暗模式之间响应式切换。

<demo src="./__demos__/toggle.vue"></demo>

### 动态种子主题（fromSeed）

当内置预设不满足业务品牌色时，使用 `Themes.fromSeed` 从 1 个主色（或 `primary + accent` 双品牌色）实时推导完整亮／暗主题、圆角档位与自动对比度前景色。

<demo src="./__demos__/seed.vue"></demo>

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

`theme` 支持 `'light'`、`'dark'` 或 `Themes` 预设／`fromSeed` 返回的变量映射对象；省略时继承外层 `ThemeProvider`。显式传入 `theme` 会替换继承的预设并重新计算已加载组件的变量别名，而外层 `style-vars` 定制仍继续向内层继承（内层同名变量优先，传 `null` 清空本层覆盖）。`ThemeProvider` 默认渲染包裹元素，可通过 `tag` 修改；放入已有 Flex / Grid 布局时可选择合适语义容器或设置 `display: contents`。

库内声明式菜单、对话框和下拉浮层通过 Vue 上下文自动继承所属 `ThemeProvider`，挂载到 `body`、自定义 `popup-container` 或行内均适用。脱离 Provider 创建的命令式服务需将 `popup-container` 指向主题区域；第三方 `Teleport` 需自行放置主题宿主；跨文档同源 `iframe` 目标需加载组件样式表。

## 在应用中使用

### 1. 选择内置主题与亮暗切换

| 主题家族 | 亮色预设 | 暗色预设 | 视觉特征 |
| --- | --- | --- | --- |
| 默认主题 | `Themes.default.light`（或 `theme="light"`） | `Themes.default.dark`（或 `theme="dark"`） | 青绿色主行动、均衡中性灰层级 |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | 亮黄绿主按钮（`#EAFF68`）、辅助紫交互强调、深蓝正文与胶囊按钮 |

如果只是使用默认青绿色主题切换亮暗，直接传 `<c-theme-provider :theme="isDark ? 'dark' : 'light'">` 或 `:theme="Themes.default[mode]"` 即可，不需要调用 `Themes.fromSeed({ mode })`。

#### Firefly 的颜色角色与组件 API

| 视觉用途 | 组件写法 | 品牌语义角色 |
| --- | --- | --- |
| 黄色实心主行动 | `status="primary" variant="default"` | `primary` |
| 中性次级操作 | `status="secondary"` | `secondary` |
| 紫色辅助实心操作 | `status="tertiary" variant="default"` | `tertiary`（Firefly 双色扩展） |
| 紫色文字操作 | `status="tertiary" variant="text"` | `text` |
| 中性文字操作 | `status="default" variant="text"` | `text_secondary` |
| 深色背景上的黄色文字 | `status="primary" variant="text"` | `text_bg` |

### 2. 用 Themes.fromSeed 生成自定义品牌主题

这里需要区分**主题定制**与**主题切换**两件事：`Themes.fromSeed(...)` 负责**主题定制**（在模块初始化时按种子派生静态 CSS 变量表 `StyleVars`），而 `<c-theme-provider :theme="customBrand[mode]">` 负责**运行时主题切换**（仅做 O(1) 对象引用切换，无运行时 CSS-in-JS 计算开销）。推荐在模块顶层预先生成 `light` 与 `dark` 两份主题对象，切换亮暗模式时与内置预设写法完全一致：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Themes } from '@cedar-design/ui-vue'

const customBrand = {
  light: Themes.fromSeed({ primary: '#6366f1', mode: 'light', radius: 'lg' }),
  dark: Themes.fromSeed({ primary: '#6366f1', mode: 'dark', radius: 'lg' }),
}

const mode = ref<'light' | 'dark'>('light')
</script>

<template>
  <c-theme-provider :theme="customBrand[mode]">
    <div class="app-page">
      <App />
    </div>
  </c-theme-provider>
</template>
```

若品牌采用“主行动按钮色 + 独立控件选中强调色”的双色体系（如亮色 CTA 配深色勾选／滑块／焦点环），可同时传入 `primary` 与 `accent`：

```ts
const dualBrandLight = Themes.fromSeed({
  primary: '#eaff68',
  accent: '#7c3aed',
  mode: 'light',
  radius: 'pill',
})
```

### 3. 设置页面背景并在主题上叠加局部变量

组件主题与业务页面背景需配套设置，建议在 `ThemeProvider` 内的页面根容器关联语义表面与文字变量，并通过 `:style-vars` 叠加局部微调：

```css
.app-page {
  color: var(--c-sys-color-content-primary);
  background-color: var(--c-sys-color-surface-page);
  color-scheme: var(--c-color-scheme);
}
```

```vue
<c-theme-provider
  :theme="Themes.firefly[mode]"
  :style-vars="{ '--c-button-border-radius': '12px' }"
>
  <div class="app-page">
    <App />
  </div>
</c-theme-provider>
```

## 圆角与几何形状分层

Cedar 将控件圆角拆分为三层正交职责，使品牌皮肤切换与局部组件造型互不耦合：

| 层级 | 控制方式 | 设计意图与适用场景 |
| --- | --- | --- |
| 皮肤默认圆角 | `--c-sys-radius-sm / md / lg / pill`（或 `Themes.fromSeed({ radius })`）与 `--c-button-border-radius`、`--c-tag-border-radius`、`--c-search-field-border-radius` | 统一定义应用或局部主题区域的默认圆角风格（如 `Themes.firefly` 默认胶囊按钮）。需要整套界面偏锐利或偏圆润时，在主题预设或 `style-vars` 中调整即可。 |
| 局部几何形态 | 组件 `shape` 属性（`Button` 支持 `'default' \| 'rounded' \| 'pill' \| 'circle'`；`ButtonGroup`、`Tag`、`Search` 支持 `'default' \| 'rounded' \| 'pill'`） | `'default'` 继承当前主题圆角变量；需要胶囊操作钮、纯图标圆形按钮或在胶囊主题内局部回退为圆角矩形时，显式传入 `shape="pill"`、`shape="circle"` 或 `shape="rounded"`。 |
| 视觉填充层级 | 组件 `variant` 属性（`default`、`standard`、`outline`、`tonal`、`text` 等） | 仅控制底色、描边与文字对比层级，不改变外轮廓圆角，可与任意 `shape` 和主题圆角自由组合。 |

## 变量分层与覆盖边界

| 层级 | 示例 | 职责与覆盖约束 |
| --- | --- | --- |
| Foundation 品牌色阶 | `--c-primary-1…10`、`--c-brand-1…10`、`--c-gray-1…10` | 标准 CSS 颜色值（`#hex` / `rgb()` / `oklch()`）构成的基础色板与灰阶，优先由 `Themes` 或 `fromSeed` 统一派生 |
| System 语义与共享原型 | `--c-sys-color-content-primary`、`--c-sys-color-accent`、`--c-sys-popup-border-radius`、`--c-sys-option-border-radius`、`--c-sys-control-border-radius` | **一行全局联动**文本／表面语义、跨控件选中强调色，以及所有下拉弹层、Popover、列表选项、卡片容器与内部共享子面板 |
| Component 公开组件变量 | `--c-button-border-radius`、`--c-dialog-background-color`、`--c-field-border-radius` | 定向定制单个组件或输入外壳外观，不影响其他组件 |
| Internal 内部实现变量 | `--c-internal-*` 及私有 `_components/*` 寄存器 | **严禁覆盖**：用于内部状态寄存器、父子节点联动计算与 JS 测量传参，`StyleVars` 类型与主题契约门禁均会拦截 |

完整 System 原型目录见 [Design Token 与 CSS 变量](/guide/design-tokens/)，各组件可覆盖变量清单见对应组件文档底部的 `CSS Variables` 章节。

## 安装与默认值

```ts
import { ThemeProvider } from '@cedar-design/ui-vue'

app.use(ThemeProvider)
ThemeProvider.setPropsDefaults({ theme: 'light', tag: 'section', styleVars: () => ({}) })
```

默认值用于之后创建的实例，显式 Props 优先。对象变量为每个实例生成独立副本；SSR 输出与客户端一致的主题边界，不持有跨请求的全局主题状态。

## API

### Themes.fromSeed(seed, options?)

基于 OKLCH 感知均匀色彩空间，从简洁的种子对象自动推导 10 阶亮／暗色板、表面对比度阶梯、圆角档位、浮层阴影、毛玻璃滤镜与控件密度，返回可直接传给 `<c-theme-provider :theme="...">` 的 `StyleVars` 变量表：

| 参数字段 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `primary` | 品牌主色种子，驱动主行动按钮、`--c-primary-1…10` / `--c-brand-1…10` 色阶及实心按钮反差文字色（支持 `#hex`、`rgb()` / `rgba()`、`hsl()` / `hsla()`、`oklch()` 标准 CSS 颜色；带透明度输入自动归一化为不透明色阶） | `string` | `'#00bebe'` |
| `accent` | 跨控件交互强调色种子，驱动勾选／单选／开关、滑块、焦点环、下拉选中底色与日期激活态（省略时跟随 `primary`） | `string` | 跟随 `primary` |
| `mode` | 亮暗色彩模式（省略时若传入相对亮度 `< 0.22` 的深色 `surface`，自动推断为 `'dark'`） | `'light' \| 'dark'` | `'light'` |
| `surface` | 页面背景基调色（`--c-sys-color-surface-page`），自动联动生成带同色温倾向的 10 阶灰板及暗色多层抬升容器表面 | `string` | 亮 `'#ffffff'` / 暗 `'#17171a'` |
| `content` | 主文字基调色（`--c-sys-color-content-primary`），自动派生正文／次要／辅助／禁用文字透明度及中性填充、描边阶梯；若亮暗模式共用同一深色或浅色 `content` 且与当前 `surface` 对比不足，自动适配为同色相高对比可读文字色 | `string` | 亮 `'#1d2129'` / 暗 `'#f2f3f5'` |
| `info` | 信息语义状态色种子（自动派生 `--c-info-1…10`、`--c-blue-1…10` 及可读前景／反差色） | `string` | `'#3491fa'` |
| `success` | 成功语义状态色种子（自动派生 `--c-success-1…10` 及可读前景／反差色） | `string` | `'#00b42a'` |
| `warning` | 警告语义状态色种子（自动派生 `--c-warning-1…10` 及可读前景／反差色） | `string` | `'#ff7d00'` |
| `danger` | 危险／错误语义状态色种子（自动派生 `--c-danger-1…10` 及可读前景／反差色） | `string` | `'#f53f3f'` |
| `radius` | 全局圆角预设档位或四档分项配置（省略时保持系统默认 `sm: 2px, md: 4px, lg: 8px, pill: 999px`） | `'none' \| 'sharp' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'pill' \| { sm?: string; md?: string; lg?: string; pill?: string }` | — |
| `borderWidth` | 全局控件与浮层统一描边宽度（映射 `--c-sys-border-width`，需带 CSS 单位，如 `'1.5px'`） | `string` | —（系统默认 `'1px'`） |
| `shadow` | 浮层与卡片阴影风格预设或三档分项配置（映射 `--c-sys-shadow-sm / md / lg`） | `'none' \| 'flat' \| 'crisp' \| 'soft' \| 'brutal' \| { sm?: string; md?: string; lg?: string }` | — |
| `backdropBlur` | 弹层毛玻璃模糊预设或自定义滤镜长度（如 `'12px'` / `'blur(12px)'`；启用非零模糊时自动将 `raised` / `overlay` 浮层转为半透明磨砂表面） | `'none' \| 'sm' \| 'md' \| 'lg' \| (string & {})` | — |
| `density` | 五档交互控件高度密度预设或分档高度覆盖（映射 `--c-sys-control-height-xs…xl`） | `'compact' \| 'default' \| 'comfortable' \| Partial<Record<'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl', string>>` | — |
| `fontFamily` | 主题作用域字体族（映射 `--c-sys-font-family`） | `string` | — |
| `recipe` | 柔和填充混色比例与交互状态透明度微调配方 | `ThemeSeed['recipe']` | 见下方配方表 |
| `options.prefix` | 第二个可选参数 `options` 中的变量前缀（同时决定默认采用桌面 `'c'` 或移动 `'mp'` 控件密度表） | `'c' \| 'mp' \| (string & {})` | `'c'` |

#### radius 圆角预设档位对照

`--c-sys-radius-sm` 默认服务下拉选项、小标签、复选框与日期格；`--c-sys-radius-md` 默认联动按钮、输入框／选择器（`--c-sys-control-border-radius`）、下拉弹层／Popover（`--c-sys-popup-border-radius`）与卡片容器；`--c-sys-radius-lg` 服务对话框／抽屉等大容器；`--c-sys-radius-pill` 服务开关、徽标与显式胶囊形态：

| 档位值 | `--c-sys-radius-sm` | `--c-sys-radius-md` | `--c-sys-radius-lg` | `--c-sys-radius-pill` | 视觉风格与特殊联动 |
| --- | --- | --- | --- | --- | --- |
| 不传（系统默认） | `2px` | `4px` | `8px` | `999px` | 组件库默认标准圆角基准 |
| `'none'` | `0px` | `0px` | `0px` | `0px` | 全直角硬朗风格（含胶囊位一并清零） |
| `'sharp'` | `0px` | `2px` | `4px` | `999px` | 极简微倒角商务风格 |
| `'sm'` | `2px` | `4px` | `6px` | `999px` | 紧凑克制圆角 |
| `'md'` | `4px` | `8px` | `12px` | `999px` | 均衡现代圆角 |
| `'lg'` | `8px` | `14px` | `20px` | `999px` | **大圆角现代卡片／控件风格**（按钮、输入框、弹层与卡片统一升级为 `14px`） |
| `'xl'` | `12px` | `20px` | `28px` | `999px` | 超大柔和圆角 |
| `'pill'` | `12px` | `24px` | `32px` | `999px` | **胶囊控件风格**：额外将 `--c-sys-control-border-radius` 设为 `var(--c-sys-radius-pill)`，所有尺寸按钮与单行输入框呈完整胶囊形，弹层与卡片保持 `24px` 圆角面板 |

#### shadow、backdropBlur 与 density 预设档位对照

| 参数 | 可选预设值 | 映射结果与行为说明 |
| --- | --- | --- |
| `shadow` | `'none'` / `'flat'` | `--c-sys-shadow-sm / md / lg` 均设为 `'none'`（纯扁平无阴影，适合用描边区分层级） |
| `shadow` | `'crisp'` | 短距清晰层次阴影（亮色基准透明度 `0.10`，暗色 `0.36`） |
| `shadow` | `'soft'` | 柔和扩散悬浮阴影（亮色基准透明度 `0.08`，暗色 `0.42`） |
| `shadow` | `'brutal'` | 新粗野主义无模糊硬边偏移阴影（`2px` / `4px` / `6px` 实心色块偏移，亮色跟随主文字色，暗色使用 `rgba(0, 0, 0, 0.85)`） |
| `backdropBlur` | `'none'` | `--c-sys-backdrop-filter-popup: none`，浮层保持不透明纯色表面 |
| `backdropBlur` | `'sm'` / `'md'` / `'lg'` | 分别映射 `'blur(8px)'` / `'blur(14px)'` / `'blur(24px)'`，并自动将 `raised` / `overlay` 浮层表面切换为亮色 `0.86 / 0.82`、暗色 `0.80 / 0.76` 半透明磨砂底色 |
| `density` | `'compact'` | `--c-sys-control-height-xs…xl` 桌面端依次为 `24px / 28px / 32px / 36px / 40px`（`prefix: 'mp'` 移动端为 `38px / 42px / 46px / 50px / 54px`） |
| `density` | `'default'` | `--c-sys-control-height-xs…xl` 桌面端依次为 `28px / 32px / 36px / 40px / 44px`（`prefix: 'mp'` 移动端为 `44px / 48px / 52px / 56px / 60px`） |
| `density` | `'comfortable'` | `--c-sys-control-height-xs…xl` 桌面端依次为 `32px / 36px / 40px / 44px / 50px`（`prefix: 'mp'` 移动端为 `48px / 52px / 56px / 60px / 66px`） |

#### recipe 混色与交互透明度子字段（ThemeSeed['recipe']）

| 子字段 | 映射变量 | 说明 | 默认值 |
| --- | --- | --- | --- |
| `tonalMix` | `--c-sys-recipe-tonal-mix` | `tonal` 柔和填充变体的状态主色混入比例 | 亮 `'12%'` / 暗 `'18%'` |
| `standardBgMix` | `--c-sys-recipe-standard-background-mix` | `standard` 浅底描边变体的背景主色混入比例 | 亮 `'8%'` / 暗 `'14%'` |
| `standardBorderMix` | `--c-sys-recipe-standard-border-mix` | `standard` 浅底描边变体的边框主色混入比例 | 亮 `'30%'` / 暗 `'38%'` |
| `hoverOpacity` | `--c-sys-state-opacity-hover` | 实心控件悬停态不透明度 | —（保持系统默认） |
| `activeOpacity` | `--c-sys-state-opacity-active` | 实心控件按压态不透明度 | —（保持系统默认） |
| `plainHoverOpacity` | `--c-sys-state-plain-opacity-hover` | 纯文本／透明底控件悬停态不透明度 | —（保持系统默认） |
| `plainActiveOpacity` | `--c-sys-state-plain-opacity-active` | 纯文本／透明底控件按压态不透明度 | —（保持系统默认） |

### ThemeProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `theme` | 亮暗模式（`'light' \| 'dark'`）或主题变量映射表，省略时继承外层 `ThemeProvider` | `'light' \| 'dark' \| StyleVars` | — |
| `style-vars` | 在主题预设之上叠加本层公开 CSS 变量，传 `null` 清空本层覆盖 | `StyleVars \| null` | `{}` |
| `tag` | 包裹元素 HTML 标签名 | `string` | `'div'` |

默认插槽承载子树内容，无事件。

## Types

```ts
import {
  Themes,
  fromSeed,
  ThemeProvider,
  type ThemeSeed,
  type StyleVars,
  type ThemeProviderProps,
  type ThemeProviderInstance,
} from '@cedar-design/ui-vue'
```

细粒度字段类型请直接使用 TypeScript 标准属性索引取型，如 `ThemeProviderProps['theme']`、`ThemeSeed['radius']`、`NonNullable<ThemeSeed['recipe']>`、`Parameters<typeof Themes.fromSeed>[1]`。

`StyleVars` 支持完整 `--c-*` 变量名及 `c*` 驼峰键名；值为标准 CSS 字符串，尺寸需带单位。

## CSS Variables

| 变量名 | 说明 |
| --- | --- |
| `--c-primary-1` … `--c-primary-10` | 主色阶（默认映射 `--c-brand-*`） |
| `--c-brand-1` … `--c-brand-10` | 品牌 10 阶色板 |
| `--c-success-*` / `--c-danger-*` / `--c-warning-*` / `--c-info-*` / `--c-link-*` | 功能语义 10 阶色板 |
| `--c-gray-1` … `--c-gray-10` | 中性 10 阶灰板 |
| `--c-sys-color-content-primary` … `--c-sys-color-content-decorative` | 文本与图标前景语义（对应 `c-content-*` 工具类） |
| `--c-sys-color-surface-page` … `--c-sys-color-surface-overlay` | 页面与多层浮层表面语义（对应 `c-surface-*` 工具类） |
| `--c-sys-color-fill-subtle` … `--c-sys-color-fill-strong` | 中性填充语义（对应 `c-fill-*` 工具类） |
| `--c-sys-color-border-subtle` … `--c-sys-color-border-strong` | 描边与分割线语义（对应 `c-border-*` 工具类） |
| `--c-color-scheme` | 主题明暗方案标识（`light` / `dark`） |

完整色阶见 [色板 Palette](/guide/style/palette/)，语义工具类见 [颜色 Color](/guide/style/color/)。

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
