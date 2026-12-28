# Hero 调研

2026-12-27 北京时间 04:54:37 开始，tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 / task-93，写者 espd-v2/hero。基线 c2e4500d，ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b；范围 targets.txt。未通过，待写作、检查、审核。恢复先核钟和授权，仓库根执行 `pnpm run porting show app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java --variant espd`。

04:55–04:59 写者查证，show.txt 共 113 成员；hero.cg、Hero-detail.cg 两段合读，calls.cg、attack.cg、damage.cg 及各依赖的 .cg 为 CodeGraph 证据。04:59–05:05 写到搜索，草稿 draft.txt，05:05:24 已检查磁盘继续。截止更新为 07:10 停派，07:18 全停保存；复审 07:16 前交回。未完成。草稿写完在本目录 `node expand.mjs` 生成 work.md（仅首次）。

05:05–05:13:50 写者 task-93 完成初稿及自检。self-01.log、round-01/check.log、SHA256.txt：249 引用零错零警，1 文件 113/113，双零。2026-12-27T05:14:18.6240366+08:00 拟派 espd-v2/hero/hero-r01（task-223，high）只读审 round-01/hero.md 全文及 Hero.java 全成员，SHA256 ba8bd26d3d57cb8c15f1f273f444dcd2652126b1e2f7717516d2cf3bc5e42184，待结论。恢复仓库根执行 `node porting.ignore/espd/tools/check.mjs porting.ignore/espd/full/hero/round-01/hero.md porting.ignore/espd/full/hero/targets.txt`。

06:44:19 接 espd-relief 恢复，06:45–06:47 取回 task-223 原审退修，见 round-01/interim.txt、review.txt、review-extra.txt（10 项必改和建议）。写者 espd-v2/hero 本人 06:46–06:49 定点修订，继承同一基线及 ESPD 提交。证据 *-r2.cg、revise02.mjs、self-02.log。round-02/hero.md 自检 round-02/check.log，322 引用无错警，1 文件 113/113 双零；完整相邻差异 round-02/full.diff，git diff --no-index 返回 1（有变化）。
2026-12-27T06:49:11.6683794+08:00 本地代板 task-93-r02，拟派 espd-v2/hero/hero-r02（high）只读审 round-01/hero.md ba8bd26d3d57cb8c15f1f273f444dcd2652126b1e2f7717516d2cf3bc5e42184 → round-02/hero.md 4388df1035935163102dd6c5c58a53b2e2f2b99b2d9c4af670f505225f982195，相邻差异及对应问题，未审结。恢复仓库根 `node porting.ignore/espd/tools/check.mjs porting.ignore/espd/full/hero/round-02/hero.md porting.ignore/espd/full/hero/targets.txt`。

07:03:08 task-93-r02 退修一项，见 round-02/review.txt。写者本人仅修镐子同帧再通知及编号，证据 MovieClip-r3.cg、Game-r3.cg。07:03:43 round-03/check.log 327 引用零错警，1 文件 113/113 双零；git diff --no-index 完整差异 round-03/full.diff 返回 1。2026-12-27T07:03:55.1030522+08:00 本地代板 task-93-r03，拟派 espd-v2/hero/hero-r03 high 只读审 round-02/hero.md 4388df1035935163102dd6c5c58a53b2e2f2b99b2d9c4af670f505225f982195 → round-03/hero.md 5823dae7ff854203e2f174415cf1af54e53b5f21d5452616eaaed6f33db45202，仅两处差异，待审。恢复仓库根 `node porting.ignore/espd/tools/check.mjs porting.ignore/espd/full/hero/round-03/hero.md porting.ignore/espd/full/hero/targets.txt`。
