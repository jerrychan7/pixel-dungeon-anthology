## 三种哨兵从哪里来，武器怎样决定攻击

- [普通哨兵](~Sentinel#Sentinel:24-24,L27-L33)出现于两种完全不同的格子。[大厅画师](~HallsPainter#L46-L57)在 24 层把出口改成余烬，设封层标志，原地放哨兵；[裂隙生成物品时](~ChasmLevel#createItems:133-141)则对没有物品堆的特殊空地逐格作概率判断，没再查有没有怪。前者是封路，后者不封路。[英雄下楼](~Hero#L944-L948)会检查封层标志。
- [矿井哨兵](~MineSentinel#MineSentinel:38-38,L41-L49)和普通哨兵用同一种精灵，但另加邪恶属性。[矿井首领层](~MinesBossLevel#createMobs:268-283)扫描地图，普通推箱羊标记放它，角落羊标记放的是塔；先加集合再赋位置，不是立即调度。
- [推箱子哨兵](~SokobanSentinel#SokobanSentinel:22-22,L25-L33)有自己的精灵，基础速度减半。[城堡](~SokobanCastle#createMobs:568-572)、[传送关](~SokobanTeleportLevel#createMobs:569-578)、[谜题关](~SokobanPuzzlesLevel#createMobs:567-583)分别按各自宽度换算固定坐标放一、二、一只；谜题关另外两处构造在块注释中。

### 构造不是从一张武器表挑一项

三类各有私有 `weapon`。每次重试都调用[按类别生成](~Generator#random:385-407)，先把武器类别在生成器里的权重减半，再[按起始力量加已计数的力量药水数](~Generator#randomWeapon:450-455,randomWeapon:457-474)比较两个分别抽取并完成随机化的候选，力量需求同样接近就取第二个。生成异常可能返回 `null`，和非近战武器一样被 `instanceof` 短路排除，不会访问空对象的等级。没有重试上限，不能先过滤武器表或只消耗一次随机。[普通构造](~Sentinel#weapon,Sentinel:37-52)、[矿井构造](~MineSentinel#weapon,MineSentinel:55-71)、[推箱子构造](~SokobanSentinel#weapon,SokobanSentinel:37-55)

[武器随机化](~Weapon#random)本身就可能连续抽出三级升级，[近战随机化](~MeleeWeapon#random)还可能附魔；通过等级门槛后，哨兵仍先[鉴定](~Item#identify)，再[指定附魔](~Weapon#enchant:227-231,random:389-396,randomLow)，再强化。附魔实例化失败能返回空，这里没有重抽附魔的循环。[按次数强化](~Item#upgrade:326-332)是反复动态调用无参升级，不只改等级；例如[近战武器](~MeleeWeapon#upgrade:38-40,upgrade:43-49)还改力量需求和伤害两端，[物品升级](~Item#upgrade:314-324)解除诅咒并更新快捷栏。

- [普通哨兵](~Sentinel#Sentinel:40-51,damageRoll,attackSkill,attackDelay,dr,attackProc,description)接受非负等级，普通附魔后升三次，生命与基础防御按构造时层深算。伤害用当前武器上下限，攻击技能是层深加九再乘武器精度并向零截断，减伤取当前层深。
- [矿井哨兵](~MineSentinel#MineSentinel:58-69,damageRoll,attackSkill,attackDelay,dr,attackProc,description)也接受非负等级，用低档附魔后升十次。生命随层深增加，但防御里的 [adj(1)](~Mob#adj) 因各分支没有 `break` 一直落到默认值一，基础防御实际是 21。掷伤前上下限各翻倍，攻击技能为三十加两倍层深再乘精度截断，减伤固定。
- [推箱子哨兵](~SokobanSentinel#SokobanSentinel:40-54,damageRoll,attackSkill,attackDelay,dr,attackProc,description)要求抽到的武器已经至少三级，普通附魔后再升五次；初始生命、防御和攻击技能固定，不乘精度。伤害直接按武器范围掷，减伤取当前层深。

三者的延迟都直接读 `DLY`，不按移动速度缩放；说明把[带附魔的武器名](~Weapon#name)代入 `desc`。命中后的 `attackProc` 把自身、敌人与扣减伤后的整数传进[武器处理](~Weapon#proc)，保留附魔等副作用，返回传入的伤害而不是另掷一次。三类的[普通](~Sentinel#attackDelay,description,attackProc)、[矿井](~MineSentinel#attackDelay,description,attackProc)、[推箱子](~SokobanSentinel#attackDelay,description,attackProc)实现均如此。

## 哪些事会惊动哨兵

[被动状态](~Mob#act:988-991)每次清掉见敌标志并花一拍。[普通](~Sentinel#beckon,damage)、[矿井](~MineSentinel#beckon,damage)、[推箱子](~SokobanSentinel#beckon,damage)都忽略 `beckon(cell)`，却在 `damage` 一开始就把被动改为追击，即使传入零或稍后免疫也一样。普通哨兵还有独立的[行动和销毁处理](~Sentinel#act,destroy)：每次行动前英雄能看到它所在格就登记雕像，销毁前移除。[日志](~Journal#add,remove)按特征和当前深度去重，不按对象计数；同层一只销毁能暂时移掉另一只的记录，后者再可见行动才会补回。

[警报陷阱](~AlarmTrap#trigger:22-22)、[蝙蝠死亡](~BrownBat#die:85-85)、[塔受击](~Tower#damage:76-76)、[拾米](~Rice#doPickUp:116-116)、[拾种子](~Wandmaker#doPickUp:321-321)传陷阱、敌人或英雄的位置，对哨兵都不改目标；飞行的五类则沿用[父类](~Mob#beckon)，先警觉，不在追击就改游荡，再写目标。不能因此认为哨兵完全不受[狂怒卷轴](~ScrollOfRage#doRead:29-35)影响：它遍历怪物快照，呼唤后对视野内的怪另施狂乱，[成功挂上时](~Mob#add:273-285)切为追击，矿井哨兵则免疫该状态。[添加状态](~Buff#attachTo,append:58-66,prolong)即使返回了对象也不代表已挂上，底层 `append` 没检查 `attachTo` 的布尔结果。

[饭团](~RiceBall#proc)和[饺子炸弹](~DumplingBomb#L125-L163)的排除名单都明确列了普通哨兵和 `FlyingProtector`，不是按精灵或 `flying` 字段排除。其余六类可进入先尝试困倦、再看生命比例传送的分支；两处 `HP / HT` 都是整数除法，正常受伤后即使还有九成血也过不了正数门槛。饭团用 `randomRespawnCell`，炸弹用 `randomRespawnCellMob`，最终 −1 就警告，成功直接重设位置和精灵可见性。矿井哨兵因免疫睡眠，[困倦](~Drowsy#attachTo,act)不会挂上，但物品没用其返回值阻止传送；对其他怪，困倦轮到时再尝试[魔法睡眠](~MagicalSleep#attachTo)，成功使怪物睡眠并增加麻痹计数。

### 矿井哨兵：先伤同伴，再决定是否传送

[矿井行动](~MineSentinel#act:90-109)在父类检查麻痹以前运行。若在追击，依次按八邻偏移查角色，只在找到同类时抽 `Int(20)`；首次抽到零就以自己为来源打它一点，随后检查对方是否仍被动，再停止扫描。这里的 `PASSIVE` 和 `HUNTING` 是**发起者**的[实例状态对象](~Mob#HUNTING,PASSIVE)，不是共享枚举。正常被动邻居在[自己的受伤入口](~MineSentinel#damage)就切到自己的追击对象；不能把后面的比较改成无条件给邻居写入发起者的状态。

[是否靠近英雄](~MineSentinel#heroNear)检查[随地图宽度重建的 25 个偏移](~PathFinder#setMapSize:60-65)，包括中心，不是视线检查。它逐格用[角色查找](~Actor#findChar)比线性位置和英雄类型，没有坐标裁边，查不到就返回空；不要改成读地图数组或比较欧氏距离。[换层](~Dungeon#L745-L749)先更新寻路尺寸再初始化角色。

- [靠近分支](~MineSentinel#act:109-127)依次判断英雄不近、随机小于一半、正在追击。远处的被动哨兵也会消耗这次抽取。进入后按英雄八邻顺序收集无人且可走或标为 `avoid` 的格，有候选才[从列表随机取一个](~Random#element:110-115)。列表空也已进入该分支，不再尝试回血。
- 只有前一条件整体失败才走[逃离分支](~MineSentinel#act:127-147,REGENERATION)：生命严格低于上限整数除四，第二次概率检查成功，且不是被动，才至多调用二十次[随机重生格](~Level#randomRespawnCellMob)。全为 −1 不移动也不加血；基类却在函数内部一直抽到合格，矿井关没有另写这个方法，故外层次数保护不了完全无空位的地图。成功换位后直接加一百点，不截到上限。
- 两条成功路径都在旧格发光、直写新位置、放置精灵并取新格英雄可见性，不调[普通移动及踩格](~Mob#move)，不额外花时间。[末尾照常调用父类](~MineSentinel#act:118-147)，所以可以传到英雄旁边后同轮出手，也可能换完位置才因[麻痹](~Mob#act:157-172)停下。

### 推箱子哨兵：丢失目标时可能免费移动

[行动开头](~SokobanSentinel#act)先刷新自身视野并选敌。被动时若敌人死亡、不可见或隐身，反而切到追击，然后进入[父类行动](~Mob#act:157-185,chooseEnemy)，会再刷新视野，未麻痹才重新选敌；被动而能看见敌人则不作这一转换。子类的两处判断直接读 `enemy.isAlive()`，没有父类的空值保护，通常由选敌时加入英雄保证有候选。

已经追击而失去目标时，先切游荡，再反复写[随机可走目的地](~Level#randomDestination)。[第 100 次](~SokobanSentinel#act:127-139)仍抽目标，但直接返回真，所以最多尝试 99 次靠近；成功则调[移动精灵](~Mob#moveSprite)后返回真。两条路都不调用父类，不检查父类麻痹，也不在这里花行动时间。返回真只表示能继续调度，不会替它补一拍；下次被选时已经是游荡。[正常游荡和追击](~Mob#act:875-900,act:914-939)才在靠近成功后按速度支付移动时间。

[靠近](~SokobanSentinel#getCloser)在缠绕时直接失败，否则把水域数组和当前视野交给[寻一步](~Dungeon#findStep)。相邻目标必须无人且是水或 `avoid`；远处则以水为底，飞行或狂乱才并入 `avoid`，再屏蔽看得见的角色。[距离图](~PathFinder#buildDistanceMap:155-197,getStep)从目标倒推，起终点相同或无路返回 −1；终点可作为起算点，不等于必须是水。哨兵最终还会拒绝 `avoid` 这一步。通过才调[移动](~Char#move)，眩晕可能改向或原地返回，`getCloser` 仍返回真；[非飞行怪还按最终位置踩格](~Mob#move)，可触发[陷坑或陷阱](~Level#mobPress:1235-1265)。

## 受伤时先看谁打的，再看免疫和抗性

[矿井哨兵受伤](~MineSentinel#damage)在交给父类前，除来源是遗物近战武器或 `JupitersWraith` 实例外，一律把伤害改成 `Random.Int(1, Math.round(dmg * .25f))`，不是直接除四。[双参数实现](~Random#Int:29-31)即使上界不大于下界也抽一次，乘差值再向零截断。例如传入零或一，上界零，结果仍是一；传入八，上界二，结果也只可能是一。传入负值没有额外钳制，不能套用[单参数的非正数保护](~Random#Int:25-27)。

- [英雄触发武器](~Hero#attackProc:1195-1201)和[普通攻击末尾](~Char#attack:138-160)是两件事。前者可由[遗物近战武器](~RelicMeleeWeapon#proc:126-144)另打一次以武器为来源的伤害，这一击例外；[链锯](~Chainsaw#Chainsaw:23-23,proc)也另打，但它继承普通近战武器，仍会被改伤。矿井的[邪恶属性](~MineSentinel#L45-L49)还会让[叉勺](~Spork#proc)和[皇家叉勺](~RoyalSpork#proc)各自触发额外伤害，也不例外。若目标还活着，普通扣血来源仍是攻击者，不能因装备了遗物就让整击绕过减伤。
- [JupitersWraith 的命中处理](~JupitersWraith#proc)对矿井哨兵把传给父类的局部伤害乘四，方法无返回值，不直接把普通攻击的整数改为四倍；[爆炸](~JupitersWraith#doExplode)另算伤害，正数才以武器自身为来源扣血，这次绕过改伤，之后还可能麻痹幸存者。

[怪物受伤](~Mob#damage)处理恐惧、睡眠和警觉，再由[角色受伤](~Char#damage)检查存活，解冻和解除魔法睡眠，按来源的**精确运行时类**先判免疫归零，否则命中抗性才在零到伤害间含两端重抽。之后处理麻痹、护盾、生命、伤害提示和死亡。活着时来源 `null` 会在 `getClass()` 失败，不等同于[掉坑直接调用 `die(null)`](~Chasm#mobFall)。

[普通](~Sentinel#RESISTANCES,IMMUNITIES,L148-L153,resistances,immunities)和[推箱子](~SokobanSentinel#RESISTANCES,IMMUNITIES,L168-L173,resistances,immunities)分别维护静态集合，抗毒气、中毒状态和死亡附魔，免疫吸血附魔。[矿井](~MineSentinel#RESISTANCES,IMMUNITIES,L231-L245,resistances,immunities)保留这些抗性，免疫另含死亡附魔、毒气、恐惧、狂乱、魅惑、睡眠、燃烧、灵能爆破卷轴和眩晕。毒气和死亡附魔两边都有，先免疫便不再抽抗性；但矿井自己的改伤抽取已发生。[毒气](~ToxicGas#L35-L35)、[中毒](~Poison#L56-L56)、[死亡附魔](~Death#proc:34-34)、[灵能爆破](~ScrollOfPsionicBlast#L41-L41)都能把自身作为来源。名单不是所有效果的统一开关：[普通武器的吸血处理](~Leech#proc:27-51)直接给攻击者加血，不走防守者的伤害来源检查；[状态附着](~Buff#attachTo)则检查免疫而不检查抗性。
