# 食人鱼、蜂与蟹王战

这八类都继承 [Mob](@M/Mob#Mob)，但不能用同一个「找到敌人、走过去、攻击」循环替代：鱼会抢在父类前改状态，蜂可能追的是物品持有人，蟹王一方则在三个不同的时点读写同一份电量。[普通鱼](@M/Piranha#act) [蜂](@M/Bee#chooseEnemy) [寄居蟹](@M/HermitCrab#damage) [贝壳](@M/Shell#act,damage) [蟹王](@M/CrabKing#act)

## 共同的行动和死亡顺序

- [Char.act](@S/actors/Char#act) 把本角色视野写到共用的 `Level.fieldOfView`；[Mob.act](@M/Mob#act:157-172,act:183-185) 取走警戒、隐藏提示，麻痹则清 `enemySeen` 并花一拍，否则选敌，把目标存在、活着、在视野内且隐身值不大于零的合取结果交给当前状态。这不是玩家可见图 `Dungeon.visible`。[睡眠、游荡](@M/Mob#L840-L901) 先作发现检定，睡眠醒来花时间，游荡转追猎不另计时；游荡有目标才尝试走，失败另选目的地并花一拍。[追猎](@M/Mob#act:914-938) 仅当看见、未被对方魅惑且能打时调用 `doAttack`；否则看见时先更新目标，能走就花 `1/speed()` 并调 `moveSprite`，走不了或目标是 −1 就花一拍、改游荡并另选目标。[逃跑与被动](@M/Mob#L953-L991) 分别试 `getFurther` 和清 `enemySeen` 后等一拍；[速度与耗时](@S/actors/Char#speed,spend) 是两步，不能把基础速度直接乘到攻击次数上。
- [普通攻击](@M/Mob#doAttack,onAttackComplete,attackDelay) 只看攻击者格的 `Dungeon.visible`：可见则发攻击动画、计时、返回假，回调才对当前 `enemy` 攻击并经 [Char.onAttackComplete](@S/actors/Char#onAttackComplete) 调 `next`；不可见就地结算再计时、返回真。[命中](@S/actors/Char#hit,attack:124-160) 分别掷攻击和防御，等于也算命中，魔法把攻击掷值翻倍；普通怪物命中先掷对方减伤，再掷自身伤害、扣至最低零，依次过攻击者 `attackProc`、防守者 `defenseProc`、`damage`。[怪物防御](@M/Mob#defenseSkill:451-463,defenseProc) 未见敌或麻痹时防御技能为零，看到时才考虑精准戒指；遇更近的攻击者或原无敌人还会改仇恨。
- [受伤](@M/Mob#damage) 先处理恐惧、唤醒和警戒，再进 [Char.damage](@S/actors/Char#damage)：已死返回，否则解冻和魔法睡眠，以来源的实际类查免疫（归零）或抗性（在零和原值之间含端点重掷），再处理麻痹、护盾、生命和死亡。这里的 `src.getClass()` 不接受空来源；鱼的 `die(null)` 不经过它。[Buff.attachTo](@S/actors/buffs/Buff#attachTo) 则先查状态类免疫，调用 `add` 后还看集合是否真的含该状态。
- [Mob.die](@M/Mob#die:567-595) 先经 [Char.die、destroy](@S/actors/Char#die,destroy) 动态调用 [Mob.destroy](@M/Mob#destroy)：生命归零、[移出调度、角色集和编号表](@S/actors/Actor#remove)，移出本层怪物，英雄活着才给敌对击杀计数和正经验，后者不要求敌对，也给查到的宠物，不按 `maxLvl` 截断。随后精灵死亡、判断露珠状态额外爆露和清层；不要把子类在 `super.die` 前发的物品挪到移除以后。[通用掉落](@M/Mob#die:597-643,createLoot,createLootOther) 按盗窃加成和单、双掉落上限修正，先掷主项，失败才另掷副项，零概率也有随机调用，之后刷新快捷栏，英雄活着且死者不可见时还会提示。本文的非金币、非露珠普通物品在自动拾取开启时走 [Item.autocollect](@S/items/Item#autocollect,doPickUp)，成功记录，失败落英雄脚下，关闭时普通掉落落死者处；子类直接调用 `autocollect` 则关闭时落传入格。[Level.drop](@S/levels/Level#drop) 还可能因炼金格、坑、锁箱改变去向，并可能以空角色触发踩格，不是只发动画。
- [关卡](@S/levels/Level#L437-L443,L471-L471) 存怪物集合，读回只收非空对象；[Bundle](@W/Bundle#get:85-103,getInt) 按类名或别名无参构造再恢复，异常返回空，缺整数用 `optInt` 的零。父类依次恢复[时间、编号](@S/actors/Actor#storeInBundle,restoreFromBundle)、[位置、当前和最大生命、护盾及重新附着的状态](@S/actors/Char#storeInBundle,restoreFromBundle)、[状态标签、见敌标志、目标格、初生标记](@M/Mob#storeInBundle,restoreFromBundle)，后者不存 `enemy` 引用。因而构造时的随机调用仍有意义，不能把读档写成把旧对象原样搬回去。

## 两种食人鱼离水后会怎样

[水池房](@S/levels/rooms/special/PoolRoom#NPIRANHAS,paint:58-65) 三次抽水格，用 [Actor.findChar](@S/actors/Actor#findChar) 查已登记角色；[水族房](@S/levels/rooms/standard/AquariumRoom#paint:33-41) 按房间短边计算条数，在内缩区域用本层 `findMob` 排重，两者都先加到 `level.mobs`，不是每条鱼立即登记到 Actor。白化鱼来自 [29 层权重选择](@M/Bestiary#mobClass:196-199,mobClass:255-255,mob,mutable)，另一个候选是 FishProtector；[钓鱼层](@S/Dungeon#L287-L296) [初建和补怪](@S/levels/FishingLevel#nMobs,createMobs,randomRespawnCellFishMob,respawner) 分别用 `mob` 和 `mutable`，只抽地图值恰为 `WATER` 的格，不排占用；补怪先设游荡，英雄活着才加。不要把它换成 `water[]`：在 [建标志后才造怪](@S/levels/Level#L344-L347,buildFlagMaps:878-878,buildFlagMaps:894-902)，[水面不同拼接图块](@S/levels/Terrain#WATER_TILES,WATER,L146-L147) 也能带水标志。两个工厂反射失败返回空，调用处仍直接写字段；无合适水格时内循环本身不返回 −1。[工厂](@M/Bestiary#mob,mutable) [调用](@S/levels/FishingLevel#L196-L214,L225-L238)

[普通鱼](@M/Piranha#Piranha:22-22,L24-L32,Piranha:34-39,damageRoll,attackSkill,dr,description) 和 [白化鱼](@M/AlbinoPiranha#AlbinoPiranha:24-24,L28-L39,AlbinoPiranha:41-46,damageRoll,attackSkill,dr,description) 各自直接继承 Mob，名字、说明和精灵分开；都用双倍基础速度、零经验。生命与防御取构造时深度，伤害的双随机区间、命中和减伤则每次读当前深度。两者各自返回同一套类组成的静态免疫集，排除燃烧、麻痹、毒气、缠绕、冰冻。[普通鱼免疫](@M/Piranha#IMMUNITIES,L138-L144,immunities) [白化鱼免疫](@M/AlbinoPiranha#IMMUNITIES,L171-L177,immunities) [关卡重置](@S/levels/Level#reset) 仅移除 `reset()` 返回假的怪物后重新造怪，所以两种鱼[都保留](@M/Piranha#reset)，[不借重置补血](@M/AlbinoPiranha#reset)，其余本组沿用 [Mob.reset](@M/Mob#reset) 的假。

1. [普通鱼行动](@M/Piranha#act) 离水直接 `die(null)` 并返回真；[白化鱼](@M/AlbinoPiranha#act,checkwater) 虽另有只读水标志的 `checkwater`，行动直接看数组，离水用自身作来源打最大生命值，护盾可能保命，仍直接返回真，不花时间。[炸鱼弹](@S/items/bombs/FishingBomb#explode:104-136) 按偏移检查范围、先处理物堆，仅对白化鱼调用 [randomRespawnCellFish](@S/levels/Level#randomRespawnCellFish)，找可通行、无人、`EMPTY` 的格，直接改位置、放精灵、改可见性并记录，不当场杀。外层最多取 21 次、最后仍为 −1 才报失败，但这里的内层找不到格会一直抽，外层次数不能防止卡住。
2. 在水里两者都先更新视野和 [选敌](@M/Mob#chooseEnemy)：恐惧来源可优先；旧敌死亡、游荡或狂乱针对英雄会清旧目标，狂乱时依次找可见敌对、盟友、英雄，通常则在可见盟友和英雄间取最近，同距偏英雄。[普通鱼](@M/Piranha#act:48-64) 追猎时要求目标活着、在视野内且隐身值不正；[白化鱼](@M/AlbinoPiranha#act:64-85) 把最后一项换成站在水格。条件不满足就改游荡，不断写入[随机可通行目的地](@S/levels/Level#randomDestination)，第 100 次写完立即返回真，所以最多试走 99 次；成功则调 [moveSprite](@M/Mob#moveSprite) 后返回真。两种退出都不调用父类行动，也不显式计时。
3. 未提前返回时，白化鱼把目标角色的 `invisible` 直接覆写成离水或飞行时的 1，否则 0，不加减、不还原；飞在水上能通过上一步，接下来却被判不可见。[白化鱼](@M/AlbinoPiranha#act:79-85) [普通鱼](@M/Piranha#act:64-64) 随后都经父类重算视野，非麻痹时再选敌，不能缓存第一次的结果。[父类](@M/Mob#act:157-172,act:183-185)
4. [普通鱼](@M/Piranha#getCloser,getFurther) 和 [白化鱼](@M/AlbinoPiranha#getCloser,getFurther) 接近时先拒绝扎根，逃跑没有这一步；传水数组和共用视野，步号非 −1 就 `move` 并返回真。[findStep](@S/Dungeon#findStep) 对相邻目标只验无人且是水或 `avoid`，远处才复制掩码，飞行或狂乱合并 `avoid`，屏蔽可见角色；[flee](@S/Dungeon#flee) 只在飞行时合并并重新放开自身格。[实际移动](@S/actors/Char#move) 还可能被眩晕改向甚至取消，[Mob.move](@M/Mob#move) 对不飞的仍调 `mobPress`，不能根据返回真断定到了目标或仍在水里。

### 哪次击杀能拿到传送页

[普通鱼死亡](@M/Piranha#die) 先给肉；最深层数大于 10 且洞穴页未掉过时，先给 [CavesKey](@S/items/teleporter/CavesKey#L7-L13)，再标记、爆露，最后才进父类。两种页的[限制计数](@S/Dungeon#L103-L116,L208-L209,L965-L969,L1085-L1095) 以非零为已掉，标记设 1，开局清、随局存取。爆露不是单一掷骰：[Mob.explodeDew](@M/Mob#explodeDew) 先播音，在含中心的九格中对合法可走格先试红，未中再试黄，按自动拾取、露瓶和容量决定灌入并封顶还是落地，最后刷新快捷栏。

[白化鱼死亡](@M/AlbinoPiranha#die,TXT_KILLCOUNT,L36-L37) 先爆露，拿**尚未加一**的击杀数 `k` 掷 `Int(55-min(k,50))`，为零就按 [蘑菇类别](@S/items/Generator#L364-L365,random:385-409) 生成并尝试收取；未得海螺且 `k>30` 才试十分之一，再独立复查未得且 `k>50` 则保底，均先标记再给 [ConchShell](@S/items/teleporter/ConchShell#L7-L13)。父类还可按其肉掉落率出肉，回来才递增计数并记日志。因此从零开始不重置，最早第 32 条有机会，第 52 条即使走保底也先掷随机，不能给两份。[生成器](@S/items/Generator#random:385-409) 先减半类别权重再按类权重生成，异常返回空；这里没有判空，开启 [自动拾取](@S/items/Item#autocollect) 时会直接解引用，不应静默换奖品。

[计数](@S/Statistics#albinoPiranhasKilled,L38-L38,APIRANHAS,L79-L79,L100-L100) 随局保存但不是终身累计：[日记返回](@S/items/teleporter/OtilukesJournal#execute:132-136,execute:167-195) 在 29 层移除炸鱼弹，超过 49 次尝试拾取一组浆果，再归零；30 层还用此数和另三项一起判断金坚果。获得页不等于已经传送，[添加日记页](@S/items/teleporter/OtilukesJournal#onSelect:396-413) 接受非空 JournalPage、耗时、移除并设置 `rooms` 和 `firsts`；[选择 10、15](@S/windows/WndOtiluke#L578-L580,L593-L595) 分别去洞穴、蟹王模式。

## 两只蜂究竟在追谁

[普通蜂](@M/Bee#Bee,L20-L28,description) 飞行、游荡起步，视距为 [钢蜂](@M/SteelBee#SteelBee,L18-L26,description) 的一半，后者飞行且起步追猎。它们是兄弟类，不是宠物 [小写 bee](@M/pets/bee#L17-L27)。[钢蜂罐破碎](@S/items/consumables/SteelHoneypot#L9-L10,shatter:80-116) 找到位置且英雄无宠物才生成一级小写宠物，补满血、设追猎、加入、设置有宠物并返回力量药剂，否则返回原罐；不能据共用精灵推断这里创建 `SteelBee`。[钢蜂精灵](@S/sprites/SteelBeeSprite#link,die,killAndErase) 只为 `instanceof SteelBee` 加随位置、可见性和生命更新的血条，死亡或擦除时清理；[绿龙](@M/pets/GreenDragon#L181-L184) 用 `Bee.class` 只是取解麻痹提示。

### 破罐、持有者和读档

- [主动砸罐、投掷](@S/items/consumables/Honeypot#execute,onThrow) 分别传英雄和脚下格、空持有者和落格；前者先拆一件，直接 `collect()` 返回物后 `hero.next()`，没检查[满包返回假](@S/items/Item#collect:149-187,collect:190-192)，后者落坑先走父类，场景[接收掉层蜜罐](@S/scenes/GameScene#L351-L357) 时也用空持有者。另有[盗贼](@M/Thief#steal:145-157,die:83-89) 偷整罐传自己及所在格，偷碎罐改持有人，死亡自动拾取赃物。
- [shatter](@S/items/consumables/Honeypot#shatter) 可见才播破碎效果；原格无人直接用，否则随机选上下左右可走空格，无候选返回原物。成功顺序是 `new Bee`、按当前深度 `spawn`、记录**罐原格**和持有者、补满生命、设蜂落格、[加入怪物及调度再建精灵](@S/scenes/GameScene#add:609-613)、按 [−1 延迟](@S/actors/Actor#addDelayed,add:250-269) 加推移动作、渐显和蜂声，返回记有蜂编号和层数的碎罐。[碎罐](@S/items/consumables/Honeypot#setBee,doPickUp,doDrop,onThrow:167-170,setHolder,goAway,updateBee,storeInBundle,restoreFromBundle) 保存这两数，拾取成功才更新，放下和投出在父类后写格与空持有人，`goAway` 传 −1 和空值；只在同层查蜂编号，查不到不写。钢碎罐[也保留这套更新方法](@S/items/consumables/SteelHoneypot#L149-L195,L212-L227)，但上述钢罐成功不返回它。
- [普通蜂字段和存取](@M/Bee#level,potPos,potHolder,LEVEL,POTPOS,POTHOLDER,storeInBundle,restoreFromBundle,spawn,setPotInfo) 和 [钢蜂](@M/SteelBee#level,potPos,potHolder,LEVEL,POTPOS,POTHOLDER,storeInBundle,restoreFromBundle,spawn,setPotInfo) 都在父类后写 `level`、`potpos`、`potholder`；空持有人写 −1，否则取 [id](@S/actors/Actor#id:71-76,findById)。未调用设置器的整数字段默认为零，不是 −1。读时先父类，再以保存等级 `spawn` 重算上限和防御，最后还原位置和持有人号，不补当前血。钢蜂存原等级，普通蜂只把保存用的等级截到 `deepestFloor`，本次计算仍用入参。例：深度 29、最深 10 时普通蜂生成上限 124，满血存读后当前仍 124、上限却是 48，防御从 38 变 19；不要在读档补血或钳制。

### 选择和移动是两次判断

[普通蜂选敌](@M/Bee#chooseEnemy) 按以下顺序返回；格距按 [两坐标差的较大值](@S/levels/Level#distance,adjacent) 算，斜向同样算一格。

1. 两字段均为 −1 直接选英雄；否则持有人号查到对象就强转角色，不额外检查生死和距离。找不到才走地面逻辑，不是自动改追英雄。两种碎罐查蜂也先强转，错误类型不是查无结果。[编号表](@S/actors/Actor#findById,remove) [普通碎罐](@S/items/consumables/Honeypot#updateBee) [钢碎罐](@S/items/consumables/SteelHoneypot#updateBee)
2. 旧敌活着、在视野、隐身值恰好为零、距罐至多三格就保留。否则从距罐三格内且敌对或盟友的非 `Bee` 怪物集合随机选，不另筛可见性、隐身和存活；空集才看英雄是否也在范围内，否则返回空。[普通蜂](@M/Bee#chooseEnemy:103-125)
3. [接近时](@M/Bee#getCloser) 若当前敌人就是查到的持有人，局部目的地才跟随其现位置；否则罐格非 −1 且游荡或传入目的地离罐超过三格时，同时把字段和局部目的地改为罐格。[父类接近](@M/Mob#getCloser) 拒绝扎根和原地，相邻要可通行且无人，远处会复用、改尾或重算路径，追猎拒绝过长路径；[飞行寻路](@S/Dungeon#findPath) 还允许 `avoid`。不能让蜂无条件每回合朝罐走：状态机没有传入有效目标时本就不调用它。

[钢蜂选敌和接近](@M/SteelBee#chooseEnemy,getCloser) 不读罐；敌人为空或已死才从视野内敌对且不是 `Bee` 的怪物中随机选并写 `enemy`，空集写空，不排自己，因其继承 [默认敌对](@M/Mob#hostile)，若自己在候选中也可抽到。接近时只替换局部变量，有敌取敌格，否则取英雄格，不把英雄设成敌人。[两蜂攻击](@M/Bee#attackSkill,damageRoll,attackProc) [钢蜂攻击](@M/SteelBee#attackSkill,damageRoll,attackProc) 直接用防御字段作命中技能，不用随见敌变化的防御方法；伤害以最大生命分别整除 10、4 作区间端点。攻击处理对任何 Mob 调 [aggro](@M/Mob#aggro) 再原样返伤，哪怕减伤到零也会换敌，唯被动者不转追猎。两者各自[免疫毒和狂乱](@M/Bee#IMMUNITIES,L145-L148,immunities)，[钢蜂也一样](@M/SteelBee#IMMUNITIES,L124-L127,immunities)。

## 普通螃蟹和任务巨蟹

[第三、四层权重表](@M/Bestiary#mobClass:71-83) 会选到 `Crab`，包括[普通层初建](@S/levels/RegularLevel#L205-L222) 和[补怪](@S/levels/Level#L529-L541)；后者先设游荡，只在英雄活着、落格有效且离英雄至少四格时加入。[Crab](@M/Crab#Crab,L16-L38,damageRoll,attackSkill,dr,defenseVerb,description) 构造就掷一次双随机生命增量，设置防御、经验和等级字段，命中和伤害上端也用 `adj`，减伤固定，闪避用自己的防御动词。这里的 [Mob.adj](@M/Mob#adj) 每个 `case` 都没有 `break`，传 0 和 1 最终都返回默认值 1，不会随深度成长。构造时 `moreLoots` 关则主项为神秘肉，开则主项升级卷轴、副项魔法灌注卷轴；[父类先试主项](@M/Mob#die:605-637) 而非两卷独立掉落。

[幽灵第三种委托](@M/npcs/Ghost#L183-L195) 创建的是 [GreatCrab](@M/npcs/Ghost#L520-L546)，落点非 −1 才加入并登记任务；先消耗普通蟹的构造随机数和设置掉落，再覆写生命、防御、速度、经验、精灵和游荡状态，沿用普通蟹攻击、减伤和掉落。每第三次接近不动也返回真，见敌时拦下法杖、电击类和角色来源的直接伤害，其他进父类；[死亡](@M/npcs/Ghost#damage:551-564,die:567-573,description:576-578) 先父类再尝试[推进同层已接未完成任务](@M/npcs/Ghost#process:338-347)，另给神秘肉。蟹王和寄居蟹都不是这条继承链的子类。[蟹王](@M/CrabKing#CrabKing) [寄居蟹](@M/HermitCrab#HermitCrab)

## 蟹王战怎样开始，电量归谁

[传送模式](@S/scenes/InterlevelScene#L230-L232,L487-L489) 经 [newCrabBossLevel](@S/Dungeon#newCrabBossLevel) 到 38 层。[关卡](@S/levels/CrabBossLevel#createMobs,respawner,randomRespawnCell,press,outsideEntraceRoom,L62-L71) 不靠初始造怪或补怪；先跑父类踩格，只有英雄第一次踩到门所在行上方才标记进入，标记随层存取。依次构造蟹王、贝壳、四只寄居蟹，王游荡，四蟹追猎，壳在固定中心，蟹占四邻。王随机选可走、在入口室外的格，不检查重叠，前二十次符合地形却可见的候选被拒，之后可见也接受；地形限制不放宽。按构造顺序 [GameScene.add](@S/scenes/GameScene#add:609-613)，若王已可见就 `notice`、渐显，最后重新观察。

`Dungeon.shellCharge` 是全局整数，开局设 20，与 `crabkingkilled` 一同存读，不是每只壳构造时重设。[定义和初始化](@S/Dungeon#shellCharge,crabkingkilled,L232-L239) [存取](@S/Dungeon#L948-L955,L1137-L1140) 三者用电的时机不同：

- **寄居蟹受伤前充电。** [HermitCrab](@M/HermitCrab#L33-L46,damage,TXT_SHELL_ABSORB,TXT_SHELL_CHARGE) 仅在伤害严格大于最大生命整除四、来源对象不是 [LightningTrap.LIGHTNING 单例](@S/levels/traps/LightningTrap#LIGHTNING,Electricity,trigger:26-31) 时遍历本层怪物。每遇活壳就加当前伤害、分别发吸收和数值日志，再把伤害改为 1；没有 `break`，若两壳同在，命中 9 就充 9 再充 1，最后仅向父类传 1。无壳则原样传。它[抵抗 Electricity 类](@M/HermitCrab#RESISTANCES,L151-L153,resistances)，与单例身份判断不同；同类另一实例仍能充电，之后才按类重掷减伤。
- **壳行动前或受伤前放电。** [Shell](@M/Shell#Shell,L36-L52,beckon,add,act,damage,die) 初始非敌对、不可移动、被动，忽略召唤和加状态，受伤不会靠 [Mob.damage](@M/Mob#damage) 的睡眠判断进入追猎。先掷 `Int(shellCharge)`，大于 20 且英雄活着才 `zapAll(1)`，然后才是父类更新视野和被动等待，放电读到的可能是上一角色视野。正电量时任何 `damage`（包括零伤或最终致命的伤害）都先 `zapAround(1)` 再走父类；`die` 先清空电量。它另有[毒气、恐惧免疫](@M/Shell#IMMUNITIES,L308-L311,immunities) 和[死亡附魔、灵能震爆卷轴、电击抗性](@M/Shell#RESISTANCES,L295-L299,resistances)，不应把空 `add` 等同于所有伤害免疫。
- **王行动后回血。** [CrabKing.act](@M/CrabKing#act) 先保存父类返回值，以电量整除 10 后才 `round`，封顶到缺血量；只有未满且电量严格大于 10 才播治疗粒子、加血、扣同量电并写日志，最后原样返回。即使父类要求等攻击动画也先回血，不等命中；满血或恰有 10 点不消耗。王[抵抗毒气、毒、死亡附魔、灵能震爆卷轴](@M/CrabKing#RESISTANCES,L158-L163,resistances)，不含电击，能被壳打中。

### 放电为什么不能拆成给每人独立掷伤害

[zapAll](@M/Shell#zapAll) 和 [zapAround](@M/Shell#zapAround) 先喊话，再为非英雄共掷一次 `Int(1, 2 + trunc(dmg/4))`，**逐个目标原地修改同一伤害变量**。目标在水里且不飞就乘 1.5 后向零截断，下一位继承放大后的值；向 [damage](@S/actors/Char#damage) 传的是电击单例，不是贝壳。任一端在 `Level.fieldOfView` 中才发射动画，伤害、火花、闪烁和震屏不依赖可见。两条路径都不自行计时、不检定命中、不直接写英雄被杀日志。

| 调用 | 目标和扣费 |
| --- | --- |
| [全场](@M/Shell#zapAll:154-206) | 浅复制怪物集合，按副本顺序对距离大于一且仍活着的怪物施放，不筛阵营、不测弹道，怪物不耗电。之后若英雄还活且同样不相邻也不同格，按当时电量四分之一到一半（均先整除，上界不含）掷基础伤害，先扣基础值，再单独算英雄水中加成。紧贴英雄不花这笔。 |
| [周围](@M/Shell#zapAround:216-272) | 按八邻偏移逐格即时 [findChar](@S/actors/Actor#findChar)，空格或死者跳过，英雄就在遍历到时处理。英雄基础伤害取当时电量到两倍之间，上界不含；扣的是入参 `dmg` 而非掷值，最低归零。实际 [damage](@M/Shell#damage) 传入 1，所以电量 20 时可对相邻英雄打出 20–39 的基础伤害但仅扣 1。 |

### 能否攻击，何时交还行动权

[蟹王](@M/CrabKing#canAttack) 、[寄居蟹](@M/HermitCrab#canAttack) 和 [壳](@M/Shell#canAttack) 都要求 `MAGIC_BOLT` 的首次碰撞格等于敌人格；它阻于角色和地形，不因走到瞄准格就必停。[弹道](@S/mechanics/Ballistica#MAGIC_BOLT,L31-L36,build,collide) 寄居蟹和壳在距离不大于一时转普通攻击，分别使用[寄居蟹的双随机伤害、固定命中和减伤](@M/HermitCrab#damageRoll,attackSkill,dr,description) 与[壳的零基础伤害、高命中和固定减伤](@M/Shell#damageRoll,attackSkill,dr,description)。壳的 [PASSIVE](@M/Mob#act:988-992) 不主动调用 `doAttack`，不能把下述远攻当成其每回合的放电。

1. [寄居蟹远攻](@M/HermitCrab#doAttack,TIME_TO_ZAP,TXT_LIGHTNING_KILLED) 和 [壳远攻](@M/Shell#doAttack,TIME_TO_ZAP,TXT_LIGHTNING_KILLED) 取共用视野任一端可见就发 `zap`；壳无论可见与否都再 `zapAll(10)`，然后二者花两单位时间并立即做魔法命中检定。未命中显示防御动词，壳的群伤不会撤销；命中时寄居蟹掷 `[15,30)`，壳用群攻后剩余电量再掷四分之一到一半并扣基础值，**不重新检查目标是否还活着**。水中非飞行者再放大、截断，直接传电击来源，不走普通护甲和两边攻击防御处理；命中后火花、闪烁，英雄另震屏，仍死亡才 [fail](@S/Dungeon#fail) 记结果、无十字架才提交失败排行、尝试存档（异常吞掉），随后写击杀日志。
2. [英雄受伤](@S/actors/hero/Hero#damage:1257-1302,die:1675-1707) 可能因时间静止直接返回，或经过打断、解困倦、荆棘和坚韧修正、父类结算和低血触发；祝福十字架可在死亡处理中直接满血返回，普通十字架则移除后开复活窗口。不能把技能自身的死亡判断提到 `damage` 前，或把单体击杀分支复制给群攻。
3. 两个远攻都返回可见性的反值，**等待的是继续调度，不是伤害**。[寄居蟹精灵](@S/sprites/HermitCrabSprite#zap) 和 [壳精灵](@S/sprites/ShellSprite#zap) 每次 `zap` 都把角色作回调构造 [Lightning](@S/effects/Lightning#Lightning:31-33,Lightning:47-60,update:65-82)，寿命减到负数后移除并调 [寄居蟹.call](@M/HermitCrab#call) 或 [壳.call](@M/Shell#call)。它们只调 [Actor.next](@S/actors/Actor#next)，当前对象正是自己才清空。群攻也可能有多条回调，并不是要等齐才释放；别让旧回调无条件释放其他角色。[调度器](@S/actors/Actor#process:182-236) 在行动返回假时暂停，返回真但英雄已死也停；[场景更新](@S/scenes/GameScene#L429-L441) 只在不处理中且英雄活着时启动或唤醒。移动另在角色轮到且精灵还在动时等 [移动完成通知](@S/sprites/CharSprite#L409-L418)，不靠闪电回调。

### 蟹王什么时候跳，什么时候算打完

[蟹王](@M/CrabKing#L34-L44,damageRoll,attackSkill,dr,description) 带首领属性、双倍基础速度，弹道通畅时即使不相邻也能走普通攻击的双随机伤害和固定命中，减伤固定。跳跃倒计时[从五开始，每次尝试攻击先减](@M/CrabKing#JUMP_DELAY,timeToJump,doAttack)，非正且相邻才用跳跃替代攻击并返回真；远攻能让计数变负。[接近](@M/CrabKing#getCloser) 则只看传入格是否在视野内，可见直接跳并报成功，不可见才走父类；不要求计数已到或通过扎根检查。

[jump](@M/CrabKing#jump) 先重置倒计时，在全层抽格直到本角色视野内、可走、不与**当前敌人**相邻且无人；无候选没有上限。先发精灵移动，再实际 [move](@M/Mob#move)，玩家可见落点才喷毛和播音，最后花 `1/speed()`。从 `doAttack` 进来只付这一次，从 [游荡或追猎的接近分支](@M/Mob#act:890-896,act:926-937,moveSprite) 进来还会再付一次并再次处理精灵移动。无状态修正时两条路径分别花 0.5 和 1，不能合并去重。[速度](@S/actors/Char#speed,spend)

[notice](@M/CrabKing#notice) 先父类提示，再绑定血条并喊英雄名；[恢复](@M/CrabKing#restoreFromBundle,timeToJump) 在父类后直接绑定，不喊话，倒计时不在 [Mob 存档](@M/Mob#storeInBundle) 里，重建后从五开始。[血条](@S/ui/BossHealthBar#assignBoss,update) 绑定清流血，低于四分之一触发，死亡或离开本层集合则隐藏。

- [壳](@M/Shell#die,L45-L51) 构造就把深度零的金骷髅钥匙数量抽为 2–4，死亡清电后由父类按主项概率 1 处理，读档无参构造会重掷数量。[寄居蟹](@M/HermitCrab#die,L40-L43) 先父类尝试按 [浆果类别](@S/items/Generator#L361-L362,random:385-409) 掉落，再另外直接给一把同类钥匙。[金骷髅钥匙](@S/items/keys/GoldenSkeletonKey#L8-L22) 继承 Key 而非 SkeletonKey，不满足[关卡开门的类型判断](@S/levels/CrabBossLevel#drop)。
- [王死亡](@M/CrabKing#die) 先通知 [bossSlain](@S/scenes/GameScene#bossSlain)（英雄活着才播横幅和声音），掷 `[1900,4000)` 金币直接落地、尝试收取 AdamantArmor、设击杀旗标，才调父类、喊遗言。这里不清电也不清场。[日记返回](@S/items/teleporter/OtilukesJournal#execute:132-136,execute:240-247,execute:314-332) 先花时间，38 层未击杀就警告并返回，已击杀则关闭页 15，继续清理、检查宠物、用保存的深度与格切回，重置返回深度。不能以壳是否在场或钥匙数量代替旗标。

## 网页版怎样拆，怎样验

以下是移植建议，不是新增玩法。在 `src/logic/actors/mobs/` 逐个保留同名文件和类，以稳定登记编号支持生成、类型判断、存档，不依赖打包后的类名。底层父类不反向导入子类，跨层对象由登记表提供；私有键和延时常量放模块内，免疫与抗性各用惰性 `classSet`，不在模块求值时造物品、取随机或读英雄。

| 文件 | 对外约束和拆分理由 |
| --- | --- |
| `Piranha.ts`、`AlbinoPiranha.ts` | 房间或怪物工厂无参构造；保留独立 `act(): boolean` 和 `die(cause: unknown)`，允许直接死亡传空。两个水路方法可抽只接收角色、目标格和地图的函数，不能改继承关系，否则[炸鱼弹类型判断](@S/items/bombs/FishingBomb#explode:115-136) 和普通掉落会混淆。统计与限掉由局状态持有，不是鱼的字段。 |
| `Bee.ts`、`SteelBee.ts` | 都暴露 `spawn(level: number): void`、`setPotInfo(cell: number, holder: Char 或 null): void` 及存取，保持各自 `chooseEnemy(): Char 或 null` 和 `getCloser(cell): boolean`。用稳定编号查表，查空显式转 null，错误类型保留强转失败；[普通蜂保存等级](@M/Bee#spawn) 和钢蜂追敌不能套用宠物升级。防御字段与方法分名，`level` 整数不能覆盖 [Mob 的关卡引用](@M/Mob#level)。 |
| `Crab.ts` | 给巨蟹继承，依赖 [Mob.adj](@M/Mob#adj) 和构造时物品工厂；作为有子类的底层文件，卷轴和肉按登记编号取构造器，保留 `super` 初始化顺序。 |
| `CrabKing.ts` | 保存当前对象的倒计时，复用地图视野、弹道、查占用与 `spend`；不要让渲染层选落点或在移动完成后才扣电。[回血](@M/CrabKing#act) 依赖父类当次返回值，不能分离成下一拍的状态。 |
| `HermitCrab.ts`、`Shell.ts` | 保留 `damage(amount, src): void`、`doAttack(enemy): boolean` 和只继续调度的 `call(): void`；`Shell` 另有 `zapAll(dmg)`、`zapAround(dmg)`，不把扣费放进共用伤害函数；三类都访问同一个 `Dungeon.shellCharge`，保留 [单例比较](@M/HermitCrab#damage) 与按类查抗性两种语义。 |

地图及物堆、角色编号、状态机、经验、日记和关卡存取留在 `src/logic/`。场景加怪拆成先改集合和行动者，再发普通数据事件。`src/logic/outside.ts` 接入平台同步存档、规则随机源与通知；规则计时只走行动者，闪电寿命由 `src/render/` 画面时间推进，不读系统钟。精灵映射、动画、血条位置、震屏和粒子由画面消费，音频由画面交平台，界面在 `src/ui/` 显示说明、日志和日记选择，逻辑不导入画面或界面。每次可见普通攻击用 `waitFor` 编号绑定 `onAttackComplete`，闪电各自绑定 `call`，画面用 `GameInput.finish` 交回编号；只对源码返回假的分支暂停，移动另用 `waitForMove`，不要等全部群攻动画。依据是[普通攻击回调](@M/Mob#onAttackComplete)、[闪电结束](@S/effects/Lightning#update:65-82) 和 [Actor.next](@S/actors/Actor#next)。

### 可复现的差异

- 固定规则随机源，单参数 `Int(0)` 返回零且不抽，双参数 `Int(0,0)` 仍抽一次；`IntRange` 上界包括在内，`NormalIntRange` 抽两次，集合空时 `element` 返空。[随机实现](@W/Random#Int:25-27,Int:29-31,IntRange,NormalIntRange,element:110-115) 电量 21 时壳主动放电不可能触发，22 时才有机会；王缺血足够且电量 19 时只回 1，不是 2。先 `Math.trunc` 整除再取整，水中每次乘完也立即截断。[壳](@M/Shell#act,zapAll:193-200) [王](@M/CrabKing#act)
- 固定 [全场放电](@M/Shell#zapAll:154-177) 的副本顺序，传 10，令怪物初值 3，依次水、陆、水且均不飞，进入 `damage` 应是 4、4、6；第一只死后从原集合删掉也不漏第二只。Java 的散列集合没有稳定顺序，测试要指定遍历次序，不把结果按位置排序；周围放电反而要逐格实时查，不能复制同一份列表。
- [两蜂](@M/Bee#chooseEnemy,getCloser) 测试需区分双 −1、有效持有人、失效编号而罐格仍在、目标在斜向三格和四格、无候选返回空；[钢蜂](@M/SteelBee#chooseEnemy) 再测仅自己可见，不能默认排除自身。数组读越界应显式报错，不能把未初始化格当陆地而触发 [鱼死亡](@M/Piranha#act:43-45)。无可用落点的[跳跃](@M/CrabKing#jump) 和[传送](@S/levels/Level#randomRespawnCellFish) 用测试替身限制抽样并记录仍在重试，不在正式逻辑里擅加失败返回。

### 尚不能据此断言的事

在本次索引和[钢罐构造路径](@S/items/consumables/SteelHoneypot#shatter) 中未确认正常新局会直接生成 `SteelBee`，也未找到两种碎罐 `goAway` 的实际调用；保留[钢蜂恢复](@M/SteelBee#restoreFromBundle) 和[普通](@S/items/consumables/Honeypot#goAway)、[钢碎罐](@S/items/consumables/SteelHoneypot#goAway) 的接口，不能把这些分支写成每次破罐都会发生。上述推演来自源码，不是实机回放。
