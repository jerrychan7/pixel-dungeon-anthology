# 角色、回合和状态调研

本文覆盖原版的 `Actor`、`Char`、`Buff`、`FlavourBuff`、`Burning`、`Frost`。`Actor` 是所有轮流行动的东西的基类，同时管着全局的回合时间；`Char` 是有血量、占一个格子的角色，英雄和怪物都继承它；`Buff` 是挂在角色身上的状态，例如燃烧、冰冻。下文说「状态」都指 `Buff` 和它的子类。

写别的文件时，先看[对外提供的接口](#对外提供的接口)和[画面和界面的调用](#画面和界面的调用)。

## 时间怎么记

- `Actor` 实现了 `Bundlable`，能存进存档。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#Actor) 每个对象有一个 `time`，表示它下一次行动的时刻；全局的 `now` 是当前时刻。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#time,now) `TICK` 是一个标准回合的长度。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#TICK)
- `spend` 把 `time` 往后推，不看 `now`。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#spend) 参数可以是负数：魅魔闪现后退还一步的时间，回旋镖接住后退还装备的时间。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#getCloser:82-82) [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#L92)
- `postpone` 保证下一次行动不早于 `now + time`，本来就更晚的不变。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#postpone) `cooldown` 返回离下一次行动还有多久。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#cooldown)
- `diactivate` 把 `time` 设成浮点数的最大值，这个对象从此不会被选中，但还留在集合里。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#diactivate) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:173-182)
- 角色的 `spend` 先换算：减速时花两倍时间，加速时花一半，两个都有时抵消。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#spend) 英雄再叠加急速戒指。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#spend) 状态自己的 `spend` 不受这些影响。

## 谁先行动

- `all` 是全部参加回合的对象，`current` 是正在行动、还没有结束的对象，`ids` 按编号查对象，`chars` 按格子查角色。四个都是静态的，全局只有一份。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#all:98-98,current,ids,chars)
- `process` 由游戏画面每帧调用一次。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:352-352) `current` 不为空时什么也不做，直接返回。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:166-168)
- 否则循环：把 `chars` 清空，遍历 `all`，选出 `time` 最小的作为 `current`，把 `now` 设成它的 `time`，同时按每个角色现在的 `pos` 重填 `chars`。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:172-188)
- 比较用的是严格小于，所以 `time` 相同时，遍历中先遇到的先行动。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:179-182) `all` 是 `HashSet`，这些类都没有自己的 `hashCode`，所以原版的遍历顺序不固定。唯一特意安排的是英雄：进入关卡时，英雄的时间比别人早一个最小的正浮点数，所以时间都是 0 时英雄先动。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#init:137-137)
- 两个角色在同一格时，`chars` 里留下遍历中后遇到的那个。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:184-187)
- 选中的角色如果精灵还在移动，就把 `current` 清空并结束这次 `process`，下一帧重新选。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:192-197)
- 然后调用 `act`。返回真表示马上选下一个；返回假表示这次 `process` 到此为止。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#act,process:199-208) 返回假并不等于还没有行动完：如果 `act` 里已经调过 `next`，`current` 是空的，下一帧就选下一个对象；没有调过，就一直等到有人调用 `next`。
- `next` 只在自己是 `current` 时把它清空，别的对象调用没有作用。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#next)
- `act` 返回真、而英雄已经死亡时，循环结束，`current` 清空。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:200-203) 所以英雄死后，怪物和气体还会行动，每帧只有一个。

## 加入、移除和查找

- `add` 以 `now` 为基准，`addDelayed` 以 `now + delay` 为基准，都是把基准加到对象原有的 `time` 上，不是覆盖。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:211-213,addDelayed,add:219-230) 新对象的 `time` 是 0，所以从现在开始算；从存档恢复的对象保留了剩余的时间。
- 已经在 `all` 里的，再加什么也不做。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:221-223)
- 加入时编号大于 0 的登记进 `ids`，再调用 `onAdd`。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:225-231) `onAdd` 默认是空的，原版只有矮人国王的亡灵用它计数。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#onAdd) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#onAdd)
- 加入的是角色时，还要写 `chars`，并把它身上的状态直接放进 `all`，调用它们的 `onAdd`。这一段不检查状态是不是已经在里面，不把 `now` 加到状态的 `time` 上，也不登记状态的编号。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:233-240)
- `addDelayed` 传 -1 用来插队：击退和换位的动画是 `effects` 包里两个继承 `Actor` 的类，这样加入后，它们在别的对象之前行动。这时 `now` 会先变小再变大。[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:47-47) [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:66-66) [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#act) [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#act)
- `remove` 接受 `null`，什么也不做。否则先从 `all` 去掉，再调用 `onRemove`，最后从 `ids` 去掉。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#remove) 它不清空 `current`，也不清 `chars`。`onRemove` 默认是空的，角色覆盖它，把身上的状态逐个去掉，遍历的是复制出来的数组。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#onRemove) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onRemove)
- `findChar` 按格子查角色，查的是 `chars`；格子超出数组时抛错。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#findChar) `occupyCell` 和 `freeCell` 单独改一格。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#occupyCell,freeCell) 很多代码直接改角色的 `pos`，不改 `chars`，要等下一次选行动者时才对得上。[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:45-49) [Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#L63-L64)
- 建造关卡时也靠 `occupyCell` 和 `findChar` 避免把怪放在同一格，这时怪还没有加进 `all`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#L532-L535) [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#L77-L80)
- `all()` 返回集合本身，不是副本。寻路、召唤亡灵、召唤羊群用它找出被角色占住的格子，快捷栏用它判断上次的目标还在不在；没有哪处通过它修改集合。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#all:263-265) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:630-637,flee:651-658) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon:162-166) [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:56-60) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#L215)
- `clear` 把 `now`、`chars`、`all`、`ids` 清空，不清 `current`。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#clear) `current` 由 `init` 清空。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#init:147-147)
- `init` 在进入关卡时调用，依次加入英雄、关卡里的怪物、关卡里的气体。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#init) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:258-264) 这时英雄的 `pos` 还没有改成新位置，`chars` 里是旧的格子，第一次 `process` 会改正。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:266-266)

### 编号

- `id()` 第一次被调用时才分配编号：取 `all` 里现有的最大编号加一。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#id) 恐惧、魅惑、狙击标记用编号记住另一个角色。[ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#L48) [Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#attackProc:69-69) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:835-835)
- 编号是加入以后才分配的话，`ids` 里没有它，`findById` 返回 `null`。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:225-227,findById) `findById` 只有一处调用：怪物受到恐惧时找恐惧的来源，找不到就用原来的敌人。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy:174-182)
- 最大编号只在当前关卡里找，所以不同关卡里的角色可以有相同的编号，回到旧关卡后，后加入的会盖掉 `ids` 里先加入的。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#id:85-91)

