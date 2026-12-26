# 首领调研

本文覆盖五个首领：`Goo`（软泥怪）、`Tengu`（天狗）、`DM300`、`King`（矮人国王）、`Yog`（尤格），和写在它们文件里的部件：国王的亡灵 `King.Undead`，尤格的 `RottingFist`（腐烂之拳）、`BurningFist`（燃烧之拳）、`Larva`（幼虫）。还写明首领关卡怎样让它们登场、封门、开门。关卡怎么生成不在本文里，见[关卡、房间与画房间的工具调研](levels-and-rooms.md)。

`Mob` 的机制见[怪物与任务角色调研](mobs-and-npcs.md)，结算次序见[角色、回合和状态调研](actors-and-buffs.md#攻击)，普通怪物见[普通怪物调研](mobs-list.md)。

## 五个首领共同的地方

- 数值写在初始化块和 `attackSkill`、`damageRoll`、`dr` 里，看源码。都没有写 `maxLvl`，用 `Mob` 的默认值。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#maxLvl)
- 名字有两个：当前深度等于到过的最深一层时用正式的名字，否则用另一个，例如「spawn of Goo」。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#L49) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#L52) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#L51) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L55) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#L60) 名字不存档，每次造对象都重新决定，恢复存档也是。英雄到过更深的层，再回到首领层死掉、用十字章复活，会遇到第二种名字。
- `die` 都做这几件事：通知「首领被打败」、掉骷髅钥匙、父类的 `die`、喊一句话；除尤格以外还判定徽章。次序不同，见下表。`GameScene.bossSlain` 只有横幅和声音，英雄死了就不放。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#bossSlain)

| 首领 | `die` 的次序 |
|---|---|
| `Goo` | 父类，解除封锁，横幅，钥匙，徽章，喊话 [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#die) |
| `Tengu` | 看条件掉精通之书，横幅，钥匙，父类，徽章，喊话 [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#die) |
| `DM300` | 父类，横幅，钥匙，徽章，喊话 [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#die) |
| `King` | 横幅，护甲工具包，钥匙，父类，徽章，喊话 [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#die:137-148) |
| `Yog` | 杀掉两只拳头，横幅，钥匙，父类，喊话。不判定徽章 [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#die:138-153) |

- 徽章按深度决定，不看死的是谁；第二十五层没有对应的徽章。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateBossSlain)
- 骷髅钥匙开这一层锁着的出口。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actUnlock:675-679)
- `notice` 都先调用父类显示感叹号，再喊一句话。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#notice) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#notice) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#notice) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#notice) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#notice) 每次被召唤、每次重新发现英雄都会再喊。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#beckon,act:470-495)
- `Bestiary.isBoss` 认五个首领和两只拳头，亡灵和幼虫不算。灭绝卷轴因此会杀掉亡灵和幼虫。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#isBoss) [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:88-93)
- 首领关卡都不补充怪物。复活时不是重置关卡，而是重新造一层，所以首领也是新的。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect)

## 和首领关卡的配合

| 关卡 | 什么时候登场 | 站在哪里 | 封锁 | 解除 |
|---|---|---|---|---|
| `SewerBossLevel` | 建关卡时就在，睡着 [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#createMobs) | 出口房间里随机一格 | `Goo` 每次移动时调用 `seal`：入口变成水 [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#seal) | `Goo` 死时调用 `unseal` [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#unseal) |
| `PrisonBossLevel` | 英雄踩进出口房间 [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press) | 出口房间里随机一格，不是英雄脚下，也没有别的角色 | 门变成锁着的门 | 第一把骷髅钥匙掉到地上时，门变成普通的门 [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#drop) |
| `CavesBossLevel` | 英雄走出入口小屋 [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press) | 小屋外能走、英雄看不见的随机一格 | 门变成墙，有落石和震屏 | 同上，门变成有装饰的空地 [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#drop) |
| `CityBossLevel` | 英雄走进大厅 [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press) | 大厅里能走的随机一格；看得见的格子最多放弃二十次 | 门变成锁着的门 | 同上，门变成普通的门 [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#drop) |
| `HallsBossLevel` | 英雄离开入口那一格 [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press) | 能走、英雄看不见的随机一格，两只拳头在它旁边 | 小屋的墙和入口都变成地面，火焰粒子；`entrance` 改成 -1 [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#doMagic) | 入口恢复 [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#drop) |

共同的规则：

- 登场的判断写在 `press` 里，先执行父类的 `press`，所以脚下的陷阱先触发。只看英雄，只触发一次，记在 `enteredArena`，进存档。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#enteredArena) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#enteredArena) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#enteredArena) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#enteredArena)
- 英雄漂浮时走路不调用 `press`，所以飞进去不会开战。漂浮结束时，`Levitation.detach` 先把 `flying` 设成假，再踩脚下的格子，当场就开战，不用再走一步。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1229-1237) [Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#detach) 不走路也能触发：盗贼和战士护甲的技能、触及法杖的换位，都会让英雄踩格子。[RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#onSelect) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#L106) [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish) 各层的完整比较见[各关卡逐个调研](levels-list.md#开战和结束的比较)。
- 前四层从 `Bestiary` 造首领，第五个由关卡直接 `new Yog()`。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mob) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:184-191)
- 解除封锁写在覆盖的 `drop` 里，条件是掉下来的是骷髅钥匙，并且是第一次，记在 `keyDropped`，进存档。先开门，再把钥匙放下。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#keyDropped) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#keyDropped) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#keyDropped) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#keyDropped) 首领的代码不知道这件事，只管掉钥匙。`Tengu`、`King`、`Yog` 掉钥匙在父类的 `die` 之前，所以开门时首领还占着格子。
- `Goo` 不同，它直接把 `Dungeon.level` 转成 `SewerBossLevel` 调用两个方法。`stairs` 记住入口原来的格子，进存档，0 表示没有封。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#stairs) 没有移动过就被打死时，`unseal` 什么也不做。

登场的先后和用的视野：

- 监狱、洞穴、城市先造好首领、放进关卡，再改门，最后更新视野。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press:316-326) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:222-234) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:181-200)
- 大厅相反：先拆墙、更新视野，再选尤格的格子。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:171-191)
- 洞穴和城市选格子时查「英雄看不看得见」，这时英雄刚走进来，视野还没有更新，用的是他上一格的视野。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:224-229) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:184-189) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:946-951,onMotionComplete)
- 取随机数的次序见各关卡的「开战和结束」：[监狱](levels-list.md#开战和结束)、[洞穴](levels-list.md#开战和结束-1)、[城市](levels-list.md#开战和结束-2)、[大厅](levels-list.md#开战和结束-3)。

登场以后的第一回合：四个有 `press` 的首领里，前三个的状态直接写成追击，不经过「发现」。追击状态看不见对手、又没有目的地时，花一个 `TICK` 改成游荡。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:507-534,target) 所以：

