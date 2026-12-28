# 简单发芽调研试点工作记录

2026-12-27 北京时间 02:56 开始，总时限 120 分钟，04:56 硬截止。04:40 前停发新工作，最迟 04:48 停止执行者、核收未返回任务，至少留 8 分钟收尾。只做地图、回合、饥饿和宠物经验，不做移植、开发工具、推送或合并。每单元最多两轮修订。负责人 espd-lead，任务 tree-c39cee5b06dbc9e2 / pilot、audit、preserve。

02:56:34：工作树 C:/Users/mao-sta/Documents/git/pda-espd，分支 espd-pilot，干净，基线 551a75b623e95cfd6c283a498e65a9cd14f15042。已读 AGENTS、工作流程与试点方案。未派任务、未提交。下步：验证依赖与钩子、上游与锁定、清单和索引、预算与调度准入。未通过前不开始写作。所有证据留在本目录，重启时按方案先复查输入和版本，再核实未结算调用与已落盘内容。

## 准入

02:59:42，累计 3 分 42 秒。离线 pnpm install --offline --frozen-lockfile 成功，prepare 正常建立 .husky/_，已查 pre-commit 要求 lint 和 fmt:check；pnpm 仅提示第三方 skills 待审批，不需要也未批准。Node 26.15.1、pnpm 12.11.2、Git 2.54.0.windows.1、CodeGraph 1.6.7（遥测已禁用）。上游八个仓库逐项比对 upstream.lock.json 无偏差、无已跟踪改动，见 upstream.log；为避免数据库辅助文件写回源，原样复制到本树。robocopy 初次忽略链接，/SL 遇到 1314，已在本树独立副本用 git restore 按钉住版本只补 remixed-dungeon 的八个链接，确认干净。ESPD 提交 a370e2d785e630e8eeab4d96a7c5199d70431b6b。全部后续上游访问只用本树副本。

按方案执行 generate、status、strict、coverage --json，四项退出 0（generate.log、status.log、strict-start.log、coverage-start.json/.err）。清单及排除等 SHA-256 摘要见 input-hashes.log，排除项为空。status 提醒未采信两处：LanguageButton.tsx:2 和 TitleScene.tsx:7 均为现有页面对 ESPD 按钮的参考，未声明移植，符合预期；互查缺失 0。严格检查 81 文档、4140 源文件、12865 引用，零警告错误。完整 Java 数组 1004 文件 12850 成员，test、androidTest、BuildConfig.java 均无条目，基线引用 0，missing 空，unavailable 为 null。四份 show --variant espd --json 与清单逐项相等、标识互异。CodeGraph 项目 pd.ignore/espd 正确且最新（cg-status.log）；cg-add-query.json 区别同名，cg-add-split.log 分开两个 add 定义和调用者，callers 限 5 万和 10 万的原生输出哈希完全相同，14 个调用方，前者 12 后者 2。node 预览会省略个别行，须配合 callers 大上限和逐处看源码；不能按 callers 合并标题判断重载。现有 selectFragment 按调研规则实测单取 @242、@250，裸 add 同取两项，见 selection.log。

## 分工、预算与停止条件

已确认 Workflow、openai-codex/gpt-6.3-astra 和强度可用；全局上限 12，查时 3 在跑，本线直接同时至多 8（2 写、6 审），各人不得下派。以下每个编号是单独 Workflow agent 调用，审核间互不提供结论。写者及复审人按阶段锁定，一旦 Workflow 无法续派，先确认停笔再登记新接手者。统一以本树 pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ 起算；下列每份 JSON 中的每条完整 id 归表中唯一文档，未列其他主责；后续据文档补小节与证据。

|单元与文件|清单及数量|docs/research/espd/ 下文档|写作|事实、调用方两步、设计|相关依赖|
|---|---|---|---|---|---|
|地图 levels/Level.java|Level.json 123，另含 4 个匿名类、4 个匿名方法|map.md|W-M|F-M、C1-M/C2-M、D-M|Dungeon、关卡子类、PathFinder、视野与绘制、存档|
|回合 actors/Actor.java|Actor.json 41|turns.md|W-T|F-T、C1-T/C2-T、D-T|GameScene、Char、Buff、Dungeon、动画完成|
|饥饿 actors/buffs/Hunger.java|Hunger.json 16|hunger.md|W-H|F-H、C1-H/C2-H、D-H|Hero、食物、其他状态、时间和伤害|
|宠物经验 actors/mobs/pets/PET.java|PET.json 39|pet-experience.md|W-P|F-P、C1-P/C2-P、D-P|Mob、Hero、Dungeon、宠物子类、转层与存档|

