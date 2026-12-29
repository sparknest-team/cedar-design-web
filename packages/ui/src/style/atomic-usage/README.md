---
permalink: /guide/style/atomic-usage/
---

# 常用写法

日常 `c-*` 原子类名分类速查。UnoCSS / Tailwind 预设安装与主题变量映射见 [原子化 CSS](/guide/style/atomic-css/)。

- **统一前缀**：类名一律带 `c-` 前缀，不提供无前缀别名
- **像素刻度**：数值间距与宽高遵循 `1 = 1px`，如 `c-p-8` 为 `8px`、`c-h-40` 为 `40px`
- **交互状态**：状态变体写在前面，如 `hover:c-opacity-80`、`focus:c-border-primary`
- **响应式断点**：断点本身不加 `c-`，如 `sm:c-flex`、`md:c-p-24`
- **静态扫描**：请勿编写 `` `c-bg-${status}` `` 动态拼接；UnoCSS 与 Tailwind 只扫描源码中完整出现的字面量类名

UnoCSS 与 Tailwind **类名完全相同**，项目中二选一配置即可。

### 布局 Layout

| 类型       | 常用类                                                                   |
| ---------- | ------------------------------------------------------------------------ |
| 显示       | `c-block` `c-inline-block` `c-inline-flex` `c-flex` `c-grid` `c-hidden`  |
| Flex 方向  | `c-flex-row` `c-flex-col` `c-flex-wrap`                                  |
| 主轴对齐   | `c-justify-start` `c-justify-center` `c-justify-between` `c-justify-end` |
| 交叉轴对齐 | `c-items-start` `c-items-center` `c-items-stretch` `c-items-end`         |
| 伸缩比例   | `c-flex-1` `c-flex-none` `c-shrink-0` `c-grow`                           |
| Grid 网格  | `c-grid-cols-2` `c-grid-cols-3` `c-grid-cols-4` `c-col-span-2`           |

```html
<div class="c-flex c-items-center c-justify-between c-gap-8">
  <span>左侧标题</span>
  <span>右侧操作</span>
</div>
```

### 定位 Position

| 类型     | 常用类                                                    |
| -------- | --------------------------------------------------------- |
| 定位模式 | `c-relative` `c-absolute` `c-fixed` `c-sticky` `c-static` |
| 四边偏移 | `c-inset-0` `c-top-0` `c-right-0` `c-bottom-0` `c-left-0` |
| 层叠顺序 | `c-z-0` `c-z-10` `c-z-20` `c-z-50`                        |

`inset` / `top` 等偏移数值同样遵循像素刻度：`c-top-8` 为 `8px`。

### 间距 Spacing

| 类型      | 常用类                                                              |
| --------- | ------------------------------------------------------------------- |
| `margin`  | `c-m-0` `c-m-16` `c-mt-8` `c-mx-16` `c-my-8` `c-m-auto` `c-ml-auto` |
| `padding` | `c-p-16` `c-px-12` `c-py-8` `c-pt-24`                               |
| `gap`     | `c-gap-8` `c-gap-12` `c-gap-x-16` `c-gap-y-12`                      |

方向缩写：`t` 上 / `r` 右 / `b` 下 / `l` 左 / `x` 左右 / `y` 上下。

### 尺寸 Size

| 类型       | 常用类                                                        |
| ---------- | ------------------------------------------------------------- |
| 像素宽高   | `c-w-40` `c-h-40` `c-w-full` `c-h-full` `c-w-auto` `c-h-auto` |
| 百分比分数 | `c-w-1/2` `c-w-1/3` `c-h-1/2`                                 |
| 视口尺寸   | `c-w-screen` `c-h-screen` `c-min-h-screen`                    |
| 尺寸约束   | `c-min-w-0` `c-max-w-md` `c-min-h-0` `c-max-h-full`           |

注意 `c-h-10` 是 **`10px`** 而非 `10%`；百分比请使用 `c-h-full` 或 `c-h-1/2`。

### 溢出 Overflow

| 类型       | 常用类                                                                         |
| ---------- | ------------------------------------------------------------------------------ |
| `overflow` | `c-overflow-hidden` `c-overflow-auto` `c-overflow-scroll` `c-overflow-visible` |
| 单轴溢出   | `c-overflow-x-auto` `c-overflow-y-auto` `c-overflow-x-hidden`                  |
| 单行省略   | `c-truncate`（弹性子项内需搭配 `c-min-w-0` 防止撑破容器）                      |
| 多行省略   | `c-line-clamp-1` `c-line-clamp-2` `c-line-clamp-3`                             |