- `Tengu` 登场时关卡直接调用 `notice`，当场喊话，还替它踩一次脚下的格子。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press:316-322)
- `DM300` 登场时不喊话。看不见英雄时下一回合变成游荡，走着再发现英雄时才喊。登场时就看得见英雄则直接追击，这一次不喊；跟丢以后再发现英雄时照常喊。后一种会发生，是因为它的视野用 `Char` 的默认值 8，比这一层英雄的视野 6 远：关卡只保证英雄看不见它。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#viewDistance) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#L42-L47)[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:222-230)
- `King` 只在英雄看得见它时喊话，并且淡入。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:192-196)

## Goo：软泥怪

- 数值、说明、抗性。掉落是有概率的劳埃德信标，造怪物时就造好。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#Goo,L48-L58,dr,description,RESISTANCES,resistances)
- 两个标志：`pumpedUp` 表示蓄了力，`jumped` 表示这次蓄力攻击是跳过来的。都不进存档，读档以后蓄力就没有了。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#pumpedUp,jumped)
- 蓄力时伤害的范围更大；蓄力并且没有跳时，命中加倍。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#damageRoll,attackSkill)
- `act` 先看脚下是不是水，是并且没满血就回 1 点、放粒子，再执行父类的回合。睡着、麻痹时也回。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#act)
- 命中后取 `Random.Int( 3 )`，是 0 就给对方挂上粘液。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#attackProc)
- `canAttack`：蓄力时距离不超过 2 就行，不看弹道，不看魅惑；否则用父类的。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#canAttack)

