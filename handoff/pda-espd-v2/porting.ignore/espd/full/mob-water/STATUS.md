# mob-water｜tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 → task-119

2026-12-27 北京时间 04:56:10 起，espd-v2/mob-water 负责调研、写作及修订。基线 c2e4500d，ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b。输入为本目录 targets.txt，8 文件。准备中，未通过。恢复从 pda-espd-v2 根执行：`pushd pd.ignore/espd; ../../node_modules/.bin/codegraph.cmd node Bee; popd`。遵守上级 START.md，06:10 停派，06:18 前停工。

**时间更正：主管转达用户最新截止 07:30，07:10 停派、07:18 前本单元全停并保存、07:23 主管结束。此前节点作废。**

04:56:56–05:02:43 同一作者 task-119，准备、CodeGraph 调用核对完成，开始起草。查证据命令：`pushd pd.ignore/espd; foreach($n in 'AlbinoPiranha','Piranha','Bee','SteelBee','Crab','CrabKing','HermitCrab','Shell','Bestiary','Mob'){../../node_modules/.bin/codegraph.cmd node -f "app/src/main/java/com/github/epd/sprout/actors/mobs/$n.java" --limit 1500}; foreach($n in 'goAway','checkwater','setPotInfo','zapAll','zapAround'){../../node_modules/.bin/codegraph.cmd callers $n --limit 100}; popd`。其他证据见正文行段，长文件用 `node -f 路径 --offset 起点 --limit 行数`。单稿检查与审核待办。
05:02:43–05:18:26 作者 task-119 继续核查并起草，保留 source.md（简写路径草稿）、work.md、preflight.log。首稿 round-01/mob-water.md 已冻结，SHA256 1769e04481ddba96e601695890f0c307d7e8412d5afa7be8791e30b0c759b3b7，校验文件 round-01/sha256.txt、round-01/check.log。209 引用，0 错误警告；8 个完整目标各单一命中，126 成员全部覆盖，show 与 coverage 逐文件相等、无缺漏。恢复：`$d='porting.ignore/espd/full/mob-water'; node porting.ignore/espd/tools/check.mjs $d/round-01/mob-water.md $d/targets.txt`。

05:19:47 拟派 espd-v2/mob-water/water-r01（task-119-r01，按主管批准复用 task-119，本地只读审号）。同一基线和首稿哈希，范围为 round-01/mob-water.md 全文及 targets.txt 所列八个文件与相关调用，独立综合初审。未审结，禁止当通过；收回后存 round-01/review.md，按问题修订、检查和另派差异复审。

06:59:51 核钟接替：tree-d786b6d5fe7665da/drafts/task-79，按 handoff-0632/RECOVER-WRITER.md 仅报 espd-relief。task-119 仍由原作者持有，task-119-r01 实派成功（started subagent espd-v2/mob-water/water-r01）。已向该原审索取既有结果及已核/未核范围，暂未收到审结，继续隔离，不重派全文。07:10 停新检查和派审，07:16 前审返、07:18 全停。索引建议：两种食人鱼的离水与掉落、蜂的持罐追敌和蟹王战的充放电与跳跃。

07:00:09 原审阶段性退修已收，原文在 round-01/interim.md；07:00:49 起原作者 task-119 核查 Char.attack、Hero.spendAndNext、Bestiary.isUnique、SummoningTrap 等，在 work.md 定点草拟修订，尚待完整初审后冻结，不视为已审。恢复：从树根执行 `pushd pd.ignore/espd; ../../node_modules/.bin/codegraph.cmd callers isUnique --limit 200; ../../node_modules/.bin/codegraph.cmd node -f app/src/main/java/com/github/epd/sprout/levels/traps/SummoningTrap.java --limit 150; popd`。
