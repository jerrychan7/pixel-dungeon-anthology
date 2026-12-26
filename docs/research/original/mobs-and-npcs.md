# 怪物与任务角色调研

本文覆盖 `actors.mobs` 包的 `Mob`、`Bestiary` 和 `actors.mobs.npcs` 包的 `NPC`、`Ghost`、`Imp`。`Mob` 是所有怪物的父类，管怪物怎么决定行动、怎么死、掉什么；`Bestiary` 按深度决定出什么怪；`NPC` 是默认不参战的角色的父类；`Ghost` 和 `Imp` 是两个发任务的角色，任务的进度也记在它们里面。英雄见[英雄与职业调研](hero.md)。

只想知道接口的，直接看[对外提供的接口](#对外提供的接口)、[画面和界面的调用](#画面和界面的调用)和[网页版放在哪里、怎么拆](#网页版放在哪里怎么拆)。

## Mob 记着什么

- 类声明和文字常量。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#Mob,TXT_DIED,TXT_ECHO,TXT_NOTICE1,TXT_RAGE,TXT_EXP) 其中 `TXT_ECHO` 和 `TXT_NOTICE1` 没有代码使用。
- 五个状态对象和当前状态 `state`，默认是睡着。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#SLEEPEING,HUNTING,WANDERING,FLEEING,PASSIVE,state) 每只怪物各有一套，子类可以换掉其中一个。
- 图的类型 `spriteClass`，和造图的方法 `sprite()`。造不出来时返回 `null`。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#spriteClass,sprite)
- 正在去的格子 `target`，-1 表示没有。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#target) 正在对付的角色 `enemy`，这回合看没看见它 `enemySeen`，刚被打过没有 `alerted`。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#enemy,enemySeen,alerted)
- 闪避、经验、能给经验的最高英雄等级。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#defenseSkill:66-66,EXP,maxLvl)
- `hostile` 表示会不会被英雄当成敌人，默认是真。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#hostile)
- 掉落物和掉落的概率。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#loot,lootChance)
- 醒来要花的时间。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#TIME_TO_WAKE_UP)

这个类没有可变的静态状态。

## 怪物的一回合

`act` 依次：父类更新视野；取出并清掉 `alerted`；收起头顶的感叹号；被麻痹就把 `enemySeen` 设成假，花一个单位时间，结束，这时 `alerted` 已经清掉，刚被打过这件事就丢了；挑对手；判断对手是不是活着、看得见、没有隐身；把结果交给当前状态的 `act`。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:131-154) 返回真时，`Actor.process` 接着让下一个行动，返回假时停下等动画。

### 挑对手

`chooseEnemy` 的先后：[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy)

1. 发狂，并且现在的对手是英雄或者没有：从自己看得见的其他怪物里随机挑一个，包括任务角色。一个都没有就往下走。
2. 恐惧，并且找得到恐惧的来源：对手就是来源。
3. 现在的对手还活着就不换，否则是英雄。

发狂结束以后对手不会马上换回英雄，要等它死掉。`aggro` 从外面指定对手，只有蜜蜂用。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#aggro) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#attackProc)

### 五种状态

状态的接口有两个方法：`act` 接受「看不看得见对手」和「是不是刚被打过」，返回值就是怪物 `act` 的返回值；`status` 给出说明窗口里的一句话。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#AiState,act:422-422,status:423-423) [WndInfoMob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoMob.java#desc)