`doAttack` 有五种走法：[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack)

1. 没蓄力，`Random.Int( 3 )` 大于 0：普通攻击。
2. 没蓄力，取到 0：开始蓄力，花 `PUMP_UP_DELAY`，图换成蓄力的动作，看得见时显示文字、写日志，返回真。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#PUMP_UP_DELAY)
3. 蓄力，相邻：`jumped` 设成假，普通攻击。
4. 蓄力，不相邻，弹道能到：`jumped` 设成真，落点是弹道上对方前面的一格。起点或者落点看得见，就等跳跃动画放完；都看不见就当场做。做的事是：移动到落点，再踩一次那一格，再发起普通攻击。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:122-144)
5. 蓄力，不相邻，弹道到不了：图切回站立，取消蓄力，返回真。这一种不花时间，马上再行动一次；这时没有蓄力，对方又不相邻，所以会改成走路，不会循环。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:145-150)

- `attack` 执行父类以后取消蓄力，命中没命中都一样。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#attack) `getCloser` 也取消；逃跑走的是 `getFurther`，不取消。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#getCloser)
- `move` 先封锁入口，再调用父类。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#move) 因为写了类型转换，它只能出现在下水道首领层；召唤陷阱在首领层不起作用，所以也不会多召来一只。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:42-44)

## Tengu：天狗

- 数值、说明、抗性。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#Tengu,L51-L58,damageRoll,attackSkill,dr,description,RESISTANCES,resistances)
- `canAttack` 看弹道能不能到，不看魅惑。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#canAttack) 不相邻时放飞镖，由精灵决定。[TenguSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/TenguSprite.java#attack)
- `doAttack` 每次先把 `timeToJump` 减一。减到不大于 0、对方又相邻时，跳开，返回真；否则普通攻击。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#doAttack,timeToJump,JUMP_DELAY) `timeToJump` 不进存档，恢复后从头数。
- `getCloser`：目标格在自己的视野里就跳，否则用父类的。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#getCloser) 不检查缠住。追击和游荡都这样，所以对方在视野里、只是够不着时，它总是跳；目标格不在视野里时才走路。
- 登场时站的格子可能在没有铺失效陷阱的那一圈，那里可能有生成关卡时放的毒陷阱，关卡替它踩那一次就会触发。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#placeTraps,press:322-322)
- `jump` 的次序：[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump)
  1. 重新数 `JUMP_DELAY`。
  2. 做四次：反复取 `Random.Int( LENGTH )`，直到那一格在视野里并且能走；那一格如果是失效的陷阱，改成毒陷阱，放发现的粒子。改过的格子不再算能走，后面不会再取到。
  3. 反复取随机格子，直到在视野里、能走、不和对手相邻、没有角色。
  4. 先放移动，再改位置、踩格子。看得见落点时放烟和声音。
  5. 花一步的时间。
- 从 `getCloser` 进来的，状态的代码还会再花一步的时间、再放一次移动，所以跳一次花两步的时间；从 `doAttack` 进来的只花一步。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:520-524)
- `die` 掉精通之书的条件：这个职业的精通徽章还没有得到，或者英雄已经有子职业。徽章已经得到、还没有子职业的，开局就带着书。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#die:80-97) [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero:106-107)
- 竞技场里铺着失效的陷阱，靠墙的一圈除外，跳跃时变成毒陷阱就靠它。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#decorate:268-273)