## 存档和恢复

- `Actor` 存 `time` 和 `id`，键名是 `TIME` 和 `ID` 两个常量。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#storeInBundle,restoreFromBundle,TIME,ID) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#id:40-40)
- `now` 不存。保存和换关之前先调用 `fixTime`：找出最小的 `time`，所有对象都减去它，再把 `now` 设成 0。英雄在 `all` 里时，先把 `now` 加进游戏总时长。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#fixTime) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:434-436) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend,restore) 游戏进行中切到后台也会这样保存，`current` 不受影响。
- `Char` 再存位置、当前血量、血量上限和全部状态。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#storeInBundle,POS,TAG_HP,TAG_HT,BUFFS)
- 恢复时逐个对状态调用 `attachTo`，跳过恢复失败的 `null`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#restoreFromBundle:125-129) `paralysed`、`rooted`、`flying`、`invisible` 不存，靠状态的 `attachTo` 重新设上。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#attachTo) [Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#attachTo)
- 恢复状态时会调用 `Actor.add`，所以状态比角色先进入 `all`。读英雄之前已经调用过 `fixTime`，`now` 是 0，恢复出来的时间不变。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore) 随后加载关卡会清空 `all`，英雄的状态由 `init` 加英雄时再放回去；怪物的状态已经在里面，`init` 再放一次没有作用，但 `onAdd` 会调用第二次。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadLevel:541-548) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:236-239)
- 恢复时角色还没有精灵，碰到精灵就会因为空指针抛错。去掉状态时，只有燃烧、漂浮、最后一层隐身、麻痹、冰冻会碰精灵，怪物的恐惧和英雄的照明也会；受伤时，只有显示数字那一步会。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#remove:424-434) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#remove:218-221) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#remove:1124-1126) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:275-281) `Bundle` 会吞掉这个错误，整个角色变成 `null`。会遇到的情况有两种：
  - 冰冻中的火元素。它的 `add` 遇到冰冻会先受伤，伤害至少是 1，要显示数字，于是抛错。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add:84-87)
  - 同时带着燃烧和冰冻、冰冻又排在后面的角色。冰冻的 `attachTo` 会去掉燃烧。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:38-38) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#remove:424-425)
- 恢复失败以后，抛错之前已经挂上的状态还留在 `Actor.all` 里，没有人清理。
  - 是怪物时，关卡跳过这个 `null`，怪物消失，游戏继续。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#restoreFromBundle:260-268) 留下的状态照常轮到行动，目标是那个没有精灵的角色。行动时碰到精灵就在 `process` 里抛错，游戏崩溃，例如冰冻到期、中毒造成伤害；不碰精灵的，例如残废，到期后自己消失。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:199-199) [FlavourBuff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/FlavourBuff.java#act) [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#act:68-68)
  - 是英雄时，`Dungeon.hero` 是 `null`，接下来读英雄的位置就抛错，这个存档打不开。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:516-517) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore)
- 网页版里第二种情况不会发生：`Set` 按放入顺序遍历，冰冻挂上时会去掉燃烧，两个同时存在时冰冻一定在前，存取都保持这个顺序。第一种情况仍会发生，移植时照原版，见[原版的问题](#原版的问题)。
- 戒指效果和法杖充能写得进去、读不回来，见[存档容器调研](bundle.md)。

## 攻击

`Char` 是抽象类，基本字段是位置 `pos`、精灵 `sprite`、名字 `name`、血量上限 `HT`、血量 `HP`、基础速度 `baseSpeed`、视野 `viewDistance`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#Char,pos,sprite,name,HT,HP,baseSpeed,viewDistance) 四个标志是 `paralysed`（不能行动）、`rooted`（不能移动）、`flying`（在飞）、`invisible`（隐身的层数，不是布尔值）。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#paralysed,rooted,flying,invisible)

`attack` 返回有没有命中，按这个顺序结算：[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack)

1. 攻击者或目标在英雄视野里，才算看得见；日志和声音只在看得见时有。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:134-134)
2. `hit` 判断命中：先为攻击者取一个 0 到 `attackSkill` 的随机小数，再为目标取一个 0 到 `defenseSkill` 的，前者大于等于后者算命中。魔法攻击把前者乘二。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#hit)
3. 取护甲减免：0 到目标 `dr()` 的随机整数。攻击者是狙击手并且正在用远程武器时直接是 0，这时不取随机数。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:142-144)
4. 取 `damageRoll()`，减去护甲减免，最低是 0。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:146-147)
5. 先调用攻击者的 `attackProc`，再调用目标的 `defenseProc`，都可以改伤害，也可以有别的效果。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:149-150)
6. 对目标调用 `damage`，来源是攻击者。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:151-151)
7. 播放命中的声音；目标是英雄时打断英雄正在做的事，伤害超过血量上限四分之一时震动镜头；目标的精灵溅血、闪白。目标已经死了也照样做。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:153-165)
8. 目标死了并且看得见时：死的是英雄，就记下死因、写日志，区分首领和普通怪物，英雄身上有 `killerGlyph`（杀死他的护甲刻印）时都不做；死的是别人，写一行击败的日志。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:167-190)

没命中并且看得见时，目标头上显示 `defenseVerb()`，写日志，播放落空的声音。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:194-210) 日志文本是五个常量，其中三个是 `protected`，外面只有远古邪神的燃烧之拳用了 `TXT_KILL`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#TXT_HIT,TXT_KILL,TXT_DEFEAT,TXT_YOU_MISSED,TXT_SMB_MISSED) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#L342)

