tree-d786b6d5fe7665da / task-79 / task-101-r01：**只读全文初审已结，结论为退修，不能按原稿验收。** 核实快照 SHA256 `3c49c0d0eb82c074df48cc1378d78bfd735e02ee00ce5ed18041836e87f94921`、ESPD `a370e2d785e630e8eeab4d96a7c5199d70431b6b`。通读待审稿 1–148 行、12 个主类全部成员及共同父类，按 CodeGraph 调用、继承、字段使用和重载分段核对跨模块结果，包含调度、存取、选敌、寻路、攻击、视野、死亡、掉落和显示；12 类索引均无子类。未修改文件、任务板或 Git，未联网、建索引、运行 generate/status 或下派。

**必改：**

1. **L20–28、134：狂乱还改变寻路。** `Dungeon.java:1306–1365` 的 `findPath`、非相邻 `findStep` 会为狂乱者并入 `Level.avoid`，再排除可见占格；相邻 `findStep` 无需检查狂乱，逃跑 `flee` 只看飞行。`Hero.java:1399–1414` 传入可走且已探索或已映射的格子，`Mob.java:310–316,378–391` 有自己的相邻分支，`Piranha.java:102–116`、`AlbinoPiranha.java:135–149` 传水格，`SokobanSentinel.java:103–117` 还会拒绝返回的避让格。
2. **L30、144：恐惧状态与行为、单精度边界。** `Char.java:135–160` 在攻击触发和伤害间先调用防御触发；`Mob.java:482–495` 无旧敌或新攻击者更近时会 `aggro` 改成追猎，恐惧未删也可能不再逃跑。`Actor.java:30–41,242–260`、`Terror.java:44–48` 依实际单精度差值判断，实算 `now=6.3f` 新增十拍后差值为 `9.999999f`，立即伤害也能解除，不能无条件保证“刚施加整十回合不解除”。
3. **L48、50、80–81：补实际施加门槛和后续行为。** `DizzyBomb.java:138–153` 只有预计算伤害大于零才伤害并尝试眩晕，伤后不复查存活，不看实扣。`GoldenJelly.java:34–72`、`PixieParasol.java:33–49,70–83`、`DeathCap.java:33–76` 在首领层吃时先警告返回。`Blindweed.java:30–37` 不仅把追猎改游荡，还对所有怪物调用 `beckon(randomDestination())`；普通 `Mob.java:802–810` 会使逃跑、睡眠等转游荡并重设目标格，`PET.java:266–268` 覆盖为空，但参数已抽取。
4. **L76：蓝莓两条观察路径不同。** `Blueberry.java:52–91,94–136` 的 75% 分支施加前刷新雾，另一分支先额外 `observe()`，两者最后才都 `affect(10)` 并观察。不要把后者的前一次观察省掉。
5. **L99–100、137：普通十字架的失败结果必须追到底。** `Hero.java:1694–1706` 先经 `Char.java:302–308,472–477` 移除并解除状态，再取出普通十字架、创建复活窗；`WndResurrect.java:26–35` 构造时即登记实例及死因。`CountDown.java:58–75` 返回后继续治疗、再解除、检查死亡并 `fail`；`Dungeon.java:1244–1253` 此时查取出后的背包，再调 `saveAll:1027–1043`，死者且窗口实例非空时会直接隐藏窗口、调用 `Hero.reallyDie`（`Hero.java:1710–1769`），不能停在等待复活选择。
6. **L104：`prevfloormoves` 不是实际上层步数。** `Statistics.java:23,46–47,85,107` 保存的是可跨层保留的值；`Mob.java:582–595`、`ScrollOfPsionicBlast.java:54–68` 符合清层条件时写 `max(pars[depth] - currentmoves, 0)`；`Dungeon.java:601–605,682–689` 第二层另设 500，再以该值续时。
7. **L114–118、137、148：满月力量还会因间接伤害计算消耗。** `ScrollOfMirrorImage.java:35–68` 每生成一只镜像（最多三只）、`Multiplicity.java:32–50` 成功生成时，`MirrorImage.java:57–70` 都会调用 `hero.damageRoll()` 缓存伤害，英雄未出手也能消耗。普通攻击的 `Char.java:135–139` → `Hero.java:1195–1200` → `Weapon.java:63–68`、`Luck.java:41–51` 或 `Chainsaw.java:63–80`、`BuzzSaw.java:43–68` 会在一次命中内重掷，再次进入 `Hero.java:389–394`。不要把 `CromLuck` 普通武器重载当成常规遗物路径：`Heap.java:703–704`、`CromCruachAxe.java:14`、`RelicMeleeWeapon.java:126–143` 选的是 `CromLuck.java:18–21` 的遗物假分支。
8. **L132、137：依赖方向。** `logic-core.md:14,73–75,81–97,196,709–714` 只允许底层文件以登记表取具体类，普通文件直接导入；存档编号和运行时登记表分开，漏登记异常不能被普通恢复或构造异常处理吞掉。文字日志用 `GLog`，不要与粒子事件合并。

**非必改但建议随修：** L28 `Mob.java:260–269,959–964` 不可见时直接放置精灵；L33、44 可举 `MissileWeapon.java:47–56` → `Hero.java:298–305` 直接攻击绕过魅惑检查，另区分 `Hero.java:1195–1212` 战斗法师法杖 `proc` 与附魔重载；L56 `Lichen.java:33,75–94`、`GameScene.java:615–619`、`Actor.java:246–269` 当场入怪物集合并占格，延迟的是首行动；L108 `Mob.java:770–791` 紫色加 50/200、红色加 5/50，满瓶处仅取文本未记录该提示；L122 `WndInfoBuff.java:35–40` 详情标题还经 `titleCase`。

以上为已核原稿问题，未审修订稿。