## DM300

- 数值、说明、抗性和免疫。掉落是有概率的荆棘之戒。[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#DM300,L50-L60,damageRoll,attackSkill,dr,description,RESISTANCES,resistances,IMMUNITIES,immunities)
- `act` 每次先在自己的格子放毒气，再执行父类的回合。睡着、麻痹时也放。[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#act) 自己免疫毒气。
- `move` 先调用父类，再依次：[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move)
  1. 参数那一格是失效的陷阱、又没满血时，回 `Random.Int( 1, HT - HP )` 点，放粒子；看得见并且英雄活着就写日志。上界取不到，所以走一次不会回满，除非只差 1 点。
  2. 从周围八格里随机取一格。英雄看得见那一格时：落石、震屏、声音；是水就起波纹，是空地就改成有装饰的空地。
  3. 那一格有别的角色，不管看不看得见，都麻痹 2 回合。
- 洞穴首领层的地上随机撒了失效的陷阱，给它回血用。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:120-124) 毒气陷阱在入口小屋里面最上面的一行，不在它能走的地方：它在小屋外面登场，同时门变成墙，所以战斗中踩不到。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:131-132,press:222-232)

## King：矮人国王

- 数值、说明、抗性和免疫。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#King,L54-L63,damageRoll:81-84,attackSkill:86-89,dr:91-94,defenseVerb:96-99,description:204-211,RESISTANCES,resistances,IMMUNITIES:226-226,immunities:232-235)
- 他在大厅里的两个基座之间轮流走，站上去召唤亡灵。`nextPedestal` 记住下一个是左边还是右边，进存档。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#nextPedestal,PEDESTAL,storeInBundle,restoreFromBundle) 基座的位置是关卡的静态方法算的。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#pedestal)
- 亡灵的个数上限是 1 加上失去的生命按 `MAX_ARMY_SIZE` 折算的份数，整数运算，所以满血时也能召唤一个。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#maxArmySize,MAX_ARMY_SIZE)
- `canTryToSummon`：现有的亡灵少于上限，并且下一个基座上没有别人。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#canTryToSummon) 真的时候：
  - `getCloser` 不管目标是谁，都走向基座。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#getCloser) 游荡时也一样。已经站在基座上、又看不见对手时，走近返回假，按 `Mob` 的规则改成游荡。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#getStep:81-85,buildDistanceMap:134-138)
  - `canAttack` 要站在基座上才是真，和对手离多远无关；假的时候才要求相邻，不看魅惑。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#canAttack) 但是状态的代码先要求看得见对手，所以看不见人时不召唤。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:510-512)
- `attack`：能召唤并且站在基座上，就召唤，返回真；否则，对手正站在下一个基座上时换成另一个基座，再普通攻击。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#attack) 召唤也走 `doAttack`，所以国王那一格看得见时先放一次攻击动作，放完才召唤，看不见时当场召唤；时间按普通攻击算。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack)
- `summon`：[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon)
  1. 换成另一个基座。粒子和声音。
  2. 复制能走的格子，去掉所有角色站的格子。
  3. 要召唤的个数是上限减去现有的；以自己为终点算步数，步数的上限就是这个个数。
  4. 从步数 1 开始，每次按格子编号从小到大找第一个步数正好的格子，造一个亡灵；用过的格子改成最大值。这个步数没有格子了才加一。
  5. 亡灵没有延迟地加入，用 `WandOfBlink.appear` 出现，会踩那一格；再放黑色光芒。
  6. 喊话。地方不够时召唤得少，也照样喊。
- `die` 见上面的表，多掉一个护甲工具包。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#die:137-148)

### Undead：亡灵