供子类覆盖的方法，默认值都很简单：`attackSkill`、`defenseSkill`、`dr` 是 0，`damageRoll` 是 1，`defenseVerb` 是 dodged，`attackProc`、`defenseProc` 原样返回伤害，`stealth` 是 0。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attackSkill,defenseSkill,dr,damageRoll,defenseVerb,attackProc,defenseProc,stealth) `attackSkill` 的参数会是 `null`：宝箱怪和怨灵用 `attackSkill( null )` 算自己的闪避，它们的实现不读这个参数。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#L98) [Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#L78) `speed` 是基础速度，残废时减半。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#speed)

`attackProc` 和 `defenseProc` 里可以改变战局：蜂群在 `defenseProc` 里分裂并扣自己的血；镜像在 `attackProc` 里消灭自己；荆棘戒指在英雄的 `defenseProc` 里反伤，攻击者可能先死。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#defenseProc) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#attackProc) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:848-854) 所以第 6 步不能假定双方都还活着。

## 受伤和死亡

`damage(dmg, src)` 的顺序：[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage)

1. 血量已经小于等于 0 时直接返回。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:253-255)
2. 去掉冰冻。不看伤害多少，免疫也去掉。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:257-257)
3. 来源的类在 `immunities()` 里，伤害变 0；否则在 `resistances()` 里，伤害变成 0 到原值的随机整数。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:259-264) 比较的是来源对象自己的类，父类和子类都不算。
4. 麻痹时，取 `Random.Int( dmg )` 和 `Random.Int( HP )`，前者大于等于后者就解除麻痹，看得见时写日志。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:266-273,TXT_OUT_OF_PARALYSIS) 伤害是 0 时仍有很小的机会解除。
5. 扣血。伤害大于 0，或者来源是角色，就显示数字，剩余血量超过一半和不超过一半时颜色不同。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:275-281)
6. 血量小于等于 0 时调用 `die`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:282-284)

`src` 可以是角色、状态、气体、法杖、卷轴、附魔、陷阱用的专门对象，也可以是匿名对象，不会是 `null`。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#L49) [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap:63-63) [LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#L42) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#L94) `die` 的参数则会是 `null`。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#act:57-57) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#act:91-91) 来源实现了 `Hero.Doom` 接口时，英雄死后调用它的 `onDeath`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1218-1220)

- `die` 先 `destroy` 再播放死亡动画。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#die) `destroy` 先把血量设成 0，再从回合里移除，最后清空所在的格子。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#destroy) 移除时身上的状态全部去掉，这时血量已经是 0，献祭标记的 `detach` 靠这一点判断目标是不是死了，所以先后不能换。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#detach) `destroy` 也会单独调用，精灵由调用方自己处理：店主直接去掉精灵，掉进深坑的怪物播放坠落的动画。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#flee:66-68) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#mobFall)
- 英雄的 `die` 先喝露水瓶，喝了以后活过来就直接返回，所以 `damage` 返回以后，血量曾经降到 0 的英雄可能还活着。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1145-1149) 没有活过来时，先调用 `fixTime` 再调用父类。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1151-1152) 这时往往正处在别人的 `act` 里，所有对象的 `time` 和 `now` 都会在中途改变，`act` 里不能把 `now` 或者 `time` 先存下来后面再用。
- `isAlive` 就是血量大于 0。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#isAlive)
- `resistances` 和 `immunities` 默认返回同一个空集合 `EMPTY`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#resistances,immunities,EMPTY) 英雄戴元素戒指时，每次调用 `resistances` 都取一个随机数决定返回哪个集合。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#resistances)

## 移动和其他

- `act` 只更新视野，返回假；英雄和怪物的 `act` 先调它，它写的是全局共用的 `Level.fieldOfView`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#act) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:373-373) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:134-134)
- `move` 先处理眩晕：目标格子和自己相邻时，改成随机一个邻格，那里走不了或者有人就不动。然后离开打开的门时关门，改 `pos`；飞行的角色进入门时开门；不是英雄的，按新格子是否在视野里设置精灵的可见。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move) 不飞的角色由子类再触发格子上的机关和门。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#move)
- `move` 不播放动画，也不改 `chars`。眩晕时可能没有动，调用方要重新读 `pos`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:946-949)
- `distance` 是两个角色格子之间的距离。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#distance) `isCharmedBy` 查有没有对方编号的魅惑，会给对方分配编号。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#isCharmedBy)
- `onMotionComplete`、`onAttackComplete`、`onOperateComplete` 在原版里都由精灵调用，默认都只调用 `next`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onMotionComplete,onAttackComplete,onOperateComplete) 后两个在动画播完时调用；`onMotionComplete` 名字像是移动结束，实际在移动动画刚开始时就调用。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#move:136-152,onComplete:422-430) 网页版里 `onMotionComplete` 由 `startMove` 调用。

## 状态

### 挂上和去掉

