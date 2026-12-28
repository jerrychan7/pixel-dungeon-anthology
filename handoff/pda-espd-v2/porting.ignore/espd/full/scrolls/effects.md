
## 地图和再生：看不见的暗门也会改变

[地图](S/ScrollOfMagicMapping#ScrollOfMagicMapping,L23-L27,TXT_LAYOUT,TXT_PREVENTING,doRead,desc,price)在深度大于 50 且全局英雄没有魔法视野时只警告，不扫描，但仍有地图图标、读声、解除隐形、登记和耗时。否则按本层长度从零递增，只有 `discoverable` 的格才置 `mapped`；其中带秘密标志的格即使当前不可见，也会[转换暗门或陷阱，未列出的地形原样返回](levels/Terrain#discover)，由[关卡写回并重算通行、遮挡、秘密等标志](levels/Level#set:953-965)，通知刷新单格。[扫描与反馈](S/ScrollOfMagicMapping#doRead:44-85)

只有这些秘密格里 `Dungeon.visible` 为真的才传**旧地形**做揭露动画并调[发现粒子](S/ScrollOfMagicMapping#discover)。整层扫描后刷新雾、提示布局，至少看到一处才额外播一次秘密声，然后执行与阻止分支相同的结束动作。[英雄搜索](actors/hero/Hero#L1902-L1906)、[天狗](actors/mobs/Tengu#L154)和[棱光法杖](items/wands/WandOfPrismaticLight#L89-L93)也能单独调粒子，不应因此改地图。地图和[再生](S/ScrollOfRegrowth#ScrollOfRegrowth,L23-L27,TXT_LAYOUT,doRead,discover,desc,price)都是已知单价 25、未知默认。

再生没有深度门槛，按相同顺序揭图并用自己的发现粒子，但在每格读地形之前，连不可发现的格也先播种 `Water`，每格传入 20，再交场景添加。[再生循环](S/ScrollOfRegrowth#doRead:32-61) [播种](actors/blobs/Blob#seed:199-216)按类型复用本层对象，异常上报并返回空，卷轴没有跳过空值的判断；[场景添加](scenes/GameScene#add:590-595)除了画面还会[加入调度，重复对象不重复排队](actors/Actor#add:250-260)。不是立刻把地图改成水：[Water 演化](actors/blobs/Water#evolve)先按父类扩散，体积为正时看新缓冲区有量的格，依据旧浓度将空地、余烬、装饰空地改草或高草，浓度足够时普通草升为高草；改动才更新地图并重新观察。

## 群体效果用谁的视野

[英雄行动](actors/hero/Hero#act:473-486)先走[角色行动](actors/Char#act:85-85)更新 `Level.fieldOfView`；这是角色共用的数组，不是[地牢观察](Dungeon#observe:1267-1294)重算并并入探索记录的 `Dungeon.visible`。下面四种卷轴遍历的是调用当时复制的怪物数组，按轮到该对象时的位置查前者，并不先筛出固定目标名单。[催眠](S/ScrollOfLullaby#doRead:32-40) [恐惧](S/ScrollOfTerror#doRead:33-43) [狂怒](S/ScrollOfRage#doRead:29-34) [灵能](S/ScrollOfPsionicBlast#doRead:39-43)

### 催眠与恐惧

[催眠](S/ScrollOfLullaby#ScrollOfLullaby,L18-L22,doRead,desc,price)先在使用者处放音符、播摇篮曲、解除隐形，对视野内怪物不分敌我尝试挂困倦并放音符，再对使用者挂困倦，提示、登记并耗时。已知单价 50，否则默认。[已有状态会被复用](actors/buffs/Buff#affect:75-82)，不是每次重掷延迟；[初次附着](actors/buffs/Drowsy#attachTo,act)排除睡眠免疫，成功且冷却为零才随机等 3 到 5，轮到时尝试魔法睡眠并移除困倦。英雄[受伤路径](actors/hero/Hero#damage:1257-1268)可先打断困倦；[睡着时](actors/buffs/MagicalSleep#attachTo,act,detach)满血英雄立即解除，伤者休息逐次回血至满，怪物进入睡眠，麻痹计数限制行动；[角色受伤](actors/Char#damage:258-272)在免疫判断前就能解除魔法睡眠。

[恐惧](S/ScrollOfTerror#ScrollOfTerror,L18-L22,doRead,desc,price)红光、读声、解除隐形后也不筛敌我。对视野内怪物用带时长的 `affect` 并把来源写成使用者编号；[附着失败仍可能返回对象](actors/buffs/Buff#attachTo,append:58-65,affect:84-89)，所以回查怪物实际状态才计数。构造异常返回空时后续计时没有保护。零个、一个、多个分别提示，仅一个时带名字；无命中也登记耗时，售价同催眠。[怪物](actors/mobs/Mob#add:273-286,chooseEnemy:188-196,remove:290-296)挂恐惧后逃跑，按编号优先找来源，移除时转追猎；[受伤](actors/mobs/Mob#damage:520-530)会尝试[提前恢复](actors/buffs/Terror#recover,object,storeInBundle,restoreFromBundle)，冷却严格小于标准时长才移除，来源编号随档保存。

### 狂怒和宝箱怪

[狂怒](S/ScrollOfRage#ScrollOfRage,L20-L24,doRead,desc)先让全层快照里的怪物逐个响应使用者位置，再只对视野内者延长狂乱。默认[呼唤](actors/mobs/Mob#beckon)通知怪物，非追猎者改游荡，写目标格；[挂狂乱](actors/mobs/Mob#add:273-281,chooseEnemy:202-230)转追猎，重新选敌时先随机找视野内敌对怪，再找友方，最后才是英雄。与恐惧的累加不同，[prolong](actors/buffs/Buff#prolong)只是[把时间推到至少当前时刻加给定时长](actors/Actor#postpone,spend)，已有更长时长不会再加五。

随后按[地面堆的键序快照](E/SparseArray#values)找伪装宝箱。[spawnAt](actors/mobs/Mimic#spawnAt)遇占用会随机选空且可通行或可避让的邻格推走原角色并触发踩格，没有候选返回空，原堆保留；成功则复制物品、按层调属性、延迟加入追猎的宝箱怪并随机添奖励。卷轴呼唤它后才[销毁原堆](items/Heap#destroy)，新怪不在第一轮快照里，不补狂乱。最后警告、登记、尖叫粒子、挑战声、解除隐形、耗时，售价沿用默认。[第二轮及结束](S/ScrollOfRage#doRead:36-55)

### 灵能冲击不保证击杀

[灵能冲击](S/ScrollOfPsionicBlast#ScrollOfPsionicBlast,L23-L29,doRead,desc,price)闪白、爆响、解除隐形后，仅向视野内且敌对的怪物传其最大生命作为伤害，来源是执行阅读的卷轴自身。[怪物受击](actors/mobs/Mob#damage:520-530,destroy:533-539)可解除恐惧、唤醒并警觉；[角色按来源类检查免疫和抗性，再抵扣护盾、扣血及死亡](actors/Char#damage:268-299)，例如[宝箱怪](actors/mobs/Mimic#L175-L184)和[干枯玫瑰的召唤物](items/artifacts/DriedRose#L450)列免疫，[天狗](actors/mobs/Tengu#L201)和[国王](actors/mobs/King#L237)列抗性。因此不能直接删除命中者。已知单价 80，未知默认。

随后使用者承受最大生命五分之一和当前生命一半中较大者，两项**分别整数除法**，仍走[英雄减伤和中断](actors/hero/Hero#damage:1257-1283)。即便可能致死，也依次随机延长麻痹、失明，再观察、登记、耗时。[自伤及善后](S/ScrollOfPsionicBlast#doRead:45-73) [随机整数的上限不含在内](E/Random#Int:29-31)，结果分别为 4–5、6–8；[麻痹](actors/buffs/Paralysis#attachTo,detach)影响行动计数，[失明](levels/Level#updateFieldOfView:1353-1385)阻断正常视野但仍有近身感知。

怪物[死亡时可能已经宣布清层](actors/mobs/Mob#die:567-595,checkOriginalGenMobs)。卷轴耗时之后另查未清层、[没有任何原生怪](S/ScrollOfPsionicBlast#checkOriginalGenMobs)、深度在 3 到 24 且非首领层，才置标志并通知，按目标步数减当前步数、最低零写上层剩余步数，分多步、一步、零步提示。此处不排除店主，怪物自己的同名方法却排除，不能合并。最后使用者仍死亡才以卷轴名[记录失败](Dungeon#fail)，无复活十字架才提交败绩，尝试保存并吞掉保存异常，再报死亡消息。[卷轴清层和死亡顺序](S/ScrollOfPsionicBlast#doRead:54-73)

## 镜像和传送如何落地

[镜像](S/ScrollOfMirrorImage#ScrollOfMirrorImage,L26-L30,NIMAGES,TXT_PREVENTING,doRead,desc)深度大于 50 不查魔法视野，直接警告、读声、解除隐形、登记并耗时；其他层按八邻顺序收集无人且 `passable || avoid` 的格，最多放三个。每个先[随机取候选下标](E/Random#index)，然后克隆[全局英雄](S/ScrollOfMirrorImage#L20)的[护甲档次、攻击技巧和当次伤害掷值](actors/mobs/npcs/MirrorImage#duplicate,attackProc)，[先加入怪物集合与调度](scenes/GameScene#add:609-613)，再闪现，最后按下标删除候选，不重新扫描。镜像攻击处理后销毁自身。正常层只有实际生成过才登记，零个也播声、解除隐形、耗时；价格默认。[生成循环](S/ScrollOfMirrorImage#doRead:48-79)

[传送卷轴](S/ScrollOfTeleportation#ScrollOfTeleportation,L32-L36,doRead,desc,price)先读声、解除隐形，再调用随机传送，正常返回不论成败都登记耗时；已知单价 40，未知默认。两个静态入口都不替调用者取物、登记或耗时：

- [随机传送](S/ScrollOfTeleportation#teleportHero,TXT_NO_TELEPORT,TXT_TELEPORTED)先取格后测 `count-- <= 0`，仅遇 −1 重试，最多调用 **11 次**，第十一次的有效结果仍用。全失败提示无法传送。[普通层](levels/RegularLevel#randomRespawnCell)内部有次数限制，排除入口房间、出口、可见、已占或不通行格；[基类](levels/Level#randomRespawnCell)则反复抽到可通行、不可见且空的格，没有候选时外层次数不能保证终止。[褪色叶](plants/Fadeleaf#L30)、[传送法杖命中自己](items/wands/WandOfTeleportation#onZap:29-54)、[信标选自己或弹道撞自己](items/artifacts/LloydsBeacon#L198-L209)、[随机法杖](items/wands/RandomWand#L112)也走这个入口。法杖对其他非玩家角色另走移位逻辑；[信标](items/artifacts/LloydsBeacon#L231)、[饭团](items/weapon/missiles/RiceBall#L86-L94)和[炸弹](items/bombs/DumplingBomb#L143-L151)另有只借失败提示的分支。
- [定点传送](S/ScrollOfTeleportation#teleportHeroLocation,TXT_DEACTIVATE)由[机关](levels/traps/SokobanPortalTrap#trigger)只给英雄用。例如[传送谜层](levels/SokobanTeleportLevel#L312-L336)和[安全层](levels/SafeLevel#L198-L218)按井所在格找配对正数目标，不是把入口位置传过去；另见[入门](levels/SokobanIntroLevel#L232)、[谜题](levels/SokobanPuzzlesLevel#L286)、[宝库](levels/SokobanVaultLevel#L263)、[城堡](levels/SokobanCastle#L285)及[龙洞](levels/DragonCaveLevel#L264)。目标必须可通行，空位直接用；若是推箱羊、开关羊、转角羊或羊群法杖的羊，则震屏、销毁角色及精灵、发粒子，先铺羊毛毯并更新地图再用。不通行或其他占用走同样的随机重试，失败改提示停用；没有把非法下标当作随机请求的保护。[羊的具体类型](S/ScrollOfTeleportation#L10-L15,teleportHeroLocation:79-105)

成功均先[闪现](items/wands/WandOfBlink#appear)：中断动作，调用角色自己的 `move`，再按传入格放精灵、非隐形时渐显，发光并播传送声。镜像走[怪物移动](actors/mobs/Mob#move:417-423)非飞行时触发怪物踩格；[英雄移动](actors/hero/Hero#move:1772-1789)非飞行时已按实际位置踩一次，卷轴辅助方法还会按请求位置显式再踩，飞行也不跳过后者。[眩晕相邻移动](actors/Char#move:504-515)可能改道或提前返回，不能假定两次位置相等；[踩格](levels/Level#press:1059-1085,press:1179-1229)会触发坑、陷阱或冻结延迟，第一次甚至已把陷阱改为失效。然后[观察](Dungeon#observe:1263-1294)更新可见和雾，只有[随机入口](S/ScrollOfTeleportation#teleportHero:67-72)再显式整层刷雾，[定点入口连回退成功](S/ScrollOfTeleportation#teleportHeroLocation:99-126)也不追加，最后提示传送成功。

## 网页版放在哪里、怎么验证

以下为移植方案。`src/logic/items/scrolls/` 按 Java 类一对一建同名 TypeScript 文件，`Scroll` 只管动作、识别、价格和每局映射，`InventoryScroll` 保留选物与取消的状态，鉴定、灌注、升级、多重升级四个子类只实现选中后的处理。除咒、充能、地图、再生、催眠、恐惧、狂怒、灵能、镜像和传送各自保留阅读顺序与辅助入口，不在基类强制统一结尾。图片、文字资源放 `src/content/`，类表由逻辑在类型登记完、开始新局或读档时组装，不在父类模块加载时读取子类；存档用稳定登记编号与原 Java 键对应，旧符文字符串按档案读，不凭当前语言重建。[映射依据](items/ItemStatusHandler#save,restore) [物品原始字段](items/Item#bones,consumedValue) [遗骨筛选](Bones#L90-L100)要求保留各初始化块，尤其是四种选物卷轴与灵能显式允许作为遗骨，不能按生成权重倒推。

- 逻辑内部保留 `execute(hero, action): void`、`identify(): Item`、`isKnown(): boolean`、`initials(): number | null`、`price(): number`、已知和未知集合查询、`initLabels()` 与接受存档容器的 `save/restore`。当前物和使用者只写 `Item`，本次是否新识别只写 `InventoryScroll`；类型表键用登记类型，不能用打包后的类名。[单张与多张](items/Item#detach:204-238)分别测取出身份和复制失败，不能把 `this`、当前物和使用者压成一个对象。
- `src/ui/` 由逻辑输出的普通数据展示选物、确认和书的二选一，回送请求编号与物品编号、空值或选项序号，不传回调或界面对象。逻辑保留未完成选择，按窗口有效性和筛选规则解析物品，等待时不提前 `next`；二次选物沿用原条件。对照[取消路径](S/InventoryScroll#itemSelector,confirmCancelation)，测试书等级 44 和 45、未知和已知、拒绝再取消，分别核对充能、剩余数量、登记、冻结和行动时间。书与卷轴的本地化动作值是否在每个语言包相等尚未核定，测试应覆盖相等与不等，不另设无条件直达阅读的入口。
- 逻辑内部向装备、神器、井和陷阱提供 `uncurse(hero, ...items): boolean`（元素可空）、`teleportHero(hero)`、`teleportHeroLocation(hero, spot)`；`charge(hero)`、两种 `upgrade(hero)` 和两种 `discover(cell)` 只发效果通知，均无返回值。布尔灌注、无参升级、按次数升级分别命名，防止把真当成数字一；用[神器拒绝](S/ScrollOfUpgrade#onItemSelected)和[多重升级](S/ScrollOfMultiUpgrade#onItemSelected)分别测退物仍耗时、一次升级五次效果，后者在隔离回调测试，不给正常生成表补类。
- 在逻辑内先做关卡、行动者、状态及物品变更，按调用点向 `src/render/` 发角色编号、格子、旧地形、移动中断、粒子、闪光、雾和音效事件；日志和选择归 `src/ui/`，音频播放由外层接平台。不能把[怪物和区域效果加入调度](scenes/GameScene#add:590-595,add:609-613)只做成视效。用同一不可见暗门比较两种绘图、深度 51 无魔法视野比较再生和地图、零候选比较深浅镜像，核对地图、状态、登记和声效次序。
- 启动入口经 `src/logic/outside.ts` 注入 `src/platform/` 提供的随机源、同步存档容器和输出接口；没有墙上时钟依赖，计时归行动者。逻辑按分支顺序抽取符文、书候选、各次落点、镜像伤害、状态时长及装备效果，画面随机数分开。用固定序列测[第十一次成功](S/ScrollOfTeleportation#teleportHero)和[重复踩格](actors/hero/Hero#move:1772-1784)，显式检查数组越界，不能因访问得到 `undefined` 就静默回退。怪物用浅快照，不按编号另排，地面堆按数字键升序复制；先杀一个原生怪再生成新怪，验证新怪不进同轮灵能伤害。自伤用 `Math.trunc` 分别截断两项，例如最大生命 19、当前 7 得 3 而非 3.8；同时放入免疫目标与原生店主，分别验证伤害来源和两处清层检查。[伤害与清层依据](S/ScrollOfPsionicBlast#doRead,checkOriginalGenMobs)
