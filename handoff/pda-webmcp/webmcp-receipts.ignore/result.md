# 地牢点格和选择的受理测试

tree-d786b6d5fe7665da / near, bag, prompt, verify, handoff；task-147。2026-12-27 北京时间 05:22:58 复核，工作树 `pda-webmcp`，基线和验证时 HEAD 均为 `e50de942f0cb04f77553c3f59dc47d1b12a9ff2e`。Node.js v26.15.1、pnpm 12.11.2、Vitest 5.1.2。未联网，未安装，未使用浏览器和用户数据，无后台命令。

## 范围

仅新增 `src/ui/webmcp/receipts.test.ts`，没有改生产实现，未暂存、提交。另在本目录保留本说明和 `coverage/dungeon.ts.html`。

- 12 组格号：左右跨行（包括斜向）、上下越界、四角合法落点、两轴非整数。
- 9 个场景用 `Play(37)`、内存存档、实际 `createSession`、窗口回调、`GameInput`、`GameQueries` 与 `dungeon.submit`。同步转发规则事件和提问，不替换受理判断。怪物攻击对照在实际点墙时插入老鼠攻击事件；无效果选格用 `ask` 创建一个只记录答案的问题。
- 检查位移后先忙再就绪、英雄原地攻击、怪物动作不能代替英雄、规则静默忽略、绘制内容失效或窗口拦截、点坑须另答问题、邻怪阻止信标设置时只关窗、信标同层返回仅有位移、选格只收起提示。区分 `field`（同步受理，尚未证明结算）、`question`、`not_accepted` 和 `unknown`。

## 验证

初跑 20/21。新放的怪物首次进入视野会中断动作，按已有英雄测试中的 `lookAround` 做法让英雄先看到怪物，再验证攻击事件。修正测试中的方法绑定和无返回值回调写法。05:21:52 开始复测：Node 单文件 21/21 通过，局部 oxlint 0 警告、0 错误，oxfmt --check 通过。

单文件对整个 `src/ui/webmcp/dungeon.ts` 覆盖：语句 73/187，分支 77/225，函数 15/37，行 68/151。不是全套覆盖率。这个 Node 用例不创建浏览器页面，未执行的整行是 51–147、171–238（屏幕、画布和窗口可见性等）、322、328–329（撤回和重置）。未覆盖部分无效窗口、缺失回调等保护分支；控件、客户端协议和后续绘制结算不在本轮范围。没有改错生产代码做变异测试，也未跑整体类型检查和全量回归。待主管统一审核、集成验证和提交。

## 恢复命令

在 `pda-webmcp` 工作树执行，先核对时间和基线；遵守主管给出的测试时间及并发限制。以下为复查用，不会自动运行。

```powershell
Get-Date -Format o
git rev-parse HEAD
$env:PD_TEST_MAX_WORKERS='6'
$env:PD_TEST_LOCK_TIMEOUT='60'
pnpm test src/ui/webmcp/receipts.test.ts --coverage --coverage.include=src/ui/webmcp/dungeon.ts --coverage.reportsDirectory=webmcp-receipts.ignore/coverage
pnpm exec oxlint src/ui/webmcp/receipts.test.ts
pnpm exec oxfmt --check src/ui/webmcp/receipts.test.ts
```
