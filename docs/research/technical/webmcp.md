# 在地牢界面接入 WebMCP

Web Model Context Protocol（WebMCP）让网页向智能体提供工具。本文记浏览器接口和客户端的资料。项目已经接入，工具和用法见[让 AI 玩游戏或验证游戏](../../operations/webmcp.md)，代码结构见[让 AI 读局面和下命令](../../architecture/agent.md)。

资料核对日期：2026-12-27。下面引用的外部接口、版本号和客户端行为是当日查到的资料，没有逐项实测。

## 哪一套接口能给谁用？

[Google Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/get-started) 是给编码助手查做法的技能，不是调用游戏的客户端。它的 [WebMCP 概览](https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/webmcp/webmcp.md)说的是从 Chromium 146 开始的早期预览，不能据此判断后来的接口可用。[WebML 社区组草案](https://webmachinelearning.github.io/webmcp/)不是 W3C 标准，也不在标准轨道上。下面三者不能混用：

| 证据 | 网页怎样提供工具 | 客户端怎样调用 |
|---|---|---|
| [Chrome 命令式接口](https://developer.chrome.com/docs/ai/webmcp/imperative-api)和下述扩展 | `await document.modelContext.registerTool(tool, {signal})`，名称、描述、输入模式、执行函数在同一层；159 起可选 `outputSchema` | `await document.modelContext.getTools()`，监听 `toolchange` 后重新列举。`executeTool(tool, input)` 接收工具对象和参数对象，返回的 Promise 兑现为字符串或 `null` |
| [12 月 24 日草案](https://github.com/webmachinelearning/webmcp/blob/33c77fa7c2a20c1fec95dfae0eb287041d5b7980/index.bs#L1077-L1080) | 安全上下文中 `window.toolManager.registerTool(tool, {signal})`，[注销信号放在第二个参数](https://github.com/webmachinelearning/webmcp/blob/33c77fa7c2a20c1fec95dfae0eb287041d5b7980/index.bs#L1554-L1558)。要给浏览器智能体看，在 [`naturalLanguageProperties`](https://github.com/webmachinelearning/webmcp/blob/33c77fa7c2a20c1fec95dfae0eb287041d5b7980/index.bs#L1357-L1396) 下写 `description`、`inputSchema` 和 `outputSchema`，名称与 `execute` 在外层 | `new ToolSource(window)` 的 `tools` [首次异步填充](https://github.com/webmachinelearning/webmcp/blob/33c77fa7c2a20c1fec95dfae0eb287041d5b7980/index.bs#L1781-L1785)，监听 `change`。这类工具的 `await tool.execute(input)` 得到[已解析的值](https://github.com/webmachinelearning/webmcp/blob/33c77fa7c2a20c1fec95dfae0eb287041d5b7980/index.bs#L2073-L2078) |
| [12 月 26 日 Chromium 开发主线](https://github.com/chromium/chromium/blob/e23041b33190e32cdb35fc0329291e56ab213be4/third_party/blink/renderer/platform/runtime_enabled_features.json5#L8755-L8765) | 实验性的 [`ToolManager.registerTool` 只收一个参数](https://github.com/chromium/chromium/blob/e23041b33190e32cdb35fc0329291e56ab213be4/third_party/blink/renderer/core/script_tools/tool_manager.idl#L7-L13)，`signal` 在[工具对象内](https://github.com/chromium/chromium/blob/e23041b33190e32cdb35fc0329291e56ab213be4/third_party/blink/renderer/core/script_tools/tool_manager_tool.idl#L7-L27)，照抄草案第二个参数会漏掉注销信号 | `ToolSource` 和 `Tool.execute` 由独立的 `WebMCPv2` 开关控制，不等于开启旧版试用就有 |

[Chrome 变更记录](https://developer.chrome.com/docs/ai/webmcp/updates)还记载了早期 `navigator.modelContext` 在 150 弃用、152 移除，151 起注册返回 Promise。[Chrome Status](https://chromestatus.com/feature/5117755740913664)列出的 162 是提案目标；[状态数据](https://chromestatus.com/api/v0/features/5117755740913664)还记录了延长来源试用至桌面版 166 的请求，不是恢复 `navigator` 入口。两者都不能当作默认可用的证明。[Mozilla 的立场](https://github.com/mozilla/standards-positions/issues/1412)和 [WebKit 的立场](https://github.com/WebKit/standards-positions/issues/670)也不能证明 Firefox 或 Safari 已支持；Edge、移动端及嵌入环境均需分别验证。

**项目的接法。** [注册代码](../../../src/ui/agent/webmcp.ts#registerTools)先找 `window.toolManager`，没有再用 `document.modelContext`，只注册到其中一个，都没有时游戏照常。工具返回纯文本，不写 `outputSchema`。不加载第三方兼容脚本。[表单指南](https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/webmcp/agentic-forms.md#form-suitability-when-to-avoid)不建议对画布或多步交互使用声明式接口，项目只用命令式接口。

## 注销、取消和结果

- **取消和注销不同。** [Chrome 153 起](https://developer.chrome.com/docs/ai/webmcp/imperative-api)注销不打断在途执行；执行函数要自己[监听单次调用的取消信号](https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/webmcp/agentic-javascript-tools.md#L269-L276)。调用取消后[浏览器会忽略迟到的结果](https://github.com/chromium/chromium/blob/160.0.8185.0/third_party/blink/renderer/core/script_tools/model_context.cc#L771-L792)。
- **逐个注册时**客户端可能先看到一部分工具。160 起可把注册的 Promise 交给 [`mc.waitForToolsUntil?.(promise)`](https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/webmcp/agentic-javascript-tools.md#L40-L48)，它约 10 秒就可能停止等待。
- **同名重注册后旧引用**：[157.0.8083.0 按名称派发](https://github.com/chromium/chromium/blob/157.0.8083.0/third_party/blink/renderer/core/script_tools/model_context.cc#L1144-L1147)，旧引用可能找到新工具；[160.0.8185.0 按注册 ID 派发](https://github.com/chromium/chromium/blob/160.0.8185.0/third_party/blink/renderer/core/script_tools/model_context.cc#L1380-L1384)，旧引用失效。
- **权限范围**：Chrome 文档版的 `tools` 权限策略默认 `self`，同源脚本及有权限的扩展也能调用；`readOnlyHint` 和客户端的确认框不是游戏的授权。按 [Chrome 安全建议](https://developer.chrome.com/docs/ai/webmcp/secure-tools)，单次输出尽量短；含游戏或第三方文字的结果标 `untrustedContentHint: true`。

## 客户端怎样发现和调用？

[Chrome 指南](https://developer.chrome.com/docs/ai/webmcp)列出从 149 开始的来源试用和本地 `chrome://flags/#enable-webmcp-testing` 开关，开启后要重启。它要求先访问网页才能发现工具。WebMCP 不是远程 Model Context Protocol（MCP，模型上下文协议）服务器；只会连接标准 MCP 服务的桌面客户端不能凭游戏网址直接调用。若必须支持它，需要另有人维护能访问目标标签页的客户端或桥接程序，负责授权、选页、转发和断线，不能只改静态页面。

### 不用模型，直接验证浏览器接口

按[开发指南](../../../DEV.md#开发)启动开发服务器（`PD_LAN=off` 时不向局域网开放），用独立的 Chrome 配置开启上述测试开关，打开测试局。工具清单和调用办法见[让 AI 玩游戏或验证游戏](../../operations/webmcp.md)。

[Chrome DevTools 的 WebMCP 面板](https://developer.chrome.com/docs/devtools/application/webmcp)在 Application → WebMCP。下面是在游戏页开发者控制台里调用工具的写法，用 Chrome 159 试过：

```js
const mc = document.modelContext;
const tool = (await mc.getTools()).find((t) => t.name === 'look');
await mc.executeTool(tool, {});
```

**输入用对象，输出先解析。** [Google 的调用示例](https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/webmcp/agentic-javascript-tools.md#L404-L408)与 Chromium [157](https://github.com/chromium/chromium/blob/157.0.8083.0/third_party/blink/renderer/core/script_tools/model_context.idl#L70-L76)、[160](https://github.com/chromium/chromium/blob/160.0.8185.0/third_party/blink/renderer/core/script_tools/model_context.idl#L47-L55) 的接口声明相符。执行结果会[序列化成 JSON 字符串](https://github.com/chromium/chromium/blob/160.0.8185.0/third_party/blink/renderer/core/script_tools/model_context.cc#L250-L282)返回。

`source` 与早期 `window` 字段的兼容判断见[示例扩展实现](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/content.ts#L155-L161)。

**常规 MCP 客户端。** [Chrome DevTools MCP 1.17.0](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/926947a31681253ff8630990582988e2a820ab73/docs/tool-reference.md#webmcp) 有列出和执行网页 WebMCP 工具的工具类别，需要[单独开启](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/926947a31681253ff8630990582988e2a820ab73/docs/configuration.md#L57-L60)。它还有别的浏览器控制权限，不宜向普通玩家分发。本项目没有接过它。

### 示例扩展的行为

[GoogleChromeLabs 示例扩展](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/README.md)不是正式支持的 Google 产品，[申请所有网址权限](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/manifest.json)。本项目没有用它试过，下面是读它源码得到的。

**停止侧栏不等于取消网页调用。** 这个版本的[内容脚本](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/content.ts#L94-L98)每次按名称和窗口重新查找工具，调用时没有传 `signal`。玩家要立即停下，应按游戏页的暂停按钮。即使服务端隐藏了正文，[内容脚本仍会向控制台写入参数](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/content.ts#L48-L51)。

扩展默认经本地 Node 服务连接模型，提示和结果可能外发，服务还能[记录正文](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/server/server.ts#L64-L68)；可另选满足条件的设备端 Prompt API。示例会[截断超过 8,000 个 JavaScript 字符串代码单元的结果](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/sidepanel/services/toolResults.ts#L18-L28)，一次请求[在 10 轮后询问、100 轮停止](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/sidepanel/services/toolRoundLimits.ts#L19)，一轮可含多次调用。必须测截断和并发，不能把这当成连续代玩的保证。

### 发布到静态站点

[项目用 GitHub Pages 发布](../../operations/releasing.md)。网页注册只需浏览器端代码，不要求架设游戏后端，也不要把模型密钥打进网页。若确有公开试用需求，先核实[试用登记](https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241)仍有效且接口匹配；按[来源试用说明](https://developer.chrome.com/docs/web-platform/origin-trials)可把令牌放在游戏入口 HTML 的 `head` 中，用 `meta http-equiv="origin-trial"`，不依赖自定义响应头。来源是 `https://jerrychan7.github.io`，项目路径不是隔离边界。公开实验宜另用独立来源，令牌到期也必须能正常手玩。
