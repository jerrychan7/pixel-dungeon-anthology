# WebMCP 恢复入口 · v0.2.0

**最终状态 · 2026-12-27 北京时间 07:08:16：已结束，不续跑。** `webmcp-game` 的 `dcf3ba4aac9562159f52917f16555e623634037d` 已完成本轮 4 笔本地提交。HEAD、清单、测试、生产构建、离页检查、生产产物上的原生 CDP 验收完全对应。0 在途执行者/审核员、0 运行作业、0 残留临时服务，工作区清洁。未合并、推送或发布。以本节及末尾条目为准，前面各阶段的「待」与旧版故障仅作留痕。

| 终版证据（均在 webmcp.ignore/，同名 `.version` 有提交和起止时间，`.exit` 都为 0） | 实测结果 |
|---|---|
| `v02-verified-tests.log:2521–2524` | 06:56:09–07:06:55 `pnpm test`：483 文件通过、2 跳过；9601 测试通过、33 跳过、1 todo、0 失败，641.94 秒。4 种视口扫描各 30 项通过。 |
| `v02-verified-build.log:1051–1058` | 07:00:30–07:07:06 `pnpm run build`（含类型检查）退出 0，Vite 报 5m19s；有实验性 TypeScript 和大块体积提示。 |
| `v02-verified-smoke.log:1–7` | 07:07:21–07:07:25 独立无头 Chrome 159.0.8154.113、现有 `dist` 生产产物。试用标识、授权变化 0→1→0→9→0，原生 CDP 的 health 零写、inspect 两写，物品窗口停止及刷新均通过，浏览器与回环服务器均已关闭。记录既有 Windows 入口占位提示，其他页面异常未见。 |
| `v02-verified-leave.log:1–7` | 07:07:25–07:07:56 `pnpm run check:leave`：Chrome 后退再开 8 回合仍为 8，实际命中后退缓存，旧页未覆盖另一页的 22 回合。未安装 WebKit，未作宣称。 |

本轮已完成全部计划内代码、专项、独立审核、修订、版本门禁与交付。保留的验证边界：第三方扩展、外部模型、真实用户数据及母语审校未用或未测；真实焦点变化与失活已测，但隐藏标签事件由集成用例模拟。页面原生寻路见到二层，却没能核实跨层自动恢复；规则触发换层后的权限恢复和旧版本拒绝有真实游戏过场、替换注册接口的集成用例。24 配置临时局只 10 组完成整条链，其他按 `webmcp-layout.ignore/result.md` 保留，不能称全部端到端通过。若以后用户另行要求补实测，从这些边界继续，切勿重发任何旧状态未知的操作。浏览器 WebMCP 为实验性接口，依实际版本变化；Modern Web Guidance 未解锁来源试用资料。Windows 既有入口占位和 Intel 显卡差异未修改。

