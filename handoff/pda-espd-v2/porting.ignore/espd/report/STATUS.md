# 115 个新增单元的证据盘点

## 最后交接：以 0708b 为准

2026-12-27 北京时间 07:01:45 接替主管要求续做，07:03:20 中间采样，07:08:02 最后采样，07:09:17 仅按主管要求补记 signed.tsv 第29、30行的 npc-ghost 二稿和 level-boss 三稿签核，未重新采样；07:09:18 收尾停止。tree-d786b6d5fe7665da / drafts,baseline,handoff / task-79→208。请以 decisions-0708b.tsv 的逐项记录、summary-0708b.md 的轮次分组、queue-0708b.md 的互斥状态为准；早期版本均保留。0703 版把 regular 中期停工算入在途，末版已按 STATUS:7 单列暂停。

115 单元：最新稿通过终报与同轮同 SHA 主管签核均 29，未签核通过稿 0；不能据此推定已提交，也不能推定私信是否送达。按落盘已派未正式返回：初审29、差异审2（progress 仅二稿中期必改、armor 实派未见终报）。另有快照但派审或收件待确认39、待原写者修订或自检3、缺快照8、中止未核3、部分交付暂停2（assets、regular）。数字并非在线人数。wand 二稿 54a152ce…4495 虽差异通过，主管因 L94 暂缓；三稿 17f10fce…4e1c 尚无对应审结。不得按二稿结语签三稿。

末版证据摘要为 sources-0708b.json，手工分类基于 findings.tsv 与 updates.tsv（后条优先），落盘实派例外见 dispatch-0708.tsv。无自动任务。再获授权后从项目根使用 `node porting.ignore/espd/report/decisions.mjs delta 0708b` 定位变化；读原审文、核对轮次及 SHA 后再更新，不得覆盖旧版本。sample 新编号冻结输入，publish 同编号据人工意见出表，queue.mjs 同编号另以该期手工 dispatch 表分组；旧 save 示例只适用于首轮。没有运行源码检查、索引、测试、登记或 Git 写入。

## 用法（pda-espd-v2 根，PowerShell）

```powershell
$s='porting.ignore/espd/report/inventory.mjs'
node $s --summary
node $s --stage snapshot
node $s --unit scene-change,hero --json
node $s --task task-209
node $s --gap check --stage snapshot
node $s --help
```

不加参数列全部恢复目录。进入对应目录先核对 STATUS.md 和 targets.txt，再按 JSON 的 files、rounds、evidence（相对文件与行号）复核。只列单元根和 round-数字 目录下的非空普通文件；阶段按快照、work.md、STATUS.md、无记录依次取首个存在项，不表示实时在岗。任务号摘自记录，并未访问共享板；审核人按作者下属全名提取，可能仍在拟派。check 仅说明最高非空轮次的疑似检查日志含快照及目标文件的当前 SHA256、末行 PASS 且目标数相符，未重跑检查。review 按该轮文件名识别，未规范命名、只记在 STATUS.md、另存于目录外等需人工核对；不能据此认定审结、通过或可登记。并发写入时数字会变化，遇缺项或 ioErrors 重查原件。

## 过程

2026-12-27 北京时间 05:04:21 开工；tree-d786b6d5fe7665da / handoff,inventory / task-79 → task-208，主管 espd-v2，执行 espd-v2/reporter。基线 c2e4500d98154b661439ace50e5f54b286b6ef27，上游按派单 a370e2d785e630e8eeab4d96a7c5199d70431b6b，Node v26.15.1。输入 ../full/assignments.tsv、各新增单元目录阶段记录；仅读已有证据，不做审核。未完：编写及验证脚本，结束时间待追加。恢复先核钟和授权，在 pda-espd-v2 根运行 `node porting.ignore/espd/report/inventory.mjs --summary`；脚本不存在时先读 ../RESUME.md、../full/START.md 和本树 AGENTS.md。07:18 前保存停止。

05:12:23 验证结束，node --check、全量、缺项、任务号和组合过滤、JSON 均已跑通。115 单元都有状态、目标及非主管任务号，104 仅见状态阶段、4 在工作稿阶段、7 有快照且 7 有匹配检查记录，6 有审核人全名，最高轮疑似审核文件 0，读取错误 0。task-209 定位 scene-change。脚本任务完成，后续由主管按需重跑和人工核定，未写其他目录。

## 接替主管要求的审结登记

2026-12-27 06:41:22 北京核钟，tree-d786b6d5fe7665da / drafts,baseline,handoff / task-79→208，espd-relief 接管，原 reporter 重领。版本同上；仅从 handoff-0640/units.tsv 取单元名单，按 full 下各 STATUS、审核和阶段原文人工分栏，未重跑检查或独立审核。初版 06:45:19；并发到达的 hero、hero-types、scene-game 阶段意见下版补入。只用最新一版判断当次收集结果。未核范围列以原审主动声明为准，未列举不等于已穷尽；“完整退修”指原审明确交齐初审退修意见，不代表所有依赖均有验证，更不代表批准。未签核不登记。07:10 停新活，07:16 前收尾，07:18 绝对停。

### 人工更新步骤

从 pda-espd-v2 根执行下列命令，时间编号改用上次和本次的北京时分。仅获授权后操作；不自动调度。与上次比较时，delta 列状态、审核文字或稿件变化；changes、notes、tails、limits 用于定位，仍须查原文。只在 findings.tsv 更新人工结论，不能根据名字自动推断。“2退修；3通过”表示二稿与三稿分别结案，后者须有明确完整差异复审结语并核对其对应版本。save 仅将当下文件与手工意见合并，拒绝覆盖旧版，不会自动发现同名文件内结论变动；并发时保存后仍须对照新增记录。sources-时分.json 保存相对路径和摘要，decisions-时分.tsv 为逐单元清单，summary-时分.md 按初审与复审组合归类。

```powershell
$s='porting.ignore/espd/report/decisions.mjs'
node $s delta 0645
node $s changes 0645
node $s notes assets,pet-others
node $s tails assets,pet-others
node $s limits
# 人工核对证据、更新 findings.tsv 后再保存
node $s save 0650
```

06:50:13 取样，以 decisions-0650b.tsv、summary-0650b.md、queue-0650b.md 为准（原编号后补 b 更正 scores 二稿终报，三稿待审）。28 初审完整退修、23 部分、64 暂缺。落盘在途初审25、差异审3，不等于在线。06:54 后续九份通过原文已直报主管，findings.tsv 为下一版的人工登记工作表，非冻结结果。待主管请求最后读盘，不自动续做。

恢复用 `node $s delta 0650b`、`node $s verdicts`、`node $s other`，对照原文。差异通过须在工作表第六栏写核对过的 SHA256。新样本落盘后 `node $s prior <编号>` 对照实派，仿 dispatch-0650b.tsv 另存 dispatch-新编号.tsv，再以 `node porting.ignore/espd/report/queue.mjs <新编号>` 保存互斥分组。明确暂停须单列；未确认派出不可按在线推断。