```html
<div class="c-flex c-items-center c-justify-between c-gap-12">
  <span class="c-min-w-0 c-flex-1 c-truncate">很长很长会自动单行省略而不挤压右侧状态的标题文本</span>
  <span class="c-shrink-0">进行中</span>
</div>
```

### 排版 Typography

| 类型     | 常用类                                                          |
| -------- | --------------------------------------------------------------- |
| 文本对齐 | `c-text-left` `c-text-center` `c-text-right`                    |
| 主题字号 | `c-text-xs` `c-text-sm` `c-text-md` `c-text-lg`                 |
| 字重     | `c-font-normal` `c-font-medium` `c-font-semibold` `c-font-bold` |
| 行高     | `c-leading-none` `c-leading-tight` `c-leading-normal`           |
| 空白折叠 | `c-whitespace-nowrap` `c-whitespace-pre-wrap`                   |
| 换行控制 | `c-break-words` `c-break-all`                                   |

请勿与内置语义工具类的文字前景类（`c-content-primary` … `c-content-decorative`）混淆。

### 颜色 Color

主题色原子类只修改对应属性；设置边框颜色时需与边框宽度和线型类一起使用。

| 用途   | 常用类                                                                                                                                                       |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 背景色 | `c-bg-body` `c-bg-surface` `c-bg-surface-raised` `c-bg-surface-muted` `c-bg-primary` `c-bg-success` `c-bg-warning` `c-bg-danger` `c-bg-info` `c-bg-disabled` |
| 文字色 | `c-text-primary` `c-text-success` `c-text-white`                                                                                                             |
| 边框色 | `c-border-primary` `c-border-danger`                                                                                                                         |

内置语义层级色（`c-content-primary`、`c-fill-subtle`、`c-border-default`、`c-surface-page`）见 [颜色 Color](/guide/style/color/)；原始色阶变量见 [色板 Palette](/guide/style/palette/)。

```html
<div class="c-border c-border-solid c-border-primary">primary border</div>
<c-button class="c-bg-primary c-text-white hover:c-opacity-80">保存</c-button>
```

### 边框 Border

| 类型 | 常用类                                                         |
| ---- | -------------------------------------------------------------- |
| 宽度 | `c-border` `c-border-0` `c-border-2` `c-border-t` `c-border-b` |
| 线型 | `c-border-solid` `c-border-dashed` `c-border-none`             |

### 圆角 Rounded

| 常用类                                                                                        | 说明                                                   |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `c-rounded-none` `c-rounded-sm` `c-rounded-md` `c-rounded-lg` `c-rounded-xl` `c-rounded-full` | 标准圆角档位（`sm / md / lg` 映射 `--c-sys-radius-*`） |
| `c-rounded-pill` `c-rounded-card` `c-rounded-control` `c-rounded-popup`                       | 设计系统语义圆角档位                                   |
| `c-rounded-t-md` `c-rounded-l-lg`                                                             | 单侧圆角                                               |

### 状态与断点 Variants

| 类型       | 写法                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------- |
| 交互状态   | `hover:c-opacity-80` `focus:c-border-primary` `active:c-opacity-70` `disabled:c-opacity-40` |
| 响应式断点 | `sm:c-flex` `md:c-p-24` `lg:c-grid-cols-3` `xl:c-max-w-screen`                              |

断点宽度：`sm` 768px / `md` 992px / `lg` 1200px / `xl` 1920px。

### 其他能力索引

| 能力             | 查阅章节                                                                  |
| ---------------- | ------------------------------------------------------------------------- |
| 海拔阴影         | [海拔 Elevation](/guide/style/elevation/)（Preset 默认屏蔽 `c-shadow-*`） |
| 语义颜色层级     | [颜色 Color](/guide/style/color/)                                         |
| 1–10 色阶变量    | [色板 Palette](/guide/style/palette/)                                     |
| 桌面端字阶排版   | [字体排版 Typography](/guide/style/typography/)                           |
| 构建器安装与配置 | [原子化 CSS](/guide/style/atomic-css/)                                    |

## 基础示例

### 组合预览

<demo src="../atomic-css/__demos__/combined.vue"></demo>

### 间距预览

<demo src="../atomic-css/__demos__/spacing.vue"></demo>

### 断点预览

<demo src="../atomic-css/__demos__/breakpoints.vue"></demo>
