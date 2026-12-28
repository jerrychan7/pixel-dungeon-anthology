# Web Model Context Protocol（WebMCP，网页模型上下文协议）临时局换层实测

2026-12-27 北京时间；基线 e50de942f0cb04f77553c3f59dc47d1b12a9ff2e，Node.js 26.15.1，Playwright 1.66.1，Chrome 159.0.8154.113。

**部分验证。** 四局中一局仅靠公开相邻格找到楼梯，屏幕层数由 1 变为 2。没有证实跨层之后的自动恢复、旧引用或旧版本拒绝。其余三局都在出现不确定结果或版本不符时停止。四个浏览器均已关闭，05:23:13 检查专用 Chrome 标记进程数为 0，无本任务后台作业，脚本语法通过。未修改游戏、启动服务或执行 Git 写操作。

## 范围和步骤

每局用 Playwright 启动全新无头 Chrome（`--enable-features=WebMCP`、390×844、en-US），仅打开 `http://127.0.0.1:5378/original/?webmcp=trial`，限制请求和网页套接字到该回环服务，禁用服务工作线程，核实临时局标识和可见层数。选权限后只用同源顶层原生 `document.modelContext`，每步先观察，再在当前可见邻格中选一个点按。用本局此前见过的邻格估算距离，优先近门和能看到更多未知位置的方向；相对位置是客户端估计，不是读取游戏坐标。未记录地图、存档、提示、完整工具输入输出或截图。

## 四局记录

首次独立临时局（trial-1.log）在授权阶段未确认成功即停止，未提交邻格输入，93 秒关闭，05:14:17 检查专用进程数为 0。后续使用游戏菜单进入设置，预留更多关闭时间。

第二局（trial-2.log）仅按邻格外观探索，前 30 次操作均收到 settled、核对请求号和新版本并回读成功。第 31 次点已见楼梯，未取得确认（unknown），没有重发。屏幕可见层数从 1 变为 2；此次脚本依次执行 `await depth(2); await ready()`，日志 `unexpected tools` 是通过可见层数检查后才可能到达的工具数量检查。未确认稳定恢复，未执行失效探针。194 秒关闭，05:18:19 核对专用进程数为 0。

具体而言，第二局日志中的 `unknown` 也可能是没有收到结果或调用异常，不能断言页面直接回了此状态。`ready()` 在一次原生查询数到 9 个工具后，再次查询筛选同源顶层工具时数量不为 9。未记录具体数量，也未确定原因。第二局的换层检查原句如下；后两局的脚本改为额外等转场消失、再次验证可见层数，但均未走到该分支。

```js
log('visible stairs at tap',steps,'receipt',res?.status??'unknown');stage='depth change';await depth(2);await ready();
```

第三局（trial-3.log）前三次点格确认并回读，第 4 次返回 stale，立即停止，66 秒关闭。第四局（trial-4.log）第一次点格即返回 stale，立即停止，112 秒关闭。这两次都是正常行走请求，并非故意提交上层旧版本的验证，不能替代跨层检查。

## 未尽和恢复命令

本轮四局已用完，不续跑。最终脚本 route.mjs 有时间限制及防覆盖保护。仓库根目录下可只读复核：

```powershell
Get-Date -Format o
node --check webmcp-route.ignore/route.mjs
@(Get-CimInstance Win32_Process -Filter "Name = 'chrome.exe' and CommandLine like '%--webmcp-route-isolated%'").Count
```

若未来另获独立局授权、重新确认可信专用服务和时限，在新验收目录副本中按新授权设定截止时间和未用的日志路径后，单局命令形式为 `node webmcp-route.ignore/route.mjs 1`（应改用副本所在路径）。原有目录不覆盖、不重启；不得继续上一局的输入。待验证：明确看见二层、注销后重新出现九个同源工具，无须再授权即可取得新观察；旧 observe 引用不可用；新请求号配上层旧版本被拒绝。若再次遇到未确认结果，不重发。