- 数值、说明、免疫，一开始就游荡，没有经验。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#Undead,L241-L251,damageRoll:265-268,attackSkill:270-273,dr:301-304,defenseVerb:306-309,description:311-316,IMMUNITIES:318-318,immunities:324-327)
- `count` 是全局的个数，加入回合时加一，移出时减一。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#count,onAdd,onRemove) 造国王的时候清零。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L62) 恢复存档时，关卡里的怪物先全部造好，国王在这时把它清零，进入关卡时亡灵才逐个加入、重新数出来。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#init)
- 命中后取 `Random.Int( MAX_ARMY_SIZE )`，是 0 就麻痹对方。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#attackProc)
- 受到毒气的伤害以后，清掉自己格子上的毒气，自己死了也清。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#damage) 这时气体还在扩散的途中，清掉的是换下去的旧数组，见[原版的行为问题](#原版的行为问题)。
- `die` 调用父类，看得见时放骨头的声音。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#die:292-299)
- 国王死后亡灵不死。

## Yog：尤格

- 数值、说明、免疫，一直不动。没有写闪避、命中和伤害，自己从不攻击。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#Yog:57-57,L59-L68,description:161-165,TXT_DESC,IMMUNITIES:167-167,immunities:180-183) 构造器只调用父类。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#Yog:77-79)
- 不动的状态会把 `enemySeen` 设成假，所以闪避总是 0，刺客打它总有偷袭加成。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:581-586,defenseSkill:292-294,defenseProc)
- `beckon` 是空的。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#beckon) `notice` 只由 `beckon`、睡着和游荡的状态，还有监狱、城市的首领关卡调用。它的 `beckon` 是空的，状态一直是不动，所以它的喊话不会出现。鼠王和蜜蜂里也有 `notice` 的调用，叫的是它们自己的。[RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#interact) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#act:152-175)[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#notice)
- `spawnFists` 造两只拳头：反复给两只各取一个八邻的格子，直到两格都能走、又不同。每次重取都是两只一起。然后先加腐烂之拳，再加燃烧之拳。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#spawnFists) 只由关卡在尤格加入以后调用。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:190-191)
- `fistsCount` 是全局的拳头个数，在两只拳头的构造器里加一，在它们的 `die` 里减一。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#fistsCount)
- `damage`：拳头个数大于 0 时，把所有拳头召到自己这里，伤害右移这么多位，也就是两只时变成四分之一，一只时变成一半；再调用父类。免疫和抗性在右移以后才算。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#damage)
- `defenseProc`：八邻里能走或要避开、没有角色的格子，随机取一个，生一只幼虫，加上推开的动画，再调用父类。没有空位就不生，也不取随机数。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#defenseProc) 只有走 `Char.attack` 的攻击才生幼虫。
- `die` 先复制怪物列表，杀掉拳头，再做自己的。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#die:138-153) 幼虫不死。

### RottingFist：腐烂之拳

- 数值、说明、抗性和免疫，一开始游荡，没有经验。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#RottingFist:185-185,L189-L199,attackSkill:212-215,damageRoll:217-220,dr:222-225,description:248-252,RESISTANCES:254-254,resistances:261-264,IMMUNITIES:266-266,immunities:275-278)
- 构造器和 `die` 改 `fistsCount`。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#RottingFist:201-204,die:206-210)
- `act` 先看脚下是不是水，没满血就回 `REGENERATION` 点，再执行父类的回合。只在回之前检查，所以可能超过上限。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#act:237-246,REGENERATION)
- 命中后取 `Random.Int( 3 )`，是 0 就给对方挂上粘液。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#attackProc)

### BurningFist：燃烧之拳

