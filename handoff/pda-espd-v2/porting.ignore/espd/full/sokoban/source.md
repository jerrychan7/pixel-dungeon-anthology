# 推箱子：怎样推羊、换传送目的地和放出奖励

**把羊推上机关，与英雄随后踏上羊原来那格，是两次不同的判定。** 以普通羊为例，英雄从正交方向推，前方能走或标着避让且没人时，羊先移动；非飞行怪物在移动中调用 `mobPress`。成功后英雄才移到旧格，非飞行时先播放脚步声再调用 `press`。推不动也会随机说话并返回真。[普通羊](~actors/mobs/npcs/SheepSokoban.java#interact) [怪物移动](~actors/mobs/Mob.java#move:417-422) [英雄移动](~actors/hero/Hero.java#move:1772-1784)

## 怎样进入、重玩和返回

日记加入书页时置相应的首次标记，并随日记保存；可阅读时打开选房窗口。[日记](~items/teleporter/OtilukesJournal.java#L397-L411,storeInBundle,restoreFromBundle,L110-L128) 第 1、2、4 页分别对应教学、城堡、谜题。已开放的按钮首次先等玩家选择：选第 0 项就在脚下直接掉毛巾、已鉴定眼镜或已鉴定哨子，清标记而不换层；另一项先记返回深度和位置，用原标记传送再清标记。以后直接传送，故先领物品再进入会走非首次生成。[三个按钮](~windows/WndOtiluke.java#L99-L145,L171-L193) [选择回调](~windows/WndOtiluke.java#getPrize)

传送扣时，移除时停、漂浮、隐身并清理玫瑰幽灵，填入返回点、页号、首次标记并切换场景；`JOURNAL` 分支校正时间并保存旧局。这三页即使重玩也新建，不走第 0、5 页重访的读档分支。[传送](~windows/WndOtiluke.java#port) [换层](~scenes/InterlevelScene.java#L242-L247,journalPortal) `newJournalLevel` 清当前层和行动者，深度为 50 加页号，更新实际最深纪录，按页构造，写共享的 `Level.first` 后调用 `create`；第 3 页是另一个传送层，深度判断也把它算作推箱子。[工厂](~Dungeon.java#newJournalLevel,sokobanLevel) [共享标记](~levels/Level.java#first)

换入时用入口，按新尺寸设置寻路、挂当前层、初始化行动者和可见数组、安排补员，定位英雄、清行动、观察再尝试保存；传入 −1 才改取出口。这里捕获保存的输入输出异常，不等于切层前保存也会吞掉异常；换层线程捕获异常后会区分文件错误与其他致命错误。[切换](~Dungeon.java#switchLevel) [异常处理](~scenes/InterlevelScene.java#L252-L264,L307-L324) 日记返回会花时间、清除状态和幽灵、取当前深度铁钥匙并在找到时整叠卸下，处理宠物，再用 `RETURN` 回原深度和位置，日记返回深度重置为 −1；不是靠走到出口。[返回条件与执行](~items/teleporter/OtilukesJournal.java#L99-L104,L132-L136,L305-L332) [保存当前层再加载原层](~scenes/InterlevelScene.java#returnTo) 另若收到 `SOKOBANFAIL`，调用的是 `ascend`，这三层深度都进入回第 1 层入口的分支。[失败模式](~scenes/InterlevelScene.java#L245-L247,ascend) [城镇范围](~Dungeon.java#townCheck)

## 地图和对象在哪一步确定

三个 `Level` 子类用相同的两种初始颜色。各自 `create` 先建空奖励集合、落点数组（教学 10 格，另两层 20 格）和五个各 10 格的传送数组，整数初值全零；新实例的奖励序号为零，`create` 本身并不重置序号。[教学](~levels/SokobanIntroLevel.java#SokobanIntroLevel,L53-L56,create,prizeNo) [城堡](~levels/SokobanCastle.java#SokobanCastle,L59-L62,create,prizeNo) [谜题](~levels/SokobanPuzzlesLevel.java#SokobanPuzzlesLevel,L60-L63,create,prizeNo)

然后才调父类。这些深度不是首领层，父类仍先做食物等候选物品的生成、限量计数和玫瑰花瓣等判定；不能因为子类布物不取这份候选清单就省掉随机调用和副作用。父类每次尝试都重建怪物、堆、气体和植物容器；`build` 返回真后再建标志、清墙、调 `createMobs` 和 `createItems`。[首领判断](~Dungeon.java#bossLevel:710-712,bossLevel:714-717) [生成顺序](~levels/Level.java#create:187-228,create:322-349) [三层布物](~levels/SokobanIntroLevel.java#createItems) [城堡](~levels/SokobanCastle.java#createItems) [谜题](~levels/SokobanPuzzlesLevel.java#createItems)

模板是按行展开的地形数组，不是画面，也不把入口编码成独立地形。第一组中 `W/T/D/L/U` 区分墙、灌木、门、锁门、雕像，`M/E` 都是空地；`A/X/C/B` 是普通、转角、交换、黑羊的出生标记；`H/I` 区分预置箱和揭奖格，`F/G` 为剪毛和变羊，`R/V` 是井和开关。第二组独立定义墙、门、两种写法的空地、箱和剪毛格。[第一组](~levels/SokobanLayouts.java#SokobanLayouts,W,T,D,L,U,M,E,A,X,C,B,H,I,F,G,R,V) [第二组](~levels/SokobanLayouts2.java#SokobanLayouts2,W,D,M,E,H,F) 剪毛是避让，羊出生格、其余机关、毛毯和箱标记可走，因而推羊可进剪毛格，而传送要求可走，两者条件不同。[地形标志](~levels/Terrain.java#L133-L143) [传送检查](~items/scrolls/ScrollOfTeleportation.java#teleportHeroLocation)

每层先 `setSize` 重建格子数组和寻路尺寸，**再克隆**模板，建标志、清墙、设置机关、生成羊，最后单独写入口、出口为 0 并返回真；父类因此只尝试一次，建标志和清墙实际各做两次。[尺寸和标志](~levels/Level.java#setSize,buildFlagMaps,cleanWalls,create:329-348)

- [教学模板](~levels/SokobanLayouts.java#SOKOBAN_INTRO_LEVEL) 按 48×30 建，入口 (7,3)，不是模板头注释里的尺寸。[教学构建](~levels/SokobanIntroLevel.java#build) [注释](~levels/SokobanLayouts.java#L6-L6)
- [城堡模板](~levels/SokobanLayouts.java#SOKOBAN_CASTLE) 和[谜题模板](~levels/SokobanLayouts.java#SOKOBAN_PUZZLE_LEVEL) 均为 48×48，入口分别在 (24,22) 和 (15,11)。[城堡](~levels/SokobanCastle.java#build) [谜题](~levels/SokobanPuzzlesLevel.java#build)
- 同组的[传送模板](~levels/SokobanLayouts.java#SOKOBAN_TELEPORT_LEVEL) 由[传送层](~levels/SokobanTeleportLevel.java#build) 按 48×48 克隆。第二组的[宝库和龙穴](~levels/SokobanLayouts2.java#SOKOBAN_VAULT_LEVEL,DRAGON_CAVE) 分别由[宝库](~levels/SokobanVaultLevel.java#build,decorate) 和[龙穴](~levels/DragonCaveLevel.java#build) 按 48×39 克隆，宝库还会在副本上把空地随机改成草或灌木。

`createSheep` 按格号递增，四种出生标记分别实例化对应羊，先加入怪物集合再写位置；不擦标记，不给井添加气体。教学的 `createMobs` 为空；城堡在 (38,20)、谜题在 (33,30) 各追加一只哨兵，谜题另两只在注释里。[教学](~levels/SokobanIntroLevel.java#createSheep,createMobs) [城堡](~levels/SokobanCastle.java#createSheep,createMobs) [谜题](~levels/SokobanPuzzlesLevel.java#createSheep,createMobs) 这一区别也影响重置：父类对现有怪物逐一询问是否保留，只重调 `createMobs`，不按出生标记再造羊或重设机关。[重置](~levels/Level.java#reset)

## 两个踩格入口不能互换

`press(cell, ch)` 以传入格为准，角色可以为空，也不一定是英雄。除正常移动，护甲、信标和传送也会直接传英雄；漂浮解除传目标，位移传防御者，冲击波会传查格所得的角色（可能为空）或被推者；时停结束回放、隔空取物扫过格子和当前层掉落还会传空值。[护甲](~items/armor/RogueArmor.java#L87-L87) [跳跃](~items/armor/WarriorArmor.java#L89-L89) [信标](~items/artifacts/LloydsBeacon.java#L156-L156) [传送](~items/scrolls/ScrollOfTeleportation.java#L68-L68,L100-L100,L122-L122) [漂浮](~actors/buffs/Levitation.java#L27-L27) [位移](~items/armor/glyphs/Displacement.java#L44-L44) [冲击波](~items/wands/WandOfBlastWave.java#L44-L44,L96-L103) [回放](~items/artifacts/TimekeepersHourglass.java#L284-L284) [扫格](~items/wands/WandOfTelekinesis.java#L110-L110) [掉落](~levels/Level.java#drop:1021-1027)

`mobPress(mob)` 则取对象现位置。隔空取物先改位置，连停止羊也按怪物传；反弹、拟态怪、怪物箱同样按是否怪物分流；羊群法杖召出的羊刚加入就直接调它，不必等走一步。[隔空取物](~items/wands/WandOfTelekinesis.java#L74-L90) [反弹](~items/armor/glyphs/Bounce.java#L42-L44) [拟态怪](~actors/mobs/Mimic.java#L127-L129) [怪物箱](~actors/mobs/MonsterBox.java#L131-L133) [羊群](~items/wands/WandOfFlock.java#L64-L70)

### 英雄、物品和直接指定的角色

- 坑上只有传入当前英雄才调用坠落并立即返回；这里不再测飞行。非空角色虽查时停状态，却不用它延后处理。高草践踏、普通井影响该格、炼金只在空角色时转化、门调用进入；不转给父类补触发普通陷阱，毛毯也没有额外效果。[教学](~levels/SokobanIntroLevel.java#press) [城堡](~levels/SokobanCastle.java#press) [谜题](~levels/SokobanPuzzlesLevel.java#press)
- 剪毛只对英雄触发。随机挑未装备物，挑中包再从中抽一次；非空、等级不超过 5 且不唯一才丢物。非堆叠整件卸下，堆叠先随机取丢失量（上限为数量加一整除二），多件的十字架、升级或灌注卷轴只卸一件。未丢物则按当前生命的 95% 四舍五入伤害，致死记失败并提示；处理尾部调用英雄 `next`。[剪毛效果](~levels/traps/FleecingTrap.java#trigger) **只有教学层**在空角色压剪毛格时另行打断英雄并刷新格子，不消耗机关、不播陷阱声。[教学](~levels/SokobanIntroLevel.java#press:183-193,press:257-278) [城堡](~levels/SokobanCastle.java#press:252-258) [谜题](~levels/SokobanPuzzlesLevel.java#press:253-259)
- 变羊接受普通、交换、转角和法杖羊。前三种销毁旧羊，在原格分别延迟加入转角、普通、停止羊；法杖羊没有替换分支，但外层仍算触发。黑羊、停止羊是独立类，不通过这项判断。[替换](~levels/traps/ChangeSheepTrap.java#trigger,SPAWN_DELAY) [黑羊](~actors/mobs/npcs/SheepSokobanBlack.java#SheepSokobanBlack) [停止羊](~actors/mobs/npcs/SheepSokobanStop.java#SheepSokobanStop) [法杖羊](~items/wands/WandOfFlock.java#Sheep) [三层判定](~levels/SokobanIntroLevel.java#press:195-201) [城堡](~levels/SokobanCastle.java#press:260-266) [谜题](~levels/SokobanPuzzlesLevel.java#press:261-267)
- 以上实际标成触发的格，先在可见时播声，再在角色就是英雄时打断，随后 `Level.set` 写失效陷阱并更新通行等标志，通知刷新；未提前返回时最后查原格植物，存在便传入原角色，即使为空。这里没有怪物入口末尾的统一观察。[教学](~levels/SokobanIntroLevel.java#press:257-278) [城堡](~levels/SokobanCastle.java#press:356-371) [谜题](~levels/SokobanPuzzlesLevel.java#press:356-371) [改格](~levels/Level.java#set:953-965)

### 怪物与五种能揭奖的羊

非飞行怪物在坑上坠落并返回。其他情况初始算触发，毒气、火、麻痹、中毒、警报、雷电、夹伤和召唤各调对应陷阱；门先执行进入再落入默认分支取消触发，其他未列地形也取消。变羊的四种资格与上面相同，不符合就不消耗。[教学](~levels/SokobanIntroLevel.java#mobPress) [城堡](~levels/SokobanCastle.java#mobPress) [谜题](~levels/SokobanPuzzlesLevel.java#mobPress)

剪毛、揭奖和开关接受上述四种再加黑羊，不含停止羊。怪物踩剪毛无论是否属于五种都调用效果：五种羊销毁并留下毛毯；其他怪物只有震动和粒子等效果，不走英雄丢物或伤害，但同样调用英雄 `next`，机关变失效。[剪毛](~levels/traps/FleecingTrap.java#trigger) [五种判定](~levels/SokobanIntroLevel.java#mobPress:309-338) [城堡](~levels/SokobanCastle.java#mobPress:402-431) [谜题](~levels/SokobanPuzzlesLevel.java#mobPress:402-431)

收尾由三个条件决定：触发且非剪毛羊、非揭奖羊变失效陷阱；触发且剪毛羊变毛毯；触发且揭奖羊变空地。各自仅可见时播声，随后改格并刷新。开关虽置 `sheep`，却保持 `trap=false`，所以可反复压。最后激活原格植物（仍传原对象），再 `Dungeon.observe()`，未触发也观察。[教学](~levels/SokobanIntroLevel.java#mobPress:370-377,mobPress:399-436) [城堡](~levels/SokobanCastle.java#mobPress:468-475,mobPress:498-535) [谜题](~levels/SokobanPuzzlesLevel.java#mobPress:468-475,mobPress:497-534)
