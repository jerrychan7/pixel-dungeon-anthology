# 英雄与职业调研

本文覆盖 `actors.hero` 包的 `Hero` 和 `HeroClass`。`Hero` 是玩家操作的角色，继承 `Char`；`HeroClass` 是四个职业的枚举，也负责给新英雄发初始装备。子职业见[子职业调研](terrain-statistics-subclass.md#herosubclass子职业)，怪物和任务角色见[怪物与任务角色调研](mobs-and-npcs.md)。

只想知道接口的，直接看[对外提供的接口](#对外提供的接口)、[画面和界面的调用](#画面和界面的调用)和[网页版放在哪里、怎么拆](#网页版放在哪里怎么拆)。

## Hero 记着什么

- 类声明和构造器。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#Hero) 构造器设名字、生命、力量和察觉，建背包和空的可见敌人列表；初始力量是常量 `STARTING_STR`，物品生成也读它。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#Hero:169-180,STARTING_STR) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomArmor,randomWeapon)
- 职业和子职业，默认是盗贼、没有子职业。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#heroClass,subClass)
- 命中和闪避的基数，两个私有字段，每升一级各加 1。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackSkill:139-139,defenseSkill:140-140)
- 力量有两个成员：字段 `STR` 是本来的力量，方法 `STR()` 在虚弱时减 2。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#STR:159-159,STR:182-184,weakened) 药水和开局改字段，[PotionOfStrength.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfStrength.java#apply) 徽章和排行榜读字段，[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateStrengthAttained) 装备的计算和界面读方法。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#acuracyFactor,speedFactor)
- 等级、经验、察觉。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#lvl,exp,awareness)
- 能不能接受玩家的操作：`ready`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready:143-143)
- 正在做的动作和被打断的动作。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#curAction,lastAction) 动作的种类见 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#HeroAction)。
- 休息到回满：`restoreHealth`。英雄图上的睡眠标志也按它显示。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#restoreHealth) [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#update)
- 投掷过程中正在用的投掷武器 `rangedWeapon`，只在 `shoot` 期间不是 `null`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#rangedWeapon,shoot)
- 背包和装备 `belongings`，建好以后不换对象。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#belongings)
- 三个只在内部传话的字段：`enemy` 是正在攻击的对象，等攻击动画放完再用；`theKey` 是开锁用的钥匙，等操作动画放完再消耗；`visibleEnemies` 是上一次看到的敌人。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#enemy,theKey,visibleEnemies:167-167)
- 杀死英雄的护甲刻印 `killerGlyph`，由刻印的 `checkOwner` 写，`Char.attack` 读。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#killerGlyph) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#checkOwner) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:167-190)
- 其余常量是日志文字和两个耗时。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#TXT_LEAVE,TXT_LEVEL_UP,TXT_NEW_LEVEL,TXT_YOU_NOW_HAVE,TXT_SOMETHING_ELSE,TXT_LOCKED_CHEST,TXT_LOCKED_DOOR,TXT_NOTICED_SMTH,TXT_WAIT,TXT_SEARCH,TIME_TO_REST,TIME_TO_SEARCH) 其中 `TXT_YOU_NOW_HAVE` 被别的文件用，例如领任务奖励的窗口。[WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#onSelect)

`Hero` 自己没有可变的静态状态，但到处通过 `Dungeon.hero` 使用唯一的那个英雄。它没有子类。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#hero)

## 一回合怎么走

`Actor.process` 每帧被调用一次，挑时间最早的行动者，调用它的 `act`；返回真就接着挑下一个，返回假就停下。停下以后，只要「当前行动者」还没被 `next` 清掉，下一帧的 `process` 什么也不做。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process,next) 等玩家操作、等动画放完，靠的都是这一点：没有线程，也没有回调排队。

- `act` 先让父类更新视野，再依次检查：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act)
  - 被麻痹：丢掉当前动作，花一个单位时间，结束。
  - 更新可见敌人；出现了新的敌人就打断当前动作和休息。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#checkVisibleMobs)
  - 没有动作：在休息、没有饿坏、也没有回满，就花时间休息一次；否则调用私有的 `ready()`，等玩家操作。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready:465-471)
  - 有动作：停止休息，按动作的种类分给下面的十个方法。
- `ready()` 让图回到站立、清掉动作、把 `ready` 设成真，并让界面回到默认的选格子状态。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready:465-471) 它不调用 `next()`，所以英雄仍是当前行动者，游戏停在这里等玩家。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#ready)
- `busy()` 只把 `ready` 设成假。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#busy) `spendAndNext` 是 `busy`、花时间、`next` 三步合一，用在不用等动画的操作上。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#spendAndNext)
- `spend` 按急速戒指的总等级缩放时间，再交给父类按减速、加速缩放。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#spend) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#spend) `Hero` 把 `spend` 和 `act` 改成了公开的，`next` 在 `Actor` 里本来就公开，物品和窗口直接调用它们。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#next)
- `interrupt` 清掉当前动作；还活着、动作的目标格不是脚下时，先存进 `lastAction`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#interrupt) `resume` 取回 `lastAction` 并立刻 `act` 一次，返回值不用。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resume) 调用它的只有继续按钮和跳下深渊的确认窗口。[ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#onClick) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroJump)

