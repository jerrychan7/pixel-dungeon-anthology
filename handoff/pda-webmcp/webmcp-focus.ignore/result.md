# 同一临时局失焦与切回：通过

tree-d786b6d5fe7665da / auth, verify, handoff / task-145。2026-12-27 北京时间，工作树 `pda-webmcp`，基线 `e50de942`。Node.js v26.15.1、Playwright 1.66.1、无头 Chrome 159.0.8154.113，显式启用 `--enable-features=WebMCP`（Web Model Context Protocol，网页模型上下文协议）。

**结论仅覆盖失焦。** 浏览器原生 `document.hasFocus()` 从真变假再变真，两次窗口事件 `isTrusted` 均为真。`document.visibilityState` 一直为 `visible`，没有收到 `visibilitychange`。未证明页面隐藏、后台挂起或操作系统窗口切换的行为，未手工派发任何事件。

## 步骤和证据

1. 由 [focus.mjs](focus.mjs) 新建临时无头浏览器，阻止服务工作线程及其他来源的请求，仅访问主管提供的 `http://127.0.0.1:5378/original/?webmcp=trial` 和同一隔离上下文内的 `about:blank`。入口和地牢均核对临时标识。用界面进入游戏、关闭故事，从设置选仅观察，再选允许操作并确认。只用原生 `document.modelContext` 发现和调用工具，不读写游戏私有模块、普通存档或日用浏览器。
2. 保存切换前的 `observe` 句柄和版本仅供内存比较。使用 Chrome DevTools Protocol（CDP，Chrome 开发者工具协议）监听顶层 `WebMCP.toolsAdded` 和 `WebMCP.toolsRemoved`。在两页关闭 Playwright 的焦点模拟 `Emulation.setFocusEmulationEnabled({enabled:false})`；游戏页关闭模拟后仍有焦点。新建空白页，依次将空白页和游戏页 `bringToFront()`。切回后未再点击授权或进行游戏输入。
3. 以第二轮[脱敏记录](checks.jsonl#L14-L26)为准（时间戳为 UTC，协调世界时）：

| 阶段 | 焦点与工具 | 结果 |
| --- | --- | --- |
| 切出前（第 15–17 行） | 有焦点，9 个工具 | `observe` 为 `ready` |
| 空白页在前（第 18–20 行） | 游戏页可信 `blur`、无焦点，空白页有焦点；移除 9 个，发现 0 个 | 旧 `observe` 抛 `NotFoundError` |
| 游戏页切回（第 21–22 行） | 可信 `focus`、有焦点；重新注册并发现同名 9 个 | 无需再授权；旧 `observe` 仍抛 `NotFoundError` |
| 重新观察（第 23–24 行） | 新句柄 `ready`，版本已变 | 新 `wait_once` 工具带旧版本返回 `stale`；再观察 `ready` 且保持新版本。未发送有效版本的操作 |

两轮功能结果一致。第一轮检查通过后等待 `browser.close()`，超过原 105 秒预算，脚本退出码 1，05:14:30 已断开（第 11–13 行）。第二轮显式释放协议会话、关闭隔离上下文，再等浏览器关闭，预算 155 秒。05:15:50 检查通过并关闭上下文，05:17:30 浏览器断开，退出码 0（第 24–26 行）。05:17:46 按本脚本名及启动时段、专用参数核查，匹配的脚本和无头浏览器进程均为 0。关闭耗时较长，未判定根因。

## 恢复或复查

同局恢复只需将游戏页切回前台，重新发现工具并执行 `observe`，不要沿用旧句柄、旧版本或重发旧计划。无需清理普通档。没有新增服务、安装、源码修改或 Git 写入。

以下命令仅在上述专用服务已由主管开启、仍在获准的验证时段内时使用。脚本固定检查 05:22:30（北京时间）截止时间；剩余不足 150 秒直接拒绝启动。过期后不得据此自动重启服务或续跑。

```powershell
# 在 pda-webmcp 根目录
Get-Date -Format o
node --check .\webmcp-focus.ignore\focus.mjs
node .\webmcp-focus.ignore\focus.mjs
```
