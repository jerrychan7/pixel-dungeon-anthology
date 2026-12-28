# assets 调研

2026-12-27 04:55:05 +08:00 开始。tree-d786b6d5fe7665da / run2 inventory drafts baseline handoff / task-79 → task-104，espd-v2/assets 写作及修订。基线 c2e4500d，ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b。上级已通过开工检查。范围 targets.txt；待调研、自检、初审。恢复：在 pda-espd-v2/pd.ignore/espd 执行 `../../node_modules/.bin/codegraph.cmd node Assets`。

05:07:10 调研完成，开始撰稿。新时限北京 07:10 停派、07:18 停工保存、07:23 主管结束。输入、人员、任务沿用上文。show.txt：1 类 187 常量。`../../node_modules/.bin/codegraph.cmd callers Assets --limit 2000 -j` 见 callers.json（740 条，无截断；文本 callers.txt），按 313 个文件串行用 node -f 仅抽取 Assets 引用行，见 uses.txt；长文件 Hero 和 Level 通过 `node -f <路径> --offset 851 --limit 3000` 补页见 more.txt。comparison.txt 核对引用行无缺漏，启动 44 个不同音效；注释另核上下文。直接继承 implements 查询零。例：恢复时从 pd.ignore/espd 执行 `../../node_modules/.bin/codegraph.cmd node -f app/src/main/java/com/watabou/noosa/audio/Sample.java --limit 200`。未送审。

05:07:10–05:16:02 原写者 task-104 同一输入，05:12:47 核对恢复。preflight.txt 预检、round-01/check.txt 自检通过，124 引用，1 文件 188/188，双零。2026-12-27T05:16:46.6512955+08:00 拟派 espd-v2/assets/assets-r01（high，task-249）独立只读初审 round-01/assets.md 全文和全部目标调用，SHA256 f29bf130ee10682c7abb1b07b51f3798d88fe81fc4d087a982dcf44c69b68693，待审。恢复在 pda-espd-v2 执行：`node porting.ignore/espd/tools/check.mjs porting.ignore/espd/full/assets/round-01/assets.md porting.ignore/espd/full/assets/targets.txt`。
`n05:17:08–06:34:03 原审 assets-r01 task-249 同版本，06:33:17 替补主管 espd-relief 通知恢复；初审部分意见已保存 round-01/review-partial.md，未通过。注意清单为 187 常量加 1 类，原审所称 188 常量待核。必改：HAND2 文件缺失与禁止整表强制加载；金币水面涟漪独立于声音；建议补直接使用字体和 pixelFont 空值。原审后台查询中断，按令不新派、不重跑，保留原稿；恢复查看 `read round-01/review-partial.md`，未获许可前不重跑检查。

06:36:20–2026-12-27T06:37:26.4577866+08:00 task-104 原输入原写者，按替补主管许可只修两项，独立 work-fixes.md，哈希、证据和可执行恢复步骤在 RESUME.md。task-249 原审结语 round-01/review.md；初审不完整，暂停，未自检未复审未登记。
