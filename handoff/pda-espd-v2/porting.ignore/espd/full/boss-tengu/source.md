# 天狗的跳跃和逃脱、盗贼的偷窃和首领战

监狱天狗死后，开门和生成逃跑的天狗是两件事：先掉骷髅钥匙解锁，再移除原怪，最后才试着在原位放新怪。[天狗](Tengu#die) [监狱](levels/PrisonBossLevel#drop) 同样，盗贼首领关里写入 `banditkingkilled` 的是 `ThiefKing`，不是两个 `BanditKing`；日记检查的是这个标记，不是场上还有几只怪。[出场](levels/ThiefBossLevel#press) [死亡](ThiefKing#die) [返回](items/teleporter/OtilukesJournal#execute:220-228)

## 哪些关卡会生成它们

- 普通层按深度和权重抽类，4、6–9 层可出盗贼，7、8 和未开启叉勺任务的 9 层可出刺客；第 9 层 `sporkAvail` 为真时换成含强盗王的小表。[抽取](Bestiary#mobClass:79-118,mobClass:255-255) 初建时轮流选打乱的房间，格子无怪且可走才加入，首只设 `originalgen`，同房额外抽出的第二只没有这句。[初建](levels/RegularLevel#L198-L224) 在上述深度，普通补怪要已清层且未满员，先生成游荡怪，再验英雄存活、位置有效且离英雄至少四格；`mutable` 比 `mob` 多一次变种判定，其中盗贼有 1/30 换成强盗。两种工厂实例化异常都返回空，调用点直接写字段，不能推断成自动重试。[补怪](levels/Level#L526-L542) [工厂](Bestiary#mob,mutable)
- 鼠王交互有一支在最深层超过 10、箱子数足够且没有叉勺时开启标记，箱子不足的分支关闭它；深度小于 25 时构造强盗王就清标记，早于关卡验格，甚至未成功放置也可改变下次抽取。[鼠王](npcs/RatKing#L70-L79) [构造](BanditKing#L22-L43) [验格顺序](levels/RegularLevel#L207-L214) 第 41 层直接按表取强盗王，抽非入口的标准房间放置，不设补怪者。[选层](root/Dungeon#L656-L658) [表](Bestiary#mobClass:226-229) [生成](levels/ThiefCatchLevel#createMobs,respawner)
- 城市在放置物品、调用小恶魔任务之后，第 19 层额外造一只金币贼，随机格返回 −1 就继续取；第 30 层则与金库守卫同表，金库初建逐只重试无效格，补怪时只尝试一次且要求英雄活着。[城市](levels/CityLevel#createItems,spawnGoldThief) [抽取](Bestiary#mobClass:200-204) [金库](levels/VaultLevel#createMobs,respawner)
- 第 10 层英雄首次踩进前八行，监狱置锁定和已进入，加入游荡天狗、立即警觉并踩格，再锁门、搬动非留守宠物和幽灵英雄、刷新视野。这里随机目的地反而在可走时继续抽，不能照一般寻路修正。[抽取](Bestiary#mobClass:115-118) [监狱](levels/PrisonBossLevel#press,randomDestination) `isUnique` 显式列出这只天狗，不是按首领属性判断；不能据此把其他两个天狗并进同一个类。[判定](Bestiary#isUnique)
- 日记添加页时对所选 `JournalPage` 消耗两单位时间，拆出一件，按 `room` 开启 `rooms`、`firsts`。天狗钥匙是第 16 页；界面第 16、13 项分别产生天狗、古币传送模式，经 `portal(11)`、`portal(12)` 新建第 36、40 层，从入口进场。[添加](items/teleporter/OtilukesJournal#execute:335-337,L394-L415) [钥匙](items/teleporter/TenguKey#L7-L13) [选择](windows/WndOtiluke#L587-L598) [换层](scenes/InterlevelScene#L233-L238,portal:490-505) [新建](root/Dungeon#newTenguHideoutLevel,newThiefBossLevel)
- 巢穴若已击杀便跳过生成，否则按表取 `TenguDen`，重抽到标准房间，再重抽到非实心格，直接入集合，不调用 `spawnAt`，没有补怪者。[抽取](Bestiary#mobClass:222-225) [巢穴](levels/TenguDenLevel#createMobs,respawner) 盗贼首领层则是英雄首次走出入口房才生成三只游荡怪：盗贼王随机落在房外可走格，前二十次符合前两项但可见的候选被拒，两个强盗王固定在中线两侧；不查重叠，按王、左右护卫的代码顺序加入，可见的盗贼王立即警觉并淡入，最后刷新视野。[竞技场](levels/ThiefBossLevel#press,outsideEntraceRoom)

## 一次攻击什么时候结算

[角色行动](actors/Char#act)先重算这只怪的 `Level.fieldOfView`；[怪物行动](Mob#act,chooseEnemy)清警报，麻痹时花一拍跳过，否则选敌，存活、视野内且非隐形才算看见。恐惧可指定来源，狂乱可随机选怪，通常在可见盟友和英雄中取最近、同距偏向英雄，所以 `enemy` 不一定是英雄。[追击](Mob#act:914-940)只有看见、未被目标魅惑且可攻击才调 `doAttack`；否则按最后目标接近，失败花一拍转游荡并另取目的地。[游荡](Mob#act:875-900)也能从发现敌人转为追击，或对旧目标执行 `getCloser`。

盗贼、强盗、强盗王和金币贼用[相邻攻击](Mob#canAttack)；[监狱天狗](Tengu#canAttack)用 `cast(pos, enemy.pos, false, true)`，沿途写共享轨迹，不可走且非可避格返回前格，挡视线或有角色则停在该格，结果必须是敌人格。[旧射线](mechanics/Ballistica#cast) [巢穴天狗](TenguDen#canAttack)、[逃跑天狗](TenguEscape#canAttack)、[刺客](Assassin#canAttack)、[盗贼王](ThiefKing#canAttack)改用 `MAGIC_BOLT` 的首次碰撞格，同样要求等于敌人格；这一路径不要求在指定目标处停止，碰撞位置只记第一次。[标志与碰撞](mechanics/Ballistica#MAGIC_BOLT,L80-L99,collide)

[普通攻击](Mob#doAttack,attackDelay,onAttackComplete)只看攻击者格的 `Dungeon.visible`：不可见立即调用 `attack`，可见先启动精灵攻击；两者都随后花攻击延迟，前者返回真，后者返回假等回调。基础延迟一拍，[刺客](Assassin#attackDelay)为四分之三拍，[盗贼及子类](Thief#attackDelay)和[金币贼](GoldThief#attackDelay)为半拍；减速、寒冷、速度及急速还影响实际记时。[时间换算](actors/Char#spend)

可见近战走[普通动画结束](sprites/CharSprite#onComplete:424-435)，可见远程则在发射时按格找人，注册弹丸结束回调后就独立抽状态，不等命中。三种天狗的手里剑依次抽半时长缓慢、麻痹；刺客的手里剑只抽全时长缓慢；盗贼王的飞镖依次抽半时长缓慢、中毒，抽中毒再取时长乘目标系数。三者近战都委托父类；不可见攻击完全绕过这些抽取。[天狗](sprites/TenguSprite#attack) [刺客](sprites/AssassinSprite#attack) [盗贼王](sprites/ThiefKingSprite#attack) `affect` 复用或新建状态，带时长的重载调用 `spend`，`prolong` 则调用 `postpone`，毒的 `set` 直接覆盖剩余量。[状态接口](buffs/Buff#affect:75-82,affect:84-89,prolong) [毒](buffs/Poison#set,durationFactor)

弹丸回调调用的是 `ch.onAttackComplete()`，此时才攻击怪物的 `enemy`，随后 `next` 只在当前行动者就是自己时清空它；场景更新确认没有行动者且英雄活着才启动或唤醒调度线程。`ThiefKing` 虽实现 `Callback`，自己的 `call` 仅调 `next`，不能拿来代替飞镖回调。[盗贼王](ThiefKing#ThiefKing,call) [飞镖](sprites/ThiefKingSprite#attack:80-88) [结算](Mob#onAttackComplete) [继续](actors/Char#onAttackComplete) [调度](actors/Actor#next,processing,process:202-238) [场景](scenes/GameScene#update:429-440)

[命中与伤害](actors/Char#hit,attack:124-160)先按攻击技能、防御技能各抽一次，普通攻击前者不小于后者即中；狙击手英雄持远程武器可跳过护甲，否则先在零至 `dr()` 间抽减伤，再抽 `damageRoll()`，差值最低为零。即使为零也先走攻击方 `attackProc`、再走防守方 `defenseProc`，目标已死则中止，否则才送入 `damage`。怪物没看见敌人或已麻痹时防御技能为零，否则还可能受英雄精准戒指影响。[防御](Mob#defenseSkill:451-464)

- [天狗](Tengu#Tengu,L41-L52,attackSkill,damageRoll,dr)、[逃跑天狗](TenguEscape#TenguEscape,L34-L45,attackSkill,damageRoll,dr)、[巢穴天狗](TenguDen#TenguDen,L33-L44,attackSkill,damageRoll,dr)是三个独立的不死首领，前两者攻击技能与伤害范围相同，护甲不同；逃跑者基础速度减半、经验为零，巢穴者提高命中、伤害上限和护甲。三者和[刺客](Assassin#Assassin,L23-L31,damageRoll,attackSkill,dr)都固定攻击技能与护甲上限，伤害用两次随机的 `NormalIntRange`；刺客构造时就另抽一次该分布决定生命上限。[随机数](utils/Random#NormalIntRange)
- 四者各自返回静态集合，内容都是毒气、毒、死亡附魔和灵能爆震卷轴；[飞行的不死盗贼王](ThiefKing#L25-L38,damageRoll,attackSkill,dr,RESISTANCES,L105-L107,resistances)同样固定技能、随机伤害、固定护甲，但只抗闪电陷阱的 `Electricity`。[天狗](Tengu#RESISTANCES,L197-L202,resistances) [逃跑者](TenguEscape#RESISTANCES,L178-L183,resistances) [巢穴](TenguDen#RESISTANCES,L165-L170,resistances) [刺客](Assassin#RESISTANCES,L86-L91,resistances) 这不是免疫：[受伤](actors/Char#damage)按来源对象的实际类先查免疫，命中抗性则在零到原伤害内重抽，之后处理麻痹、护盾、生命和死亡。
- 森林飞镖另有按类型判定的伤害：刺客、盗贼（包括两个子类）和金币贼都命中高倍分支，直接 `damage`，不是再次经过防守钩子。[飞镖](items/weapon/missiles/ForestDart#proc)

## 三种天狗的跳跃不是同一个动作

三者都从五次倒数，每次进入 `doAttack` 先减一，不是按命中或时间递减。监狱天狗到零还要相邻，远处可继续攻击并减成负数；巢穴天狗不问距离；逃跑天狗要求累计跳数还未满五。满足条件就跳、返回真，不再发起普通攻击；另一个入口 `getCloser(target)` 在目标格处于自身视野时直接跳，逃跑者仍检查跳数，否则交父类寻路。[监狱](Tengu#JUMP_DELAY,timeToJump,doAttack,getCloser) [巢穴](TenguDen#JUMP_DELAY,timeToJump,doAttack,getCloser) [逃跑](TenguEscape#JUMP_DELAY,timeToJump,JUMPS_TO_ESCAPE,jumps,doAttack,getCloser) [父类](Mob#getCloser)

1. [监狱跳跃](Tengu#jump)先复位倒数，做两轮抽格：每轮从整层重抽到视野内可走格，仅抽中失效陷阱才设为毒陷阱、更新地图并放发现粒子，不保证布下两个，也不排除有人的格子。地形同步改通行标志，毒陷阱是 `AVOID` 而非普通可走格；`discover` 在此只是特效。[地形](levels/Terrain#L122-L132) [改格](levels/Level#set) [粒子](items/scrolls/ScrollOfMagicMapping#discover)
2. 监狱落点要自身视野内、可走、不邻接当前敌人且无人；[巢穴](TenguDen#jump)和[逃跑者](TenguEscape#jump)也复位倒数，却不布陷阱、不要求视野、避开的是英雄。三个循环都没有次数上限，无合法格时不会自行放弃。[监狱选格](Tengu#jump:160-166)
3. 先 `sprite.move` 再 `move`。前者立即放到目的地并置移动中，跑动动画完成解除等待；后者在相邻且眩晕时可能另选或不动，处理门和可见性，非飞行怪还要按实际位置踩格，能触发陷阱、植物或跌落。跳跃特效仍按原候选格是否对英雄可见决定，不按改向后的格子。[精灵](sprites/TenguSprite#move,onComplete) [等待](actors/Actor#process:186-198) [角色](actors/Char#move) [怪物](Mob#move) [踩格](levels/Level#mobPress) [监狱特效](Tengu#jump:165-174)
4. 跳内花 `1 / speed()`；若经 `getCloser` 返回成功，游荡或追击代码还会再花一次并再次请求移动或放置精灵。经 `doAttack` 则没有第二次。不可把两条路径合并成一次扣时。[两处调用](Mob#act:890-898,act:926-938,moveSprite) [跳内](Tengu#jump:165-174) [巢穴](TenguDen#jump:116-128) [逃跑者](TenguEscape#jump:128-143)

[巢穴天狗](TenguDen#jump:124-128)在扣时后若本层怪物集合少于七个就尝试召刺客，传的是移动后的 `pos`，不是旧格。`findChar` 遍历已登记角色读实时位置，通常会找到天狗自己，因此[召唤](Assassin#spawnAt,SPAWN_DELAY)返回空，连刺客的随机生命也不抽；不能改成在邻格必生。[查询](actors/Actor#findChar) 三个 `spawnAt(pos)` 都要可走且无人，失败返回空，成功设置位置，刺客和[逃跑天狗](TenguEscape#spawnAt,SPAWN_DELAY)追击，[巢穴天狗](TenguDen#spawnAt,SPAWN_DELAY)游荡；延迟两拍指排入时间，不是两拍后才占格。[登记](scenes/GameScene#add:609-613,add:615-619) [计时](actors/Actor#addDelayed,L258-L267)
