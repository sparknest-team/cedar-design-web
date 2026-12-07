---
title: MCP 接入
permalink: /guide/mcp/
lang: zh-CN
---

# MCP 接入

在编程助手中添加远程 MCP 服务，地址填写 `https://cedar.show/vue/mcp`，传输方式选择 **Streamable HTTP**。同一个地址提供各已收录版本的中英文组件 API 和 Vue 示例。

## 配置客户端

**Cursor** 在项目的 `.cursor/mcp.json` 中添加服务：

```json
{
  "mcpServers": {
    "cedar-vue": { "url": "https://cedar.show/vue/mcp" }
  }
}
```

**VS Code** 在项目的 `.vscode/mcp.json` 中添加服务：

```json
{
  "servers": {
    "cedar-vue": { "type": "http", "url": "https://cedar.show/vue/mcp" }
  }
}
```

其他支持远程 MCP 的客户端可以直接填写上述 URL。启用后，先让助手调用 `list_versions`；返回的列表就是当前可查询的版本。

## 按项目版本查询

让助手从业务项目的实际安装结果或锁文件确定 `@cedar-design/ui-vue` 的完整版本号，再把它作为 `version` 传入。远程服务通过请求参数识别版本。你可以这样问：

> 用 Cedar Vue MCP 查我项目所用版本的 Select。读取中文文档，再读取其中的多选 demo，给我完整 Vue 源码并注明版本。

## 查找组件与业务示例

| 工具 | 用途 |
| --- | --- |
| `list_versions` | 查看已发布且官网已同步的版本 |
| `search_practices` | 按业务场景、标题或关键词找最佳实践；省略关键词可列出全部 |
| `get_practice` | 获取官方场景说明、路由、入口 Vue 文件及其本地依赖源码 |
| `search_components` | 按组件名或文档关键词搜索，获取组件 ID |
| `get_component` | 读取组件 Markdown、API 表和 demo 引用 |
| `get_demo` | 传入页面中的原始 `src`，读取完整 Vue 源码 |

除版本列表外，其余工具使用相同的 `version` 和 `locale`。语言默认为 `zh-CN`，英文指定 `en-US`。版本随查询结果返回；附带的官网页面链接用于浏览当前站点。

旧快照仍可查组件。场景工具只返回该发布版本实际收录的实践；包含英文实践的版本可传 `locale: "en-US"` 查询六个业务场景，并复制完整的英文 Vue 示例。项目指引示例见 [AI 快速开始](/guide/ai/)。

## 验证连接与版本

- **工具列表为空，或客户端收到 HTML**：检查客户端使用的是远程 HTTP 类型，URL 以 `/vue/mcp` 结尾。正确接入后可以看到上述六个工具。
- **版本不可用**：调用 `list_versions`。只有已生成并同步的发布快照可供查询；缺失版本会返回错误。维护者可从原始发布 tag 补录。
- **刚修改的示例仍显示旧代码**：官网按发布版本读取。新版发布并同步后，使用新版本号再次查询。组件库开发时可用仓库里的本地 stdio 服务实时读取工作区。
