
## 四个战场共用什么状态

这四类直接继承 `Level`，各设一对颜色并把 `cleared` 预置为真，这不是击杀证明。蟹王沿用视距 8，骷髅王显式设 8，感染和 Zot 初值为 6。门格 `arenaDoor`、是否出过入口房 `enteredArena`、是否掉过钥匙 `keyDropped` 都属于层实例，后两者初始为假。[父类](levels/Level#viewDistance,locked,cleared) [蟹王](levels/CrabBossLevel#L24-L30,arenaDoor,enteredArena,keyDropped) [骷髅王](levels/SkeletonBossLevel#L25-L32,arenaDoor,enteredArena,keyDropped) [感染](levels/InfestBossLevel#L24-L32,arenaDoor,enteredArena,keyDropped) [Zot](levels/ZotBossLevel#L20-L27,arenaDoor,enteredArena,keyDropped)

四类存取都先交父类，再按 `door`、`entered`、`droppped` 读写整数和两个布尔值；第三个键有三个 p。感染和 Zot 并没有按钥匙开门的覆盖方法，仍保留这个字段。父类另存 `locked`、`cleared`、尺寸、地形、出入口、各实体、感觉和这些深度的视距；恢复时重建标志和墙，若感觉为 DARK 还会再缩视距。恢复游戏通常按保存的英雄位置切层而非重建战场；保存深度为 -1 时才改读最深层并以 -1 切入。[蟹王](levels/CrabBossLevel#DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle) [骷髅王](levels/SkeletonBossLevel#DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle) [感染](levels/InfestBossLevel#DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle) [Zot](levels/ZotBossLevel#DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle) [父类](levels/Level#storeInBundle,restoreFromBundle) [恢复](scenes/InterlevelScene#restore)

### 什么操作能触发首领

四类 `press(cell, ch)` 都先让父类处理踩格，再要求尚未进入、传入格在外面、传入对象就是全局英雄，立即记已进入才开始选位置。不是检查英雄当前格，也不要求一定经门走出；父类因英雄掉坑而提前返回也不等于子类返回。普通移动只在不飞行时调用，浮空结束也会压脚下格。[父类](levels/Level#L1059-L1077,L1173-L1197,L1230-L1236) [移动](actors/hero/Hero#L1772-L1785) [浮空](actors/buffs/Levitation#detach) [蟹王](levels/CrabBossLevel#press) [骷髅王](levels/SkeletonBossLevel#press) [感染](levels/InfestBossLevel#press) [Zot](levels/ZotBossLevel#press)

- 传送卷轴成功后以英雄压目标格；定点版能清掉指定羊类并铺羊毛毯后进入，即使普通随机传送不可用也能触发。信标同层返回、战士护甲落地回调和盗贼护甲选择也传使用者。[卷轴](items/scrolls/ScrollOfTeleportation#teleportHero,teleportHeroLocation) [信标](items/artifacts/LloydsBeacon#L150-L160) [战士](items/armor/WarriorArmor#L84-L94) [盗贼](items/armor/RogueArmor#L82-L92)
- 震波按周围格查角色，抛掷也会传被抛者；位移、反弹分别传防守方、攻击方，宝箱怪和怪物箱传被挪动者。念动力既会传角色，也会传空。只有传到英雄本人才满足身份条件。[震波](items/wands/WandOfBlastWave#L40-L46,L90-L105) [位移](items/armor/glyphs/Displacement#L40-L47) [反弹](items/armor/glyphs/Bounce#L40-L46) [宝箱怪](actors/mobs/Mimic#L125-L132) [怪物箱](actors/mobs/MonsterBox#L129-L136) [念动力](items/wands/WandOfTelekinesis#L85-L112)
- 运行时落物、沙漏补压传空，不能替英雄开战；冻结仅延后父类相应陷阱的效果，不会延后子类的身份检查。两座中央房的召唤陷阱不受 `bossLevel()` 拦截：暗陷阱先提示，非冻结时从八邻中没有角色且可走或可避的格子不放回抽取，最多三只，按当前深度选怪，设游荡、延迟加入再闪现，若格上有堆还会调用其 `summon`。因此 Zot 初始数量为零也不保证场上只有 Zot。[落物和陷阱](levels/Level#L1021-L1027,L1135-L1141,L1179-L1198) [补压](items/artifacts/TimekeepersHourglass#L280-L286) [召唤](levels/traps/SummoningTrap#trigger) [深度](Dungeon#bossLevel) [加怪](scenes/GameScene#L609-L619)

### 蟹王和骷髅王：上方大厅

两层都建 48×48 地图；以顶部行、厅宽高和前室高度推算左边及中线，按整数截断得到左列 17、中列 23。大厅覆盖行 2 到 16，蟹王铺水，骷髅王铺空地，中列再填一次；从第 3 行起隔行在中线两侧两格各放雕像。出口先锁后盖成墙，门在第 17 行中列；下方三行前室两侧铺水。入口先抽行 19 或 20，再抽列 17 到 27，左侧水也可能被祭台覆盖。两层都显式装饰后返回真。[蟹王](levels/CrabBossLevel#TOP,HALL_WIDTH,HALL_HEIGHT,CHAMBER_HEIGHT,LEFT,CENTER,build) [骷髅王](levels/SkeletonBossLevel#TOP,HALL_WIDTH,HALL_HEIGHT,CHAMBER_HEIGHT,LEFT,CENTER,build) [随机区间](~Random#L25-L35)

两处静态 `pedestal(left)` 都用**当前全局层**宽度乘第 9 行，再加中列减二或加二，返回的是两处雕像格，非入口；没有发现这两处方法的调用，不能把城中王的同名调用算进来。[蟹王](levels/CrabBossLevel#pedestal) [骷髅王](levels/SkeletonBossLevel#pedestal) [另一处调用](actors/mobs/King#L96-L122)

第一遍只对空地抽十分之一、对墙抽八分之一改成装饰。骷髅王接着把门下方一排三格写成灌木、正下两格放液火药剂，可能和入口重叠。第二遍再试装饰剩余墙、把入口地形改空地（不包括祭台），仅在仍为空且无堆时依次试高草、草、灌木；前面命中后不再抽后面的随机数。药剂在全局层为空时落下，不会压格。[蟹王](levels/CrabBossLevel#decorate) [骷髅王](levels/SkeletonBossLevel#decorate) [落物](levels/Level#drop)

两层初建不放怪，`respawner` 返回空；遗物非空时按含两端的区间独立抽前室内列和全部三行，只排除入口，返回的堆改遗骸。`randomRespawnCell` 恒为 -1，不代表所有传送都会失败。[蟹王](levels/CrabBossLevel#createMobs,respawner,createItems,randomRespawnCell) [骷髅王](levels/SkeletonBossLevel#createMobs,respawner,createItems,randomRespawnCell) [区间](~Random#L33-L35)

- 随机卷轴以及定点失败后的回退，计数从十开始、抽后用后减比较，最多抽十一次，然后各给不同警告。其他按次数尝试的还有信标、饭团、褪色叶和传送魔杖；任务幽灵交互、铁匠、制杖者也在使用结果前检查 -1，这些调用并不表示任务会在这两层出现。[卷轴](items/scrolls/ScrollOfTeleportation#L50-L75,L104-L128) [信标](items/artifacts/LloydsBeacon#L218-L240) [饭团](items/weapon/missiles/RiceBall#L80-L103) [植物](plants/Fadeleaf#L33-L56) [魔杖](items/wands/WandOfTeleportation#L35-L55) [幽灵](actors/mobs/npcs/Ghost#L153-L164,L189-L197) [铁匠](actors/mobs/npcs/Blacksmith#L315-L323) [制杖者](actors/mobs/npcs/Wandmaker#L230-L264)
- 坠层把 `pitCell()` 或随机格直接交切层，-1 会被解释为出口；场景处理从上层掉下的物品时却未拦截 -1，若有普通物品传进 `drop`，父类读 `map[-1]` 就会越界。不要统一把失败换成入口。[坠落](scenes/InterlevelScene#fall) [切换](Dungeon#switchLevel) [场景](scenes/GameScene#L345-L360) [格号和落物](levels/Level#pitCell,L978-L983)

出门判定是格号整除宽度后的行号严格小于门行。两王都以游荡状态从全图抽可走、在外面的格子，前二十次符合这两条但可见时重抽，第二十一次可见也接受；无效格不计数，不排除重叠。蟹王先加王、再加第 3 行中列的 Shell，然后在壳右、左、下、上各加一只追猎的寄居蟹；骷髅王先加王，再在第 3 行中列和右邻加两只追猎的手。`GameScene.add` 依次写怪物集合、登记行动者、加精灵；王可见才通知并从透明淡入，最后都观察，没把门改墙或设锁。[蟹王](levels/CrabBossLevel#outsideEntraceRoom,press) [骷髅王](levels/SkeletonBossLevel#outsideEntraceRoom,press) [登记](scenes/GameScene#L609-L613)

只有第一次落下 `SkeletonKey` 时，才先置掉钥匙标志、清锁、把门格连地形标志改为普通门、刷新该格并观察，之后同其他物品一样返回父类落物结果。检查不看钥匙深度、掉落位置或是否已开战；父类可能把硬墓和锁箱等上的物品递归改投邻格，或把深渊落物转给下一层。实际两王死亡方法显式掉的是金钱，另自动收取甲或武器并设对应击杀标志再进父类；日志返程看的不是钥匙。[蟹王](levels/CrabBossLevel#drop) [骷髅王](levels/SkeletonBossLevel#drop) [父类](levels/Level#set,drop) [蟹王死亡](actors/mobs/CrabKing#die) [骷髅王死亡](actors/mobs/SkeletonKing#die) [返程](items/teleporter/OtilukesJournal#L230-L248)

### 感染和 Zot：从中央往外走

两者都在 48×48 图上以 22 至 26 为中央房横纵边界。先铺八次重叠空地矩形，各自选择向左或右、向上或下随机延伸，填充含右端与底端。向下时上边用 `ROOM_LEFT - 3`，底边从 `ROOM_TOP + 3` 起抽，不要擅自换成下边界。只在遇到严格更高的顶边时重抽其上方一行的出口，横坐标不含右端，最后把出口写成墙。[感染](levels/InfestBossLevel#ROOM_LEFT,ROOM_RIGHT,ROOM_TOP,ROOM_BOTTOM,L75-L108) [Zot](levels/ZotBossLevel#ROOM_LEFT,ROOM_RIGHT,ROOM_TOP,ROOM_BOTTOM,L70-L103) [随机](~Random#L29-L31)

仅感染层先对空地逐格以二十分之一概率放暗召唤陷阱；之后两者都用七格见方的墙覆盖中央，再挖出内室和顶部一整排明召唤陷阱。门在第 27 行，列 22 至 25；入口列、行各自只取 23 或 24。装饰先统计每块候选空地四邻普通墙数 n，`Int(8) <= n` 即装饰，所以没有邻墙也可能命中；再把入口变祭台。感染层还随机装饰墙，Zot 不做这次抽样而在装饰末设锁。两者构图都返回真，不另放物品。[感染](levels/InfestBossLevel#L108-L134,decorate,createItems) [Zot](levels/ZotBossLevel#L103-L123,decorate,createItems)

只有列或行越出闭区间 21 至 27 才在外面。两者都从全图一直抽到可通行、在外且不可见的格子，不检查占用，也没有可见次数上限。感染层依次生成十只睡眠的 ShadowYog，每加一只就报一次喊话；Zot 层只加一只游荡的 Zot，输出省略号。之后都不改门地形，只刷新门、观察、播落石粒子、震屏和音效。[感染](levels/InfestBossLevel#outsideEntraceRoom,press) [Zot](levels/ZotBossLevel#outsideEntraceRoom,press)

感染层另有初始二十只，逐只用 `Bestiary.mob(35)` 等权选 GreyOni 或 SpectralRat，再用 `randomRespawnCellMob` 选格，直接进集合。选格本身就循环到可行、不可见且 `Actor.findChar` 为空，不限制在外面；外层虽写了遇 -1 重抽，但没有候选时内层不会返回。此时尚未 `Actor.init()`，不是拿刚填的 `mobs` 查重。[数量和创建](levels/InfestBossLevel#nMobs,createMobs) [选格](levels/Level#randomRespawnCellMob) [工厂](actors/mobs/Bestiary#mob,L218-L221) [调度](actors/Actor#findChar,init) [时序](Dungeon#newInfestLevel,switchLevel)

感染层刷怪器是匿名行动者，初始化写优先级 1，但实际同刻选择靠英雄和角色类型。只有整个 `mobs` 集合少于二十才取 `mutable`，设游荡并选格，然后才查英雄活着且格号不是 -1 才加入场景，不查 `cleared` 或离英雄的距离。变种判断仍消耗随机数，即使这两个物种不变；实例化异常返回空时这里也会解引用失败。正常执行无论补没补都花二十时间，黑暗或已取护符时减半，返回真让调度继续。[刷怪器](levels/InfestBossLevel#TIME_TO_RESPAWN,respawner,L352-L367) [变种](actors/mobs/Bestiary#mutable) [调度](actors/Actor#L170-L179,L205-L220,add,spend)

Zot 初始不放怪，目标数为零，虽也声明间隔常量，却没有覆盖刷怪器；父类仍会创建并耗时，但怪数不可能小于零。父类的间隔引用也不应改为读取子类常量。[Zot](levels/ZotBossLevel#TIME_TO_RESPAWN,nMobs,createMobs) [父类](levels/Level#TIME_TO_RESPAWN,respawner) [切换](Dungeon#switchLevel)

ShadowYog 死亡先进父类移除自身，额外掉落开启则自动收一个球，累计击杀数，再逐个数集合中同类；实例计数为零才宣布胜利、设日志所需的标志、再给球并遍历副本杀掉指定鼠、鬼和眼类，未关闭刷怪器。Zot 死亡先解锁并报胜，清除集合副本中的 ZotPhase 和 MagicEye，再调用父类、喊话、尝试在死亡格加 Otiluke；格不可走或有角色就无法生成，不自动切层。[移除](actors/mobs/Mob#destroy,die) [感染](actors/mobs/ShadowYog#yogsAlive,die) [Zot](actors/mobs/Zot#die) [生成](actors/mobs/npcs/OtilukeNPC#spawnAt,interact)