| 状态 | 做什么 | 位置 |
|---|---|---|
| 睡着 | 看得见对手时按距离和隐蔽值随机醒来，醒来就追，并花一个单位时间；开了虫群智慧挑战时叫来其他全部怪物。没醒也花一个单位时间 | [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#Sleeping,TAG:428-428,act:430-458,status:460-463) |
| 游荡 | 看得见对手，并且刚被打过或者随机发现了，就改成追，这回合不花时间；否则往 `target` 走一步，走不动就花一个单位时间，另选一个目的地 | [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#Wandering,TAG:468-468,act:470-495,status:497-500) |
| 追击 | 够得着就攻击；否则往对手的位置走，看不见时往最后看见的位置走；走不动就花一个单位时间，改成游荡，并另选一个目的地 | [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#Hunting,TAG:505-505,act:507-534,status:536-539) |
| 逃跑 | 远离对手最后的位置；走不动时花一个单位时间，再调用 `nowhereToRun` | [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#Fleeing,TAG:544-544,act:546-566,status:571-574) |
| 不动 | 只花时间 | [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#Passive,TAG:579-579,act:581-586,status:588-591) |

- `nowhereToRun` 默认什么也不做，小偷和蜘蛛改写成反击。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#nowhereToRun) [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#nowhereToRun) [Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#nowhereToRun)
- 游荡的目的地走到以后，下一次寻路失败，就另选一个。

状态还会在这些地方改变：

- 受伤：睡着的变成游荡，并记下刚被打过，下一回合看得见对手就一定追击。受伤还会解除恐惧：剩余时间小于 `Terror.DURATION` 时整个去掉，于是转为追击。[Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#recover) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#damage)
- 加上发狂变成追击，加上恐惧变成逃跑，加上魔法睡眠变成睡着，并把下一次行动推迟到至少 `Sleep.SWS` 以后，之后照常每回合判断醒不醒；去掉恐惧变成追击。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add,remove)
- 被召唤：`beckon` 先显示感叹号，没在追击就改成游荡，再把目的地设成指定的格子。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#beckon,notice)
- 外面直接写 `state`：头目登场、召唤陷阱、刷新的怪物、盗贼的职业护甲、幽灵和诅咒互换，还有蝇群分裂、宝箱怪和怨灵出现。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#defenseProc) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt) [Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#spawnAt) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press) [SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#act) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#onSelect) [CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#die)

### 走路和攻击

- `getCloser` 被缠住时走不动，否则寻路走一步；`getFurther` 不检查缠住。两者返回真表示寻路找到了下一格并调用了 `move`，不保证位置变了：眩晕时可能换方向，也可能留在原地，这时照样花时间，并再触发一次原来的格子。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#getCloser,getFurther)
- `move` 不会飞时触发脚下的格子，可能中陷阱、掉下深渊而死。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#move) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress)
- `moveSprite` 只管画面：图可见，并且起点或终点在英雄视野里，就放移动动画，否则直接放到新位置。两种情况都返回真。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite)
- `canAttack` 默认是相邻，并且没有被对方魅惑。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#canAttack)
- `doAttack`：自己站的格子在英雄视野里就放攻击动画，返回假，动画放完由 `onAttackComplete` 结算；否则立刻结算，返回真。时间在两种情况下都马上花掉。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack,onAttackComplete) 攻击耗时默认是 1。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#attackDelay)
- 没看见对手或者被麻痹时闪避是 0。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#defenseSkill:291-294) 没看见英雄时被刺客打，伤害追加一份随机值，并显示伤口。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#defenseProc)

## 死亡和掉落

- `die`：父类移除角色、放死亡动画；英雄的等级不超过 `maxLvl + 2` 时掉东西；英雄看不见时报告远处有东西死了。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#die)
- `destroy` 做移除时的记账：从关卡的怪物里去掉；英雄活着时，敌对的计入击杀数，把 `qualifiedForNoKilling` 设成假；夜间把 `nightHunt` 加 1，白天把它清零；再检查徽章。最后不管敌不敌对，有经验就给英雄。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy) 不经过 `die`、直接调用 `destroy` 的，有经验、没有掉落，例如掉下深渊的怪物。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#mobFall)
- 英雄等级超过 `maxLvl` 就没有经验。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#exp) 献祭之火也读这个数。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice)
- `dropLoot` 按概率掉落。`loot` 有三种：物品分类，随机生成这一类；物品的类，生成这种物品；物品对象，直接掉它。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#dropLoot) 三种都有子类用。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#L54-L55) [Gnoll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Gnoll.java#L38-L39) [Crab.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Crab.java#L39-L40)
- `reset` 返回真表示英雄复活、关卡重置时留下来，默认是假。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#reset) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#reset)
- `description` 是说明文字，`yell` 把角色说的话写进日志。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#description,yell)

## 存档

存当前状态的标记和 `target`。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#STATE,TARGET,storeInBundle,restoreFromBundle) 标记是状态类里的 `TAG`，不是状态对象。读到不认识的标记时，保持构造时的状态。位置、生命、生命上限和身上的状态由 `Char` 存。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#storeInBundle) 对手、`enemySeen`、`alerted`、`hostile`、`defenseSkill`、`EXP`、`maxLvl` 和掉落都不存，恢复时重新构造得到；数值跟等级有关的子类自己存等级再重算。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#restoreFromBundle,adjustStats) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#restoreFromBundle,spawn)

## 子类怎么用 Mob

子类都在实例初始化块里直接给字段赋值，没有一个调用带参数的构造器：名字、图、生命、`defenseSkill`、`EXP`、`maxLvl`、`loot`、`lootChance`、`state`、`baseSpeed`、`flying`、`viewDistance`。例如 [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#L41-L55) 有几个在构造时就读当前深度或者生成随机物品。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#Statue:49-61) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#L50-L60)

| 成员 | 覆盖它的类 |
|---|---|
| `act` | `CursePersonification`、`DM300`、`Goo`、`Piranha`、`Spinner`、`Statue`、`Yog`、`Bee`、`Blacksmith`、`Imp`、`Shopkeeper`、`ImpShopkeeper`、`Wandmaker`、`WandOfFlock.Sheep` |
| `chooseEnemy` | `Bee`、`Ghost`、`MirrorImage`、`RatKing` |
| `canAttack` | `Eye`、`Goo`、`King`、`Scorpio`、`Shaman`、`Tengu`、`Warlock`、`Yog` |
| `getCloser` | `Goo`、`King`、`Piranha`、`Scorpio`、`Succubus`、`Tengu` |
| `getFurther` | `Piranha` |
| `doAttack` | `Eye`、`Goo`、`Shaman`、`Tengu`、`Warlock` |
| `attackDelay` | `Eye`、`Golem`、`Monk`、`Statue`、`Thief` |
| `move` | `DM300`、`Goo`、`Spinner` |
| `dropLoot` | `Scorpio`、`Skeleton`、`Swarm` |
| `reset` | `Mimic`、`Piranha`、`Statue`、`Wraith`、`Ghost`、`Imp`、`Blacksmith`、`Wandmaker`、`RatKing`、`Shopkeeper` |
| `beckon` | `Statue`、`Yog`、`NPC` |
| `notice` | `DM300`、`Goo`、`King`、`Tengu`、`Yog` |
| `destroy` | `Statue` |
| `defenseProc` | `Acidic`、`FetidRat`、`Swarm`、`Thief`、`Yog` |
| `sprite` | `MirrorImage` |

`Sheep` 和 `Shopkeeper` 的 `act` 不调用父类的：不更新视野，不挑对手，也不走状态。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#act) [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#act)

表里 `Yog` 也包括写在 `Yog.java` 里的拳头和幼虫。`attackSkill`、`damageRoll`、`dr`、`attackProc`、`speed`、`defenseVerb`、`resistances`、`immunities` 是 `Char` 的，也经常被覆盖。`exp`、`aggro`、`yell`、`moveSprite` 没有子类覆盖。

换掉状态对象的有三处：小偷和蜘蛛的逃跑继承 `Mob.Fleeing`，[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#Fleeing) [Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#Fleeing) 蜜蜂的游荡是另写的，跟着英雄走。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#Wandering) 状态类都要读写怪物的受保护成员。

## Bestiary：按深度出怪

- 类声明和对照表。`mobClass` 按深度取一组怪物的类和权重，按权重随机一个；没有列出的深度都是邪眼。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#Bestiary,mobClass)
- `mob` 按表造一只。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mob) 用在建关卡、头目登场和召唤陷阱。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createMobs) [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#createMobs) [SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger)
- `mutable` 先按表选，再以三十分之一的机会把五种怪物换成稀有的变种。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mutable) 只有定时刷新的怪物用它，所以建关卡时不会出现变种。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner)
- 两个方法造对象失败时都返回 `null`，调用处都不检查。
- `isBoss` 判断是不是头目，两只拳头也算。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#isBoss) 用在记死因和灭绝卷轴。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:177-182) [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)

## NPC：默认不参战的角色

蜜蜂和镜像也是 `NPC`，但改了状态和挑对手的规则，会替英雄打怪。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#chooseEnemy) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#chooseEnemy)

- 初始化块把生命设成 1、经验设成 0、不敌对、状态是不动。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#NPC,L28-L34)
- `throwItem` 把脚下物品堆最上面的一件扔到相邻的格子，每回合扔一件；四周都不能站时会一直循环。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#throwItem) 调用它的是小恶魔、法杖匠、铁匠和店主的 `act`。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#act)[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#act) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#act)
- 不理会召唤。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#beckon)
- `interact` 是抽象的，英雄走到相邻处时调用。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#interact) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actInteract)
- 蜜蜂、镜像、绵羊也是 `NPC`，它们的 `interact` 是换位或者说一句话。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact) [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#Sheep)

## Ghost：下水道的幽灵

### 幽灵自己

- 会飞、慢慢游荡。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost,L58-L65,speed) 构造器只是提前加载声音。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost:67-71)
- 几乎打不中，打中也不受伤，加不上任何状态，也没有对手。闪避是一个很大的数，不是必定躲开；打中时攻击方的 `attackProc` 照样执行。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:146-151) [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#defenseSkill,defenseVerb,damage,add,chooseEnemy) 另外声明了对麻痹和缠绕免疫。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#IMMUNITIES,immunities)
- 关卡重置时留下。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#reset:101-104) 说明文字。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#description)
- `interact` 转向英雄，放声音，再交给当前任务的处理者。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact:106-112)
- `replace` 用一个角色换掉另一个：旧的 `destroy`，图淡出；新的放到同一格，图淡入，朝向一样。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#replace,onComplete) 幽灵变成诅咒、诅咒死后变回幽灵都用它。诅咒被换掉时也算击杀，给经验。[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#die)

