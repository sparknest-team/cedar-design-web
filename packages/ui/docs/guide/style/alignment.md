---
permalink: /guide/style/alignment/
---

# 容器与表单对齐

Cedar（桌面端）与 Maple（移动端）共用同一套跨端**容器内边距刻度、三级边距职责与容器显式 `flush` 贴边契约**。无论是独立摆放的卡片与列表，还是 `Card`、`Section`、`Collapse`、`Tabs`、`Drawer`、`Dialog` 内嵌无边框 `List`、只读表单与原位点击编辑表单，标题、标签、正文与分割线始终锁定在同一条垂直基准线上，且组件之间保持**零私有 DOM 耦合**。

---

## 核心原则：三级边距职责与统一刻度

禁止在「流式布局层」与「表面容器层」同时叠加水平内边距：

| 层级 | 代表组件 | 默认水平内边距（`md`） | 职责说明 |
| --- | --- | --- | --- |
| **1. 表面容器层（Surface Container）** | `Card`、`Section(outline \| tonal)`、`List`、`Collapse`、Maple `Cell` | **`16px`**（`--{p}-sys-space-6`） | 提供独立背景、描边或整行交互热区，统一遵循五档水平刻度：`xs: 8px`、`sm: 12px`、`md: 16px`、`lg: 20px`、`xl: 24px` |
| **2. 纯流式布局层（Flow Wrapper）** | `Form`、`Section(plain \| heading-line)`、`PageHeader` | **`0px`** | 自身无卡片描边或底色，左右 `padding-inline: 0`，对称贴合父容器的内容区边界，绝不单侧私自缩进 |
| **3. 字段内控件层（Field Control）** | `readPretty`、`edit-mode="click \| dblclick \| popup"`、无边框输入控件 | 文本起点 **`0px`** | 阅读态与延迟编辑态的文字起点与标签基准线严丝合缝；需要悬停胶囊底色时在组件自身锚点内向外扩展 |

---

## 场景一：独立表面容器统一 `16px` 基准线

当 `Card`、`Section(variant="outline" | "tonal")`、`List`、`Collapse` 在页面中上下并列摆放时，默认 `md` 档位的标题、列表项正文与折叠面板箭头起点统一对齐在 **`16px`**（`--c-sys-space-6` / `--mp-sys-space-6`），消除历史 `12px`、`13px`、`16px`、`20px` 混用造成的视觉错位。

<img src="../../assets/alignment/06-cedar-containers-and-nested-list.png" alt="Cedar 独立容器对齐与 Card 开启 flush 内嵌无边框 List 前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

<img src="../../assets/alignment/03-maple-standalone-containers.png" alt="Maple 独立容器横向基准线统一为 16px 前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## 场景二：无边框分区 `Section(plain)` 左右严格对称

`Section(variant="plain" | "heading-line")` 属于纯流式分组容器而非卡片表面，头部与 `.c-section__surface` / `.mp-section__surface` 两侧均为 `0px` 水平内边距，由外层页面栅格或 `Card` 统一控制留白，确保标题右侧 `extra` 操作区与下方表单控件右边缘严丝合缝。

<img src="../../assets/alignment/04-maple-section-plain-asymmetry.png" alt="Section plain 模式右侧内边距对称修复前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## 场景三：原位延迟编辑与表单 Cell 模式文字基准线对齐

### 桌面端 Cedar：`edit-mode="click" | "dblclick"` 组件内胶囊外扩

在详情/编辑一体表单中，`edit-mode="click"` 或 `"dblclick"` 常与 `read-pretty` 只读字段上下混排。为了既保留鼠标悬停时的灰色胶囊底色与右侧编辑图标，又让值文本与只读行锁定在同一条 `0px` 垂直基准线上，`.c-field-presentation__reference` 在保持外层浮层锚点 `.c-field-presentation__reference-group` 几何宽度不变的前提下，采用 **`margin-inline: -8px; padding: 0 8px`** 将胶囊向文字外侧扩展，切换编辑态时零跳动。

<img src="../../assets/alignment/05-cedar-click-edit-vs-readpretty.png" alt="Cedar click 原位编辑态与 readPretty 只读态胶囊对齐前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

### 移动端 Maple：表单 Cell 模式与 `edit-mode="popup"` 零内缩

移动端 `Form`（`layout="horizontal"` + `item-divider`）作为纯流式布局层不内置左右外边距，放入 `16px` 页面容器或 `Card` 后与 `Cell` 共享 `16px` 基准线；同时 `edit-mode="popup"` 的 `.mp-field-presentation__reference` 水平内边距设为 `0`，与 `Input(variant="standard")` 和 `read-pretty` 完全对齐。

<img src="../../assets/alignment/02-maple-form-cell-mode-mismatch.png" alt="Maple 表单 Cell 模式与移动端 Cell 及弹窗编辑态对齐前后对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## 场景四：容器内嵌无边框 `List` / `Cell` 的显式 `flush` 方案

当自带 `16px` 内边距与整行反馈的无边框 `List(:bordered="false")`、移动端 `Cell` 或通栏 `Table` 放进带内边距的外层容器时：

