# 炸弹怎样点燃、连锁爆炸和传送目标

炸弹落地时不记录爆心。引信轮到行动才去当前层找原物品；火焰、其他爆炸、追踪炸弹和魔杖则可以直接指定爆心，不走引信结束后的奖励或追加爆炸。[普通引信](@b/Bomb.java#act) [火烧](@/items/Heap.java#burn) [追踪攻击](@/actors/mobs/SeekingBomb.java#attackProc) [魔杖](@/items/wands/RandomWand.java#L203-L207)

## 从哪里拿到炸弹

- 盗贼开局直接收一颗普通炸弹，不走地面拾取。[初始物品](@/actors/hero/HeroClass.java#L226-L228) 生成物品时，盗贼在[监狱](@/levels/PrisonLevel.java#L79-L84)、[城市](@/levels/CityLevel.java#L78-L82)、[大厅](@/levels/HallsLevel.java#L90-L94)通过 `Int(1) == 0` 加一颗到待放置列表；[下水道](@/levels/SewerLevel.java#L97-L100)、[洞穴](@/levels/CavesLevel.java#L105-L108)、[矿井](@/levels/MineLevel.java#L91-L95)用 `Int(3)`。前者必过但仍取一次随机数，后者约三分之一。[随机整数](@u/Random.java#L25-L27) [加入列表](@/levels/Level.java#addItemToSpawn)
- [商店](@/levels/rooms/special/ShopRoom.java#L179-L186)先放一次 `new Bomb().random()`，再按五选一的结果，1 加普通、2 再随机一次；[军械库](@/levels/rooms/special/ArmoryRoom.java#prize)六分之一走随机炸弹。这里必须接住返回值：[普通](@b/Bomb.java#random)与[集束](@b/ClusterBomb.java#random)各自有一半机会把原对象换成自己的双份包装，另四种继承[原样返回](@/items/Item.java#random)。这些商店和军械库调用不是集束炸弹的来源。
- [米的制作选项](@/items/misc/Rice.java#AC_COOKBOMB,TIME_TO_COOK_BOMB,bombcost,actions,execute)耗时、置忙、开始操作，然后试拾粽子炸弹，失败落在英雄脚下；两路都把烹制计数加五，累计超过 200 才分离一份米，超过 175 或 150 的较低档只提示。
- [捕鱼关](@/levels/FishingLevel.java#L144-L146)在入口后一格放 99 颗捕鱼炸弹、设为箱子并放漂浮药剂。[无参构造](@b/FishingBomb.java#L227-L229)委托[有参构造](@b/FishingBomb.java#L231-L233)传 1，后者直接赋数量，不钳制。第 29 层用日志返回，先查找并整份移除找到的捕鱼炸弹，再按白化食人鱼击杀数检查奖励，不要求先用完。[日志](@/items/teleporter/OtilukesJournal.java#L132-L136,L167-L179)

## 从菜单到落地

六种都是直接继承 `Item`，不是用普通炸弹作父类。各自设本地化名称、图标、可堆叠、需要选目标，默认动作为点燃投掷；粽子和捕鱼共用米制炸弹图标。下列各行分别给出这些设置和同一投掷流程的实现：

- [普通](@b/Bomb.java#L32-L55,isSimilar,actions,execute,onThrow,doPickUp:195-202)另有制作菜单。
- [集束](@b/ClusterBomb.java#L31-L46,isSimilar,actions,execute,onThrow,doPickUp:90-97)和[眩晕](@b/DizzyBomb.java#L34-L48,isSimilar,actions,execute,onThrow,doPickUp)各维护自己的点火标记。
- [智能](@b/SmartBomb.java#L30-L45,isSimilar,actions,execute,onThrow,doPickUp)、[粽子](@b/DumplingBomb.java#L42-L57,isSimilar,actions,execute,onThrow,doPickUp)、[捕鱼](@b/FishingBomb.java#L26-L43,isSimilar,actions,execute,onThrow,doPickUp)也不共享标记。

[物品窗口](@/windows/WndItem.java#L58-L61)传入动作字符串，[快捷栏](@/ui/QuickSlotButton.java#L83-L84)走默认动作。六者在[丢弃和普通投掷](@/items/Item.java#actions,execute:138-140)之外追加点燃投掷。`execute` 按字符串内容比较：匹配才把本类静态 `lightingFuse` 置真并改传普通投掷，否则清假；这个值不是每颗炸弹的 `fuse`，也不在落地或取消时重置。[普通动作](@b/Bomb.java#AC_LIGHTTHROW,lightingFuse,execute,onThrow) [捕鱼动作](@b/FishingBomb.java#AC_LIGHTTHROW,lightingFuse,execute,onThrow)

[普通炸弹的制作菜单](@b/Bomb.java#actions,AC_DIZZYBOMB,AC_SMARTBOMB,AC_SEEKINGBOMB,AC_CLUSTERBOMB,AC_SEEKINGCLUSTERBOMB)看全局英雄是否为盗贼，分别从 5、10、15、20、30 级累加眩晕、智能、追踪、集束、追踪集束。执行时不再校验职业等级，五个独立判断都在改写投掷动作之后：向传入英雄请求花费 4、置忙并在原地开始操作，立即新建对应成品，试由全局英雄拾取。成功报获得，失败落在全局英雄脚下；两路都**最后**才从其背包分离一份原料，随后仍执行父类动作。因此满包且只剩最后一份原料，也可能先掉成品再腾出空位。[制作](@b/Bomb.java#TIME_TO_COOK_BOMB,execute) [收集与分离](@/items/Item.java#collect,detach:204-238)

成功拾取会先发拾取与声音通知，再调用 `spendAndNext`，自动收集传 0，否则传 1；这笔时间不是制作耗时的一部分。失败没有这个调用，但操作动画完成可经角色回调 `next`；它只在自己仍为当前行动者时清空当前者。不能把两次通知实现成两次无条件推进，也不能等动画结束才造物品。英雄花费还可能被时间冻结处理。[拾取](@/items/Item.java#TIME_TO_PICK_UP,doPickUp) [英雄](@/actors/hero/Hero.java#spend,spendAndNext,busy) [操作](@/sprites/CharSprite.java#operate,L437-L441) [角色](@/actors/Char.java#onOperateComplete) [行动者](@/actors/Actor.java#next)

1. [父类执行](@/items/Item.java#execute:122-135,doThrow,curUser,curItem,thrower)记录共享使用者和物品，投掷请求选格；取消传空不调用 `cast`。选定后用投射物弹道碰撞格而非点击格，施放者置忙，更新快捷目标并播放飞行。飞行回调先分离一件，再对分离结果调用 `onThrow`，最后 `spendAndNext`，这些物品不是导弹武器，请求的基础延迟为 1。[投掷](@/items/Item.java#cast,TIME_TO_THROW,L555-L560)
2. [分离](@/items/Item.java#detach:204-238,detachAll)只剩一件时取原物，整叠大于一件时先减量再经无参构造和存读档复制，副本数量设一。数量非正或复制异常返回空，回调没有空值保护；不能自动补一枚炸弹。[飞行完成](@/items/Item.java#L541-L549)
3. [落地](@b/Bomb.java#onThrow)先看原碰撞格不是坑且本类要点火，才新建并绑定引信、延迟 2 加入调度；再看原格是否有非英雄角色。有则按[八邻顺序](@u/PathFinder.java#L45-L48)只筛可通行格，不排除占用，非空随机选一格，否则原格。直接掉落并从原碰撞格播放落地；空格或英雄格走[父类落地](@/items/Item.java#onThrow)，仅非空堆播放。不能对弹走后的格子重判点火。
4. [关卡掉落](@/levels/Level.java#drop)仍可因炼金格、锁箱、水晶箱或硬墓改位；新堆落入深渊会把物品交给[下一层列表](@/Dungeon.java#dropToChasm)，不登记当前堆，仍走局部堆的 `drop` 和有当前层时的 `press(cell,null)`。所以引信未必能在当前层找到物品。

## 拾取与显示

[地面堆叠](@/items/Heap.java#drop)要求新物品可叠且不是出售堆，以堆中物品调用 `isSimilar`；[背包收集](@/items/Item.java#collect)先尝试匹配的子包，再由可叠的新物品判断相似。六种判据都是属于本类（含子类）且引信引用相同，两空也相同，不比较剩余时间。[卷轴筒](@/items/bags/ScrollHolder.java#grab)接受普通、眩晕、智能、集束及两种追踪物品，未把粽子和捕鱼列在这些类型里。[普通比较](@b/Bomb.java#isSimilar) [集束比较](@b/ClusterBomb.java#isSimilar)

通常拾取先警告并清除非空引信才试收集，因此即使背包满了，[英雄放回地面并恢复就绪](@/actors/hero/Hero.java#actPickUp)的也是已熄灭的炸弹。[普通拾取](@b/Bomb.java#doPickUp:195-202) 双份包装例外：[普通双份](@b/Bomb.java#L361-L367,info:369-372,doPickUp:374-384)和[集束双份](@b/ClusterBomb.java#L256-L262,info:264-267,doPickUp:269-279)分别继承对应炸弹，改双份图标、不可叠、固定说明，拾取是另造同类单装设数量二，成功才显示赠送提示，失败返回假；不经包装本身的熄火。普通用本地化字符串，集束包装用英文常量。

六种都报告已鉴定、不可升级，价格为数量乘 20，非空引信才返回红色发光（参数 `0.6f`）。说明要随引信切换：[普通](@b/Bomb.java#isUpgradable,isIdentified,price,glowing,info:298-302)在燃烧说明与普通说明间选；[集束](@b/ClusterBomb.java#isUpgradable,isIdentified,price,glowing,info:187-190)、[眩晕](@b/DizzyBomb.java#isUpgradable,isIdentified,price,glowing,info)、[粽子](@b/DumplingBomb.java#isUpgradable,isIdentified,price,glowing,info)点火用第一段，否则第二段；[智能](@b/SmartBomb.java#isUpgradable,isIdentified,price,glowing,info)与[捕鱼](@b/FishingBomb.java#isUpgradable,isIdentified,price,glowing,info)始终先给第一段，再按点火与否拼第二或第三段。

## 引信何时失效，读档怎样接着走

每种 `Fuse` 都是独立的 `Actor` 类型。`ignite` 写回炸弹引用并返回自身，供物品反向保存；虽设 `actPriority = 3`，这里的[调度循环](@/actors/Actor.java#process)按最小时间选择，同刻英雄优先、其次其他角色，不比较这个字段。新引信时间加当前时间和延迟，已在集合的对象不重复加入。[加入](@/actors/Actor.java#addDelayed,add:242-244,add:250-270)

- [普通引信](@b/Bomb.java#L319-L325,ignite,act)先判 `bomb.fuse` 是否仍是自己。不符只移除自己，不改新引信。相符才遍历当前层堆，在首个包含该对象的堆里先删除该对象（不是减一），再于堆位置爆炸。没找到就清物品引信。正常各路移除自身并返回真；调度仍会检查英雄是否存活。[移除与继续](@/actors/Actor.java#remove,L206-L210)
- 普通引信命中后在爆炸返回时还会[尝试补一颗](@b/Bomb.java#genBomb)，盗贼通过 `Int(1)`，向[随机可通行格](@/levels/Level.java#randomDestination)掉落普通炸弹，不排除占用，也没另判英雄存活。[集束引信](@b/ClusterBomb.java#L207-L213,ignite,act)则在中心爆完后依次遍历[周围 24 个偏移](@u/PathFinder.java#L54-L59)，每次 `Int(3)` 为零立即再爆一次，无额外延迟；下一次抽数要等上次爆炸中的随机调用完成。
- [眩晕](@b/DizzyBomb.java#L205-L211,ignite,act)、[智能](@b/SmartBomb.java#L200-L206,ignite,act)、[粽子](@b/DumplingBomb.java#L210-L216,ignite,act)、[捕鱼](@b/FishingBomb.java#L187-L193,ignite,act)同样按身份检查、移出堆和注销，但都没有上述后续动作。

[关卡](@/levels/Level.java#L424-L429,L469-L469)保存堆集合，恢复只登记非空堆；[堆](@/items/Heap.java#storeInBundle,restoreFromBundle)保存物品集合，恢复过滤空项。六种均先走[父类物品存读](@/items/Item.java#storeInBundle,restoreFromBundle)，再以 `fuse` 键存引信。读到键才取对应类型并重新 `ignite(this)`，写回引用后直接 `Actor.add`，不再加两回合。[普通](@b/Bomb.java#FUSE,storeInBundle,restoreFromBundle) [集束](@b/ClusterBomb.java#FUSE,storeInBundle,restoreFromBundle) [眩晕](@b/DizzyBomb.java#FUSE,storeInBundle,restoreFromBundle) [智能](@b/SmartBomb.java#FUSE,storeInBundle,restoreFromBundle) [粽子](@b/DumplingBomb.java#FUSE,storeInBundle,restoreFromBundle) [捕鱼](@b/FishingBomb.java#FUSE,storeInBundle,restoreFromBundle)

[存档容器](@u/Bundle.java#L61-L63,L85-L108,L243-L250)不为新档中的空引信写对象，非空按实际类名存；引信继承[行动者时间和编号](@/actors/Actor.java#storeInBundle,restoreFromBundle,fixTime)，不是递归保存整颗炸弹。[载入关卡](@/Dungeon.java#loadLevel,L748-L750)在解包前清调度，解包后的[初始化](@/actors/Actor.java#clear,init)另加英雄、怪物和环境效果，不应再次清掉引信。键存在但反射失败返回空与键缺失不同：前者在绑定时可抛异常，外层对象的反射恢复也会捕获异常返回空，不能当作有效未点燃物品。[反射读取](@u/Bundle.java#L85-L108) [绑定](@b/Bomb.java#restoreFromBundle)