### 任务的进度

进度全部是静态字段：有没有出现过、接没接、东西出没出现、哪一层、还要杀几只、两件奖励、是哪种任务。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Quest,spawned,given,processed,depth,left2kill,weapon,armor,type)

任务的种类有四个常量，各带一个处理者。第一个 `ILLEGAL` 不是任务，只用来认出旧存档。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Type,ILLEGAL,ROSE,RAT,CURSE,handler)

- `reset` 只清「出现过」和两件奖励。开新游戏时调用；读档时没有任务数据，或者数据里幽灵没出现过，也调用。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#reset:175-180) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init)
- `spawn` 在下水道的普通层放怪物时调用，包括建关卡和英雄复活后重置关卡。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#spawn) [SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createMobs) 第二层起，每层按 `5 - 深度` 分之一的机会出现，第四层一定出现。先放好幽灵，再随机种类，再选奖励：武器是四件里等级最高的，不要投掷武器；护甲也是四件里最高的，开了禁甲挑战时固定是降过级的布甲。
- `processSewersKill` 在老鼠、豺狼人、螃蟹死时调用，参数是死的位置。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#processSewersKill) [Rat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Rat.java#die) [Gnoll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Gnoll.java#die) [Crab.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Crab.java#die) 条件是幽灵出现过、已经接了任务、东西还没出现（`processed` 为假），并且在幽灵那一层。玫瑰任务随机掉出玫瑰，每次没掉就提高机会，最多八只；老鼠任务在别处放一只腐臭老鼠，没有位置就等下一次。
- `complete` 清掉奖励，并从日志簿里去掉幽灵。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#complete)

