# buff-status

2026-12-27 北京时间 04:55:04 开始。tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 / task-105。作者 espd-v2/buff-status。基线 c2e4500d，ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b。范围 targets.txt 14 文件。尚未通过；查证及写稿中。从 pda-espd-v2 恢复：`$d='porting.ignore/espd/full/buff-status'; node porting.ignore/espd/tools/check.mjs $d/work.md $d/targets.txt`。源码从 pd.ignore/espd 执行 `../../node_modules/.bin/codegraph.cmd node Poison` 等。

收到时间更正：07:10 停派，07:18 下属全停保存，07:23 主管结束，07:30 截止。04:55:42–05:02:57 查证完成，仍待正文和自检；本目录 *.log 为 CodeGraph 主类与父类，*.impact 为逐类直接影响，*.cg、*.ctx、*.extra、*.verify 为调用现场，*.tail 补 Hero、Level、Dungeon 截断，*.calls 与 *.field 对照链式和字段遗漏。复核命令（pd.ignore/espd）：`../../node_modules/.bin/codegraph.cmd impact Poison --file buffs/Poison.java --depth 1; ../../node_modules/.bin/codegraph.cmd callers dispel --file buffs/Invisibility.java --limit 400`。05:02:57 开始正文，draft.in 经 expand.mjs 展开为 work.md。

05:11:16 恢复写作，05:15:48 预检见 precheck.log，05:16:32–05:16:34 首稿快照 round-01/buff-status.md SHA256 40c8a1728864374dd1c5b42af692d8a4d7d373e471df9cdfc407c8b1690c06b5。round-01/check.log：单稿 227 引用无错误警告，14 个路径 show 与 coverage 相符，合计 100 成员，未引用/未指到均零。复现：`$d='porting.ignore/espd/full/buff-status'; node porting.ignore/espd/tools/check.mjs $d/round-01/buff-status.md $d/targets.txt`。05:17:32 拟派 espd-v2/buff-status/status-r01 只读审上述快照全文、targets.txt 对应 14 类及调用，创建共享任务报 Team task limit 256 reached，已报告主管，未派未通过。等主管处理后恢复派审。

05:18:08 按 START.md 第 8 行及主管批准复用 task-105，初审 task-105-r01，审者 espd-v2/buff-status/status-r01，输入 round-01/buff-status.md SHA256 40c8a1728864374dd1c5b42af692d8a4d7d373e471df9cdfc407c8b1690c06b5，范围全文、targets.txt 14 类及调用，待审结。

06:52:56 依 handoff-0632/RECOVER-WRITER.md 交接至 espd-relief；task-105 revision 2 in_progress。原审 status-r01 已实派（subagent started），06:53 向原审发信取回已有结论与关键余项，送达成功。无新全文审核。07:10 停新检查、派审，07:16 审返，07:18 全停。仍隔离，续做以 round-01/check.log 和上面的快照命令为准。