1. **未开启 `flush`**：父容器 `16px` + 子组件 `16px` 会叠加成 `32px` 双重缩进；
2. **仅把子项设为 `padding-inline: 0`（反例）**：整行悬停底色、通栏分割线与移动端水波纹会被父容器的 `16px` `padding` 截断，左右各留出空白死区；
3. **跨组件 CSS 负外边距抵消（反例）**：一旦业务在中间包裹了自定义容器节点便会失效，且导致组件间私有 DOM 结构紧耦合。

### 统一解法：外层容器开启 `flush`

所有带正文内边距的容器组件均统一提供 **`flush`** 属性——**清零容器正文区（Body）内边距，保留标题栏（Header）与页脚（Footer）原有的 `16px` 内边距**；内部 `List` 或 `Cell` 保持自身 `16px` 内边距不变，从而兼具满宽悬停/水波纹热区、通栏分割线与精准的 `16px` 文字基准线：

<img src="../../assets/alignment/01-maple-cell-in-card-solution.png" alt="Card 内嵌整行组件开启外层 flush 与双重缩进、padding: 0 截断热区对比" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--c-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

### 全库容器 `flush` 支持矩阵

| 容器组件 | `flush` 行为说明 | 父子继承与单项覆盖 |
| --- | --- | --- |
| `Card` | 清零正文区内边距及无页头/无页脚时的首尾空隙，保留标题与页脚内边距 | — |
| `Section` | 清零正文区内边距，保留标题区内边距（`plain` / `heading-line` 本身为 `0`，开启后同样为 `0`） | — |
| `Collapse` / `CollapseItem` | 清零折叠面板展开内容区内边距，保留折叠标题栏内边距 | `CollapseItem` 默认继承父级 `Collapse` 的 `flush`，也可传 `:flush="true \| false"` 单独覆盖 |
| `Tabs` / `TabPane` / `TabItem` | 清零标签页面板内容区默认上下内边距（及纵向标签页的内容起始间距） | `TabPane` / `TabItem` 默认继承父级 `Tabs` 的 `flush`，也可单独传 `:flush="true \| false"` 覆盖 |
| `Drawer` | 清零抽屉正文区内边距，保留页头与页脚 `16px` 内边距 | 支持组件属性与 `Drawer.open({ flush: true })` |
| `Dialog` | 常规模式（非 `simple`）下清零正文内容区内边距，保留标题栏与底部操作栏内边距 | 支持组件属性与 `Dialog.open({ simple: false, flush: true })` |

*(注：`Paper`、`Form`、`Layout`、`Split`、`ResizeBox`、`Scrollbar` 默认即为 `0` 内边距，天然支持贴边内容，无需设置 `flush`。)*

### 常用组合示例

```html
<!-- 1. Card / Section 内嵌无边框 List -->
<c-card title="节点巡检清单" top-divider flush>
  <c-list :bordered="false" split>
    <c-list-item>核心网关节点 us-east-1</c-list-item>
    <c-list-item>边缘缓存集群 ap-tokyo-2</c-list-item>
  </c-list>
</c-card>

<!-- 2. Collapse 折叠面板：全局开启 flush，单个说明面板通过 :flush="false" 保留内边距 -->
<c-collapse v-model="activeKeys" flush>
  <c-collapse-item name="clusters" title="运行集群列表（贴边列表）">
    <c-list :bordered="false" split>
      <c-list-item>华东生产集群 prod-sh-01</c-list-item>
      <c-list-item>华北灾备集群 dr-bj-02</c-list-item>
    </c-list>
  </c-collapse-item>
  <c-collapse-item name="policy" title="维护窗口说明（常规正文）" :flush="false">
    每周四凌晨 02:00–04:00 执行滚动内核补丁升级。
  </c-collapse-item>
</c-collapse>

<!-- 3. Drawer / Tabs 组合：抽屉与列表页签贴边铺满，配置页签保留内边距 -->
<c-drawer v-model:open="drawerOpen" title="实例详情" top-divider flush>
  <c-tabs default-value="events">
    <c-tab-pane name="events" title="事件流水" flush>
      <c-list :bordered="false" split>
        <c-list-item>00:12 自动扩容完成</c-list-item>
        <c-list-item>00:08 健康检查通过</c-list-item>
      </c-list>
    </c-tab-pane>
    <c-tab-pane name="notes" title="备注说明">
      <div style="padding: 0 16px;">可结合业务需要为独立页签保留常规上下留白。</div>
    </c-tab-pane>
  </c-tabs>
</c-drawer>
```

---

## 组件开发与改动检查清单

后续新增或修改任何容器、列表与表单组件时，必须遵循以下对齐约束：

1. **五档容器刻度一致**：带描边或底色的表面容器必须遵循 `xs(8px) / sm(12px) / md(16px) / lg(20px) / xl(24px)` 水平内边距刻度。
2. **显式 `flush` 零耦合契约**：带正文内边距的容器组件必须提供 `flush?: boolean` 清零正文内边距（复合面板如 `Collapse` / `Tabs` 须同时支持父级统一开启与子项布尔覆盖）；**严禁编写跨组件负外边距选择器抵消父容器 `padding`**。
3. **流式包装器零水平内边距**：无边框/无底色的布局包装组件不得设置单侧或隐式左右内边距。
4. **热区外扩不移字**：原位编辑触发器如需悬停胶囊底色，必须在外层锚点容器内使用负 `margin-inline` + 等量 `padding-inline`，保证文字起点锁定在 `0px` 且不影响浮层锚点定位。