### 三种任务的对话

处理者是一个抽象类，有 `interact` 和让幽灵换个地方的 `relocate`。`relocate` 最多找十次空位，找到就搬过去，放一阵光点。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#QuestHandler,interact:333-333,relocate)

| 任务 | 没接时 | 接了以后 | 位置 |
|---|---|---|---|
| 玫瑰 | 说明，算接下 | 有玫瑰就选奖励，没有就催促并换地方 | [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#roseQuest,TXT_ROSE1,TXT_ROSE2,TXT_ROSE3,interact:369-386) |
| 老鼠 | 同上 | 有老鼠头骨就选奖励，没有就催促并换地方 | [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#ratQuest,TXT_RAT1,TXT_RAT2,TXT_RAT3,interact:403-420) |
| 诅咒 | 问要不要帮忙：答应才算接下，幽灵变成诅咒；拒绝就换地方；直接关掉则什么也不发生 | 再和幽灵说话就选奖励 | [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#curseQuest,TXT_CURSE1,TXT_CURSE2,TXT_YES,TXT_NO,interact:436-462) |

三种都在第一次说话时记进日志簿，诅咒任务不等玩家回答。

选奖励的规则写在窗口里：交出任务物品，按选的是第几个给武器或护甲，拿不下就掉在幽灵脚下，幽灵道别并死去，任务完成。[WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#onSelect) 关掉窗口不选，可以再来说话。

### 存档

写进 `sadGhost` 这个子容器。没出现过时只写这一项；还要杀几只，只在玫瑰任务时写。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#NODE,SPAWNED,TYPE,ALTERNATIVE,LEFT2KILL,GIVEN,PROCESSED,DEPTH,WEAPON,ARMOR,storeInBundle) 恢复时子容器不存在或者没出现过，就调用 `reset`。种类用 `getEnum` 读，键不存在得到 `ILLEGAL`，再按旧存档的字段决定。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#restoreFromBundle)

## Imp：矮人城的小恶魔

### 小恶魔自己

- 站着不动。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#Imp,L43-L46) 和幽灵一样几乎打不中、不受伤、加不上状态，关卡重置时留下，说明文字。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#defenseSkill,defenseVerb,damage,add,reset:111-114,description)
- 每回合先处理招呼：没接任务并且英雄看得见它时，只在刚被看见的那回合喊一声；然后扔掉脚下的东西，再执行父类的回合。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#act,seenBefore,TXT_HEY) `seenBefore` 不存档。
- `interact`：没接就说明任务、算接下、记进日志簿；接了就数矮人徽记，够了打开领奖窗口，不够就催促。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#interact) 打魔像要六个，打武僧要八个；八个以上时不看是哪种任务。文字和拼出窗口的 `tell`。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#TXT_GOLEMS1,TXT_MONKS1,TXT_GOLEMS2,TXT_MONKS2,tell)
- `flee` 道别并消失，由领奖窗口调用。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#flee,TXT_CYA) 领奖的规则也写在窗口里：交出全部徽记，鉴定戒指，拿不下就掉在脚下，然后 `flee`，任务完成。[WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#takeReward)

### 任务的进度

- 静态字段：打的是不是武僧、出没出现、接没接、完成没有、奖励的戒指。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#Quest,alternative,spawned,given,completed,reward)
- `reset` 只清「出现过」和奖励。开新游戏时调用，读档时存档里完全没有任务数据也调用。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init,loadGame:488-499) [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#reset:168-172)
- `spawn` 在建矮人城的普通层、放物品时调用，参数 `room` 没有用到。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#spawn) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#createItems) 第十七层起，每层按 `20 - 深度` 分之一的机会出现，第十九层一定出现。位置不能有物品堆。奖励是没被诅咒的随机戒指，升两级，再标成被诅咒。
- `process` 在武僧和魔像死时调用，小恶魔出现过、已经接了任务、还没完成，并且种类对得上，就掉一个徽记。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#process) [Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#die) [Golem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Golem.java#die)
- `complete` 和 `isCompleted`。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#complete,isCompleted) 完成了，第二十一层才有商店。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build,decorate)
- 存进 `demon` 子容器。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#NODE,ALTERNATIVE,SPAWNED,GIVEN,COMPLETED,REWARD,storeInBundle) 恢复时没出现过的话什么也不清，和幽灵不同。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#restoreFromBundle)

## 对外提供的接口

`defenseSkill` 字段改成 `defenseSkillValue`，见[字段和方法同名](../../architecture/logic-core.md#字段和方法同名)；镜像的私有字段 `attack`、`damage` 和方法同名，改成 `attackValue`、`damageValue`。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#attack,damage) 造图的 `sprite()` 改成 `look()`，返回画面查图要用的数据。`spriteClass` 改成 `spriteId`，装图的编号，因为逻辑不能导入画面的类；默认是 `null`，召唤陷阱用来占格子的那只怪物就没有图。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#DUMMY)

```ts
export interface AiState {
  act(enemyInFOV: boolean, justAlerted: boolean): boolean;
  status(): string;
}

// 掉落物的三种写法。类是函数，分类是字符串，物品是对象，用 typeof 分得开。
export type Loot = Category | (new () => Item) | Item;

export abstract class Mob extends Char {
  // 每只怪物一套，子类可以换掉。拼写照原版。
  SLEEPEING: AiState;
  HUNTING: AiState;
  WANDERING: AiState;
  FLEEING: AiState;
  PASSIVE: AiState;
  state: AiState;

  spriteId: string | null;          // 默认 null；look() 遇到 null 抛错
  hostile: boolean;

  // 下面在原版里是受保护的；状态类要用，所以公开，别的文件不要用
  target: number;
  enemy: Char | null;
  enemySeen: boolean;
  alerted: boolean;

  static readonly TXT_RAGE: string; // 小偷的逃跑状态要用

  protected defenseSkillValue: number;
  protected EXP: number;
  protected maxLvl: number;
  protected loot: Loot | null;
  protected lootChance: number;

  override isMob(): this is Mob;
  look(): CharLook;                 // 原版的 sprite()；镜像覆盖它，带上护甲等级

  // 外面会调用
  aggro(ch: Char): void;
  beckon(cell: number): void;
  notice(): void;
  yell(str: string): void;
  exp(): number;
  reset(): boolean;
  description(): string;

  // 子类会覆盖，状态类会调用
  canAttack(enemy: Char): boolean;
  getCloser(target: number): boolean;
  getFurther(target: number): boolean;
  doAttack(enemy: Char): boolean;
  moveSprite(from: number, to: number): boolean;

  // 从 Actor 起就公开
  act(): boolean;

  // 只有子类覆盖
  protected chooseEnemy(): Char | null;
  protected attackDelay(): number;
  protected dropLoot(): void;
}

// 小偷和蜘蛛继承它
export class Fleeing implements AiState {
  protected readonly mob: Mob;
  constructor(mob: Mob);
  act(enemyInFOV: boolean, justAlerted: boolean): boolean;
  status(): string;
  protected nowhereToRun(): void;
}

export class Bestiary {
  static register(classes: Readonly<Record<BestiaryId, new () => Mob>>): void;
  static mob(depth: number): Mob;
  static mutable(depth: number): Mob;
}

export abstract class NPC extends Mob {
  protected throwItem(): void;
  abstract interact(): void;
}

export class Ghost extends NPC {
  interact(): void;
  static replace(a: Mob, b: Mob): void;
}
export class GhostQuest {
  static weapon: Weapon | null;
  static armor: Armor | null;
  static reset(): void;
  static storeInBundle(bundle: Bundle): void;
  static restoreFromBundle(bundle: Bundle): void;
  static spawn(level: RegularLevel): void;
  static processSewersKill(pos: number): void;
  static complete(): void;
  // 原版在 WndSadGhost 里。index 是 0 给武器，其余给护甲；诅咒任务的 questItem 是 null
  static takeReward(ghost: Ghost, questItem: Item | null, index: number): void;
  // 原版在诅咒任务的对话窗口里。关掉不选时两个都不调用
  static acceptCurse(ghost: Ghost): void;
  static declineCurse(ghost: Ghost): void;
}

export class Imp extends NPC {
  interact(): void;
  flee(): void;
}
export class ImpQuest {
  static reward: Ring | null;
  static reset(): void;
  static storeInBundle(bundle: Bundle): void;
  static restoreFromBundle(bundle: Bundle): void;
  static spawn(level: RegularLevel): void;
  static process(mob: Mob): void;
  static complete(): void;
  static isCompleted(): boolean;
  // 原版在 WndImp 里
  static takeReward(imp: Imp, tokens: DwarfToken): void;
}
```

- `Mob` 还覆盖 `Char` 的 `add`、`remove(buff)`、`move`、`damage`、`destroy`、`die`、`defenseSkill`、`defenseProc`、`onAttackComplete` 和存档的两个方法，签名不变。
- 哪些成员要公开，见[可见性](../../architecture/logic-core.md#可见性)。
- `Bestiary.isBoss(ch)` 写成 `ch.isBoss()`，由史莱姆王、天狗、DM-300、矮人国王、Yog 和它的两只拳头覆盖。
- `attackSkill` 的参数是 `Char | null`，和 `Char` 一致：宝箱怪和怨灵用 `null` 调用自己的。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#adjustStats) [Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#adjustStats)
- 关卡的怪物 `Dungeon.level.mobs` 是集合，`destroy` 会从里面删自己。会杀死怪物的遍历，原版先复制一份，例如灭绝卷轴；只读的直接遍历。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#die:140-153)

### 反过来依赖别的类的哪些成员

```ts
// Char、Actor
Char: { pos; HP; HT; name; flying; rooted; paralysed; invisible; sprite; speed(); stealth(); isAlive(); distance(ch); isCharmedBy(ch); attack(enemy); buff(cl); id() }
Actor: { TICK; spend(time); postpone(time); findById(id): Actor | null; occupyCell(ch); freeCell(pos) }
Terror: { object; recover(ch) }  Amok  Sleep: { SWS }

// Dungeon、Level
Dungeon: { hero; level; depth; visible; nightMode; isChallenged(mask); findPath(ch, from, to, pass, visible); flee(ch, cur, from, pass, visible) }
LevelGrid: { passable; avoid; fieldOfView; NEIGHBOURS8; adjacent(a, b) }
Level 实例: { mobs: Set<Mob>; heaps; mobPress(mob); randomDestination(); randomRespawnCell(); drop(item, cell): Heap }
GameScene: { addMob(mob) }

// 英雄、物品、记录
Hero: { lvl; subClass; earnExp(exp); className(); next(); belongings.getItem(cl) }
Generator: { randomOf(category): Item; randomItem(cl): Item }
Item: { level(); identify(); degrade(); upgradeBy(n); cursed; quantity() }  Heap: { pickUp(); dropped(from) }
Badges: { validateMonstersSlain(); validateNightHunter() }
Statistics: { enemiesSlain; qualifiedForNoKilling; nightHunt }
Journal: { add(feature); remove(feature) }
```

## 画面和界面的调用

| 出处 | 要说什么 | 等 |
|---|---|---|
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:139-139,notice) | 收起、显示头顶的感叹号 | 不等 |
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite) | 从哪格走到哪格；看不见时直接放过去 | 不等；下一次轮到它时，还在移动就等 |
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack:274-275) | 朝哪格攻击 | 等动画，放完调用 `onAttackComplete` |
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add:199-212,remove:218-221) | 头顶的状态文字；睡眠的光芒 | 不等 |
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#defenseProc:300-300) | 伤口 | 不等 |
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:347-347) | 英雄头顶的经验文字 | 不等 |
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#dropLoot:391-391) [NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#throwItem:43-43) | 物品掉下来、从哪格飞过来 | 不等 |
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#sprite) | 造一张图，数据由 `look()` 给出 | 不等；画面自己造 |
| [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#state,SLEEPEING) | 图上的睡眠标志，画面每帧读状态 [MobSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MobSprite.java#update) | 画面读，不通知 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost:67-71,interact:106-112) | 幽灵的声音；转向英雄 | 不等。提前加载交给画面 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#replace) | 新角色出现在旧角色的位置，一个淡出一个淡入，朝向相同 | 不等 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#relocate:345-350) | 光点；图直接搬过去；看不看得见 | 不等 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact:369-386,interact:403-420) | 任务对话：谁、什么话；没有选项 | 不等 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#onSelect:443-457,interact:436-462) | 任务对话，两个选项 | 等玩家选择，可以关掉不选。答应以后诅咒冒出黑烟，放声音 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact:372-374,interact:439-439) | 选武器还是护甲，说明是哪个幽灵、交哪件物品 | 等玩家选择，可以关掉不选 |
| [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#interact:119-127,tell) | 转向英雄；任务对话 | 不等 |
| [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#interact:124-124) | 领奖窗口 | 等玩家点按钮，可以关掉不领 |
| [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#flee) | 死亡动画 | 不等 |

- 日志用 `GLog`：远处的死亡和角色说的话。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#die:366-368,yell)
- 等动画和等移动的约定见[通知画面](../../architecture/logic-core.md#通知画面)。`moveSprite` 看得见时用 `startMove`，看不见时用 `sprite.place`。看不看得见，写 `Dungeon.visible[this.pos]`：原版的条件里有一项是图可不可见，而 `Char.move` 刚按当前格子设过它，所以走进暗处时直接放过去，不放移动动画；只按「起点或终点可见」判断会多放。蜜蜂和镜像是还没改位置就调用，这时看的是原来的格子。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:493-495) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#interact)
- 向玩家提问见[向玩家提问](../../architecture/logic-core.md#向玩家提问)。
- 原来写在窗口里的规则搬进逻辑：幽灵的选奖励、小恶魔的领奖，接不接诅咒任务，都写成任务的函数，见[对外提供的接口](#对外提供的接口)。

## 网页版放在哪里、怎么拆

五个类都属于游戏逻辑，出怪的表属于内容数据，依据是[架构骨架](../../architecture/boundaries.md#五个部分各管什么)。

- `src/logic/actors/mobs/Mob.ts`：`Mob`。
- `src/logic/actors/mobs/AiState.ts`：`AiState` 接口和五个状态类。原版是内部类，直接用外面那只怪物的成员；网页版在构造时传入怪物。它只在类型上导入 `Mob`，由 `Mob.ts` 导入它。
- `src/content/Bestiary.ts`：每个深度的怪物编号和权重，变种的对照。
- `src/logic/actors/mobs/Bestiary.ts`：`register`、`mob`、`mutable`。类由启动时登记，编号和存档用的是同一套，见[类表和编号](../../architecture/logic-core.md#类表和编号)。
- `src/logic/actors/mobs/npcs/NPC.ts`、`Ghost.ts`、`Imp.ts`：角色和任务放在同一个文件，任务对象单独导出成 `GhostQuest`、`ImpQuest`。它们互相用对方的私有内容，分开反而要多公开成员。

导入的先后见[循环 import](../../architecture/logic-core.md#循环-import)。`Mob.ts`、`AiState.ts`、`NPC.ts` 都被继承，它们用到发狂、恐惧、睡眠和具体的物品时写 `classOf`。有变种的怪物（老鼠、小偷、蛮兵、武僧、蝎子）和店主也被继承，同样不能走到自己的变种。原版有这几条路会绕回来：

- `Level` 用 `Bestiary`，`Bestiary` 用全部怪物；改成登记以后断开。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner)
- `Char` 用 `Bestiary.isBoss`，改成角色自己的方法。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:177-182)
- `Generator` 用全部物品，灭绝卷轴用 `Bestiary`；改成登记以后断开。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)

任务进度写成 `GhostQuest`、`ImpQuest` 的静态字段，不改成每局新建的对象：小恶魔的进度在开新游戏时没有清干净，改了行为就变了，见[原版的行为问题](#原版的行为问题)。

随机数和新建空存档容器见[随机数、时钟和存档](../../architecture/logic-core.md#随机数时钟和存档)。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#storeInBundle:196-196) [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#storeInBundle:184-184) 测试用的 `resetLogic` 要把两个任务的全部静态字段设回初值，包括 `reset` 不清的那些。

## 容易写错的地方

- 醒来和游荡用的随机上限不同。醒来是距离加隐蔽值，对手会飞再加 2，距离不除以 2；游荡是距离整数除以 2 再加隐蔽值，没有会飞的 2。`Random.Int` 的参数不大于 0 时返回 0，所以整个和不大于 0 时一定被发现，不能抛错；只是隐蔽值为负还不够。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:430-432,act:470-472)
- 刚被打过时不取随机数，直接发现；睡着的状态不看这个参数。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:470-472)
- 游荡变追击的那一回合不花时间，醒来的那一回合要花。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:430-458,act:470-495)
- `state` 和五个状态对象比较的是不是同一个对象。子类换掉 `FLEEING` 以后，存档比较的是换过的那个；换掉的如果正好是当前状态，要像蜜蜂那样重新给 `state` 赋值。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#storeInBundle) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#L34-L44)
- TypeScript 的字段初始化和 Java 的初始化块次序相同：先父类，后子类。但是子类如果重新声明一个字段又不赋值，会把父类给的值变成 `undefined`。子类只在构造器里赋值，或者声明时就写上值。
- 状态的标记和属性名不同：属性是 `SLEEPEING`，存的是 `SLEEPING`。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#SLEEPEING,TAG:428-428)
- `die` 里先移除、给经验，再比较等级决定掉不掉东西。这只怪物让英雄升了级的话，用的是升级后的等级。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#die:360-364,destroy:345-349)
- `getCloser` 走一步以后怪物可能已经死了，状态的代码照样继续：花时间、移动图。不能在中间提前返回。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:507-534) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#move)
- `spend( 1 / speed() )` 在走完以后算，陷阱造成的变慢马上起作用。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:470-495)
- 默认的 `doAttack` 用 `Dungeon.visible` 看自己站的格子，不看对手的。萨满和术士的远程攻击不同，判断的是 `Level.fieldOfView` 里双方的格子。这时数组里是怪物自己的视野，自己那格总是真，所以不管英雄看不看得见，都放施法动画并等它放完。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#doAttack) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack)
- `enemy` 在动画放完时才读，中间不能清掉。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#onAttackComplete)
- `Level.fieldOfView` 在怪物行动时是这只怪物的视野，`Dungeon.visible` 是英雄的。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:149-151,moveSprite) 途中有代码更新英雄的视野，这个数组就变成英雄的了，例如开门。所以不能改成每个角色一份。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move)
- `chooseEnemy` 里按编号找恐惧的来源，找不到时退回普通的规则。编号是第一次用到时才分配的，分配时没有登记进查找表，所以可能找不到。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy:174-180) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#id:81-93,add:219-241,findById)
- 从集合里随机挑怪物用 `elementOfCollection`，原版传的是集合。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy:161-169)
- 去掉恐惧时直接用图，不检查有没有。加上状态时检查。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add,remove)
- 受伤先解除恐惧，恐惧去掉会改成追击，然后才判断是不是睡着。解除的条件是剩余时间严格小于 `DURATION`，所以刚加上恐惧、时间还没有往前走时受伤，恐惧还在；写成小于等于就错了。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#damage) [Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#recover)
- `Bestiary` 比较类用的是完全相同，不包括子类：变种不会再变。`isBoss` 用的是 `instanceof`，所以写成方法以后，子类继承到真是对的。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mutable:41-53,isBoss)
- `Bestiary` 造对象出错时，网页版直接让错误抛出去，不返回 `null`：原版的调用处拿到 `null` 马上会抛空指针。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mob)
- 建新关卡时，幽灵和小恶魔的 `spawn` 在关卡还没有交给 `Dungeon.level` 时调用，只能用传进来的关卡，也没有画面可以通知。幽灵的还会在英雄复活、重置关卡时调用，这时 `Dungeon.level` 已经是这一层，但同样没有画面。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#reset) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#resetLevel) [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#spawn:244-251) [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#spawn:213-220) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel)
- 玫瑰任务的随机数上限每次减 1，减到 1 时一定掉。上限存进存档。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#processSewersKill:302-309)
- 任务种类的对照表要在处理者之后建好，否则处理者是 `undefined`。Java 的类初始化自动处理了这个先后，TypeScript 按代码的先后执行。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Type,roseQuest,ratQuest,curseQuest)
- 答应诅咒任务以后，先换角色，再放特效，最后调用英雄的 `next()`。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#onSelect:443-457)
- `tell` 传了多余的参数，格式化时忽略。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#interact:126-126,tell)
- 小恶魔的奖励先升级，再标成被诅咒；循环只排除生成时就被诅咒的。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#spawn:227-231)
- 小恶魔的徽记在八个以上时，两种任务都算够。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#interact:122-124)

- 蜜蜂和镜像换位时先通知移动、后改位置，漏掉 `startMove` 会让游戏卡死，见[英雄那份](hero.md#容易写错的地方)。

## 原版的行为问题

下面几处移植时照原版写，要改的话单独提交：

- 小恶魔的「完成」在开新游戏时不清，读一个没遇到过小恶魔的存档时也不清。上一局完成过任务，这一局没有和小恶魔说过话，第二十一层也有商店。这一局里小恶魔出现过的话，残留的「完成」还会写进这一局的存档，重新启动以后仍然在，直到和他说话接下任务才清掉。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#storeInBundle,interact:129-135) [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#reset:168-172,restoreFromBundle,spawn) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build)
- `getFurther` 不检查缠住，被缠住的怪物在逃跑时照样能走。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#getFurther)
- 恐惧的来源可能找不到，怪物改为躲避原来的对手或者英雄。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy:174-182)
- 发狂时可能选中几乎打不中的任务角色，发狂结束以后也不换。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy:158-182)
- `throwItem` 在四周都不能站时死循环。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#throwItem)