### 玩家的操作怎么进来

`handle(cell)` 把点中的格子变成动作，再立刻 `act`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle) 传 -1 时什么也不做，返回假。判断的先后是：

1. 炼金锅，并且不是脚下那格：煮。
2. 看得见的格子上有怪物：任务角色是交谈，其余是攻击。
3. 看得见的格子上有没隐藏的物品堆：普通的是拾取；待售的，只有一件并且有价格时是购买，否则是拾取；其余是打开。
4. 锁着的门或出口：开锁。
5. 下楼、上楼。
6. 其余是走过去，同时清掉 `lastAction`。

返回真表示走了一步。点格子的代码在返回真时调用 `next()`；攻击按钮和拾取按钮不看返回值，也不会出错，因为走一步的过程里已经调用过 `next()`。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#onSelect,L626-L637) [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#onClick) [LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#L43-L47)

另外两个入口是工具栏的休息和搜索，它们的按钮只在 `ready` 为真时可用。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#createChildren,update) `rest` 花一次休息的时间，参数为真时一直休息到回满。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#rest) 英雄正在走路或休息时，最常用的打断办法是点一下地图：还没准备好，或者点到地图外面时，`CellSelector` 不处理这个格子，改为调用 `GameScene.cancel`。返回键也调用它。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#select) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#onBackPressed) 它直接把 `curAction` 清空、把 `restoreHealth` 设成假，不经过 `interrupt`，所以不留下 `lastAction`。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#cancel)

### 各种动作

除了直接完成的情况，每个动作都是先走近：`getCloser` 走一步并返回真，动作留着，下一回合接着走；走不动就 `ready()`。

- 移动：走不动时，如果脚下是告示牌就读它。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actMove)
- 交谈：相邻时先 `ready()` 再调用任务角色的 `interact()`，所以谈话时英雄仍是当前行动者。不相邻时要看得见对方才走近。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actInteract)
- 购买：在脚下或相邻时打开交易窗口。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actBuy)
- 煮：只要看得见炼金锅就打开选种子的界面，不用走近。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actCook)
- 拾取：要站在上面。物品自己的 `doPickUp` 花时间并结束回合；认得出的升级、附魔卷轴和力量药水用醒目的颜色报告，露珠不报告。放不下时把物品放回地上。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actPickUp)
- 打开：锁着的箱子和水晶箱要当前层的金钥匙，没有就提示并停下。然后花时间、放操作动画，箱子在动画放完时才打开。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest)
- 开锁：要相邻。普通的锁用铁钥匙，锁着的出口用骷髅钥匙，同样等动画放完才开。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actUnlock)
- 下楼、上楼：站在楼梯上时清掉动作，没饿坏就额外消耗一次饥饿，再切换到过场页。在第一层上楼：没有护身符就提示不能离开；有就算通关、删掉存档、去结局页。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actDescend,actAscend)
- 攻击：对方相邻、活着、自己没有被它魅惑时，花掉攻击的时间并放攻击动画，伤害在动画放完时才算；否则要看得见对方才走近。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAttack)

### 走一步

`getCloser` 的步骤：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser)

1. 被缠住时只震动镜头，走不动。
2. 目标相邻：有角色站着就走不动；是深渊、不会飞、也没有确认过，就询问玩家要不要跳，打断当前动作，走不动；可以通行，或者是会让怪物避开的格子，就走。
3. 目标不相邻：只在可以通行、并且探索过或者在地图上显示过的格子里寻路，并排除看得见的角色占着的格子。飞行、发狂、狂怒时，`Level.avoid` 的格子不管探索过没有都能走。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath)
4. 走：`move`，然后通知画面移动，然后按速度花时间。顺序不能换：踩上去可能中陷阱而变慢，花的时间按变慢以后的速度算。

- `move` 先调用父类，不会飞时再放脚步声并触发脚下的格子。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move) 父类在眩晕时可能换方向或者根本没动，脚步声和触发照样发生。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move)
- `CharSprite.move` 只是开始放移动动画，它在返回之前就调用 `onMotionComplete`，并不等动画放完。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#move) 英雄的 `onMotionComplete` 更新可见范围、顺便搜索一次，再由父类调用 `next()`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onMotionComplete)
- 等动画的是 `Actor.process`：轮到的角色还在移动，就这一帧不行动。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:190-197)

### 动画放完以后