- 闪避、命中、护甲、经验、开始的状态、说明和抗性与腐烂之拳相同；生命、伤害和免疫不同：它免疫燃烧，不免疫中毒和眩晕，腐烂之拳相反。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#BurningFist:281-281,L283-L293,attackSkill:306-309,damageRoll:311-314,dr:316-319,description:365-369,RESISTANCES:371-371,resistances:378-381,IMMUNITIES:383-383,immunities:391-394) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#BurningFist:295-298,die:300-304)
- `act` 先在自己和八邻一共九格放火，不管是不是墙，再执行父类的回合。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#act:356-363) 火怎么烧见[地上的火](blobs-and-plants.md#fire地上的火)。
- `canAttack` 看弹道能不能到。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#canAttack)
- `attack`：相邻用父类的；否则是魔法攻击：再花一次攻击时间；判断命中；取一次伤害，直接 `damage`，不减护甲；溅血、闪白；英雄死了用首领的死因和 `Char` 的日志文本。没命中显示 `defenseVerb`，返回假。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#attack) `doAttack` 已经花过一次，所以远程攻击一共花两次时间。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack:280-280)
- 相邻的攻击也要等暗影弹飞到，这是精灵决定的。[BurningFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BurningFistSprite.java#onComplete)
- 元素之戒按类认它的伤害。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#L60)

### Larva：幼虫

- 数值、说明，一开始就追击，没有经验，没有别的行为。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#Larva:397-397,L399-L409,attackSkill:411-414,damageRoll:416-419,dr:421-424,description:426-430)

## 存档

- 首领自己存的只有国王的 `nextPedestal`。`pumpedUp`、`jumped`、`timeToJump`、`fistsCount`、`Undead.count` 都不存。
- 部件是嵌套类，也要能单独恢复：亡灵、两只拳头、幼虫都在关卡的怪物集合里。
- 监狱、洞穴、城市、大厅存 `enteredArena`、`keyDropped` 和门或楼梯的格子。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#storeInBundle,restoreFromBundle) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#storeInBundle,restoreFromBundle) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#storeInBundle,restoreFromBundle) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#storeInBundle,restoreFromBundle) 监狱还存出口房间 `ARENA`，读档以后靠它判断英雄有没有走进竞技场。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#ARENA,press:307-307) 下水道只存 `stairs`。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#storeInBundle,restoreFromBundle) `keyDropped` 的键名多一个字母 p。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#DROPPED) 各层的细节见[各关卡逐个调研](levels-list.md#首领层共同的地方)。

## 容易写错的地方

- 跳跃以后踩两次格子：`move` 里一次，后面又直接调用一次。植物第一次就没有了，但调用要照写。`mobPress` 不处理高草，所以怪物不会踩掉高草。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress)[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:128-129) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#move)
- `Goo.move` 先封锁再移动，每次移动都调用，靠 `entrance` 是不是 0 判断。下水道用 0 表示没有入口，地狱用 -1，不能统一。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#seal:202-202) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:193-194)
- `Goo` 的命中看两个标志，`jumped` 不会在攻击后清掉，下一次蓄力后进入 `doAttack` 时才重写，弹道到不了的那一种也写成真。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#attackSkill,doAttack:115-121)
- `Goo` 和 `DM300` 的日志里名字是写死的，不随第二种名字变。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:168-168) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move:93-93)
- `Tengu` 选格子的循环取的随机数个数不固定，条件的次序不影响结果，但不能改成先列出候选再取一个，那样固定种子的结果就变了。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:139-157)
- `Tengu` 改陷阱用 `Level.fieldOfView`，是自己的视野；放烟用 `Dungeon.visible`，是英雄的。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:141-141,jump:162-162)
- `DM300.move` 用的是参数 `step`，不是 `pos`；眩晕时两者可能不同。[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move:87-104)
- `DM300` 的空地变成有装饰的，只在英雄看得见时发生，所以规则里的地图取决于可见性。[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move:106-117)
- `DM300` 麻痹的是「不是自己」的任何角色，包括不是英雄的。[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move:119-122)
- `King` 的五份折算要先乘再除：`5 * (HT - HP) / HT`。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#maxArmySize:151-151)
- `King` 召唤的循环是先做后判断，条件是步数小于个数。个数是 1 时也会找一遍步数 1；一只没找到时，下一只从当前的步数接着找，不从 1 重来。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon:171-193)
- 召唤途中 `appear` 会踩格子，可能触发种在那里的植物；大厅里没有陷阱。个数和步数在循环之前就定了。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon:168-170)
- `King.attack` 在动画放完时才执行，要在那时重新判断能不能召唤。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#attack:126-126)
- `Undead.count` 清零写在国王的初始化块里，恢复存档靠它。改成只在登场时清零，读档以后个数就会重复累加。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L62)
- `Yog` 的 `damage` 是右移，不是除以拳头个数。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#damage:105-105)
- 拳头的 `die` 先执行父类，再减个数。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#die:206-210,die:300-304)
- 遍历怪物时，`Yog.damage` 直接遍历，因为召唤不增减怪物；`Yog.die` 要先复制。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#damage:99-103,die:142-146)
- 燃烧之拳的死因用 `BOSS`，名字不加冠词；同样的远程攻击，邪眼用的是 `MOB`。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#attack:341-342) [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#attack:135-135)

