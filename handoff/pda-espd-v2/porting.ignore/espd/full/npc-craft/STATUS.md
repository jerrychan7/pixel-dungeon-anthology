# npc-craft

2026-12-27 北京 04:56:11 开始，tree-d786b6d5fe7665da / task-79 / task-128，写者 espd-v2/npc-craft。基线 c2e4500d，上游 a370e2d785e630e8eeab4d96a7c5199d70431b6b。输入 targets.txt 八文件。尚未审核。恢复：在 pda-espd-v2/pd.ignore/espd 执行 `../../node_modules/.bin/codegraph.cmd node MirrorImage` 起查。

04:57–05:14，写者同上。按更新后 07:10 停派、07:18 停工。CodeGraph 结果保存在 evidence/*.cg 和 *.calls；Hero 和 Level 的结尾见 *-end.cg。八类 callers --limit 200 均未截断；两个 spawnAt 分别 1 个 onThrow，duplicate 来自 proc 和 doRead。05:14 恢复写作，尚未送审。恢复：在本目录写完 text.in 后执行 `node expand.mjs` 生成 work.md（只能首次执行），后续直接修订 work.md。

05:14–05:19:58 初稿、自检通过。task-128，写者和基线同上。precheck.log 为初次检查。round-01/npc-craft.md，SHA256 d4b0925596a2c846d56473e731fb7d925333dfb36b25fa59c3c7bf2948282f76。round-01/check.log 与 sha256.txt：引用210，错误警告0，8文件108成员全覆盖，逐文件一致，缺漏0。恢复命令（仓库根）：`node porting.ignore/espd/tools/check.mjs porting.ignore/espd/full/npc-craft/round-01/npc-craft.md porting.ignore/espd/full/npc-craft/targets.txt`。

05:20 共享板已满，依 START.md 补充复用 task-128-r01；拟派 espd-v2/npc-craft/craft-r01，只读审核上述哈希快照全文与 targets.txt 八个主文件、相关调用、设计和风险。已实派（普通 subagent，openai-codex/gpt-6.3-astra high）。

06:56:42 起按接替主管 espd-relief 的 RECOVER-WRITER.md 恢复；task-128 仍在进行，已向原审 craft-r01 索取结论，未重审、未重测。原审原文未回收前保持隔离，恢复请按上行哈希和审号联系原审。已回收中期原文 round-01/interim.md、interim2.md，初审退修，待原审汇总。07:10 停新查、停派，07:16 前审返，07:18 全停。索引说明：镜像的能力复制与换位、追踪炸弹的选敌和连爆、工匠交易与村民首次交谈的存档行为。
