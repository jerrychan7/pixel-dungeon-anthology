# 单稿检查（tree-d786b6d5fe7665da，baseline/task-80）

espd-v2/checks，2026-12-27 北京 04:52–04:56。仓库 c2e4500d98154b661439ace50e5f54b286b6ef27，ESPD a370e2d785e630e8eeab4d96a7c5199d70431b6b，Node v26.15.1。沿用负责人已核对的上游、CodeGraph、生成清单和排除项（当前为空）。未改正式稿、索引或 Git。

在仓库根调用，两个参数均相对仓库根。快照的文件名必须就是正式稿文件名。UTF-8 清单每行一个上游根内完整路径，例如 `app/src/main/java/com/github/epd/sprout/actors/Actor.java`，不带 `pd.ignore/espd/`。每次单独启动 Node，不作为库导入。记录标准输出、错误输出和退出码，输出含输入 SHA-256。

```sh
node porting.ignore/espd/tools/check.mjs porting.ignore/espd/pilot/turns/run2-r2/turns.md porting.ignore/espd/tools/turns.txt
node porting.ignore/espd/tools/check.mjs porting.ignore/espd/pilot/turns/run2-r2/turns.md porting.ignore/espd/tools/pair.txt
```

- 第一条退出 0：旧稿 SHA-256 e78a1f8ad0cc4410fbd221db990e5219b119ef19a208b9c323497542ab51e2de，383 条引用无误，Actor 41/41。第二条是反例，退出 1：Actor 41/41，Hunger 3/16，缺 13 个成员，未借用其他稿。
- 临时合并同一旧稿和 `pilot/hunger/round-02/hunger.md`，将饥饿稿首标题降一级，加 `../../architecture/boundaries.md` 与本稿文件名自引用，双目标退出 0：585 条引用无误，Actor 41/41 和 Hunger 16/16。另测错误架构链接，即使 Actor 覆盖完整也退出 1；仅标题时报告未引用文件 1、未指到 41，退出 1。临时样稿已清理。
- 工具只在当前进程映射单份快照为 `docs/research/espd/<文件名>`；其余链接读取真实目标。调用仓库 `runCheck`（缺仓库也失败），覆盖的 `buildIndex` 只收快照；按清单逐项调用 `show --json`，核对索引成员 ID、数量，并由 `researchLinks`、`memberCoverageOf` 计算覆盖。每次只解析一次清单，覆盖共用一次索引和批量源码读取。不建目录或 junction，无并发写入。引用或覆盖失败退出 1，参数/环境异常退出 2。
- 本任务完成；未做百进程压力测试，不替代行为审核、正式全量检查。续做先核对版本，重跑上面正反例；若上游或清单失效请负责人恢复基线。若 `check-refs.ts` 或 `porting/query.ts` 入口变化，先复核 `loadCommands` 的启动语句替换与清单缓存，再重跑。中断无沙盒文件需要清理。
