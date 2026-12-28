**复审暂不通过，建议暂停该单元。** `tree-d786b6d5fe7665da / drafts,baseline,handoff / task-79 / task-179-r02`，北京时间 07:03:24–07:06:39。相邻快照 SHA256 均符合指定版本，仅读取差异、初审问题及必要上下文，未修改文件。

原七项必改已解决，包括生成与强转异常、中毒继承、解隐时序、护甲踩地、羊机关、架构拆分和单精度反例。数值复算确认二级输血对生命 25 的亡灵分别取整为 3 和 4。

[第二稿第30行](<C:/Users/mao-sta/Documents/git/pda-espd-v2/porting.ignore/espd/full/wand-types/round-02/wand-types.md#L30>) 新增两项必改：

1. **新建寒冷不会抽英雄物品。** [Buff:58–95](<C:/Users/mao-sta/Documents/git/pda-espd-v2/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#L58-L95>) 先附着后增加时长，[Actor:242–260](<C:/Users/mao-sta/Documents/git/pda-espd-v2/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L242-L260>) 登记时 `time=now`，故 [Chill:29、62–63](<C:/Users/mao-sta/Documents/git/pda-espd-v2/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Chill.java#L29-L63>) 的速度系数为 1，浮点抽样不可能严格大于 1。仍消耗抽样，但不会因此碎英雄的药或冻肉。盗贼持药分支和真正的冻结另论。
2. **火杖不会让元素怪回血。** [Elemental:69–100](<C:/Users/mao-sta/Documents/git/pda-espd-v2/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Elemental.java#L69-L100>) 虽有燃烧回血分支，却也免疫该状态。[火杖:57、83](<C:/Users/mao-sta/Documents/git/pda-espd-v2/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfFirebolt.java#L57-L83>) 经 [Buff:23–32](<C:/Users/mao-sta/Documents/git/pda-espd-v2/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#L23-L32>) 在调用 `target.add` 前即被拒绝。应限定为直接进入 `add` 的行为，或删去回血句。

其余改动未发现新增必改。未运行游戏或覆盖检查。