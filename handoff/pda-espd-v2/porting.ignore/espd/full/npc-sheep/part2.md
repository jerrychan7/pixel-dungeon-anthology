
## 交互时谁先动，谁付时间

以下的随机叫声都是用普通羊的 `sheepname` 拼上从该类 `QUOTES` 随机取的一句，交给 `GLog.n`；黑羊找到目标时例外。各分支按实际执行顺序如下。

- [普通羊](@N/SheepSokoban.java#interact) 以旧羊格为中心，取英雄格减旧羊格的差，只认正负一和正负当前图宽；[转角羊](@N/SheepSokobanCorner.java#interact) 还认正负图宽各加减一。不匹配就让目标保持原格，匹配则向英雄的反方向推一格。目标须不同于原格、`passable` 或 `avoid` 为真且 [findChar](@A/Actor.java#findChar) 遍历当前角色找不到占用者；斜推不另查两侧。成功先 `moveSprite` 再 `move` 羊，随后英雄精灵和英雄依次移向旧羊格。失败双方都不动。两种结果末尾都随机叫一次、返回真，都不额外 `spend` 或 `busy`。
- [停止羊](@N/SheepSokobanStop.java#interact) 只随机叫一次，返回假，英雄已在调用前就绪。不能与普通羊被挡时共用返回值。
- [换位羊](@N/SheepSokobanSwitch.java#interact) 先记旧羊格，随机叫一次，随后 `moveSprite`、`move` 到英雄所在格，不做空格或地形预检；再让英雄精灵、英雄移向旧羊格。最后按英雄**此时**速度的倒数 `spend`，再 `busy`，返回真。羊踩格时两者可能暂时重叠，不是一次同时交换。
- [黑羊](@N/SheepSokobanBlack.java#interact) 先找剪毛陷阱。找不到时随机叫一次，直接 `destroy`，擦除精灵后从其发射器放暗色粒子；找到时喊普通羊的 `five`，在旧格放光点，先写 `pos = newPos` 再 `move(pos)`，没有 `moveSprite`。因此父类移动读到的起点已是目标，不会替旧格执行离门处理；仍会触发怪物踩格，通常在剪毛陷阱销毁。正常走完任一分支都让英雄精灵、英雄进入原羊格，再和换位羊一样花时间、置忙、返回真。[角色移动](@A/Char.java#move) [怪物踩格](@A/mobs/Mob.java#move) [剪毛](@L/traps/FleecingTrap.java#trigger:31-39)

黑羊的两次筛选不能合并。[计数](@L/Level.java#countFleeceTraps,distance) 扫全图，要求 `avoid`、没人、地形恰为剪毛陷阱且距离**小于**五；只有计数大于零才[按全图长度不断随机取格](@L/Level.java#randomRespawnCellSheep)，这次只拒绝距离**大于**五的格，其他条件不变。仅有距离五的陷阱时黑羊原地消失；再放一个距离四的，随机过程可选到五。`newPos` 初值为 −1；[外层](@N/SheepSokobanBlack.java#interact:48-67) 每次先算一次未参与选择的距离，再后减计数检查是否退出，即便返回 −1 也先算；从 100 开始最多调用 101 次。但这版内层只有抽到合法格才返回，并不以 −1 表示失败，外层上限不能终止内层重抽。

### 移动不是只改两个格号

[怪物移动画面](@A/mobs/Mob.java#moveSprite) 要求精灵可见且起终点至少一格可见才播移动，否则直接摆放；[怪物移动](@A/mobs/Mob.java#move) 先调 [Char.move](@A/Char.java#move)，包括离开开门格、写位置、飞行进门和更新非英雄可见性，再对不飞行者调实际关卡的 `mobPress`。英雄则直接发精灵移动，随后 [Hero.move](@A/hero/Hero.java#move) 经同一父类，不飞行时按水面或普通地面发脚步声并 `press(pos, this)`，最后若有 `LichenDrop` 还可能生成地衣。交互没走 `getCloser` 的移动预检或搜索。[普通推羊](@N/SheepSokoban.java#interact:69-82) [正常走路](@A/hero/Hero.java#getCloser:1418-1430)

若相邻移动者有眩晕，`Char.move` 会中断移动动画，另抽八邻格，被阻就直接返回，否则改播并改走新格；子类没有检验父类是否真的移位，仍按实际 `pos` 踩格。比如眩晕英雄与换位羊互换，另抽到墙，则英雄留在原地，可能与羊同格，仍会花时间。占格查询按角色集合先遇到的对象返回，不是永远让英雄覆盖羊。[父类](@A/Char.java#move:506-529) [英雄](@A/hero/Hero.java#move) [换位](@N/SheepSokobanSwitch.java#interact) [占格](@A/Actor.java#findChar)

这里的 `1 / speed()` 是浮点除法，[英雄速度](@A/hero/Hero.java#speed) 会考虑装备、宠物相关的加速上限、负重和疾跑等；[spend](@A/hero/Hero.java#spend,spendAndNext) 先交[沙漏冻结](@R/items/artifacts/TimekeepersHourglass.java#processTime) 累计小数并扣整份充能，仍有充能就不推进英雄的调度时间，耗尽则解除并继续交父类处理本次用时。父类按减速、寒冷及加速等[调整时间](@A/Char.java#spend)，最终[加到行动时间](@A/Actor.java#spend)。不能换成会先 `busy` 又会 `next` 的 `spendAndNext`。

## 羊踩到陷阱之后

同一只羊要区分怪物踩格、英雄随后踩格和物品落地传空角色三条路径。以下以[入门关的怪物踩格](@L/SokobanIntroLevel.java#mobPress) 为例，另列有区别的实现。

- 非飞行怪物落坑先[坠落](@L/features/Chasm.java#mobFall)，传空死因走 [die](@A/mobs/Mob.java#die:566-579) 并播放坠落，立即退出该次踩格。不是 `damage`，也不等于剪毛的 `destroy`。常规处理结束则仍会用传入的原怪物触发该格植物并刷新观察，即便已经换羊或移除了它。[前后顺序](@L/SokobanIntroLevel.java#mobPress:285-295,mobPress:406-437)
- [剪毛](@L/traps/FleecingTrap.java#trigger) 对普通、转角、换位、黑羊及另一个 `Sheep` 类型震屏，销毁、擦除、放粒子；结束调 `hero.next()`，不是直接加时间。销毁先[清生命并移出调度、角色集合和编号表](@A/Char.java#destroy)（[移除细节](@A/Actor.java#remove)），再[从关卡集合移走](@A/mobs/Mob.java#destroy)，NPC 初始非敌对且无经验，不增加击杀数或发经验。[入门关](@L/SokobanIntroLevel.java#mobPress:309-314,mobPress:406-420) 把这些羊踩的剪毛格变毛毯；停止羊不在名单，若被推上去，只走非英雄的震屏和粒子分支，不销毁，地形变失效陷阱。
- [变羊](@L/traps/ChangeSheepTrap.java#SPAWN_DELAY,trigger) 把换位换成普通、普通换成转角、转角换成停止。每次先销毁旧对象、擦除并喷粒子，再造新对象写原格；[GameScene.add](@R/scenes/GameScene.java#add:615-619) 当场加入本层和调度并创建精灵，[Actor.addDelayed](@A/Actor.java#addDelayed,add:250-269) 把当前时间加延迟计入行动时间，角色立即占格，不是等 0.2 拍后才出现。入门关也允许 `Sheep` 触发但陷阱中没有其替换分支，仍会使地形失效；黑羊、停止羊不满足入口条件，保留陷阱。[类型与收尾](@L/SokobanIntroLevel.java#mobPress:316-322,mobPress:406-412)
- [揭示物品](@L/SokobanIntroLevel.java#mobPress:324-333,mobPress:422-428) 和[传送开关](@L/SokobanIntroLevel.java#mobPress:335-377) 接受与剪毛变毯相同的五类。两个陷阱助手只对普通、转角、换位羊把各自 `gen` 置真，关卡却不等标志返回才发奖或改目的地，[物品助手](@L/traps/HeapGenTrap.java#trigger)、[开关助手](@L/traps/ActivatePortalTrap.java#trigger) 也不会自行清旧值。
- 揭示时[从待发集合优先取并移除首个铁钥匙，无匹配随机取一个并移除，空集合返回空](@L/SokobanIntroLevel.java#genPrizeItem:141-163)，按 `heapgenspots[prizeNo]` 掉落，成功返回后才递增序号，最后把触发格改空。传的是类对象，不是无参重载的空匹配条件。若奖品已空，不要擅自跳过：正常地面路径会把空值传入[关卡掉落](@L/Level.java#drop:995-1027)，到[堆读取物品属性](@R/items/Heap.java#drop:204-210) 时出错，序号还没加。
- 开关按格号找到首个开关下标，查关联井格和目的格，再找到井下标；井格仍是 `PORT_WELL` 才改当前目的地并提示。这里 `trap` 已设假，虽设 `sheep` 也不会清空开关。英雄随后进入[传送井](@L/SokobanIntroLevel.java#press:215-236) 只有找到井且目的格大于零才会经[传送陷阱](@L/traps/SokobanPortalTrap.java#trigger) 调指定位置传送。[开关和地形条件](@L/SokobanIntroLevel.java#mobPress:335-377,mobPress:406-428)

### 不能把所有关卡和所有羊当成一种

[城堡](@L/SokobanCastle.java#mobPress)、[谜题](@L/SokobanPuzzlesLevel.java#mobPress)、[传送关](@L/SokobanTeleportLevel.java#mobPress)、[龙穴](@L/DragonCaveLevel.java#mobPress)、[宝库](@L/SokobanVaultLevel.java#mobPress) 在上述四类怪物踩格上也分别判断羊种、揭奖和改井的目的地。[安全区](@L/SafeLevel.java#mobPress:301-309,mobPress:379-401) 揭奖后却没有把 `trap` 恢复为真，发奖递增但不清触发格。英雄跟进开关另走 `press`：[龙穴](@L/DragonCaveLevel.java#press:207-244) 和[宝库](@L/SokobanVaultLevel.java#press:206-243) 对非空角色将对应井目的地改成 −1；[城堡](@L/SokobanCastle.java#press:291-334)、[传送关](@L/SokobanTeleportLevel.java#press:267-309)、[谜题](@L/SokobanPuzzlesLevel.java#press:292-334) 这段停用代码在注释里，[入门关](@L/SokobanIntroLevel.java#press:207-212) 也只在非空时调助手。

[基础关卡](@L/Level.java#mobPress:1261-1281,mobPress:1310-1345) 只用普通、转角、换位三类置剪毛变毯标志，黑羊会被陷阱销毁却留下失效陷阱；变羊分支对不匹配者也会失效，匹配者还会进两次失效处理；揭示只调助手并清格，不按序发奖。[矿洞首领层](@L/MinesBossLevel.java#mobPress,press:89-103) 的 `mobPress` 认黑羊剪毛变毯，却没有对应变羊分支，不能因为 `press` 里有就推断怪物移动也会变羊。

[入门关的 press](@L/SokobanIntroLevel.java#press:183-201,press:257-278) 收到空角色压剪毛格只标记打断，再打断英雄、更新地图，不剪羊；英雄自己踩上去则触发并使陷阱失效。[剪毛对英雄](@L/traps/FleecingTrap.java#trigger:39-87) 先抽未装备物，抽到袋子再从其中抽，非空、等级不超过五且非唯一才损失物品；非堆叠全拆，堆叠按数量抽取，多个十字架、升级卷轴或魔法灌注卷轴只拆一个。没有合格物品则按当前生命的 95% 四舍五入造成伤害，死亡记失败并提示。推羊的英雄踩的是**旧**羊格，不是刚被剪成毛毯的目标格。[普通羊跟进](@N/SheepSokoban.java#interact:69-80)

### 不通过交互也能移走羊

[念力魔杖](@R/items/wands/WandOfTelekinesis.java#onZap) 沿截短后的射线路径逐格处理，取 `bolt.path[bolt.dist + 1]` 而不是当前格的下一格。可走或 `avoid` 且空时，五种羊落剪毛或变羊陷阱只省去延时为 −1 的 `Pushing` 动画对象，仍写新位置并调 `mobPress`；停止羊也能被推。被挡时调用伤害，羊的空实现不扣血。原射线格还处理物堆、`press(c, null)`、门和水面，检测到路径地形变化才刷新观察和迷雾。

[指定位置传送](@R/items/scrolls/ScrollOfTeleportation.java#teleportHeroLocation) 要求 `passable` 且空或占用者为普通、换位、转角羊或 `Sheep`。合格羊被震屏、销毁并擦除，放粒子、铺毛毯后才传英雄；黑羊、停止羊占格或地形不合格则改找随机重生点，不移羊。计数从十开始后减，最多调用十一次，仍为 −1 则只警告。两条成功路径都先 [appear](@R/items/wands/WandOfBlink.java#appear) 中断原动画、调角色实际的 `move` 并摆放精灵、播效果，再显式 `press`、观察和提示。因此不飞行英雄的 [move](@A/hero/Hero.java#move) 已先踩过一次，不能合并掉第二次。

## 重置、离层和读档

[关卡重置](@L/Level.java#reset:379-388) 遍历怪物集合的数组副本，按 `reset()` 返回值决定是否从集合移除，之后调 `createMobs`。鼠王两种都保留原对象，不把游荡改回睡眠；羊沿用 [Mob.reset](@A/mobs/Mob.java#reset) 返回假。此处本身没有调 `destroy`，也不是重新建图；例如[入门关](@L/SokobanIntroLevel.java#build,createMobs) 的 `createMobs` 是空的，不会按标记补羊。[鼠王](@N/RatKing.java#reset) [巢穴鼠王](@N/RatKingDen.java#reset)

[关卡存读](@L/Level.java#storeInBundle:460-472,restoreFromBundle:437-443) 保存实际 `mobs`，恢复跳过空对象；[行动者](@A/Actor.java#storeInBundle,restoreFromBundle) 保存时间和编号，[角色](@A/Char.java#storeInBundle,restoreFromBundle) 保存格号、生命、护盾与状态并在恢复时重新附加，[怪物](@A/mobs/Mob.java#storeInBundle,restoreFromBundle) 通过标签恢复该实例的睡眠、游荡或被动等状态、看见敌人标志、目标与初始生成标志。不要把重新创建对象的默认状态当成存档状态，也不要根据没清掉的原地形再生一只羊。[入门关](@L/SokobanIntroLevel.java#storeInBundle,restoreFromBundle) 还单独保存待发物、位置数组、开关和井的映射、当前目的地及发奖序号，读回时重建集合并滤去空项。[初始化调度](@A/Actor.java#init) 把当前层怪物加入调度，[场景](@R/scenes/GameScene.java#L185-L190,addMobSprite) 重新生成精灵。

## 网页版怎样拆，怎样验证

以下为移植方案，不是新增规则。

- 在 `src/logic/actors/mobs/npcs/` 下按 Java 同名一对一放 `RatKing`、`RatKingDen`、`SheepSokoban`、`SheepSokobanCorner`、`SheepSokobanSwitch`、`SheepSokobanBlack` 和 `SheepSokobanStop`。各自登记稳定的存档类型编号和无参构造，保留直接继承 NPC 的关系。普通与转角可以共用接收允许方向的推格函数，但不要令转角继承普通，否则[变羊先匹配普通](@L/traps/ChangeSheepTrap.java#trigger:24-39)，转角会再次变成转角。陷阱、房间、关卡和选怪代码留在各自的逻辑模块，按对象身份添加、替换和移除；这些 NPC 不反向构造关卡或窗口。
- 英雄把动作中的对象作为接收者调用 `interact(): boolean`；调度只取 `act(): boolean` 的继续信号。怪物接口还要保留 `reset(): boolean`、`add(buff): void`、`damage(amount, source): void`、`description(): string`，鼠王另覆写 `chooseEnemy(): Char | null`、`defenseSkill(enemy): number`、`speed(): number`。层提供尺寸、地形、堆查询、`drop`、`mobPress`、`press`、陷阱计数与随机落点；调度提供按当前位置查角色、增删对象和计时。保留[先处理羊的副作用，再处理英雄](@N/SheepSokobanSwitch.java#interact) 的同步调用顺序，不等界面回调才踩格。
- 入口通过 `src/logic/outside.ts` 接入逻辑随机源、同步存档服务和输出，`src/platform/` 负责持久化，逻辑在原先的存读方法里填容器。没有按现实时间判节日的需求；行动时间用调度器。逻辑随机源处理邻格、目标、抽奖和叫声，叫声即便日志隐藏也要在原位置抽。各类静态台词按类首次使用取得，文案放 `src/content/`。`src/render/` 管精灵、动画、粒子与音效通知，`src/ui/` 管点击、日志和信息窗；逻辑不导入它们。鼠王的节日外观由画面随机源在建精灵时选，给信息窗传同一标志以选择逻辑提供的对应说明，不能由逻辑读取画面对象。可把鼠王说明的取词部分做成带布尔入参的纯函数，由信息窗传当前外观，不在通用无参查询时再抽一次。[原来的反向读取](@N/RatKingDen.java#description) [精灵抽取](@R/sprites/RatKingSprite.java#L12-L19)
- 移动通知带角色和起终点，区分直接放置、移动、打断和擦除；画面回报结束，由调度仅恢复等待该角色的步骤。测试可令动画延迟完成：普通羊成功时即刻检查双方格号，英雄被再次选中时应等待；停止羊应停在输入，不能靠伪造一次移动完成唤醒。[等待处](@A/Actor.java#process:184-216) [擦除后仍发粒子](@N/SheepSokobanBlack.java#interact:67-75) 要保留可用于定位的画面信息。

建议用以下输入对照 Java 验证：

1. 将醒着的鼠王设成箱数刚好够、无叉勺、旧标志为真，最深层为 10，预期普通喊话且保留真；加深一层再开一箱并装备叉勺，预期先判失窃、清标志。另测读档后第一次对话不再唤醒已游荡者。[对话](@N/RatKing.java#interact:67-84) [状态恢复](@A/mobs/Mob.java#restoreFromBundle)
2. 换一张不同宽度的图，在内格斜推向无人剪毛格。用 `Math.trunc` 做行号整数除法，按新宽度算差；普通羊不动但消耗一次叫声随机数，转角羊被剪后英雄跟进。另测黑羊只在距离五有合法格、再加入距离四合法格的两组输入。数组越界显式失败，空占格统一成 `null`，不能用格号真假或把 `undefined` 当合法地形。[距离和筛选](@L/Level.java#distance,countFleeceTraps,randomRespawnCellSheep) [转角羊](@N/SheepSokobanCorner.java#interact)
3. 换位时令英雄速度为二且无其他耗时修正，应花半拍而非零；冻结尚有充能时另验时间留在沙漏。连续推两次变羊陷阱要检查新对象立即占格、旧编号移除、迟到的动画不能释放新对象。[用时](@N/SheepSokobanSwitch.java#interact:47-56) [替换](@L/traps/ChangeSheepTrap.java#trigger) [登记](@A/Actor.java#add:250-269,remove)
4. 给开关一个找不到映射的格号，原下标保留 −1，首次读 `teleportassign[-1]` 就应失败，不能让 JavaScript 静默读出 `undefined`。给同一揭奖格再压一次，区分入门关已清格和安全区仍触发；多把铁钥匙时验证从集合选到并移除的是同一对象，不按相同内容批量删。[入门关](@L/SokobanIntroLevel.java#mobPress:324-375,genPrizeItem:141-162) [安全区](@L/SafeLevel.java#mobPress:301-309,mobPress:395-401)
