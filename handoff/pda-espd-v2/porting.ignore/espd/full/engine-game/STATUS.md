# engine-game
2026-12-27 北京 05:02:22 开始，tree-d786b6d5fe7665da / task-79 / task-197，写者 espd-v2/engine-game。基线 c2e4500d；ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b；范围 targets.txt。尚待正文、检查、审核。恢复：从 pda-espd-v2/pd.ignore/espd 运行 `../../node_modules/.bin/codegraph.cmd node Game`；按 ../START.md 继续。
## 第一轮
05:02:22–05:17:18 查证及写稿，证据为本目录各符号 .json（CodeGraph callers -l 3000）、direct.txt（按调用文件用 CodeGraph node 核对，另查 implementations）。05:17:18–05:18:48 自检，precheck.log、round-01/check.log。round-01/engine-game.md SHA256 2c3fad08f7ad2cd999420a3b673f04555dc206206767706e9cc1adbe5d84af5c，117 引用零错警，4 文件逐个命中，45+45+10+13=113 成员，缺漏双零。恢复（仓库根）：`node porting.ignore/espd/tools/check.mjs porting.ignore/espd/full/engine-game/round-01/engine-game.md porting.ignore/espd/full/engine-game/targets.txt`。
拟派 espd-v2/engine-game/game-r01 独立初审第一轮完整快照，范围 targets.txt 和相关调用；共享任务 256 上限，已报主管，暂未派审。
05:21 主管确认板满按 START.md 第8行复用 task-197，本地审核 task-197-r01，代理 espd-v2/engine-game/game-r01，范围上述4文件及调用，全文输入 round-01/engine-game.md SHA256 2c3fad08f7ad2cd999420a3b673f04555dc206206767706e9cc1adbe5d84af5c。
05:22:46 前实派原审 espd-v2/engine-game/game-r01，task-197-r01，openai-codex/gpt-6.3-astra high。06:57:27 按 handoff-0632/RECOVER-WRITER.md 定点恢复，已向该原审追结果；暂未收到审结，继续隔离。索引说明：说明每帧如何切换场景、分发按键和多指触摸、更新相机并换算选格坐标。
07:01:52 原审完成退修。原文 round-01/interim.md、interim-2.md、review.md。
## 第二轮
07:02:27–07:04:30 原写者定点修订全屏裁剪、同点捏合和重置、发布当前场景、换层参数及选格接口，补充存档、超时、震屏、连续请求和分发顺序。round-02/check.log 单稿检查通过，135引用零错警，4文件113成员缺漏双零。恢复（仓库根）：`node porting.ignore/espd/tools/check.mjs porting.ignore/espd/full/engine-game/round-02/engine-game.md porting.ignore/espd/full/engine-game/targets.txt`；`git diff --no-index -- porting.ignore/espd/full/engine-game/round-01/engine-game.md porting.ignore/espd/full/engine-game/round-02/engine-game.md`（退出1）。
拟派 espd-v2/engine-game/game-r02，task-197-r02，仅核 round-02/changes.diff 与 round-01/review.md 及必要上下文，输入 round-01/engine-game.md 2c3fad08f7ad2cd999420a3b673f04555dc206206767706e9cc1adbe5d84af5c → round-02/engine-game.md 226bd097cfc6b5ddc92b32e182c68c891a98cb1d38bd2dbc3b890a7b59f73673，07:10停止新检查，07:16前返，07:18全停。尚待审结。