- `onAttackComplete`：把攻击按钮对准敌人，结算攻击，清掉动作，解除隐身，结束回合。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onAttackComplete)
- `onOperateComplete`：动作是开锁时消耗钥匙、换掉门的地形；是打开时消耗钥匙、打开物品堆。然后清掉动作、结束回合。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete) 吃东西、喝药、读卷轴这些操作也用操作动画，动画放完同样走到这里，这时动作是 `null`，只是结束回合。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute) [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#read)

## 战斗数值

- 命中：基数乘以 1.4 的「精准戒指总等级」次方；投掷武器打相邻的目标减半；再乘武器的系数，最后截断。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackSkill:255-273)
- 闪避：基数乘以 1.2 的「闪避戒指总等级」次方，麻痹时减半。护甲太重时按差值以 1.5 的次方降低。护甲不太重时，盗贼把多出的力量加到基数上，疾行者正在做动作、又没有饿坏时再翻倍。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseSkill:275-304)
- 防御：护甲的防御不小于 0，加上树皮的等级。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#dr)
- 伤害：有武器用武器的；空手时按力量随机；狂怒时乘 1.5 再截断。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damageRoll)
- 速度：护甲太重时以 1.3 的次方变慢；否则疾行者没饿坏时乘 1.6。`HeroSprite.sprint` 原样返回传入的值，顺手改跑步动画的快慢。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#speed) [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#sprint)
- 攻击耗时由武器定，空手是 1。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay)
- 上面取武器时，`rangedWeapon` 都优先于手里的武器。
- `shoot` 把投掷武器放进 `rangedWeapon`，攻击一次，再清掉；攻击是立刻结算的，不等动画。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#shoot)
- `attackProc`：先触发武器的效果，再按子职业加成。角斗士用近战武器时加连击伤害；战斗法师用法杖打时，充能满就磨损法杖，不满且有伤害就充一格，再把充能数加到伤害上；狙击手用投掷武器时给目标做标记。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc)
- `defenseProc`：荆棘戒指反弹随机的伤害，土根护甲吸收，最后是护甲自己的效果。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc)
- `damage`：停止休息，交给父类；狂战士剩下的生命低到一定比例时进入狂怒。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damage)
- 隐蔽值加上暗影戒指的等级，被诅咒的戒指会让它变成负数。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#stealth)
- 抗性来自元素戒指，每次询问都重新随机；免疫来自气体免疫状态，有这个状态时换成它的固定集合。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resistances,immunities) [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#resistances)

## 升级、饥饿和其他入口

- `earnExp` 加经验，够了就反复升级：先减去升这一级需要的经验，再加等级；生命上限和生命各加 5，命中和闪避各加 1；升级后不到 10 级时更新察觉。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp,maxExp) 调用它的是怪物死亡和经验药水。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy) [PotionOfExperience.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfExperience.java#apply)
- 术士每次得到经验时回一点生命、减一点饥饿，喝经验药水也算。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp:1049-1058)
- 察觉按职业和等级算，等级最多按 9 算。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#updateAwareness) 它是包内可见的，职业初始化也调用。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero)
- 新英雄和复活后的英雄都由 `live` 挂上恢复和饥饿两个状态。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#live) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init)
- 有没有饿坏由饥饿状态回答；没有这个状态时会抛空指针。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#isStarving)
- `tier` 是护甲的等级，没有护甲是 0，用来选图。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#tier)
- `className` 有子职业时是子职业的名字。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#className)
- `visibleEnemies()` 返回数量，`visibleEnemy(i)` 按数量取余后返回一个，界面用它们做攻击按钮、危险提示和快捷栏的目标。规则也用数量：附近有没有敌人决定隐身、暗影状态会不会解除，以及草丛能不能藏身。[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#dispel) [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#act) [Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#visibleEnemies:900-902,visibleEnemy) [DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#onClick)

### 加上和去掉状态

- `add` 在父类处理完以后，按状态的种类报告一句话；着火、麻痹、中毒、眩晕还会打断动作；光亮会给图加光环。只有已经有图的时候才做这些，所以读档时恢复状态、开局时挂状态都不报告。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add)
- `remove` 去掉光亮时去掉光环，不检查有没有图。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#remove) 两个方法最后都刷新状态图标。

### 搜索

`search(intentional)`：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search)