## 原版的行为问题

移植时照原版写，要改的话单独提交：

- **尤格的拳头个数会越积越多。** 它在构造器里加，只在拳头死时减，开新局、复活、读档都不清零。同一次运行里，打尤格时存档退出再读，两只拳头又构造一遍，个数变成 4；用十字章复活、或者死后开新局再打到尤格，也一样。这时尤格受到的伤害多右移两位，两只拳头都打死以后，还剩的个数继续减少它受到的伤害。重新启动游戏才恢复。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#fistsCount,RottingFist:201-204,BurningFist:295-298) 对照：国王的个数在造国王时清零。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L62)
- 软泥怪跳到英雄看不见的格子、起点又看得见时，攻击当场结算，没有人调用 `next`，世界停住。对手是英雄时落点总是和英雄相邻，不会发生；有两种情况会发生：一是对手不是英雄，例如它发狂，或者被蜜蜂攻击，蜜蜂会把它的对手换成自己，不需要发狂；[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#attackProc) 二是它眩晕，`move` 把落点换成随机的一格。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:476-481) 只是英雄失明时不会，因为失明也看得见相邻的格子。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:800-823)[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:125-137) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack:270-283)
- 尤格落在四周能走的格子不到两个的地方时，`spawnFists` 一直循环。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#spawnFists:85-88) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:185-189)
- 天狗的视野里没有一个能走的、空的、不挨着对手的格子时，`jump` 选落点的循环停不下来。选陷阱格子的循环也没有上限，视野里没有能走的格子时同样停不下来。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:139-141)[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:151-157) 它失明以后只看得见相邻的格子，更容易遇到。
- 天狗、国王、燃烧之拳、蓄力的软泥怪都不看自己是不是被对手魅惑；天狗被缠住也能跳，蓄了力的软泥怪被缠住也能跳，因为 `doAttack` 不检查缠住。
- 亡灵清毒气时清的是换下去的旧数组，毒气没有少，总和却被多减，和毒气碰到麻痹气时的问题一样，后果见[「子类覆盖了哪些」](blobs-and-plants.md#子类覆盖了哪些)。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#damage:287-289) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#act:118-127,clear) [ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:34-51)
- 腐烂之拳在水里回血可能超过上限。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#act:240-243)
- 尤格发现英雄时要喊的话不会出现；`DM300` 登场时看得见英雄，那一次就不喊，以后重新发现英雄时照常喊。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#notice) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:222-230)

## 分成几组移植

五个首领互不依赖，每个和它的关卡一组，可以五个人同时做。都要等 `Mob`、`Level`、`Bestiary` 先做好；`Goo` 和天狗的关卡还要 `RegularLevel`。

| 组 | 原版文件 | 另外需要 |
|---|---|---|
| 软泥怪 | `Goo`、`SewerBossLevel`，2 个 | `Ballistica`、`Ooze`、劳埃德信标 |
| 天狗 | `Tengu`、`PrisonBossLevel`，2 个 | `Ballistica`、精通之书 |
| DM-300 | `DM300`、`CavesBossLevel`，2 个 | `ToxicGas`、荆棘之戒 |
| 矮人国王 | `King`、`CityBossLevel`，2 个 | `PathFinder`、`WandOfBlink.appear`、护甲工具包 |
| 尤格 | `Yog`、`HallsBossLevel`，2 个 | `Ballistica`、`Fire`、`Ooze`、`Pushing` |

关卡文件里除了登场和封门，还有生成地图、名字、说明，不在本文的范围。

## 网页版要处理的地方

只列事实，写法见[游戏逻辑的代码怎么写](../../architecture/logic-core.md)。

### 要等画面的

普通攻击以外有两处。一是软泥怪的跳跃：等跳跃放完再移动、踩格子、发起攻击，这次攻击又可能再等一次。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:125-137) 二是尤格生幼虫时用的 `Pushing`，它是行动者，推开的动画放完才让世界继续。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#defenseProc:128-128) [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#act) 没有一处要等玩家选择。

