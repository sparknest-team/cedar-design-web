import type { DocsSidebarItem } from "@sparknest/ui-doc-preview-vue";
import catalog from "../component-navigation.json";

const showcaseSideBar: DocsSidebarItem[] = [
  {
    text: "特色与场景",
    link: "/zh-CN/showcase/",
    children: [
      { text: "全部能力与场景", link: "/zh-CN/showcase/" },
      { text: "体系特色", link: "/zh-CN/showcase/strengths/" },
      { text: "桌面与移动", link: "/zh-CN/showcase/cross-platform/" },
      { text: "一致的表单体验", link: "/zh-CN/showcase/forms/" },
      { text: "主题与品牌", link: "/zh-CN/showcase/themes/" },
      { text: "异步数据选择", link: "/zh-CN/showcase/async-selection/" },
      { text: "加载与等待", link: "/zh-CN/showcase/loading/" },
      { text: "数据工作台", link: "/zh-CN/showcase/data-workbench/" },
      { text: "资源排期", link: "/zh-CN/showcase/scheduling/" },
      { text: "逐组件对照", link: "/zh-CN/showcase/components/" },
    ],
  },
  {
    text: "业务场景",
    link: "/zh-CN/practices/",
    children: [
      { text: "页面总览", link: "/zh-CN/practices/" },
      { text: "工作台看板", link: "/zh-CN/practices/dashboard/" },
      { text: "查询列表页", link: "/zh-CN/practices/list/" },
      { text: "资源卡片页", link: "/zh-CN/practices/card/" },
      { text: "业务详情页", link: "/zh-CN/practices/detail/" },
      { text: "分步表单页", link: "/zh-CN/practices/form/" },
      { text: "结果与异常页", link: "/zh-CN/practices/result/" },
      { text: "告警与工单运维", link: "/zh-CN/practices/alarm/" },
      { text: "审批与流程流转", link: "/zh-CN/practices/approval/" },
      { text: "仓配与资产流转", link: "/zh-CN/practices/warehouse/" },
      { text: "树形分类与策略配置", link: "/zh-CN/practices/strategy/" },
      { text: "巡检计划与排期", link: "/zh-CN/practices/schedule/" },
    ],
  },
];

const nestedComponentIds = new Set(["theme-provider", "date-picker", "date-range-picker", "time-picker", "time-range-picker"]);

export const componentSideBar: DocsSidebarItem[] = catalog.groups.map((group) => ({
  text: group.label,
  children: catalog.components
    .filter((component) => component.group === group.id && !nestedComponentIds.has(component.id))
    .map((component) => ({ text: component.name, link: "/zh-CN" + component.route })),
}));

export const startSideBar: DocsSidebarItem[] = [
  { text: "开始使用", children: [
    { text: "安装与快速开始", link: "/zh-CN/guide/quickstart/" },
    { text: "平台选择与兼容性", link: "/zh-CN/guide/platform/" },
    { text: "按需引入", link: "/zh-CN/guide/import-on-demand/" },
  ] },
  {
    text: "配置与约定",
    link: "/zh-CN/guide/configuration/",
    children: [
      { text: "默认值与全局配置", link: "/zh-CN/guide/configuration/" },
      { text: "受控与非受控", link: "/zh-CN/guide/controlled-uncontrolled/" },
      { text: "空值与阅读空文案", link: "/zh-CN/guide/empty-values/" },
      { text: "国际化", link: "/zh-CN/guide/i18n/" },
    ],
  },
  {
    text: "样式",
    link: "/zh-CN/themes/",
    children: [
      {
        text: "Design Token 与 CSS 变量分层",
        link: "/zh-CN/guide/design-tokens/",
      },
      {
        text: "组件 CSS 变量参考",
        link: "/zh-CN/guide/design-token-reference/",
      },
      {
        text: "主题定制",
        link: "/zh-CN/themes/",
      },
      {
        text: "色板 Palette",
        link: "/zh-CN/guide/style/palette/",
      },
      {
        text: "颜色 Color",
        link: "/zh-CN/guide/style/color/",
      },
      {
        text: "总览 Utilities",
        link: "/zh-CN/guide/style/utilities/",
      },
      {
        text: "海拔 Elevation",
        link: "/zh-CN/guide/style/elevation/",
      },
      {
        text: "字体排版 Typography",
        link: "/zh-CN/guide/style/typography/",
      },
      {
        text: "原子化 CSS",
        link: "/zh-CN/guide/style/atomic-css/",
      },
      {
        text: "常用写法",
        link: "/zh-CN/guide/style/atomic-usage/",
      },
      {
        text: "Utility 规范",
        link: "/zh-CN/practices/utility-spec/",
      },
    ],
  },
  ...showcaseSideBar,
  { text: "更新与迁移", children: [
    { text: "变更记录", link: "/zh-CN/changelog/" },
  ] },
];
export const aiSideBar: DocsSidebarItem[] = [{ text: "AI 与工具", children: [
  { text: "AI 快速开始", link: "/zh-CN/guide/ai/" },
  { text: "MCP 接入", link: "/zh-CN/guide/mcp/" },
  { text: "Skill 与团队规则", link: "/zh-CN/guide/skills/" },
  { text: "工具和内容参考", link: "/zh-CN/guide/tools/" },
  { text: "LLM 文档", link: "/zh-CN/guide/llms/" },
]}];
export const zhSideBar: Record<string, DocsSidebarItem[]> = {
  "/zh-CN/showcase/": startSideBar,
  "/zh-CN/practices/": startSideBar,
  "/zh-CN/practices/accessibility-spec.html": componentSideBar,
  "/zh-CN/practices/ai-collaboration.html": componentSideBar,
  "/zh-CN/practices/component-spec.html": componentSideBar,
  "/zh-CN/practices/token-spec.html": componentSideBar,

  "/zh-CN/guide/": startSideBar,
  "/zh-CN/themes/": startSideBar,
  "/zh-CN/guide/ai/": aiSideBar,
  "/zh-CN/guide/mcp/": aiSideBar,
  "/zh-CN/guide/solutions/": aiSideBar,
  "/zh-CN/guide/skills/": aiSideBar,
  "/zh-CN/guide/tools/": aiSideBar,
  "/zh-CN/guide/llms/": aiSideBar,
  "/zh-CN/changelog/": startSideBar,
  "/zh-CN/": componentSideBar,
};