- 参数为真是玩家主动搜索，为假是走路时和戴上探测戒指时顺便搜索。[RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#doEquip)
- 搜索的半径是 1，加上探测戒指里最大的正等级，再加上所有负等级。半径不到 1 时按差值降低察觉，半径当 1 用。
- 只看可见范围里的格子。主动搜索一定找到暗门和陷阱，顺便搜索按察觉的概率找到。主动搜索还会翻出隐藏的物品堆。
- 主动搜索放操作动画，同时已经结束了回合；找到东西时按概率花双倍时间。
- 找到东西时报告、放声音、打断动作，返回真。

## 死亡和复活

1. `Char.damage` 发现生命不大于 0，调用 `die`。英雄先清掉动作，再让装满的露水瓶自动喝掉；喝完活过来就放一个光芒，不死了。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1140-1149) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#autoDrink)
2. 没活过来：`Actor.fixTime` 把时间归零并计入游戏时长，这要在父类把英雄移出行动者之前做。然后父类移除英雄、放死亡动画。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1151-1152) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#fixTime)
3. 背包里有安卡（`Ankh`，能复活一次的物品）：删掉游戏存档但留着楼层，打开复活窗口，方法就返回了。没有：直接 `reallyDie`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1154-1164)
4. `reallyDie` 是静态方法，依次：把能发现的格子都标成探索过，露出暗门；留下遗物；更新视野；鉴定全部物品；在四周能站又没有物品堆的格子上，随机摆出背包里的物品，一格一件；显示游戏结束；死因实现了 `Doom` 就调用它的 `onDeath`；删掉存档和楼层。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie)
5. 复活窗口选「是」：记一次使用，切换到过场页，由它调用 `resurrect`。选「否」：先提交排行榜，再 `reallyDie`。这个窗口不能用返回键关掉。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect,onBackPressed) 窗口开着时程序切到后台，保存的代码会关掉窗口并直接 `reallyDie`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll)
6. `resurrect` 把生命回满，金币和经验清零，丢掉没穿在身上的普通物品，重新激活装备，重新挂上恢复和饥饿。参数是要丢掉哪一层的钥匙，头目层传当前深度，其余传 -1；它只管直接放在背包里的钥匙，钥匙串不是要保留的物品，会连同里面的钥匙一起丢掉，和层数无关。[Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#Keyring) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resurrect) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect)

`Doom` 只有一个方法 `onDeath`，由会致死的状态和气体实现，负责记死因。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#Doom,onDeath) 实现它的是中毒、饥饿、燃烧、毒气，和跌落深渊时的匿名对象。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#Poison) [Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#Hunger) [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#Burning) [ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#ToxicGas) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroLand) 其他死因有两种记法，都在 `die` 返回以后：普通攻击由 `Char.attack` 记；[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:167-190) 其余由造成伤害的代码自己调用 `Dungeon.fail`，例如流血、软泥、闪电陷阱、法杖、炸弹和怪物的远程法术。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#act) [LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap)

## 存档

- 键名是五个常量，加上职业、子职业和背包写进同一个容器的键。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ATTACK,DEFENSE,STRENGTH,LEVEL,EXPERIENCE,storeInBundle)
- 恢复时先由父类恢复位置、生命和状态，再恢复职业、数值，最后是背包。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#restoreFromBundle) 这时还没有图，也还没有关卡。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:516-517)
- 动作、休息、可见敌人不存。察觉不存，恢复时重算。
- `preview` 只读等级，给选存档的页面用。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#preview) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#preview)

## HeroClass：职业

- 四个常量，次序是战士、法师、盗贼、女猎手，每个带一个名字。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#HeroClass,WARRIOR,MAGE,ROGUE,HUNTRESS,title) 次序有人用：开始页按序号切图，设置里记的是序号。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#ClassShield) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:122-122)
- 四组介绍文字和取它们的 `perks`。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#WAR_PERKS,MAG_PERKS,ROG_PERKS,HUN_PERKS,perks) 图的文件名由 `spritesheet` 给出。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#spritesheet) 对应的精通徽章由 `masteryBadge` 给出。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#masteryBadge)
- `initHero` 先设职业，发公共的初始物品，再发职业的；已经解锁精通徽章的多发一本精通之书；最后算察觉。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero) 调用它的只有开新游戏，这时 `Dungeon.hero` 已经设好。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init)
- 公共的是布甲、一份食物、钥匙串。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon) 战士力量加 1，带短剑和飞镖，认识力量药水。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior) 法师带指虎和魔弹法杖，认识鉴定卷轴。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initMage) 盗贼带匕首、升过一级的暗影戒指和飞镖，认识地图卷轴。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initRogue) 女猎手生命上限减 5，带匕首和回旋镖。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHuntress)
- 每个职业都设第一个快捷栏：飞镖能叠放，存的是类；法杖和回旋镖存的是对象。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior:139-139,initMage:150-150,initHuntress:175-175) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primaryValue)
- 存档写常量名。读的时候键不存在得到盗贼；名字不认识时抛错，和子职业不同。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#CLASS,storeInBundle,restoreInBundle) 排行榜的记录也用这两个方法。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#Record)

## 对外提供的接口

