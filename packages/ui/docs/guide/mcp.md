---
title: MCP 接入与故障排查
permalink: /guide/mcp/
lang: zh-CN
---

# MCP 接入与故障排查

## 本地接入

使用包含 `scripts/mcp` 的 Cedar Vue 源码仓库和项目指定的 Node.js 版本。在仓库根目录安装 MCP 依赖并验证连接。

```sh
npm ci --prefix scripts/mcp
node --test scripts/mcp/server.test.mjs
```

将服务添加到支持 stdio 的编程助手。使用 `mcpServers` 格式的客户端可参考下面的配置，把脚本路径替换成本机绝对路径。如果客户端提供表单，分别填写命令和参数。桌面应用找不到 Node 时，把命令换成 Node 可执行文件的绝对路径。

```json
{
  "mcpServers": {
    "cedar-vue": {
      "command": "node",
      "args": ["/absolute/path/to/cedar-design-web/scripts/mcp/server.mjs"]
    }
  }
}
```

启用服务后，可以提问：“调用 Cedar Vue MCP，查 Select 的中文文档，读取基础示例并给出 Vue 源码。”在调用记录中查看 `get_component` 和 `get_demo` 的返回。需要查组件名时使用 `search_components`。三个工具默认中文，英文传 `locale: "en-US"`。

## 示例更新与团队使用

每次调用都读取当前检出的源码。保存已有 demo 后，再次调用 `get_demo` 就能看到修改。新增示例时，在对应语言的组件 Markdown 中添加 demo 引用；移除引用后，该页面也随即停止提供这个示例。之前对话中已经返回的代码保留当时的内容。

团队成员获取包含此服务的仓库版本，按上述步骤安装并配置自己的路径即可。其他人收到你的更新，需要先把相应提交同步到自己的工作副本。选择与业务项目组件库版本匹配的源码版本。`node --test` 会用真实客户端验证工具发现、中英文示例和同一连接中的文件更新。