本记录在 `C:\Users\mao-sta\Documents\git\pda-webmcp\webmcp.ignore\`，属于独立工作树 `webmcp-game`，勿移到主仓。相对路径除注明外从本树根算。主管 web-build，父级 lead；当前 tree-d786b6d5fe7665da，task-31，scope/auth/near/bag/prompt/client/review/verify/handoff。旧 tree-c39cee5b06dbc9e2/task-13 交付首版。每位代理均为 gpt-6.3-astra，开发 xhigh，独立静态审核 high 或 xhigh。所有审核员均分开阅读指定文件，未改仓库；本页由派发人集中持久记录结论。

## 中止及恢复边界

- **按用户最后更正，北京时间 2026-12-27 07:10 停止新派，07:18 前全部执行者和审核员结束保存，主管 07:23 前收尾，07:30 无条件全部停止，不设自动续跑。先前截止节点全部作废。** 04:57 已传达给所有在途下属。到时只保留成果与恢复入口；之后须用户另行要求才继续。
- 不合并、不推送、不发布、不绕钩子。任何提交只在本树按单元中文多行。禁止对真实用户档、密钥、外部服务或浏览器扩展做实验。`pd.ignore` 是只供查证的主仓目录链接，切勿删除/重建索引。开工先读 `AGENTS.md`、`docs/conventions/workflow.md` 和 `docs/operations/porting-a-unit.md:131–141`。仅用户本人逐次审改文档时例外，其余均由独立代理按角度审核、修订，涉及接口/顺序/数据后找新审核员复审。
- 用户三档授权决定优先于旧文。普通地牢设置关闭（默认）/仅观察/允许操作，开启操作时一次明确告知死亡、改档等风险；不由游戏逐项确认、设置总步数或五分钟期限。授权仅本局，按停止、降档立即生效。窗口和选择沿用游戏回调。切层、手动输入、失焦弃旧句柄和版本，恢复后重新观察，不再授权。测试专用 `/original/?webmcp=trial` 使用内存记录，刷新丢弃；隔离不是普通局使用前提。客户端管预算，遇不明结果不重试。

## 当前恢复点

基线 `e50de942f0cb04f77553c3f59dc47d1b12a9ff2e`。06:54:25 已有四笔正常本地提交：`d940159a` 客户端、`2fe9fe50` 绘制、`c8a4c0c2` 三档地牢操作与内存测试入口、`dcf3ba4aac9562159f52917f16555e623634037d` 技术调研与使用说明；工作树清洁。先看本文末尾最新检查点和 `webmcp.ignore/progress.md`。所有下述 `R` 开头编号对应下面的命令，不是审核状态。读报告按对应文件和范围，而非仅按日志最后一行。`webmcp.ignore/full-final.log` 与 `build-final.log` 属于旧首版，不能充当当前全量结果。

```powershell
Set-Location C:\Users\mao-sta\Documents\git\pda-webmcp
Get-Date -Format o; git status -sb; git log -6 --oneline; git diff --check
$env:PD_TEST_MAX_WORKERS=6; $env:PD_LAN='off'
# R1 画面
pnpm run test:node src/render/scenes/visible-cells.test.ts src/render/scenes/GameScene.test.ts
# R2 地牢、控件、窗口、协议及集成；浏览器自动化中只替换工具注册和存档重载
pnpm test src/ui/webmcp src/ui/testing/screens.ui.test.tsx src/ui/text-style.test.ts --coverage '--coverage.include=src/ui/webmcp/*.{ts,tsx}' --coverage.reportsDirectory=webmcp.ignore/extended-coverage
# R3 启动隔离
pnpm test src/ui/trial.test.ts src/ui/trial.browser.test.tsx src/platform/trial-saves.test.ts
# R4 本地客户端；R5 词条与来源
pnpm run test:node scripts/webmcp
node webmcp-i18n.ignore/check.mjs; pnpm run i18n
# R6 静态、构建、离页和全量（按顺序给单独日志，用退出码判定；只在截止前时间充足时跑）
pnpm run typecheck; pnpm run lint; pnpm run refs; pnpm run fmt:check; git diff --check
pnpm run build; pnpm run check:leave; pnpm test
# R7 真实 Chrome：仅本机回环服务器，使用后关掉并重新核实监听。可在独立 shell 启动后分别验证。
pnpm dev --host 127.0.0.1 --port 5378 --strictPort
# 在另一进程，真实独立客户端注入测试驱动仅替代玩家授权点击，CLI 本身不代点击。
$env:TEMP=(Resolve-Path webmcp.ignore); $env:TMP=$env:TEMP
node webmcp.ignore/stage2.mjs --lang=zh-CN
node webmcp.ignore/stage2.mjs --bag
node webmcp.ignore/stage2.mjs --inspect --lang=de
node webmcp.ignore/stage2.mjs --normal --default
# R8 只读复审恢复命令；按下表文件范围和实际 diff 复核，勿将无关改动纳入提交。
git diff e50de942 -- src/render/scenes src/ui src/platform scripts/webmcp docs; git ls-files --others --exclude-standard
```

## 早前首版代理（均已结束，无待恢复进程）

基线 551a75b6，提交 c3acce4b（画图）、b84669f2（协议）、817c84b4（界面）、e50de942（说明），最终完整测试 9295 通过、33 跳过、1 todo。证据为 `webmcp.ignore/progress.md` 前 16 行和 `coverage5.log`、`client-built.log`、`native-built-3.log`、`renderer-final.log`、`full-final.log`。旧五分钟和单次确认已被新决定覆盖。

| 代理与任务 | 范围、输出和证据 | 未尽与恢复 |
|---|---|---|
| web-build/lang 14 | 26 语种首版 286 条及来源，`webmcp-lang.ignore/progress.md` | 当前词条改走 R5，未母语审校 |
| web-build/audit-protocol 20 | 首审动作、协议、观察，查到画图丢失、按键丢失和跨秒突发 | 已修，见 c3acce4b/b84669f2；R1/R2 |
| web-build/audit-game 21 | 首审地牢和输入，查到独立菜单、丢失捕获、焦点及英文告知 | 已修，见 817c84b4；R2 |
| web-build/review-frames 25 | 复核绘制与限频，建议延时定时器和画图检查页断言 | 已补，`renderer-final.log`、`coverage5.log`；R1/R2 |
| web-build/review-input 26 | 复核地牢，查到 Esc 跨帧及 Enter 重复 | 已改，旧浏览器测试与 817c84b4；R2 |
| web-build/review-keys 27 | 键盘与扫描复审，无遗留 | `coverage5.log`；R2 |

## 本轮代理登记、成果及独立审核

以下均以 e50de942 为起点，任务 ID 指共享表 task-编号。源码与测试均由本树保留，具体提交见本页末尾。审核取证为静态读源码并核对覆盖率，测试由实现人和主管另跑。

| 代理 / 任务 | 写范围或只读范围，交付及证据 | 未尽与恢复 |
|---|---|---|
| web-build 31 | 三档设置、交互、版本、权限、动作、汇总与集成；`src/ui/webmcp/`、`game-view.ts`、`DungeonPage.tsx`、`WindowHost` 等、界面说明及必要摘要。`webmcp.ignore/extended-coverage2.log` 78 通过，`stage2.walk.log`、`stage2.bag-double.log`、`stage2.inspect-de-ready.log` | 集成修改后 R1–R8，按最新进度 |
| sight 32、63 | `src/render/scenes/{GameScene,DungeonView,visible-cells,visible-cells.test}.ts`，按实际绘图记录，修光芒、透明、火把、资源丢失和大精灵。91 通过，专项 22；`webmcp-sight.ignore/result.md`、`before.log` | 待 78 复审，R1 |
| trial 33、50 | `src/ui/{App,BottomNotices,main,styles,trial,app-settings}`、`src/platform/trial-saves.ts` 及测试。15 通过，`webmcp-trial.ignore/review-coverage.log` | 59 复审后待修刷新地址，R3/R6 |
| windows 34、51、58 | `src/ui/webmcp/windows.ts` 与 `windows.ui.test.tsx`。15 通过，四项 100%，DPR1 英德真实首件复测见 `stage2.inspect-*-ready.log` | 主管补遮挡与精度后再 R2 |
| client 35、56、64 | `scripts/webmcp/`，CDP 本地 CLI、限步目标、严格复读校验和中止。206 通过，`webmcp-client.ignore/coverage/index.html` | 73 复审通过，R4/R7 |
| translations 36、42、77 | `src/ui/webmcp/i18n/`。旧版细分键已移除，三档为 26×13=338 项，`webmcp-i18n.ignore/check.mjs` | 补可见选格告知，R5 |
| trial-data-review 43 | 首页错误纳入测试模式，离线缓存说明过强 | 50 已修，R3 |
| trial-ux-review 44 | 缓存恢复、非空排行榜样例 | 50 已修，R3 |
| review-trial-final 59 | 要求文档注明 trial，语言包失败时刷新应回测试地址 | 待修，R3/R6 |
| audit-window-actions 45 | 回调与顺序；同名控件人为换位 | 旧令牌已拒绝，首次读取前脚本重排不等同防篡改，R2 |
| audit-window-data 46 | 子元素遮挡、裁剪可能泄露；随机序列对照 | 51 修订，R2 |
| review-windows-final 62 | 复核内层遮挡，建议分数边界和透明文字子节点处理 | 主管补修，`clip-debug.log` 记录 DPR3 舍入，R2 |
| client-trust-review 48 | Worker 外联、调试环境日志、localhost 解析 | 56 已修，R4 |
| client-flow-review 49 | 生命周期、矛盾观察、首物品误报及迟到取消 | 56 已修，R4 |
| review-cli-final 61 | 丢失 screen 时继续写、清理计时器迟到 | 64 已修，R4 |
| review-loop-end 73 | 再核查严格白名单与单调时限，无未决结论 | 206 通过，R4 |
| near-visibility 53 | 黑雾内光芒、跨格透明、稳定火把、大精灵 | 63 已修，待 78，R1 |
| near-lifecycle 54 | 资源丢失、低强度照明、随机数不干扰 | 63 已修，待 78，R1 |
| modes-locale-review 60 | 26 语种三档与风险无必改，建议澄清德西文 | 已落实，R5 |
| auth-guard-review 69 | 复核焦点、未完成旧局注册与新局冲突 | 已加真实 hasFocus 和等待注册，待复审，R2 |
| settlement-review 70 | 点格无证据、无可选格时等待、指令和 partial 标志 | 已修待复审，R2 |
| screen-safety-review 71 | 横幅消失、选择提示和血条、停止与物品证据、选格告知 | 主管修订，77 补词，R2/R5 |
| controls-review 72 | 保留操作栏身份、防止按键插入、窗口留位、停止立即生效 | 主管修订，R2 |
| research-update 74 | 只改 `docs/research/technical/webmcp.md`，按三档修订调研 | 148 引用全过，保留外链；待主管文档整合派审，R6/R8 |
| near-recheck 78 | 只读复审 `visible-cells.ts`、GameScene.ts 与测试，跨界透明区域误抹、墙壁火把和光芒边缘 | R1/R8，交 129 |
| screen-recheck 81 | 复审核实遮罩未排除，窗口栏几何与立即停止其余无阻断 | R2/R8，已补 mask 回归，待 218 |
| action-recheck 82 | 复核超时阻挡分支与失焦后空格连发，均已补 | R2/R8，待 218 |
| trial 83 | `src/ui/{trial,main,language-session}` 和试用测试，刷新恢复试用来源；`webmcp-trial.ignore/stale-before.log` 修前、`stale-coverage.log` 18/18、node/ui 日志 | R3/R6；Vitest 退出警告，手工确认无残留，待 217 |
| locale-recheck 84 | 只读复审 `src/ui/webmcp/i18n/` 选格范围 26 语种，无误 | R5/R8 |
| research-review 112 | 调研资料、协议、部署与示例，区分旧句柄、health 接收范围、等待注册期间停止 | R6/R8，已修三项 |
| guide-review 113 | 用户说明与权限、百科菜单测试，需明确关设置返回地牢及独立验收注销 | R6/R8，已修手册，百科条件句 210 处理 |
| sight 129 | 只改 `visible-cells.ts` 与测试，06:32 续传 429 后核实仍为 task-63 版，未落地修改。交回主管，见 31-W03 | R1；上一轮历史证据 `webmcp-sight.ignore/result.md` |
| floor-proof 144 | `webmcp-route.ignore/result.md`；4 组独立局，仅可见资料，第二局确认 30 次、楼梯未知但实际切到 2 层，未重发，暂未验证楼层恢复 | R7，仅保留原报告，05:24 进程已全部关闭 |
| focus-proof 145 | `webmcp-focus.ignore/result.md` 与 `checks.jsonl:14–26`；实测真实焦点失效和恢复通过，无 visibilitychange | R7，恢复命令在报告，过期不自动重启 |
| layout-proof 146 | `webmcp-layout.ignore/result.md`；隔离 Chrome 24 组，10 组走完、11 投掷成功；7 组剧情等待，4 组读取异常、3 组选格 stale 安全停止 | R7，截图及日志在该目录，关闭临时浏览器；未通过不冒充通过 |
| receipt-tests 147 | `src/ui/webmcp/receipts.test.ts` 和 `webmcp-receipts.ignore/result.md`；点格、物品和问题证据测试 21/21 | R2，已独立审核 31-W02 |
| translations 210 | 仅 `src/ui/webmcp/i18n/` 及检查脚本，新增支持条件与百科风险提示；364 词条及来源、66 字体术语通过 | R5，已独立审核 31-W01 |
| reload-end 217 | 只读复核 `src/ui/{trial,language-session,main}` 临时局来源，未发现泄漏。建议浏览器拒绝恢复地址时防止悬停 | R3/R8，极端浏览器策略优先不打开普通档 |
| lifecycle-end 218 | 只读复核超时和空格通过，指出祖先遮罩遗漏；主管已补祖先遍历和首次按键独立断言 | R2/R8 |
| menu-end（31-W01） | 只读复核 26 种支持条件、菜单与渲染断言，无未决 | R5/R6/R8 |
| final-tests（31-W02） | 第一次 PI_AI_ERROR 原人继续。只读复核 21 项受理、祖先遮罩逻辑无误；建议明确失焦算放开、补选格提示被清空，两处测试已补 | R2/R8，见 `v02-focused-final.log` |
| 主管接手（31-W03 / 129） | sight 于 06:32 HTTP 429，任务未落地；本地 `d940159a` 工作树接手 `visible-cells.ts`、`visible-cells.test.ts`、`visible-pixels.ts` 修有效裁切像素、壁灯和掠入光线 | R1，`v02-pixels-control.log` 四处失败，修改后 53/53，已进一步复验 147/147 |
| pixel-end（31-W04） | 只读复核有效像素、透明裁切、光芒、壁灯与测试，无必须改，建议补 King 的黑色普通混合光与不改变底色的光芒。已加普通/加法对照，像素函数所有分支均已执行 | R1/R8，`v02-pixels-extra.log` 56/56；06:42 已结束 |

## 检查点和风险

- 04:52 树内所有先前进程均已结束或主动关闭，5378 无监听；正在执行 R2 第四轮（`extended-coverage4.log`）。旧 Intel UHD 770 同帧纹理复用差异、Windows `__ENTRY_FAILURE_TEXT__` 提示未替换均非此任务范围，父级明确提示只记录。Modern Web Guidance 已按项目技能用 `npx.cmd --offline` 查询，本人未解锁试用指南。客户端协议按用户点名实现；真实 Chrome 159.0.8154.113，无扩展和模型实测，不将测试浏览器内的仿真注册当原生证据。
- 159 实测临时启动、普通 URL 兼容、拒绝旧引用、连续等待、相邻点格、背包详情投掷、重新选目标、降档停止、重载。跨层已有真实规则通知触发过场、重建、旧工具拒绝的浏览器测试；自然探路首次被遮挡，第二次被开发服热更新打断，第三次 160 个可见决策到预算仍未到达楼梯，不能算自然跨层的原生验证。证据在 `stage2.floor1.log` 至 `stage2.floor3.log`。
- 04:54 R2 第四轮 9 文件 83 项通过（`extended-coverage4.log:32–67`），包含新授权握持、弹窗链、失焦及真实游戏过场。DPR3 由浮点变换导致 0.166668 超过 1/6 CSS 像素，限文字增加 0.001 误差，不放宽按钮图标检查。77 选格范围告知 338/338 通过，待复审。绘制修订由 63 交付。
- 04:57 任务 78/81/82 只读复核中，83 语言过期刷新修订中。84 已确认 26×13 告知一致，无未决问题，R5。操作手册与技术调研、设置菜单说明、条件性 Wiki 入口与界面回归已落地，准备独立审核 112/113。未提交。
- 04:59 81 指出选择提示遮罩、82 指出迟到超时/按键，拟复核后在主管范围内补修；78 指出透明边误抹邻格，交 129。条件性百科与菜单验证见 `wiki-focused.log`，12/12。`extended-lint6.log` 编译到 83 未完测试，待该单元停笔后重跑；无待处理旧服务器。
- 05:00 本轮并发上限按最新指令含主管 36 人。优先并行独立验收，不重复全量。112/113 正式审核中，129 专项修订中。144–147 在上表预登记。本轮上述所有命令均只用本机和临时配置，不改用户浏览器。
- 05:09 112/113 完成，确认设置授权后要退出设置，停止游戏权限不是取消等待注册的命令，health 实收邻格报生命、重新注册须独立验收，旧句柄因浏览器派发版本而异。已同步文档和 CLI 提示，拟加百科可用条件。144–147 各按登记执行中；145 遇 PI_AI_ERROR，按 SOP 首次继续，需先检验已有脚本和子进程再恢复。05:01:43 开启仅回环 5378 服务（validation.config.mts 30 分钟关闭）；05:03:51 起 `v02-full.log` 第一轮全量受同机负载影响出现非工具 SEO 和试用隔离启动超时，保留原始证据，待专项和最终错峰复测。最终全量前通知 lead 和 espd-v2。
- 05:13 144/145/146 先后经历 PI_AI_ERROR，已按项目规则各继续一次；首次未发现残留进程。已与 espd-v2 约定 05:30–05:55 预留给其重型检查，最终全量约 05:55 错峰，提前通知父级与另一线。CLI 7 文件已暂存待正常钩子，其他改动均保留未暂存。`extended-refs2.log` 12908 条 0 问题，类型检查通过。`v02-full.log` 首轮未结束，`extended-lint7.log` 正在 i18n 阶段。
- 05:19 `extended-lint7.log` 0 问题、`extended-format7.log` 通过。task-145 已完成原生真实焦点验证，可信 blur/focus 下 9→0→9、旧句柄 NotFoundError；第二次明确关闭上下文已正常退出。task-147 也经历 PI_AI_ERROR 后在原任务继续。217/218 复审中。31-W01 仅审核新增多语条件与菜单。共享表已满，父级要求后续按 task-31 局部编号预先登记。05:30–05:55 仍给 espd-v2，最终全量优先复盖首次失败项，保持既有阈值。
- **06:32 最新恢复点**：05:25–06:31 主管 PI_AI_ERROR，历史作业号无法从重启后的环境再取；已核实 `d940159a` 客户端正常本地提交，钩子日志停在 refs，代码在 Git。首轮 `v02-full.log:2888–3107` 用时 1257.18s，8 文件失败、19 测试失败、9410 通过、176 跳过、1 todo（含大量重型测试超时，不能断言是唯一原因）。独立验收端口 5378/5379 无监听，旧测试和原生验收无残留。接父级指示错峰在 06:32 启动 `v02-full-final.log`，仍使用原脚本和阈值。当前 31-W02 预登记。严守 07:10/07:18/07:23/07:30 时间边界。
- 06:32:24 完整回归对应 `d940159a` 叠加 97 个文件，清单 `v02-full-final.manifest` SHA256 `23B677B30410D41ADB9A61A0488792EDA70F6DCBD883B9E053FCC168C8710E31`。06:39:19 完成，原八份失败文件全部通过。`v02-full-final.log:2366–2384` 9593 通过、1 失败、33 跳过、1 todo，耗时 412.47 s。新加百科断言把 Heading 当成 Entry，实际 settings 锚点在 h2；已改取对应的 section 正文并与 receipt 测试复验 30/30，`v02-menu-receipts.log`。该全量不能替代画面修订后的完整测试。
- **06:40 修订版**：相对 e50de942 共 105 文件，含已提交客户端，`v02-fixed.manifest` SHA256 `2CD3ED4318F54961680E5F0A38EC9DC545965BAD4DE390BCF35E4F18609692BA`。`v02-type-after2.log` 类型通过，`v02-lint-after2.log` 局部全过；`v02-focused-final.log:32–63` 11 文件 147 项通过，画面两文件、工具和百科模板合计 96.06/92.42/98.92/99.14。画面单元已暂存，仅含 `src/render/scenes` 改动和百科中 mark.crosshair 一处摘要。待 31-W04、正常提交、整仓回归、构建及离页检查。06:40 已错峰交 ESPD 新主管，等待其释放后再开重型检查。
- 06:42 复审和 129 完成。补黑色普通/加法和退化变换后，实际场景加原测试共 56 通过，画面两文件共 97.32/93.72/100/100，像素模块四项都是 100%。ESPD 06:41:33 放空，06:42:37 启动 `v02-release-check.log`，对应 `v02-release-check.manifest` SHA256 `99509544E23E182ED4A9B15EAD959F88EEA4424C51818E6D7C689381CEF483F1`。06:43 原钩子发现唯一一个 nullable boolean 诊断（见 `v02-commit-render.log`），仅将 `!node?.checkVisibility(...)` 按严格布尔规则显式改写为 `node?.checkVisibility(...) !== true`，不变更真实布尔返回或空节点的处理。逐文件对照仅此一处有差别，最终 `v02-final-tree.manifest` SHA256 `B18FBDCFD3D3D12BC83A0F7F5A9C92B3430B87301B1C2561767A3EE270680B89`；待额外复验该文件、原钩子 `v02-commit-render2.log`、完整回归、打包和离页检查。仅限 07:10 前启动测试。已备 `v02-smoke.mjs`，需在本树 `pnpm run build` 成功后调用，其自行启动和关闭临时回环服务器，不访问普通档。
- **06:51 状态**：`v02-commit-render2.log:11` 原钩子只报 WebMcp.availability 被百科而非游戏界面使用，已在设置入口加同一可见说明 title 和对应测试，不改校验器。06:46:42 终版清单 `v02-integrated.manifest` 共105文件，SHA256 `CCB42071B1A9A8D7992C3E64FAB955A9141E72B94C2AAA58049BCD9EEF1F040D`，与 `v02-release-check.manifest` 只差 `dungeon.ts` 空值布尔等价写法、`WebMcp.tsx` 设置按钮说明 title、`wiki-menus.ui.test.tsx` 对应断言。终版 `v02-ui-latest.log:18–41` **12 文件 113 项全部通过**。`2fe9fe50` 正常钩子日志 `v02-commit-render3.log:19597–19603`，12909 引用零错警、i18n/格式全过，`c8a4c0c2` 正常提交成功，第二次 PI_AI_ERROR 使其日志 `v02-commit-ui.log` 仅有部分输出。
- 06:51:34 再恢复，0 在途代理，job_list 空，重启前发起的两条 Windows 进程仍在：完整测试 06:42:37 PID 42272、生产构建 06:50:44 PID 38212，见 `v02-release-check.log`、`v02-build.log`。构建取 06:46:42 清单源码，启动时 git HEAD 为 2fe9fe50，不能拿页面的 dev- 提交号代替源码清单。**勿重复启动**。待核终态、提交余下 4 份文档；仅在构建完成且 07:10 前运行 `pnpm run check:leave` 和 `node webmcp.ignore/v02-smoke.mjs`。
- **06:55:13 验证**：分支 `webmcp-game`、HEAD `dcf3ba4aac9562159f52917f16555e623634037d`，`git diff --check e50de942..HEAD` 通过，工作区无未提交或未跟踪文件；105 文件、+7106/−895。`v02-committed.manifest` 与 `v02-integrated.manifest` 的 SHA256 都是 `CCB42071B1A9A8D7992C3E64FAB955A9141E72B94C2AAA58049BCD9EEF1F040D`。`v02-commit-docs.log` 末尾完整正常钩子检查全部最新版，4505 文件、1843 个逻辑导入、12909 引用、364 工具词条及来源在内的 i18n、仓库格式均通过。独立审稿及开发代理全部结束。无未收取任务或残留命令。
- 上次 PI_AI_ERROR 导致 `v02-release-check.log` 只留 2293 行，06:52:20 旧完整测试树已退出，无终态不算通过；原构建 38212 独立跟踪至 06:54:54 退出 1（`v02-orig-build-exit.log`），捕获只到 `transforming...`，不能判断根因。已核实 42272/38212 子树均结束、`pnpm run test:queue` 空。接父级要求约 06:56:50 命令脚本 `webmcp.ignore/v02-run.cmd tests` 直接重定向完整测试，每个步骤只允许一次，产物 `v02-verified-<步骤>.log/.exit/.version`。若再次异常，先核对已有命令、Git、日志和退出码，绝不重启仍在执行的命令。原定 07:10 停新派和新测试，07:18 前关所有作业，主管 07:23 结束。
- 06:56:09 在 ESPD 主管确认释放后立即启动 `webmcp.ignore/v02-run.cmd tests`（包装 `pwsh-c3ce8998e10b40b0`，cmd PID 59000，Vitest 58120）；`v02-verified-tests.version` 已核实为 `dcf3ba4aac9562159f52917f16555e623634037d`。本轮是干净提交的整仓，和上述失去终态日志的运行不同；勿重复。没有在途子代理。若后续异常先核验 `v02-verified-*.version/.log/.exit` 和对应单独进程，不要把缺失 exit 文件的运行当成通过。
- 07:00:30 实际 0 在途子代理、2 条作业。四尺寸各 30 测试、菜单、临时局已经通过，完整测试未到终态；在原构建退出 1、无进程、清洁提交检查通过后，启动 `webmcp.ignore/v02-run.cmd build`（`pwsh-e4b5ed2b1b174afa`）直写日志和结束码。待构建完成后，只有在 07:10 前可新开 `webmcp.ignore/v02-run.cmd leave` 和 `webmcp.ignore/v02-run.cmd smoke`。均是人工发起，未配置续跑。
- 07:05:38 终版 0 子代理、2 条作业，均为 dcf3ba4a。`v02-verified-tests.log` 已包括上轮失败的 Wiki 新断言、四个视口组、试用、画面、收据和 Wiki built 测试通过，尚等 SEO 最终汇总。构建 `v02-verified-build.version`、`v02-verified-build.log`，cmd 35120，vite 39944。已抓到 922 模块完成和 rendering chunks，尚待终态；不将未生成游戏页的旧 dist 当作有效产物。07:10 后不再新启动任何测试，07:18 前全关。
- **最终 07:08:16**：`tests`、`build`、`smoke`、`leave` 的 `.version` 均为清洁提交 `dcf3ba4aac9562159f52917f16555e623634037d`；对应 `.exit` 四项均为 0；最后收取的 2 条作业 `pwsh-a6f985b476644438` 和 `pwsh-93033a6090194d7b` 均已退出。`git diff --check e50de942..HEAD` 通过，`git status --short --branch` 仅 `## webmcp-game`。复核本树 Node/Chrome、cmd 脚本和验收 PID、端口 5378/5379 均无残留。无需恢复作业；所有任务已停止。最终结论见本页顶部。
