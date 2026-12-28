# 放闪电的守卫和持武器的哨兵

遇到守卫时，先分清两件事：能不能打到，以及何时扣血。五种会飞的守卫先检验弹道，贴身时改用普通攻击；放闪电时，即使还在等画面，命中和扣血也已经算完。[鱼池守卫](~FishProtector#canAttack,doAttack,call)与[普通攻击](~Mob#doAttack,onAttackComplete)的完成通知不能互换。三种持武器的哨兵都从被动状态开始，但[矿井哨兵](~MineSentinel#act)可以在普通行动前换位置，[推箱子哨兵](~SokobanSentinel#act)则可能移动后直接返回，不走普通行动。

## 谁把守卫放进关卡

[怪物选择表](~Bestiary#mobClass:188-217,mobClass:255-255)在深度 27、28、29、30 分别把森林、墓地、鱼池、宝库守卫和当地另一种怪搭配，守卫的权重是 0.05，另一种是 1；[按总权重抽取](~Random#chances:41-60)，不是直接取 5%。深度 33 只有飞行守卫，仍走选择过程。[初次生成和补怪](~Bestiary#mob,mutable)都先选类，补怪还会抽一次是否变种，这五类没有替换项。两条路径都调用无参构造，实例化异常转成 `null`；选类本身在捕获范围外。下面的生成者直接写怪物字段，不会把空结果当作一次正常的跳过。[初次放置](~FieldLevel#createMobs)、[补怪](~FieldLevel#respawner)

- [深度和地图](~Dungeon#L247-L314)确定后，[田野](~FieldLevel#createMobs,respawner)、[战场](~BattleLevel#createMobs:194-202,respawner:217-224)、[宝库](~VaultLevel#createMobs,respawner)初次生成保留构造时的追击状态；数量不足时补出的怪改为游荡，英雄还活着且位置不是 −1 才加入。三处用[随机重生格](~Level#randomRespawnCellMob)，反复抽到可走、英雄看不到且 `Actor.findChar` 查不到角色为止；查的是[当前调度中的角色](~Actor#findChar)，不是刚填的关卡怪物集合，不能额外假设初次放置互斥。
- [渔场](~FishingLevel#createMobs,randomRespawnCellFishMob,respawner)也区分初次追击和补怪游荡，但只抽到地图地形是水为止，不筛可见性或占用。没有合格格时，这两种取格函数都不会主动返回 −1。[取格循环](~Level#randomRespawnCellMob)
- [深度 33 的裂隙](~Dungeon#L376-L389)走[普通楼层生成](~ChasmLevel#createMobs,nMobs)：[按房间抽可走且无怪的点](~RegularLevel#createMobs:185-225)，第一只标为初始生成，同房另抽成功的第二只没写这个标记。不能把[通用补怪器](~Level#respawner)当成必然持续刷新：在 33 层需已清层且数量不足，还要英雄活着、落点有效且距英雄至少四格；[死亡触发清层](~Mob#die:582-586)的深度范围并不含 33。
- 另一个入口不是地图生成：[羊群魔杖](~WandOfFlock#onZap:58-88)尝试放完羊后，只在深度 51 至 54 取重生格，严格大于 0 才调[飞行守卫的生成方法](~FlyingProtector#spawnAt,SPAWN_DELAY)并发两条警告。方法自己不检查格号，直接赋位置和追击状态，返回新对象；调用者不接返回值。[带延迟的加入](~GameScene#add:615-619)立即登记怪物、[按当前行动时间加 0.2 排程](~Actor#addDelayed,add:250-269)并建精灵，延迟的不是占格。普通补怪用[无延迟加入](~GameScene#add:609-613)，建层时仅加入集合的怪由[初始化](~Actor#init)和[场景创建](~GameScene#L185-L190)接管。

## 从选敌到闪电结束

[角色行动](~Char#act)把自己的视野写进共享数组，[怪物行动](~Mob#act:157-185,chooseEnemy)取走警觉标志，麻痹则清除见敌标志、花一拍返回；否则选敌，正常可选英雄或可见友军，距离相同偏向英雄，恐惧和狂乱能改选。只有敌人存在、活着、在当前视野内且隐身计数不为正，才算看见。[追击](~Mob#act:914-940)还要求没被对方魅惑并且 `canAttack` 成功；否则看得见就更新目标格，有目标且能靠近便按速度花时间移动，走不了则花一拍、改为游荡并重抽目的地。

五类都用 [MAGIC_BOLT](~Ballistica#MAGIC_BOLT,build:77-103,collide) 从自己射向敌人，要求第一次碰撞格就是敌人格。它会碰角色和地形，不是无条件停在指定终点；进入不可走也不可避让的墙时先记前一格。所以即使近战也不能省掉前面的弹道判断。[距离](~Level#distance)取横纵差绝对值的大者；[飞行守卫](~FlyingProtector#canAttack)还要求小于三，实际远射只剩距离二。[鱼池](~FishProtector#canAttack)、[森林](~ForestProtector#canAttack)、[墓地](~GraveProtector#canAttack)、[宝库](~VaultProtector#canAttack)没有这个附加上限。

### 距离不超过一：等攻击动作再打，或直接打

[五类都沿用的近战方法](~Mob#doAttack,onAttackComplete,attackDelay)只看攻击者格上的 `Dungeon.visible`。可见就开始攻击动作，花费攻击延迟并返回假；[精灵正常完成攻击](~CharSprite#onComplete:424-441)后，对怪物当前的 `enemy` 执行攻击，再由[角色完成方法](~Char#onAttackComplete)交还行动权。不可见则先攻击，再花费延迟，返回真。三类哨兵也走这里，只是[能否攻击](~Mob#canAttack)直接看相邻，延迟取武器而不是默认一拍。

[普通攻击](~Char#attack:124-166,attack:186-205,hit)先抽攻击与防御，非魔法不加倍；命中后通常先抽对方减伤再掷自身伤害，差值最低为零，依次运行攻击方和防御方的附加效果。若对方已死就中止后面的普通扣血，否则把攻击者对象当伤害来源；可见战斗的音效、落空提示及死亡报告另看双方任一格的 `Dungeon.visible`。[怪物防御](~Mob#defenseSkill,defenseProc,aggro)在没看见敌人或麻痹时技能为零，遇英雄偷袭还有单独修正；受击可改选更近目标，但 `aggro` 本身不让被动哨兵进入追击。

### 距离更远：先结算，再交还行动权

以下步骤以[鱼池守卫](~FishProtector#doAttack,TIME_TO_ZAP,TXT_LIGHTNING_KILLED)为例，其余四种的差异见下节。

1. 可见性取 `Level.fieldOfView` 的起点或终点，不取英雄视野。正常由追击进入时，敌人格已经通过视野检查，所以即便英雄看不见这场战斗也会发起 `zap`。[视野计算](~Level#updateFieldOfView:1348-1386)、[追击入口](~Mob#act:914-918)、[发射顺序](~FishProtector#doAttack:75-83)
2. 先按两拍调用 `spend`，实际累计的时间还受迟缓、寒冷、速度和急速状态影响；再做[魔法命中](~Char#spend,hit)，先抽攻击，再抽防御，攻击抽值加倍后大于等于防御即命中。没中只显示目标的闪避文字，不抽伤害。[落空和返回](~FishProtector#doAttack:103-108)
3. 命中才用[双参数整数随机](~Random#Int:29-31)抽下含上不含的伤害。目标站在水里且不飞时乘 1.5，复合赋值转回整数；直接以[电击对象](~LightningTrap#LIGHTNING)调用目标的 `damage`，不经过普通攻击的减伤掷骰和双方附加效果。然后才发火花和闪白，若目标就是英雄还震屏。[命中分支](~FishProtector#doAttack:83-102)
4. [英雄受伤](~Hero#damage:1257-1283)可能因时间静止直接返回，也可能中断休息、经过披风和坚韧修正再扣盾和血。祝福重生物品能在[死亡处理](~Hero#die:1659-1705)内恢复生命；闪电代码检查的是返回后是否仍死亡，死了才用守卫名字写失败说明和该类缓存的 `kill` 消息。[失败处理](~Dungeon#fail)记说明，背包无重生物品才提交失败排名，尝试保存并吞掉保存异常。[闪电死亡判断](~FishProtector#doAttack:93-101)
5. `doAttack` 返回的是可见性的反值，不是命中结果。不可见不发射动画、直接返回真；可见时不管是否打中，都返回假。[鱼池](~FishProtectorSprite#zap)、[飞行](~FlyingProtectorSprite#zap)、[森林](~ForestProtectorSprite#zap)、[墓地](~GraveProtectorSprite#zap)、[宝库](~VaultProtectorSprite#zap)精灵都把自身绑定的守卫当回调交给[闪电特效](~Lightning#Lightning:31-33,Lightning:47-60,update:65-72)，同时转身播放动作。闪电建立时放声音，剩余时间减到负值才移除特效并调回，不是等近战动画。另有[露珠精灵](~DewProtectorSprite#zap)也把角色转成飞行守卫，但[飞行守卫初始化](~FlyingProtector#L32-L42)指定的是自己的精灵。
6. [鱼池](~FishProtector#call)、[飞行](~FlyingProtector#call)、[森林](~ForestProtector#call)、[墓地](~GraveProtector#call)、[宝库](~VaultProtector#call)的回调只调 `next`，绝不再扣血。[调度器](~Actor#next,processing,process:186-235)在返回假时暂停，`next` 仅在自己仍是当前行动者时清空它；[场景更新](~GameScene#update:429-441)在没有当前行动者且英雄活着时启动或唤醒处理线程。返回真也不保证马上再动：英雄死了会停，轮到仍在移动的角色会等移动完成。

### 五种守卫各自决定什么

它们都从消息取名字和 `desc` 说明，起始飞行、追击，各自初始化生命、防御、经验和精灵。[查看怪物](~WndInfoMob#L20-L27)时才取说明；[发现敌人或受召唤](~Mob#act:840-852,act:875-885,beckon,notice,yell)会显示警觉标记，四类还会喊话。初始就是追击不等于生成时自动喊话。[普通伤害的随机区间](~Random#NormalIntRange)取两次随机数的平均来偏向中间，包含上限，与远射的 `Int` 不同。

- [森林守卫](~ForestProtector#ForestProtector,L30-L44,damageRoll,attackSkill,dr,notice,description)近战区间、命中技能和减伤固定，警觉后喊 `leave`。[闪电](~ForestProtector#TIME_TO_ZAP,TXT_LIGHTNING_KILLED,doAttack)的两端分别加弓手击杀数除以十、五的整数商，近战不加。
- [墓地守卫](~GraveProtector#GraveProtector,L30-L43,damageRoll,attackSkill,dr,notice,description)用 `notice` 喊话，命中和减伤固定；普通掷伤与[闪电](~GraveProtector#TIME_TO_ZAP,TXT_LIGHTNING_KILLED,doAttack)的基础区间不同，两者都按相同除数加骷髅击杀数。计数来自[弓手死亡](~Ghost#die:640-641)和[苔藓骷髅死亡](~MossySkeleton#die:64-65)，由[统计对象](~Statistics#archersKilled,skeletonsKilled,L36-L37,L77-L78,L98-L99)重置、保存和恢复，攻击时读取，不是建怪时固定。
- [鱼池守卫](~FishProtector#FishProtector,L30-L43,damageRoll,attackSkill,dr,notice,description)和[宝库守卫](~VaultProtector#VaultProtector,L29-L42,damageRoll,attackSkill,dr,notice,description)都喊 `leave`，分别使用固定的普通区间、命中技能和减伤；[鱼池闪电](~FishProtector#doAttack:83-88)和[宝库闪电](~VaultProtector#TIME_TO_ZAP,TXT_LIGHTNING_KILLED,doAttack)也各有固定区间，不读取当地击杀数。
- [飞行守卫](~FlyingProtector#FlyingProtector,L32-L42,damageRoll,attackSkill,dr,description)建怪时按层深定生命和防御，攻击技能和减伤在调用时再读层深；普通伤害和[远射伤害](~FlyingProtector#TIME_TO_ZAP,TXT_LIGHTNING_KILLED,doAttack)的区间固定。它沿用[父类警觉与空掉落配置](~Mob#notice,loot,lootChance)，不像前四种预置紫露珠。

[森林](~ForestProtector#RESISTANCES,resistances,L130-L132)、[墓地](~GraveProtector#RESISTANCES,resistances,L129-L131)、[宝库](~VaultProtector#RESISTANCES,resistances,L128-L130)、[飞行](~FlyingProtector#RESISTANCES,resistances,L133-L135)各自返回本类共享的电击抗性集合；[鱼池](~FishProtector#RESISTANCES,resistances,L130-L133)另列隐身类。但[按抗性识破隐身的代码已注释](~Mob#act:174-185)，不能因此让它看见隐形敌人。电击抗性也不是免疫，实际效果见下文受伤顺序。