跨单元两步各派独立新审核人：X1-MT/X2-MT 换层后继续、X1-TH/X2-TH 饥饿临界点、X1-PT/X2-PT 死亡经验、X1-PM/X2-PM 带宠物换层读档。所有裁决、核对与收尾由 espd-lead 负责。预计写 4、初审 16、修订最多 8、按影响复审最多 32、场景 8，另预备 4 次失败重试；按实际阶段再核预算，不保证全部派出。03:00–03:18 第一组写；03:18–03:38 第一组审与第二组写，03:38–03:54 第二组审与第一组修订，03:54–04:20 修订与复审，04:20–04:40 跨单元、剩余复审，04:40–04:56 总验与收尾；可提前推进，不足即停。有两份待审未启时不再派写者。所有未结算、截断、缺失、版本过期、两轮仍有必改、涉及未决接口者及其依赖不交付；保留已写文件、审核记录和恢复条件。

02:59:42 核时并预留约 18 分钟：准备短 Workflow W-M/W-T，task-16/17，分别独占地图、回合，无其他已派、无提交；03:18 前必须停笔交回。

03:00:30：发出 W-M、W-T；至 03:18 预留 17.5 分钟。

03:01:19：workflow-1e1b8fd9bc41424b 失败，agent 参数不支持 reasoning_effort，参数校验在首名调用前抛错；无写者启动，无文件落地，拟核实支持的强度声明方式。
03:01:39：已与 lead 确认保留 Workflow，显式 provider/model 和文字指定推理强度，执行环境不能单独强制，不改工具或配置。前次校验失败实耗 49 秒，0 人启动，无可续派代理。重发 W-M、W-T，预留至 03:18（约 16 分钟）。
03:05:11：workflow-f2e407185b044150 在途；espd-lead/agent-1 W-M 于03:02:09 启动，espd-lead/agent-2 W-T 于03:02:08 启动；尚未收回，不得重派。8 个本地检出的 local-final.log 与 upstream.log 哈希相同。负责人查过的源码与查询局限见 lead-evidence.md，逐文件保留 CodeGraph 证据，补齐分段输出与同名查询。
03:07:45：已复制在写快照 in-progress-0307，勿用于验收；核对结果索引 results.md，工具摘要 tools-hashes.log。下步核收 W-M、W-T，按最终 SHA 冻结待审版本再派三种审核。
03:13:07：首批两写者仍在途，in-progress-031307 留稿。W-M 反馈中检 110/123、183 引用无误，W-T 中检 112 引用无误。

## 用户暂停（未获明确授权不得恢复）

2026-12-27 03:16:18 +08:00：收到暂停要求，立即停派、停查、停审、停改、停提交；通知 W-M/W-T 停笔，取消 workflow-f2e407185b044150。两名写者的成果均未验收，不按完成处理；后两名写者、全部独立审核、修订、总验、提交均未启动。没有移植、合并、推送或发布。
03:16:58：最终暂停结算，距授权起点 00:20:58。取消请求到达时 workflow-f2e407185b044150 已结束，已收 2/2 暂停结果；两个写者均已停笔且无进一步工作。仅计至 03:16:18 收到暂停的保守上界：W-M 自 03:02:09 最多 14 分 09 秒，W-T 自 03:02:08 最多 14 分 10 秒，不累加到墙钟时间。本线无在途作业、无未核账的 Workflow、无提交。只有两份未跟踪草稿，已原样复制至 paused-031658/，内容摘要见其中 hashes.log。保留依赖、钩子、独立上游、原清单、查询与历史版本。
W-M / task-16：地图已写全篇初稿。作者反馈 03:11:06 中检为 183 条引用无误、110/123；此后补写 13 项与拆分，未验。原执行者报告 pwsh-e8218a4688214cff 已结束尚未取结果；若获授权，先核对原结果可用性及末段 GameScene、Bundle、Random 等引用，再做格式与局检、覆盖和调用复核。
W-T / task-17：回合已有初稿，作者反馈暂停前范围覆盖 41/41、排除 0，曾有 15 处行段不符，末次修正后未复检。若获授权，先核实末改，再补逐类归属、目录与拆分、越界交付、接口、语言差异和待决；未格式化，未送审。
task-15/16/17 保留未完成，18/19 未派。results.md 所有审核、验证待办；未启动任何盲审、设计审、事实审、跨单元对照、修订和整体验收。未经明确授权不恢复。重新授权时先确认原截止和新预算，复核工作树、版本、依赖及输入和草稿摘要，按原方案从补完待审稿开始，不直接进入审核或提交。
