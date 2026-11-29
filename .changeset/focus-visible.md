---
'@cedar-design/ui-vue': patch
---

修复键盘焦点不可见的问题：组件此前统一 `outline: none` 且缺少替代视觉，键盘用户在表单与按钮上无法判断焦点位置（不满足 WCAG 2.4.7）。

现在按标准区分两种交互：鼠标点击不显示焦点指示，键盘操作显示。实现分两类——

- `Button`、`Tabs`：使用已有状态遮罩层（`hover-overlay` 的 0.12 focusing 透明度 / tabs 的 12% 主色 state layer），不占布局、带过渡。
- 其余组件：使用 2px 内缩焦点环（`outline-offset: -2px`），画在元素内部，不溢出、不撑开布局。

同时修正 `Switch` 上的 `:focus { outline: none }`，它此前会吃掉键盘焦点样式。
