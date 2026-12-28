**独立初审：退修，未通过。**  
`tree-d786b6d5fe7665da / drafts,baseline,handoff / task-79 / task-136-r01`。已核 [round-01 待审稿](<C:/Users/mao-sta/Documents/git/pda-espd-v2/porting.ignore/espd/full/room-special/round-01/room-special.md>) 全文，SHA256 `4c536aca49a2238cebcde910671d2e2d081118c47f40d138fffd081c4859aa79`。按指定 ESPD 检出用 CodeGraph 核对 18 类全部成员、直接调用、父类分派和相关跨层路径。以下行号对应本稿和该检出的 Java 源码。

**必改：**

1. **L58、76：同格种植会令新层生成失败。** `FoliageRoom:26–34` 双植可同点；`Level:1030–1044` 先调用旧株 `wither`，`Plant:63–66` 首句是 `Dungeon.level.uproot(pos)`。`Dungeon:584–585,682` 及要塞入口 `358–371` 已清空全局层，故第二株未种即抛空引用，后续蜜罐和区域播种均未执行。不能统一替换为传入层。
2. **L50、76、82：图书室的死循环有外层超时处理。** `InterlevelScene:173–181,257–270,273–330` 在独立线程生成，捕获异常；等待阶段对文件和读写异常提示，其他异常包装抛出，未完成且无错而 `(int)waitingTime == 10` 时抛超时。保留房间规则同步且不截断，界面仍须能独立计时、报告失败，不能让生成循环阻塞界面。
3. **L11、25：遗漏第 65 层的薄地板例外。** `Dungeon:656–672,714–716`、`MineLevel:25,48–60` 表明第 65 层仍轮选，且 `bossLevel(66)` 为假，能抽薄地板并预约 66；`Level:336–344` 在构图后把全图深渊改空地，预约未回滚。`InterlevelScene:350–351`、`Dungeon:489–505`、`MinesBossLevel:41` 表明正常进入的 66 层不走轮选。
4. **L25、27：补实际下落参数与最终落点。** `Hero:1360–1372` 确认跳坑传目标格，`Level:1059–1063` 压格传所压格，不能拿英雄原位置代替。`RegularLevel:238–261,372–379` 找不到坑房时普通重生可在 30 次后返回 −1；`Dungeon:743–767` 改用出口。`GameScene:298–300`、`Chasm:144–161` 仍按下落施加残废和伤害。
5. **L17、31、37、41：补特殊层改门和真实构图分类。** `ChasmLevel:56–68`、`LastShopLevel:40–53` 均在父构图成功后把暗门全部改明。`RegularBuilder:62–75` 按连接上限分类；小恶魔店进入多连接列表，不走单门店分支。`BranchesBuilder:14–34` 也有商店尝试；`LineBuilder:28–32,50–51` 不检查放置失败，`LoopBuilder:106–113` 重试耗尽才返回空。
6. **L13、74、76：落实类登记与失败语义。** 按 [逻辑约定:9–16](<C:/Users/mao-sta/Documents/git/pda-espd-v2/docs/architecture/logic-core.md#L9-L16>)、[79–84](<C:/Users/mao-sta/Documents/git/pda-espd-v2/docs/architecture/logic-core.md#L79-L84>)、[666–715](<C:/Users/mao-sta/Documents/git/pda-espd-v2/docs/architecture/logic-core.md#L666-L715>)，父类不能直接或间接运行时导入子类，不只是“模块求值时不读取”。用包登记调用父类 `register` 传有序类表，个别具体类通过 `classOf` 取得，登记全部可恢复房间，漏登记错误不得被原版捕获吞掉。`SpecialRoom:124–128,105–114` 不按十三类过滤有效类；例如恢复 `EmptyRoom` 后可先实例化、轮换，再在强转时失败。
7. **L19、21、40、52：区分空奖品失败时机。** `Generator:385–408` 可返回空；普通投放在 `Level:995–1027` 可能已登记、发通知，才在 `Heap:204–206` 访问 `item.stackable` 抛错。`VaultRoom:41–46` 双箱比较具体类、`ShopRoom:230–250` 稀有货设等级或鉴定则更早失败。不能统一跳过或重抽。

**建议补充：** L5 写清 `RegularLevel:52–60` 只在构图重试循环外洗一次初始列表；L29、33 写清 `RegularPainter:276–303` 候选点仅限数量、实际另抽全图；L48 活雕像构造还会反复抽取非负等级近战武器、鉴定和附魔（`Statue:35–46`）；L52 负等级回升调用逐次升级而非直接赋零（`Item:314–332`、`Wand:217–226`），神器抽取后已清权重并登记，双箱重抽不回滚（`Generator:478–501`）。L58 `Foliage:24–53` 在外层逐列循环内反复检查英雄，`Shadows:68–70` 是把剩余值重设为 2 而非累加。

其余主要轮选、存读、默认尺寸、门优先级、房间奖品、商店缓存与沙袋计数、鼠王箱数和交互、食人鱼同格等结论与核对范围一致。未修改任何文件，未执行 Git 写、生成、状态或建索引操作。以上为第一轮原稿审核，未核修订稿。