- `Buff` 记住挂在谁身上。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#Buff,target) `attachTo` 先查目标的免疫集合，自己的类在里面就返回假，什么也不改；否则记下目标，调用目标的 `add`，返回真。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#attachTo)
- `Char` 的 `add` 把状态放进集合，加进回合，有精灵时再显示文字和持续的效果。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buffs:92-92) `detach` 调用目标的 `remove`。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#detach:40-42) `remove` 把状态从集合和回合里去掉，再关掉持续的效果，这里不检查有没有精灵。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#remove:419-435) 对已经去掉的状态再调用一次，只会重复关效果。
- 有的调用方不经过 `detach`，直接调用角色的 `remove`，子类写在 `detach` 里的收尾就不会执行：脱下戒指、恐惧被伤害打断、狙击标记用掉。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doUnequip:191-191) [Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#recover) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:566-566)
- `remove(Class)` 去掉某一类的全部状态，原版没有调用它。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#remove:437-441)
- 隐身的显示要看层数：去掉一个隐身时，`invisible` 还大于 0 就不关效果。所以隐身的 `detach` 先减层数再调用父类。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#remove:428-429) [Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#detach)
- `updateSpriteState` 在精灵和角色连上时调用，按身上的状态把持续的效果重新加到精灵上。它处理照明，`Char.add` 不处理，由英雄自己的 `add` 处理。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#updateSpriteState) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add:1112-1114)
- 子类覆盖 `add` 时可以不调用父类。幽灵、法杖匠、小恶魔、铁匠、鼠王的 `add` 是空的。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#add) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#add) [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#add:108-109) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#add) [RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#add) 这时 `attachTo` 照样返回真，`affect` 照样返回状态对象，只是角色身上没有它，它也不在回合里，不会到期。冰冻和麻痹随后仍会把 `paralysed` 设成真，在关卡重新加载之前没有东西把它改回来。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:35-37)
- 店主不同：`add` 和 `damage` 都调用 `flee`，店主当场消失，待售的物品堆也一起消失。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#add,damage,flee)
- 火元素的 `add` 里写着遇到燃烧就回一点血，但这段永远不会执行：它免疫燃烧，`attachTo` 先返回了假，不会调用 `add`。这是原版的问题，移植时照写。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add:78-82,IMMUNITIES,immunities) [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#attachTo:30-32)

### 行动和时长

- 普通状态的 `act` 默认是 `diactivate`，也就是一直挂着，不再行动。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#act) `icon` 默认没有图标。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#icon)
- `FlavourBuff` 是到时间就消失的状态：`act` 就是 `detach`。[FlavourBuff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/FlavourBuff.java#FlavourBuff,act) 它的时长就是下一次行动的时刻。

静态方法都写在 `Buff` 里：

| 方法 | 做什么 | 位置 |
|---|---|---|
| `append(target, 类)` | 新建一个并挂上，不管有没有同类的。出任何异常都返回 `null` | [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#append:54-62) |
| `append(target, 类, 时长)` | 同上，再 `spend` 时长 | [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#append:64-68) |
| `affect(target, 类)` | 已有就返回已有的，没有才新建 | [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#affect:70-77) |
| `affect(target, 类, 时长)` | 同上，再 `spend` 时长。已有时，剩余时间加上这个时长 | [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#affect:79-83) |
| `prolong(target, 类, 时长)` | 同上，但用 `postpone`：剩余时间不足这个时长才补到这么长 | [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#prolong) |
| `detach(状态)` | `null` 时什么也不做 | [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#detach:91-95) |
| `detach(target, 类)` | 找到一个就去掉一个，只去掉一个 | [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#detach:97-99) |

- 目标免疫时，`append` 返回的是没有挂上的状态对象，不是 `null`。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#append:56-58) 调用方接着在它上面调用 `reignite`、`set`，或者写 `object`，都没有效果也不报错。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#attackProc) 要知道有没有挂上，得再查一次。[ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#L48-L49)
- `append` 的两个重载在 `Buff` 以外没有直接调用。没有无参构造的状态（戒指效果、法杖充能）由物品自己新建再调用 `attachTo`。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#activate) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#charge)
- `buff(类)` 返回第一个匹配的，子类也算：查隐身会得到阴影。没有时返回 `null`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buff) [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#Shadows) `buffs(类)` 返回新建的集合，可以一边遍历一边去掉。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buffs:321-329) `buffs()` 返回集合本身，画图标和英雄窗口用它遍历。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buffs:316-318) [BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#layout:110-121) [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#L180)

### 燃烧

`Burning` 除了时间，还有自己的剩余时长 `left`，存进存档。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#Burning,left,LEFT,storeInBundle,restoreFromBundle) 新建时 `left` 是 0，所以每个挂燃烧的地方都要接着调用 `reignite`，把它设成完整时长。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#reignite) [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#L87) 时长按元素戒指缩短。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#duration,DURATION)

每个回合：[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act)

1. 目标活着时：英雄先得到略长于一个回合的照明，然后受 1 到 4 点伤害，来源是燃烧自己。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:69-75)
2. 目标是英雄时，从背包里随机取一件没装备的：是卷轴就烧掉一张；是神秘的肉就换成烤肉，背包放不下就掉在地上。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:77-98) 日志文本是 `TXT_BURNS_UP`。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#TXT_BURNS_UP) 英雄已经在上一步被烧死时，这一步照样做。
3. 目标是小偷、偷的是卷轴时，卷轴烧掉。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:100-104)
4. 目标已经死了时去掉自己，但不返回，继续往下做。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:106-108)
5. 脚下的格子能烧，就在那里放火。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:110-112)
6. 花一个回合，`left` 减去一个回合。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:114-115)
7. 时长用完，或者随机熄灭（血量比例越低越容易），或者站在水里又没有飞，就去掉自己。时长用完时不取随机数。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:117-122)

它实现了 `Hero.Doom`，烧死英雄时记徽章、死因和日志。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#onDeath,TXT_BURNED_TO_DEATH) 图标和名字见 [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#icon,toString)。

### 冰冻

`Frost` 继承 `FlavourBuff`。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#Frost) 挂上以后把目标设成不能行动，去掉燃烧；目标是英雄时随机取一件没装备的东西，是神秘的肉就换成冻肉片。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo) 去掉时，先调用父类，再由 `Paralysis.unfreeze` 检查：麻痹和冰冻都没有了，才恢复行动。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#detach) [Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#unfreeze) 任何伤害都会去掉它。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:257-257) 时长、图标和名字见 [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#duration,DURATION,icon,toString)。调用方在时长上再乘一个随机系数。[Freezing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Freezing.java#L37)

## 子类覆盖了什么

| 成员 | 谁覆盖 |
|---|---|
| `act` | 所有直接继承 `Actor` 的类、`Hero`、`Mob` 和部分怪物、NPC、大部分普通状态。各处有的是 `protected`，有的是 `public` |
| `spend`、`next` | 英雄覆盖并改成 `public`，物品直接调用 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#spend,next) |
| `onAdd`、`onRemove` | 亡灵；`Char` 覆盖 `onRemove` [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#onAdd,onRemove) |
| `attack` | 恶魔之眼、国王、黏液怪、燃烧之拳 [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#attack) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#attack) [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#attack) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#attack) |
| `attackSkill`、`damageRoll`、`dr`、`attackProc`、`resistances`、`immunities` | 英雄和各种怪物 |
| `defenseVerb` | 部分怪物和 NPC，英雄没有覆盖 |
| `defenseSkill`、`defenseProc` | 英雄、`Mob`、NPC，部分怪物 [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#defenseSkill:292-294,defenseProc) |
| `speed` | 英雄、幽灵、鼠王 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#speed) |
| `damage` | 英雄、`Mob`、部分怪物；幽灵、法杖匠、小恶魔、铁匠、鼠王和羊覆盖成空的；店主覆盖成逃走 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damage) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#damage) |
| `destroy`、`die` | `Mob`、雕像；`die` 还有英雄和大部分怪物 [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy,die) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die) |
| `add(状态)`、`remove(状态)` | 英雄、`Mob`；`add` 还有火元素和 NPC [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add,remove) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add,remove) |
| `move` | 英雄、`Mob`、DM-300、黏液怪、蜘蛛 [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move) |
| `onMotionComplete`、`onOperateComplete` | 英雄 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onMotionComplete,onOperateComplete) |
| `onAttackComplete` | 英雄、`Mob` [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onAttackComplete) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#onAttackComplete) |
| `stealth` | 英雄 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#stealth) |
| `attachTo` | 冰冻、麻痹、缠绕、漂浮、隐身、阴影、照明、虚弱，推迟的伤害，戒指效果，法杖充能；阳光草的治疗和地根草的护甲在这里记下目标的位置 [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#attachTo) [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#attachTo) |
| `detach` | 冰冻、麻痹、缠绕、漂浮、隐身、阴影、照明、虚弱、心灵视野、失明、察觉，以及献祭标记 [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#detach) |

没有被覆盖的：`isAlive`、`isCharmedBy`、`updateSpriteState`、`distance`、`buff`、`buffs`、`postpone`、`cooldown`、`diactivate`。

外面直接读写的字段：`pos`、`HP`、`HT`、`name`、`sprite`、四个标志、`viewDistance`，以及状态的 `target`。写 `pos` 的有击退、传送、换位和生成怪物的代码；写 `HP` 的有治疗、吸血、职业护甲技能；四个标志除了在怪物的初始值里，只由状态改；`viewDistance` 由照明和换关改。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish:71-73) [WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#L63) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#L93) [Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#attachTo,detach) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:268-269)

## 对外提供的接口

写法的总规则见[游戏逻辑的代码怎么写](../../architecture/logic-core.md)，这里只写本单元的签名。没有列出的都是内部成员，不要依赖。方法体没有写。

### Actor

```ts
// src/logic/actors/Actor.ts
export abstract class Actor implements Bundlable {
  static readonly TICK = 1;

  // 返回 true：马上选下一个。返回 false：这次 process 结束；没有调过 next 的话，一直等到 next。
  abstract act(): boolean;

  spend(time: number): void;
  postpone(time: number): void;
  cooldown(): number;
  diactivate(): void;
  next(): void;
  id(): number;
  onAdd(): void;
  onRemove(): void;
  isChar(): this is Char; // 默认 false

  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;

  static clear(): void;
  static init(): void;
  static fixTime(): void;
  static process(): void;
  static add(actor: Actor): void;
  static addDelayed(actor: Actor, delay: number): void;
  static remove(actor: Actor | null): void;
  static occupyCell(ch: Char): void;
  static freeCell(pos: number): void;
  static findChar(pos: number): Char | null;
  static findById(id: number): Actor | null;
  static all(): ReadonlySet<Actor>;
}
```

### Char

```ts
// src/logic/actors/Char.ts
export abstract class Char extends Actor {
  protected static readonly TXT_HIT: string;
  protected static readonly TXT_KILL: string;
  protected static readonly TXT_DEFEAT: string;

  pos: number;
  spriteOrNull: CharSprite | null;
  get sprite(): CharSprite; // 没有登过场时抛错

  name: string;
  HT: number;
  HP: number;
  protected baseSpeed: number;
  paralysed: boolean;
  rooted: boolean;
  flying: boolean;
  invisible: number; // 层数
  viewDistance: number;

  isHero(): this is Hero; // 这三个默认 false
  isMob(): this is Mob;
  isBoss(): boolean;

  act(): boolean;
  attack(enemy: Char): boolean;
  static hit(attacker: Char, defender: Char, magic: boolean): boolean;
  attackSkill(target: Char | null): number;
  defenseSkill(enemy: Char): number;
  defenseVerb(): string;
  dr(): number;
  damageRoll(): number;
  attackProc(enemy: Char, damage: number): number;
  defenseProc(enemy: Char, damage: number): number;
  speed(): number;
  stealth(): number;

  damage(dmg: number, src: object): void;
  destroy(): void;
  die(src: object | null): void;
  isAlive(): boolean;
  resistances(): ReadonlySet<unknown>;
  immunities(): ReadonlySet<unknown>;

  buffs(): ReadonlySet<Buff>;
  buffsOf<T extends Buff>(c: abstract new (...args: never[]) => T): Set<T>;
  buff<T extends Buff>(c: abstract new (...args: never[]) => T): T | null;
  isCharmedBy(ch: Char): boolean;
  add(buff: Buff): void;
  remove(buff: Buff): void;
  removeOf(c: abstract new (...args: never[]) => Buff): void;
  spriteStates(): CharState[]; // 原版的 updateSpriteState。返回现在要显示的持续效果，不发事件

  move(step: number): void;
  distance(other: Char): number;

  // 通知画面移动，再马上调用 onMotionComplete()。不改 pos。
  startMove(from: number, to: number): void;
  onMotionComplete(): void; // 只由 startMove 调用
  onAttackComplete(): void; // 攻击动作放完以后由逻辑调用
  onOperateComplete(): void; // 操作动作放完以后由逻辑调用
}
```

### Buff 和它的子类

```ts
// src/logic/actors/buffs/Buff.ts
export class Buff extends Actor {
  targetOrNull: Char | null;
  get target(): Char; // 没有挂过时抛错
  attachTo(target: Char): boolean;
  detach(): void;
  act(): boolean;
  icon(): number;

  static append<T extends Buff>(target: Char, c: new () => T): T;
  static append<T extends FlavourBuff>(target: Char, c: new () => T, duration: number): T;
  static affect<T extends Buff>(target: Char, c: new () => T): T;
  static affect<T extends FlavourBuff>(target: Char, c: new () => T, duration: number): T;
  static prolong<T extends FlavourBuff>(target: Char, c: new () => T, duration: number): T;
  static detach(buff: Buff | null): void;
  static detach(target: Char, c: abstract new (...args: never[]) => Buff): void;
}

// src/logic/actors/buffs/FlavourBuff.ts
export class FlavourBuff extends Buff {}

// src/logic/actors/buffs/Burning.ts
export class Burning extends Buff implements Doom {
  reignite(ch: Char): void;
  static duration(ch: Char): number;
  onDeath(): void;
}

// src/logic/actors/buffs/Frost.ts
export class Frost extends FlavourBuff {
  static duration(ch: Char): number;
}
```

这个单元里要用到的规则：

- [可见性](../../architecture/logic-core.md#可见性)：怪物的几种状态类要调用怪物的 `spend`，所以 `Actor` 的这些方法都是 `public`。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#L431-L455)
- [字段和方法同名](../../architecture/logic-core.md#字段和方法同名)：`Actor` 的私有字段 `id` 改成 `idValue`，`Char` 的私有字段 `buffs` 改成 `buffsValue`。
- [重载](../../architecture/logic-core.md#重载)：按类去掉状态的 `remove(Class)` 改叫 `removeOf(c)`，和 `buffsOf(c)` 一样，因为和 `remove(buff)` 只差参数类型。`append`、`affect`、`detach` 的重载参数个数不同，不拆。私有的 `Actor.add(actor, time)` 改叫 `addAt`。

本单元自己的决定：

- `Buff` 不声明 `toString`，和原版一样。子类写的时候仍然要加 `override`，因为每个类都继承了 JavaScript 自带的 `toString`。
- `append` 不再捕获异常，返回值也不会是 `null`。原版靠捕获处理没有无参构造的类，这里由 `new () => T` 挡住。其他异常原版也吞掉，留下挂到一半的状态；这里抛出来。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#append:54-62)
- `buffs()` 和 `all()` 返回只读类型，因为外面没有代码通过它们修改集合。
- 带时长的几个静态方法在类型上只收 `FlavourBuff`，但 `FlavourBuff` 没有比 `Buff` 多出成员，TypeScript 分不出来，传普通状态也能通过检查，要靠移植的人自己注意。

### 反过来依赖别的类

写这些类时，至少要有下面的成员。关卡的标志数组和尺寸在 `LevelGrid`，见[几个大类怎么拆](../../architecture/logic-core.md#几个大类怎么拆)。

```ts
export class Dungeon {
  static heroOrNull: Hero | null;
  static get hero(): Hero;
  static get level(): Level;
  static depth: number;
  static visible: boolean[]; // 英雄现在看得见的格子
  static fail(description: string): void;
}
export class LevelGrid {
  static readonly LENGTH: number;
  static readonly NEIGHBOURS8: readonly number[];
  static readonly passable: readonly boolean[];
  static readonly avoid: readonly boolean[];
  static readonly flamable: readonly boolean[];
  static readonly water: readonly boolean[];
  static adjacent(a: number, b: number): boolean;
  static distance(a: number, b: number): number;
}
export abstract class Level {
  map: number[];
  mobs: Set<Mob>;
  blobs: Map<unknown, Blob>;
  updateFieldOfView(ch: Char): readonly boolean[];
  drop(item: Item, cell: number): Heap;
}
export class Hero extends Char {
  rangedWeapon: MissileWeapon | null;
  subClass: HeroSubClass;
  killerGlyph: Glyph | null;
  belongings: { backpack: Bag; randomUnequipped(): Item | null };
  interrupt(): void;
}
export abstract class Mob extends Char {}
export class Thief extends Mob {
  item: Item | null;
}
export interface Doom {
  onDeath(): void;
}
export class Item {
  detach(container: Bag): Item | null;
  collect(container: Bag): boolean;
}
export class Heap {
  dropped(from?: number): void;
  static burnFX(pos: number): void;
}
export class Blob extends Actor {
  act(): boolean;
  static seed<T extends Blob>(cell: number, amount: number, type: new () => T): T;
}
export class GameScene {
  static addBlob(gas: Blob): void;
}
export class Door {
  static enter(pos: number): void;
  static leave(pos: number): void;
}
export class Charm extends FlavourBuff {
  object: number;
}
export class Paralysis extends FlavourBuff {
  static unfreeze(ch: Char): void;
}
export class Resistance extends Buff {
  durationFactor(): number;
}
export class Badges {
  static validateDeathFromFire(): void;
}
```

另外用到 `Statistics.duration`、`Terrain` 的 `DOOR` 和 `OPEN_DOOR`、`ResultDescriptions`，和 `outside.ts` 里 `Random` 的 `Float`、`Int`、`IntRange`。

## 画面和界面的调用

### 回合循环怎么停、怎么接着走

`process` 停下来有四种情况，恢复的条件各不相同：

| 为什么停 | 什么时候接着走 |
|---|---|
| `act` 返回假，没有调过 `next`：等动画，或者等玩家 | 有人对 `current` 调用 `next()` |
| `act` 返回假，但已经调过 `next`：例如英雄被麻痹时，每帧过一个回合 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:375-381) | 下一帧 |
| 轮到的角色，精灵还在移动 | 每帧再查一次 `isMoving`，变成假以后。网页版的 `sprite.isMoving` 查等待表 |
| 英雄死了 | 下一帧，每帧一个 |

等结果的过程：

- **移动不等。** 原版的精灵在动画刚开始时就调用 `onMotionComplete`，`act` 返回真，循环马上选下一个。所以大家的移动动画同时播放；只有同一个角色再次轮到时，才等它自己的动画。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#move:136-152) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:946-951) 英雄的 `onMotionComplete` 会更新视野并搜索周围，这发生在花时间之前。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onMotionComplete)
  - 网页版里，原版直接调用精灵 `move` 的五处都改成 `startMove`，规则见[角色的 sprite](../../architecture/logic-core.md#角色的-sprite)。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:948-948) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite:188-188) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:159-159) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#interact:132-132) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact:132-132)
  - 它不改 `pos`。英雄和怪物走路是先改 `pos` 再调用，天狗跳开、蜜蜂和镜像同英雄换位是先调用再改 `pos`，各处照原版的先后写，因为英雄的 `onMotionComplete` 要读 `pos`。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:159-160) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#interact:127-136) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact:127-136)
- **攻击要等。** 精灵播放攻击动画，`act` 返回假。英雄先花时间再开始播放，怪物先开始播放再花时间；动画要到后面的帧才播完，所以两者都是花时间在前、结算在后。动画播完，精灵先切回站立，再调用 `onAttackComplete`；伤害在这时才结算，然后 `next`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAttack:777-780) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete:422-425) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#onAttackComplete,doAttack:274-280) 看不见的怪物不播放动画，当场结算，然后才花时间，返回真。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack)
- **使用物品、开锁要等。** 精灵播放操作动画，播完调用 `onOperateComplete`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete:427-430)
- **等玩家。** 英雄没有要做的事时，`act` 返回假，`current` 一直是英雄。玩家点了格子，`Hero.handle` 记下要做的事，马上直接调用英雄的 `act`，不经过 `process`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:386-398,handle) 移动时，精灵的 `move` 已经触发了 `next`；攻击和操作等动画播完再 `next`。`GameScene` 在 `handle` 返回真时再调用一次 `next`；攻击按钮和拾取按钮也直接调用 `handle`，不看返回值。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#onSelect) [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#onClick) [LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#L45) 继续按钮和跳坑的确认窗口调用 `resume`，同样直接调用 `act`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resume) [ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#L65) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#L58)
- **投掷、施法、跳跃、击退要等。** 飞行物或者补间动画结束后调用回调，回调里做完效果再 `spendAndNext` 或者 `next`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:569-577) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#L102-L121) [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#update) [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish)
- 精灵因为麻痹或冰冻暂停时，每帧都当作当前动画已经播完，所以攻击到一半被冻住的角色不会让回合卡住。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#update:321-323) 网页版由画面马上交还编号来保证，见[要等画面放完的地方](../../architecture/logic-core.md#要等画面放完的地方)。

原版让回合往前走的入口有：`Actor.process()`，角色的三个 `on…Complete()`，`next()` 和会调用它的 `spendAndNext()`，以及不经过 `process` 直接让英雄行动的 `Hero.handle()` 和 `Hero.resume()`。网页版的画面和界面只调用 `GameInput`，见[玩家的操作从哪里进来](../../architecture/logic-core.md#玩家的操作从哪里进来)。

### 本单元的每处调用

事件的完整签名见[逻辑发出的事件](logic-to-view-calls.md#逻辑发出的事件)。除了读 `isMoving`，本单元发出的都不用等，要等的都在英雄、怪物和物品里。

| 位置 | 网页版怎么写 |
|---|---|
| [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:192-196) | 读 `sprite.isMoving`，为真就停到下一帧 |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:154-154) | `sound`，`rate` 写范围，不取逻辑的随机数 |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:160-160) | `shake` |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:164-165) | 目标的 `bleed`，再 `flash`。`from` 写攻击者的编号，`maxHp` 写目标的血量上限 |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:198-198) | 目标头上飘字，颜色 `neutral` |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:205-205) | `sound` |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:139-139,attack:184-184,attack:188-188,attack:200-202) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:270-270) | 日志，走 `GLog` |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:277-280) | 飘字，颜色 `warning` 或 `negative`，在扣血以后判断 |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#die:295-295) | `charRemoved`，`how` 是 `die`。角色这时已经不在回合里 |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:357-415) | 中毒是格子中心的粒子加飘字，其余是飘字、`state`，睡眠是 `idle` |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#remove:424-434) | `state`，`on` 是假 |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#updateSpriteState) | 改名 `spriteStates()`，不发事件，返回身上状态对应的持续效果列表，写进 `charAdded` 的 `states`。判断的先后照原版 |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:493-495) | 不移植，由画面现查 |
| [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:85-85,act:96-96) | `Heap.burnFX( pos )`，里面发粒子和声音 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burnFX) |
| [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:92-92) [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:48-48) | `Dungeon.level.drop(…).dropped()` |
| [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:103-103) | 小偷的 `sprite.burst('elmo', 6)` |
| [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:111-111) | `GameScene.addBlob(Blob.seed(…))` |
| [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#icon) [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#icon) [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#icon) | 图标编号，由界面来读；英雄的状态变了发 `heroBuffsChanged`，写在英雄的 `add` 和 `remove` 里 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add:1117-1117,remove:1128-1128) |

### 精灵用到哪些方法

`ch.sprite` 是逻辑里的 `src/logic/actors/CharSprite.ts` 里的 `CharSprite`，规则见[角色的 sprite](../../architecture/logic-core.md#角色的-sprite)。本单元用到 `isMoving`、`showStatus`、`move`、`add`、`remove`、`bloodBurstA`、`flash`、`idle`、`die`、`burst`。`bloodBurstA` 传攻击者的 `sprite`，溅血要用的血量上限由它从自己的角色读。

## 网页版放在哪里、怎么拆

六个类都是[游戏逻辑](../../architecture/boundaries.md#游戏逻辑)，和 Java 文件一对一：`src/logic/actors/` 下是 `Actor.ts`、`Char.ts`，`src/logic/actors/buffs/` 下是 `Buff.ts`、`FlavourBuff.ts`、`Burning.ts`、`Frost.ts`。`BuffIndicator` 里的图标编号是一张表，归[内容数据](../../architecture/boundaries.md#内容数据)。[BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#L60-L67)

运行时能 import 什么，规则见[循环 import](../../architecture/logic-core.md#循环-import)。用到本单元时是这样：

- `Actor.ts`、`Char.ts`、`Buff.ts`、`FlavourBuff.ts` 是父类，也就是底层文件。`Actor.ts` 判断角色用 `actor.isChar()`。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:184-187,add:233-235) `chars` 的长度用 `LevelGrid.LENGTH`，加载时就能建。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#chars)
- `Char.ts` 判断英雄和首领用 `isHero()`、`isBoss()`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:143-143,attack:177-177) 状态的类用 `classOf` 取，登记表里要有：`Poison`、`Amok`、`Slow`、`Speed`、`MindVision`、`Paralysis`、`Terror`、`Roots`、`Cripple`、`Bleeding`、`Vertigo`、`Sleep`、`Burning`、`Levitation`、`Frost`、`Invisibility`、`Shadows`、`Light`、`Charm`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#speed,spend,isCharmedBy,add,updateSpriteState)
- `Burning.ts`、`Frost.ts` 没有子类，直接 import 具体的类。判断英雄也用 `isHero()`，判断小偷、卷轴、神秘的肉用 `instanceof`。

`Actor.ts` 和 `Char.ts` 之前要先有这几个文件：`classes.ts`、`outside.ts`、`waits.ts`、`CharSprite.ts`、`LevelGrid.ts`、`Dungeon.ts`、`Door.ts`，测试还要 `testing/reset-logic.ts` 和 `testing/FakeView.ts`。

测试按[测试](../../architecture/logic-core.md#测试)和[假画面怎样交还编号](../../architecture/logic-core.md#假画面怎样交还编号)写。角色参加 `process()` 之前要先有 `CharSprite`，否则读 `isMoving` 时抛错，和原版的空指针一样。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:192-192)

## 容易写错的地方

- `diactivate` 要用 `Number.MAX_VALUE`，不能用 `Infinity`。`Bundle` 不写无穷大，读回来是 `NaN`，之后 `fixTime` 和选行动者都会出错。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#diactivate) 选行动者时的初始值也用同一个数，比较用严格小于，否则停用的对象会被选中。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:173-182)
- 英雄提前的量用 `-Number.MIN_VALUE`。它和 0 相加才起作用，和别的数相加会被舍掉，与原版相同。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#init:137-137)
- 时间相同时按 `Set` 的放入顺序选。原版顺序不固定，任何顺序都符合原版；用放入顺序，固定种子以后才能重现。不要在比较里另加优先级。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:178-182)
- 时间用双精度累加，和原版的单精度会有末位差异。两个对象的时间本来应该相等时，差异会改变先后，例如一方走了几次不能精确表示的小数。按[技术选型](../../architecture/tech-stack.md)接受。
- `add` 是把 `now` 加到原有的 `time` 上，不是赋值。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:230-230)
- `chars` 只在选行动者时重填。不要改成从 `pos` 现算，也不要在写 `pos` 时顺便更新：同一个行动里，直接改了 `pos` 以后，`findChar` 查到的还是旧格子。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:176-188) `findChar` 查到 `undefined` 要抛错。
- `process` 里调用 `act` 之后不要再用之前存下来的 `current` 判断，`act` 里可能已经调过 `next`。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:199-203)
- 原版检查了精灵是不是 `null` 的地方，写 `spriteOrNull !== null`；没有检查的地方直接用 `sprite`，让它抛错。恢复存档的结果靠这个区别，不能写成 `spriteOrNull?.`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:356-356,remove:424-434)
- 免疫和抗性比较对象自己的类，写成 `immunities().has(src.constructor)`；查状态包括子类，写成 `instanceof`。两者不能互换。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:259-264,buff:332-339) [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#attachTo:30-32)
- `resistances()` 会取随机数，只在不免疫时调用一次。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:260-264) [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#resistances:66-66)
- 状态的判断顺序：阴影是隐身的子类，两者都要打开隐身的效果，只有隐身显示文字。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:410-415)
- 整数除法要截断：显示伤害的颜色用 `HT / 2`，震动镜头用 `HT / 4`，里面的伤害除以它也是整数除法。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:277-277,attack:159-160) 熄灭的概率里 `HP / HT` 是小数除法。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:118-118)
- `Random.Int( dmg )` 在 `dmg` 小于等于 0 时返回 0，不取随机数，判断照样进行。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:266-267)
- 取随机数的次数和先后要照原版：命中两个，护甲减免，伤害，然后才是 `attackProc` 和 `defenseProc`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:136-150)
- 燃烧杀死目标后还要做完剩下的步骤。目标死的时候燃烧自己已经被去掉，后面再去掉一次不能报错。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:75-122)
- 从背包随机取物品时，背包可能是空的，要用返回 `null` 的 `elementOfCollection`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#randomUnequipped)
- 遍历状态时会去掉状态的地方，原版先复制；`Set` 一边遍历一边删不报错，漏了复制不容易发现。写法见[遍历的时候会删除](../../architecture/logic-core.md#遍历的时候会删除)。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onRemove)
- 子类给继承来的字段设初始值，要写在构造函数里 `super()` 之后，不能重新声明字段。重新声明会先把父类设好的值清成 `undefined`。

## 原版的问题

移植时都照原版写，改不改由用户统一决定，要改的单独提交。

- 冰冻中的火元素读档后消失，留下的状态可能让游戏崩溃，经过见[存档和恢复](#存档和恢复)。可以的改法：在它的 `add` 里，没有登过场时不受伤。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add:84-87)
- 同时带着燃烧和冰冻的角色，读档时可能恢复失败；是英雄时存档打不开。网页版因为遍历顺序固定，不会发生。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:38-38)
- 火元素遇到燃烧回血的代码永远不会执行。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add:78-82)
- 给 `add` 是空方法的 NPC 挂冰冻或者麻痹，`paralysed` 在关卡重新加载之前一直是真。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:35-37) [Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#attachTo)
- 加入回合以后才分配编号的角色，`findById` 找不到，怪物的恐惧可能找不到来源。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#id,add:225-227) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy:174-182)
- 不同关卡的角色可能有相同的编号，恐惧、魅惑、狙击标记会认错角色。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#id:85-91)
- 燃烧烧死英雄以后，同一次行动里还会烧掉背包里的东西，在脚下放火。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:75-112)