字段和方法同名的，按[字段和方法同名](../../architecture/logic-core.md#字段和方法同名)改：

| 原版字段 | 网页版字段 | 网页版方法 |
|---|---|---|
| `STR` | `STRValue` | `STR()` |
| `attackSkill` | `attackSkillValue` | `attackSkill(target)` |
| `defenseSkill` | `defenseSkillValue` | `defenseSkill(enemy)` |
| `visibleEnemies` | `visibleEnemiesValue` | `visibleEnemies()` |
| `ready` | `ready` | `becomeReady()` |

别的文件真正用到的成员：

```ts
// 死因。原版是嵌套接口 Hero.Doom。
export interface Doom {
  onDeath(): void;
}
export function isDoom(cause: object | null): cause is Doom;

// HeroDeath.ts。原版的 Hero.reallyDie，和 WndResurrect 里的规则。
export function reallyDie(cause: object | null): void;
// 复活窗口的两个回答，由 ask 的后续函数调用。
export function acceptResurrect(): void;   // 记一次使用，通知界面去过场页
export function declineResurrect(cause: object | null): void;  // 提交排行榜，再 reallyDie
// saveAll 用：正在问时收回问题，直接 reallyDie；没在问时什么也不做。
export function abandonResurrect(): void;

export class Hero extends Char {
  static readonly TXT_YOU_NOW_HAVE: string;
  static readonly STARTING_STR: number;

  heroClass: HeroClass;
  subClass: HeroSubClass;           // 精通之书会改
  ready: boolean;                   // 外面只读
  curAction: HeroAction | null;     // 消失草、玩家取消时会清空
  lastAction: HeroAction | null;    // 外面只读
  killerGlyph: Glyph | null;        // 护甲刻印会写
  restoreHealth: boolean;           // 玩家取消时会改
  rangedWeapon: MissileWeapon | null; // 外面只读
  readonly belongings: Belongings;
  STRValue: number;                 // 力量药水、职业初始化会改
  weakened: boolean;                // 虚弱状态会改
  awareness: number;
  lvl: number;                      // 外面只读
  exp: number;                      // 外面只读

  constructor();
  override isHero(): this is Hero;
  STR(): number;
  className(): string;
  tier(): number;
  live(): void;
  isStarving(): boolean;
  maxExp(): number;
  earnExp(exp: number): void;
  updateAwareness(): void;          // 只给 initHero 用

  // 玩家的操作，只由 GameInput 调用；resume 还由跳深渊的回答调用
  handle(cell: number): boolean;
  rest(tillHealthy: boolean): void;
  search(intentional: boolean): boolean;
  resume(): void;

  // 回合
  act(): boolean;
  spend(time: number): void;
  spendAndNext(time: number): void;
  busy(): void;
  interrupt(): void;
  next(): void;

  // 下面四个原版是私有的，公开只为了拆文件：只给 Hero.ts 和 HeroActions.ts 用
  enemy: Char | null;
  theKey: Item | null;
  becomeReady(): void;
  getCloser(target: number): boolean;

  // 战斗；其余战斗方法覆盖 Char 的，签名不变
  shoot(enemy: Char, wep: MissileWeapon): boolean;
  attackDelay(): number;
  visibleEnemies(): number;
  visibleEnemy(index: number): Mob;

  resurrect(resetLevel: number): void;
  static preview(info: GamesInProgressInfo, bundle: Bundle): void;
}

// 写法照 HeroSubClass：枚举值是名字，自带的方法写成同名函数。
export type HeroClass = 'WARRIOR' | 'MAGE' | 'ROGUE' | 'HUNTRESS';
export const HeroClass: {
  readonly WARRIOR: 'WARRIOR';
  readonly MAGE: 'MAGE';
  readonly ROGUE: 'ROGUE';
  readonly HUNTRESS: 'HUNTRESS';
  readonly values: readonly HeroClass[];
  title(cl: HeroClass): string;
  spritesheet(cl: HeroClass): string;
  perks(cl: HeroClass): readonly string[];
  masteryBadge(cl: HeroClass): Badge;
  storeInBundle(cl: HeroClass, bundle: Bundle): void;
  restoreInBundle(bundle: Bundle): HeroClass;
};

// init-hero.ts
export function initHero(cl: HeroClass, hero: Hero): void;
```

`Hero` 覆盖了 `Char` 的这些成员，`Char` 定接口时要让它们能被覆盖：`act`、`spend`、`next`、`attackSkill`、`defenseSkill`、`dr`、`damageRoll`、`speed`、`attackProc`、`defenseProc`、`damage`、`add`、`remove(buff)`、`stealth`、`die`、`move`、`onMotionComplete`、`onAttackComplete`、`onOperateComplete`、`resistances`、`immunities`、`storeInBundle`、`restoreFromBundle`。其中 `act` 和 `spend` 原版在 `Char` 里是受保护的，网页版从 `Actor` 起就公开。`attackSkill` 的参数按 `Char` 的写成 `Char | null`：怪物里有传 `null` 的调用，英雄的调用处都传真的目标，投掷时遇到 `null` 要抛错。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#adjustStats)

### 外面怎么用

- 物品的操作有固定的收尾：不等动画的调用 `spendAndNext`；等动画的写 `spend`、`busy`、放操作动画，回合由 `onOperateComplete` 结束，三步的先后各处不同。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#execute) 投掷和法杖写 `busy`、放飞行动画，动画的回调里再 `spendAndNext`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast)
- 蜜蜂和镜像与英雄换位时，直接调用英雄的 `move`、`spend`、`busy`，并让英雄的图移动，网页版写成 `Dungeon.hero.startMove(…)`。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#interact) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact)
- 幽灵的诅咒任务接受以后只调用 `next()`，不花时间，让新出现的敌人有机会行动。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#onSelect)
- 生命和生命上限是 `Char` 的字段，吃喝、恢复、职业护甲的特技、力量药水都直接改，不经过方法。[PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#apply) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#onSelect)
- 按类查找状态和物品的地方很多：`buff(类)`、`buffs(类)`、`getItem(类)` 用 `instanceof` 判断，子类也算；`getKey` 要求类完全相同。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buff,buffs:320-329) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItem,getKey)

