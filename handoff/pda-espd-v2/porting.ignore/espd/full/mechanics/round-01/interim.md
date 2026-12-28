espd-v2/mechanics/mechanics-r1，task-214，round-01/mechanics.md，SHA256 24EBF049241A9E0DFDBF6159ED1927F5B71C20246048136BF5F10C209BA613A6。原文：

tree-d786b6d5fe7665da / run2,inventory,drafts,baseline,handoff / task-79 / task-103 / task-214 已领取，05:11:27.9456352+08:00 开始，校验快照 SHA256 与上游 HEAD 均相符。将只读核对两主文件全部成员及调用链。

tree-d786b6d5fe7665da / task-79 / task-103 / task-214 初审中已确定必改：L26 戒指等级≥10 的 NEIGHBOURS8DIST2 是 5×5 去中心 24 偏移，包含内圈八格，不是第二圈；PathFinder.setMapSize:44–65。L45 RandomWand.onZap:47–60 固定 switch(2) 只走 default→commonEffect，uncommonEffect:172–173 前格分支不可能执行。L70 白化食人鱼未提前返回时反写 enemy.invisible（非水或飞行 1、否则 0）再 super.act 重算，与 map.md:90 需一致。L78 请明确 waitFor(callback) 留在逻辑层，事件传编号、由 GameInput.finish 交回；非等待回调在逻辑内立即执行。另在核查其他分支，最终汇报会归并。

写者复核：CodeGraph com/watabou/utils/PathFinder.java:44–65、RandomWand.java:47–61、AlbinoPiranha.java:64–85，docs/architecture/logic-core.md:206–224。06:36:45 恢复时任务仍为 in_progress，其他分支待原审回报。