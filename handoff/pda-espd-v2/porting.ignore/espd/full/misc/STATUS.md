# misc 调研记录

tree-d786b6d5fe7665da / task-79 / task-149。基线 c2e4500d，ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b。2026-12-27 北京 05:00:39，espd-v2/misc 领取 targets.txt 6 文件；准备取证、写 work.md，未验收。恢复：在 pda-espd-v2/pd.ignore/espd 运行 `../../node_modules/.bin/codegraph.cmd node AutoPotion`，同理其余主类。07:10 停派，07:18 停工。
05:01–05:12 取证完毕，写者同上。主类 source.log、调用 callers.log、依赖各类同名 .log，超长的 Hero、Level、Dungeon 后半见 -extra.log；同名 spawnPet 用两个方法体核对全部十二种输入。05:12 起稿，尚未自检。复查命令（在 pd.ignore/espd）：`../../node_modules/.bin/codegraph.cmd node -f app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java --offset 1261 --limit 1000`。
05:12–05:17 起稿与核查完成。precheck.log 中跨构造器行段的三项引用缺漏已拆段修正。round-01/misc.md SHA256 ea337895048cb1d5c0b65ea9f2b00ed5ae2ec0931a27a0d60081c847460536a0；round-01/check.log：142 引用零错警，6 文件 show/coverage 各一致，共 74/74，未引用、未指到均零。恢复自检：在 pda-espd-v2 运行 `node porting.ignore/espd/tools/check.mjs porting.ignore/espd/full/misc/round-01/misc.md porting.ignore/espd/full/misc/targets.txt`。05:17 新建初审任务受阻 Team task limit 256 reached，已向主管请求指示。拟派 espd-v2/misc/misc-r01，范围为快照全文及 targets.txt 源码调用；未派、未审，等待名额处理。
2026-12-27T05:19:53.0703291+08:00 根据 START.md 最新补充，task-149-r01 由 espd-v2/misc/misc-r01 独立只读初审 round-01/misc.md SHA256 ea337895048cb1d5c0b65ea9f2b00ed5ae2ec0931a27a0d60081c847460536a0，范围为全文、targets.txt 上游调用及设计。
2026-12-27T06:50:15.9412063+08:00 交接 espd-relief。已确认 task-149 仍为写者持有，05:20 实派原审 misc-r01 成功，06:50 已向原审请求取回结论和续核关键余项。未收到结论，不算通过，不另派。07:10 停新派和检查，07:16 前审返，07:18 全停。
06:50:16 原审中期退修原文 round-01/interim.md；原审续核袋窗、搜书页、米成品、推移等余项，未审结。