### 反过来依赖别的类的哪些成员

```ts
// Char、Actor
Char: { pos; HP; HT; name; flying; rooted; paralysed; sprite; spriteOrNull; startMove(from, to); buff(cl); buffsOf(cl); isAlive(); isCharmedBy(ch); attack(enemy); id() }
Actor: { TICK; findChar(pos): Char | null; fixTime(): void }
Buff: { affect(target, cl); prolong(target, cl, duration) }
Hunger: { STARVING; isStarving(); satisfy(energy) }
// 读等级的状态：Accuracy、Evasion、Haste、Shadows、Detection 的 level，Barkskin.level()
Fury: { LEVEL }  Combo: { hit(enemy, damage) }  SnipersMark: { object }  Invisibility: { dispel() }
Thorns, Resistance: { resistances() }  Earthroot.Armor: { absorb(damage) }  GasesImmunity: { IMMUNITIES }

// Dungeon、Level
Dungeon: { hero; heroOrNull; level; depth; gold; visible; observe(); findPath(ch, from, to, pass, visible); win(desc) }
DungeonSaves: { deleteGame(cl, deleteLevels) }
LevelGrid: { WIDTH; HEIGHT; LENGTH; NEIGHBOURS8; passable; avoid; pit; water; secret; discoverable; fieldOfView; adjacent(a, b); distance(a, b) }
Level 实例: { map; visited; mapped; entrance; exit; mobs; heaps; set(cell, terrain); press(cell, ch); drop(item, cell): Heap }
GameScene: { updateMap(cell); discoverTile(cell, oldTile) }
Terrain: { flags; SECRET; discover(terrain); 各种地形常量 }

// 物品
Belongings: { weapon; armor; ring1; backpack; getItem(cl); getKey(cl, depth); identify(); resurrect(depth); storeInBundle; restoreFromBundle }
Heap: { type; size(); peek(); pickUp(); isEmpty(); open(hero); dropped(from) }
Item: { name(); price(); doPickUp(hero); detach(bag); identify(); collectToBackpack(); upgrade() }
KindOfWeapon: { acuracyFactor(hero); speedFactor(hero); damageRoll(hero); proc(attacker, defender, damage) }
Armor: { tier; STR; DR(); proc(attacker, defender, damage) }
Wand: { curCharges; maxCharges; use(); updateQuickslot() }
Key: { TIME_TO_UNLOCK }  Potion、Scroll: { isKnown(); setKnown() }  Ring: { activate(ch) }
DewVial: { autoDrink(hero) }  ScrollOfRecharging: { charge(hero) }  ScrollOfMagicMapping: { discover(cell) }

// 其余
Badges: { validateLevelReached(); isUnlocked(badge) }  Bones: { leave() }
AlchemyPot: { operate(hero, cell) }  Sign: { read(cell) }  Chasm: { jumpConfirmed; heroJump(hero) }
NPC: { interact() }  Mob: { hostile }
```

## 画面和界面的调用

下表按「逻辑要说什么」列。「等」一列写逻辑在这之后靠什么继续：

| 出处 | 要说什么 | 等 |
|---|---|---|
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready:465-471) | 英雄的图回到站立；可以操作了，选格子回到默认状态，快捷栏取消选目标 | 等玩家操作，进来的是 `handle`、`rest`、`search`、`resume` 和物品的操作 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:944-951) | 英雄从哪格走到哪格 | 不等；下一次轮到他时，还在移动就等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#speed) | 疾行者跑得快，跑步动画加快 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAttack:775-780) | 朝哪格攻击 | 等动画，放完调用 `onAttackComplete` |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest:634-646,actUnlock:681-686) | 朝哪格操作，同时放声音；打开坟墓时震动镜头 | 等动画，放完调用 `onOperateComplete` |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1372-1381) | 搜索的状态文字和操作动画 | 不等，回合已经结束；放完仍会调用 `onOperateComplete` |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1341-1358) | 搜过哪些格子；哪格的暗门或陷阱露出来、原来是什么地形、地图要重画哪格；探测的特效 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actInteract:506-511) | 英雄转向对方；谈话窗口由任务角色打开 | 见[怪物与任务角色调研](mobs-and-npcs.md#画面和界面的调用) |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actBuy:533-538) | 打开交易窗口，说明是哪一堆 | 等玩家选择，可以关掉不选 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actCook:552-556) | 选一颗种子，由 `AlchemyPot` 发出 | 等玩家选择，可以不选 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:920-924) | 问要不要跳下深渊，由 `Chasm` 发出 | 等玩家选择；选「是」后设 `jumpConfirmed` 并 `resume` |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:910-913) | 被缠住，震动镜头 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actDescend:716-717,actAscend:755-756) | 切换到过场页，方向是下楼或上楼 | 英雄仍是当前行动者，换层以后由 `Actor.init` 重新开始 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:737-744) | 不能离开的提示；通关后切换到结局页 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actPickUp:594-597) | 物品放回地上的掉落动画 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#rest) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp:1040-1047) | 头顶的状态文字，升级的声音 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp:1049-1055) | 回生命的特效 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add,remove) | 头顶的状态文字，加上或去掉光环，刷新英雄的状态图标 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:383-384) | 更新攻击按钮 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onAttackComplete:1251-1251) | 攻击按钮和血条对准哪个敌人 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1229-1235) | 脚步声或水声 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete:1274-1287) | 地图要重画哪格；打开骸骨的声音 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1145-1149) | 救活时的光芒 | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1161-1162) | 问要不要复活，说明是哪个安卡 | 等玩家选择，不能关掉不选 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1174-1186,reallyDie:1206-1216) | 地图要重画哪格；物品从脚下飞出的掉落动画；游戏结束 | 不等 |

