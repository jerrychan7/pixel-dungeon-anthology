# 简单发芽的单局统计、徽章与排行榜

一次失败可以留下不止一行记录。要分开看谁设置了死因、谁提交排名、谁保存这一局：例如拒绝复活会先提交，再让真正死亡的回调有机会再次提交。[复活选择](~windows/WndResurrect#L62-L69) [死亡回调](~actors/hero/Hero#reallyDie:1762-1768) [失败入口](~Dungeon#fail)

## 哪些数据随这一局走

[Statistics](~Statistics#Statistics) 是一组静态变量；[开局](~Dungeon#init:197-197,init:225-227)把[计数和两个标志](~Statistics#reset)归零或置假，清本局徽章、准备全局徽章，然后才按职业发装备。保存游戏时[统计直接写在根上，本局徽章再包一层](~Dungeon#saveGame:986-998)，读档时[先恢复本局徽章（缺整个子包才 reset）再构造英雄](~Dungeon#loadGame:1122-1133)，之后才[覆盖统计并恢复掉落物](~Dungeon#loadGame:1174-1187)；这两处都在[完整读档的条件块](~Dungeon#loadGame:1083-1086,loadGame:1119-1120)之外，所以从排行榜看详情也会改这份状态。

[统计的键](~Statistics#L54-L71)不是按字段名自动生成；[写](~Statistics#storeInBundle)和[读](~Statistics#restoreFromBundle)都包括两种最深层、击杀、复活、烹饪、浇水、时间、步数和两个标志。旧档缺键不沿用上一局：按[容器的取值方法](^utils/Bundle#L65-L79)，整数默认零、布尔默认假，时间走 `optDouble` 再转单精度，缺失会得到 `NaN`，不是新局的零。

### 两个最深层不能合并

- [普通新层](~Dungeon#newLevel:584-594)先加深度；[realdeepestFloor 和 deepestFloor](~Statistics#deepestFloor,realdeepestFloor) 都只在超过旧值时更新，但后者还要求新深度小于 27。[默认死路分支](~Dungeon#newLevel:674-679)在这一范围内还会把后者减一。[专门建场](~Dungeon#newFieldLevel,newBattleLevel,newFishLevel,newVaultLevel,newHallsBossLevel,newCatacombLevel,newFortressLevel,newChasmLevel,newTenguHideoutLevel,newSkeletonBossLevel,newCrabBossLevel,newThiefBossLevel,newMineBossLevel,newZotBossLevel)通常只提高前者；[日志页](~Dungeon#newJournalLevel:530-542)把第 6、7 页改到 68、69，只有深度小于 68 才提高前者。[新建感染关](~Dungeon#newInfestLevel)先检查前者，建完地图若后者原已超过 24，又将后者直接写为 35。
- [下楼](~scenes/InterlevelScene#L349-L360)按**当前**深度判定：65 且不浅于实际记录先走矿区首领；城镇范围不浅于实际记录或抽中重建才建新层（前项成立不抽随机数），非城镇则看 `deepestFloor`，否则加深度后读旧层。[坠落](~scenes/InterlevelScene#fall)只按后者比较；[返回存档层](~scenes/InterlevelScene#returnToSave)用后者，首领层退一层；[继续游戏深度为 -1](~scenes/InterlevelScene#restore)也用后者，但传 -1 位置。[城镇矿区记录](~levels/TownLevel#L193-L194)和[掉落物读取上界](~Dungeon#loadGame:1178-1187)却用前者，后者不能代替它，否则深处分层保存的物品会漏读。
- 普通记录还影响[楼层提示](~scenes/GameScene#L258-L261)、[日志传送选项](~windows/WndOtiluke2#L47-L51,L401-L405,L417-L421)、[遗骨](~Bones#L40-L44)、[鼠王条件](~actors/mobs/npcs/RatKing#L72-L76)、[鱼掉钥匙](~actors/mobs/Piranha#L87-L91)、[蜜蜂等级上限](~actors/mobs/Bee#L58-L59)、[护盾](~actors/buffs/Shield#hits)与[满月力量](~actors/buffs/FullMoonStrength#hits)的初始次数；[露瓶](~items/DewVial#L333-L336)和[背包](~windows/WndBag#L391-L394)都用它算等级限制，不能只在界面改限制。

### 一次行动和一次击杀怎样计数

[duration、moves 和 prevfloormoves](~Statistics#duration,moves,prevfloormoves)各有来源。[英雄行动](~actors/hero/Hero#act:473-488)在父类行动后、处理麻痹前同时增加总步数和本层 `currentmoves`，不是走到新格才加。[校正时间](~actors/Actor#fixTime)只在英雄仍属行动者集合时把 `now` 累入时长，然后所有行动者减去最小时间、`now` 清零；[活着存档](~Dungeon#saveAll)和[不能立即复活的死亡](~actors/hero/Hero#die:1694-1705)都会触发。详情显示时才[转成整数](~windows/WndRanking#L164-L165)。

[怪物死亡](~actors/mobs/Mob#L582-L595)在未清场、死者为初始生成、无剩余初始怪、深度 3 至 24 且非首领层时先标记并通知，再把本层标准步数减已用步数、最低取零，按多步、一步、零步分别提示；[灵能爆破](~items/scrolls/ScrollOfPsionicBlast#L54-L68)也检查清场，但不要求某个死者为初始怪。[英雄走出口](~actors/hero/Hero#L944-L952)会在未清且可清时标清并清零剩余步数；[确认下楼](~windows/WndDescend#L42-L50)未清时清零，[坠落](~levels/features/Chasm#L98-L102)还要求深度在 1 至 24。[英雄窗口](~windows/WndHero#L327-L327)读这个值。[第二层](~Dungeon#newLevel:601-605)直接赋特殊余步并先延长露水状态；[创建地图后](~Dungeon#newLevel:682-687)深度小于 25、非 21、非首领还按基础时长加至少一步再次请求延长，不是只调用一次。

[总击杀及各类击杀](~Statistics#L12-L17)并不互相推算。[移除怪物](~actors/mobs/Mob#destroy:533-547)先从集合删除，英雄存活且怪物敌对才加总数，不要求经验大于零。各类另有规则：

- [弓手](~actors/mobs/npcs/Ghost#L620-L620,L640-L667)和[苔藓骷髅](~actors/mobs/MossySkeleton#L37-L37,L50-L56,L64-L81)先加各自计数再按次数、限定掉落及随机结果检查奖励；次数还调伤害，骷髅也调速度与攻击间隔。[森林守卫](~actors/mobs/ForestProtector#L84-L84)与[墓地守卫](~actors/mobs/GraveProtector#L47-L47,L83-L83)也读对应次数。
- [白化食人鱼](~actors/mobs/AlbinoPiranha#L108-L126)和[金贼](~actors/mobs/GoldThief#L34-L34,L90-L111,L138-L138)却在检查掉落后才加计数；后者还用旧计数确定新怪生命与战斗数值。臂章概率分支先抽再查次数，不能为省一次抽取调换条件。[暗影 Yog](~actors/mobs/ShadowYog#L129-L142)在父类死亡与额外掉落处理后加次数，再统计场上同类；详情[读取这个独立次数](~windows/WndRanking#L181-L183)。
- [日志返回](~items/teleporter/OtilukesJournal#L132-L196)从 27、28、29 层分别移除对应道具，按当前次数尝试发奖励，再清弓手、骷髅或白鱼计数；30 层检查四项都超过 49 才给金坚果，这个分支不清金贼。不要把这些值改为整局只增不减。

[其他计数及标志](~Statistics#ankhsUsed,ballsCooked,waters,amuletObtained,orbObtained)也不是最终背包的摘要。[浇水动作](~items/DewVial#L223-L232)一进入分支就加次数；[煮饭团和做炸弹](~items/misc/Rice#L58-L75,L84-L103)拾取成功或掉地都记，前者加一、后者加[炸弹成本](~items/misc/Rice#bombcost)，再按严格大于的条件提示或移除原料。[布丁杯拾取](~items/quest/PuddingCup#doPickUp)在父类返回成功与否之前就置 `amuletObtained`，它影响[留骨](~Bones#L40-L44)、[普通层怪数](~levels/RegularLevel#nMobs)、[重生等待减半](~levels/Level#L537-L541)及[返回时关闭日志房间](~items/teleporter/OtilukesJournal#L198-L217)，不是判断英雄能否上地面的背包检查。[orbObtained](~actors/mobs/npcs/OtilukeNPC#interact)则与救援对话有关。

## 本局徽章与跨局解锁

[Badges 与 Badge 声明及七个枚举值](~Badges#L17-L20)包括四职业精通、两个支持者和救援；都走[无参构造](~Badges#Badge:37-39)，经[两参](~Badges#Badge:27-29)转[三参](~Badges#Badge:31-35)，所以[说明、图号、meta](~Badges#description,image,meta)分别是空串、-1、假。支持者的[授予逻辑被注释](~Badges#L161-L172)，名字仍可读回。

[local、global、saveNeeded](~Badges#local,global,saveNeeded)分属本局集合、跨局集合与待写标志。[reset](~Badges#reset)只清本局，再尝试加载全局。[保存本局](~Badges#saveLocal,store)将枚举转为名字数组，顺序不作规则；[恢复](~Badges#loadLocal,restore)以新集合替换，逐项忽略未知名并去重。但[取不到数组](^utils/Bundle#getStringArray)返回 `null`，取长度在逐项捕获之外；整个子包缺失会走前述重置，包存在却缺数组则会失败。[文件名与键](~Badges#BADGES_FILE,BADGES)相互独立；[全局加载](~Badges#loadGlobal)只在集合为空引用时读私有文件，任何异常都缓存为空集合，此后不会因为集合没有成员就重试。

- [标题](~scenes/TitleScene#L41-L41)和[开局场景](~scenes/StartScene#L59-L59)主动加载。[监听字段](~Badges#loadingListener)由[开局场景注册、销毁时清除](~scenes/StartScene#L166-L180)，回调只在场景仍为自己时无淡入重开；[加载方法](~Badges#loadGlobal)没有调用它。[查询](~Badges#isUnlocked)直接问全局集合，不负责初始化；[撤销](~Badges#disown)先加载，删除后即便原来没有也标待写，不动本局。
- [拾取精通书](~items/consumables/TomeOfMastery#doPickUp)先[按当前英雄职业授予](~Badges#validateMastery)，仅首次加入全局才标待写，然后才调用父类拾取。因此满包也可能解锁。下次[初始化英雄](~actors/hero/HeroClass#initHero,masteryBadge)按同一对应关系直接收书；[天狗死亡](~actors/mobs/Tengu#die:76-95)未解锁给书，否则给蛋，[自动收集](~items/Item#autocollect)关闭时只是落地，不会立即授予。[职业图案](~scenes/StartScene#L318-L324)和[精通标签](~windows/WndClass#L37-L46)也按全局状态选。
- [救援查询与授予](~Badges#checkOtilukeRescued,validateOtilukeRescued)只按本局判重，第一次先加入本局，再[尝试加入全局](~Badges#displayBadge)，空参数或已全局解锁都不标新变化，也不弹通知。[对话](~actors/mobs/npcs/OtilukeNPC#interact)已救时讲另一段话；未救且首次又没信标时记救援、改首次标志、给信标并尝试自动收护符，其余未救情形也记救援，但和已救分支一样直接掉护符。三路都只在 `orbObtained` 为假时给护符，最后统一置真并返回假。[城镇](~levels/TownLevel#L121-L129)本局已救且没找到该角色时仅空格才补人，格子被占仍改出口为雕像；[信标](~items/TownReturnBeacon#actions)在 55 层且返回点更深时反而要求本局未救才加返回动作。
- [开局场景销毁](~scenes/StartScene#destroy)、[地面场景销毁](~scenes/SurfaceScene#destroy)、[游戏场景销毁和暂停](~scenes/GameScene#destroy:395-398,pause)请求[保存全局](~Badges#saveGlobal)；暂停先存游戏，前者抛出输入输出异常会跳过后者。无待写就返回；否则写私有再写外部副本，关流后清标志。外层捕获输入输出异常时仍待写，但[两个底层写方法](^utils/Bundle#write,writeext)也会自行返回假，上层忽略返回值，此时仍可能清标志。
