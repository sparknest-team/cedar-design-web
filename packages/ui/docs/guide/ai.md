---
title: AI 快速开始
permalink: /guide/ai/
lang: zh-CN
---

# AI 快速开始

用 AI 编写 Cedar Vue 页面时，可以让助手查询项目所用版本的组件 API，再从对应语言的文档里取可复制的 Vue 示例。

**使用支持 MCP 的编程助手**，在助手里连接 Cedar 官网，调用 `list_versions` 查看可查版本。[接入 Cedar Vue MCP](/guide/mcp/)

**使用能读取网页的助手**，把官网的文档索引交给它，按组件打开 Markdown。[使用 LLM 文档索引](/guide/llms/)

可以从这个需求开始：

> 读取我项目实际安装的 @cedar-design/ui-vue 版本，查这个版本的中文 Select 文档和基础示例，再实现一个可以清空的设备选择框。请注明用到的版本。