另外有三类不是画面：日志用已有的 `GLog`；存档的保存和删除由 `DungeonSaves` 负责；状态文字的格式化在逻辑里做完，只把文字交出去。

对外接口怎么定，见[通知画面](../../architecture/logic-core.md#通知画面)。用到英雄身上时要留意：

- 攻击和操作动画的等待由 `CharSprite` 的 `attack`、`operate` 建立，放完以后调用 `onAttackComplete`、`onOperateComplete`。
- 先放动画、后花时间的地方，画面当场交还就会出错：英雄这边是主动搜索、吃东西和使用磨刀石，[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1372-1381) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute) [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#apply) 怪物这边是默认的攻击。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack) 英雄的攻击、开箱、开锁本来就先花时间。
- 移动用 `startMove`。五处的先后不变：英雄和普通怪物先改位置后通知，蜜蜂、镜像和天狗先通知后改位置。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:946-949) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#interact) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:159-160)
- 换层、结束这些要切换页面的，逻辑只说发生了什么，由界面切换。
- 问要不要复活用 `ask`，不能不选就关掉。`HeroDeath.ts` 记着问题的编号和死因，切到后台时 `saveAll` 要用；回答以后、收回以后都要清掉。

## 网页版放在哪里、怎么拆

`Hero` 和 `HeroClass` 都属于游戏逻辑，放 `src/logic/actors/hero/`。依据是[架构骨架](../../architecture/boundaries.md#五个部分各管什么)。

- `Hero.ts`：字段、存档、战斗数值、回合、状态、动画后的回调。
- `HeroActions.ts`：`handle` 和十个以 `act` 开头的动作方法，抽成以英雄为第一个参数的函数。它们要用 `becomeReady`、`getCloser`、`theKey`、`enemy`，所以这四个不能是私有的，用注释说明只给这两个文件用。
- `HeroSearch.ts`：`search`。
- `HeroDeath.ts`：`reallyDie`、`Doom`、`isDoom`，等待复活的状态，和复活的几个函数。
- `init-hero.ts`：`initHero` 和发初始装备的几个函数，只有 `DungeonSetup.ts` 导入它。不能放进 `HeroClass.ts`，否则 `Ring` 经过 `HeroClass`、`RingOfShadows` 又回到 `Ring`，加载时报错。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initRogue)
- `HeroClass.ts`：枚举和存档，不导入任何物品。介绍文字和名字跟枚举放在同一个文件里，做法照 `HeroSubClass`。
- `HeroAction` 是另一个单元的类，`Hero` 用 `instanceof` 或者种类字段判断都行，只要十种都分得开。

### 导入的先后

规则见[循环 import](../../architecture/logic-core.md#循环-import)。`Hero` 没有子类，可以直接 import 具体的物品和状态；要守住的是 `Char.ts` 不能走到 `Hero.ts`。原版至少有这些路，都要断开：

- 判断是不是英雄，一律写 `isHero()`。`Char` 自己，[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:142-144) 燃烧、冰冻，[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act) [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo) 还有植物、高草、戒指、护甲、小偷、献祭之火、死亡附魔、回旋镖里都有。
- `Dungeon` 里新建英雄，放进 `DungeonSetup.ts`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init)
- `Generator` 读初始力量，写成 `classOf('Hero').STARTING_STR`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomArmor,randomWeapon)

### 逻辑要外面提供的