`Tengu` 和 `Mob` 的移动一样不等，但它直接调用精灵的 `move`，先放动画再改位置。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:159-160)

### 只通知、不等的

| 谁 | 通知什么 |
|---|---|
| 五个首领 | 打败首领的横幅和声音；喊话写进日志 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#bossSlain) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#yell) |
| `Goo` | 回血的粒子，不看可不可见；蓄力的动作；「!!!」；放弃蓄力时切回站立；对方身上的黑色溅点；入口的波纹 [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#act:86-86,doAttack:147-147,doAttack:164-169,attackProc:102-102) [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#seal:204-206) |
| `Tengu` | 陷阱显露、地图更新、烟、声音 [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:143-147,jump:162-165) |
| `DM300` | 毒气、修复的粒子、落石、震屏、声音、波纹、地图更新 [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#act:79-79,move:90-90,move:106-117) |
| `King` | 咆哮的粒子和声音、亡灵的淡入、黑色光芒 [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon:158-159,summon:183-184) |
| `Undead` | 骨头的声音 [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#die:296-298) |
| `Yog` 和部件 | 腐烂之拳的粒子和溅点；燃烧之拳的火、溅血、闪白 [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#defenseProc:127-128,attackProc:231-231,act:241-241,act:358-360,attack:337-338) |
| 关卡 | 门和墙的更新、落石、震屏、火焰粒子、国王的淡入 [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:232-238) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:192-200) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#doMagic) |

### 会引回父类的 import

- `Goo` 引用 `SewerBossLevel`，`SewerBossLevel` 引用 `Bestiary`，`Bestiary` 引用 `Goo`。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#move:190-190,die:199-199) [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#createMobs)
- `King` 引用 `CityBossLevel.pedestal`，`CityBossLevel` 引用 `Bestiary`，`Bestiary` 引用 `King`。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#canTryToSummon:117-117)
- `HallsBossLevel` 引用 `Yog`，`Yog` 不引用关卡的子类。
- 五个首领和它们的部件都没有子类。

### 加载时取别的类的静态字段

- 全部 `IMMUNITIES` 和 `RESISTANCES`。
- `Goo` 的信标、`DM300` 的戒指在造怪物时 `new`，不是加载时。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#L56) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#L58) `RingOfThorns.random` 不取随机数，只把等级设成 1。[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#random)

### 全局的静态状态

`Undead.count` 和 `Yog.fistsCount`。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#count) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#fistsCount) 网页刷新以后从 0 开始，和重新启动原版一样；不刷新就开新局或者读档，和原版在同一次运行里一样。

### 藏在画面里的规则

- 天狗不相邻时，飞镖飞到才调用 `onAttackComplete`；它的移动没有位移，跑步动作放完才算停下。[TenguSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/TenguSprite.java#attack,move,onComplete)
- 燃烧之拳的攻击动作放完以后，再等暗影弹飞到。[BurningFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BurningFistSprite.java#onComplete)
- 跳跃的时长由距离算，在精灵里。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#jump)