随机数和存档容器见[随机数、时钟和存档](../../architecture/logic-core.md#随机数时钟和存档)。另外：

- 快捷栏：职业初始化要写第一个快捷栏，存档也存它，所以「快捷栏里是什么」归逻辑，画按钮归界面。两个值放在逻辑的 `QuickSlot` 里。

## 容易写错的地方

- `attackProc` 里战斗法师的分支没有 `break`，会接着执行狙击手的分支：战斗法师扔投掷武器时，也会给目标做狙击标记。项目的 TypeScript 设置不允许 `case` 漏写 `break`，照抄编译不过，所以写成 `if`：狙击标记的条件是「战斗法师或者狙击手，并且 `rangedWeapon` 不是 `null`」。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:817-837)
- 恢复存档时，父类先恢复状态，这时背包还是空的。虚弱状态挂上时会放掉法杖的充能，先恢复背包就会每次读档都放掉。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#restoreFromBundle) [Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#attachTo)
- 恢复存档时，`updateAwareness` 在恢复等级之前调用，所以察觉总是按 1 级算。见[原版的行为问题](#原版的行为问题)，移植时照写。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#restoreFromBundle:220-224)
- `earnExp` 先减经验、再加等级，`maxExp` 跟着等级变，换了次序结果不同。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp:1024-1026)
- 攻击和交谈动作的 `dst` 没有赋值，是默认的 0。`interrupt` 比较的就是这个 0，所以它们总会存进 `lastAction`。网页版的动作类也要给 0，不能是 `undefined`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#interrupt) [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Interact,Attack)
- 命中、闪避、伤害都在最后截断一次，中间不截断；狂怒的 1.5 倍单独截断。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackSkill:267-272,defenseSkill:289-302,damageRoll:325-325)
- 护甲差值用虚弱后的力量 `STR()`，不用字段。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseSkill:287-287,speed:331-331)
- `Level.fieldOfView` 是全部角色共用的一个数组，多数角色行动时都会重写，店主和绵羊例外。英雄的代码读到自己的视野，是因为他的 `act` 先更新过。`Dungeon.visible` 才一直是英雄的视野。两者不能混用，也不能各留一份。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#checkVisibleMobs,handle:974-974) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#act)
- 格子坐标用整数除法。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1317-1334)
- 四周的格子原版用 `Collections.shuffle` 打乱，改用传入的随机数实例的 `shuffle`。从背包取随机物品用 `elementOfCollection`，因为原版传的是列表。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1203-1214)
- 摆在地上的物品取自背包列表的副本，背包本身不变，排行榜里存的英雄仍然带着它们。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1205-1213)
- `visibleEnemy` 在没有敌人时会对 0 取余，原版抛错，TypeScript 得到 `undefined`，要自己抛。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#visibleEnemy)
- `isStarving` 和术士得经验时直接用饥饿状态，没有就抛错，不能写成可选链。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#isStarving,earnExp:1057-1057)
- 死因可以是任何对象，也可以是 `null`。`Doom` 在 TypeScript 里没有运行时的类型，用「是对象并且有 `onDeath` 方法」判断。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1218-1220)
- `initHero` 里的 `collect()` 不带参数，网页版叫 `collectToBackpack`，放进的是 `Dungeon.hero` 的背包，不是传进来的英雄的，所以要先设好 `Dungeon.hero`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:201-203)
- `HeroClass` 恢复时，空字符串得到盗贼，不认识的名字抛错。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#restoreInBundle)
- `add` 是否报告，看的是有没有图。网页版写 `spriteOrNull !== null`，读档和开局时是假，登场以后一直是真。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add:1080-1080)

- 蜜蜂和镜像换位时，结束英雄回合的只有 `startMove` 里的 `onMotionComplete`。换位的代码自己只花时间、调用 `busy`，漏掉 `startMove`，或者只通知画面而没有调用 `onMotionComplete`，英雄就一直是当前行动者，游戏卡死。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#interact) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact) 这次更新视野用的是英雄换位前的位置，因为通知在改位置之前。

## 原版的行为问题

下面几处移植时照原版写，要改的话单独提交：

- 读档以后，察觉按 1 级算，直到下一次升级；升到 10 级起不再更新，所以 9 级及以上读档以后，就一直停在 1 级的值。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#restoreFromBundle:220-224,earnExp:1033-1035)
- 有安卡、死因实现了 `Doom`（中毒、饥饿、燃烧、毒气、跌落）、再选「否」，排行榜先提交，`onDeath` 后执行，记录里的死因是空的或者是上一次的。其他死因在 `damage` 返回后马上记下，窗口还没有回答，所以是对的；只有下面说的两种刻印例外，它们从不记死因。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#L78-L86) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail)
- 复活窗口开着时切到后台，游戏结束，但不进排行榜。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-445)
- `killerGlyph` 不是 `null` 时，`Char.attack` 不记死因。会设它的只有 `Potential` 和 `Multiplicity` 两种刻印，身上没有安卡时被它们杀死，不进排行榜；粘滞刻印自己记死因，不受影响。[Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#proc) [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc) [Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#act) 它设上以后也不清空：被它们杀死、用安卡复活以后，中间没有读过档，又没有第二个安卡，再被走 `Char.attack` 的攻击打死，同样不进排行榜。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#checkOwner) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:170-185)
- 战斗法师也会做狙击标记，见上一节。
