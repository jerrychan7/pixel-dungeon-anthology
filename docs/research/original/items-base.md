# 物品基类调研

本文覆盖 `items` 包的 `Item`、`EquipableItem`、`Heap`、`Dewdrop`、`Generator`，`items.bags` 的 `Bag`，`items.keys` 的 `Key`，`items.food` 的 `Food`。`Item` 是所有物品的基类，`EquipableItem` 是能穿戴的物品的基类，`Heap` 是地上一格里的一堆物品，`Generator` 按概率造物品。快捷栏的两个值、买卖、背包里哪些能选，这三块规则原来写在界面里，原版怎么做见[写在窗口和场景里的规则](rules-in-windows-and-scenes.md)，接口由本文定。

读法：只想知道接口的，看[对外提供的接口](#对外提供的接口)、[画面和界面的调用](#画面和界面的调用)、[网页版放在哪里、怎么拆](#网页版放在哪里怎么拆)；写实现的，从头看。

## Item：一件物品

### 字段

- `Item` 实现 `Bundlable`，能直接造对象，不是抽象类。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#Item) 界面的物品格就用它的匿名子类当占位图，只覆盖取图的方法。[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#CHEST,LOCKED_CHEST,TOMB,SKELETON)
- 名字和图是 `protected` 字段，默认值是占位的内容，子类在实例初始化块里改。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#L77-L78) 读的时候走同名方法 `name`、`image`，两者默认返回字段。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#name:412-414) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#image:420-422)
- `name` 方法会被覆盖：没鉴定的药水、卷轴、法杖、戒指返回外观，不返回真名。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#name:246-248) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#name:153-155) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#name:262-264) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#name:265-267) `trueName` 不能覆盖，总是返回字段；只有图鉴窗口用它。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#trueName) [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem:165-165)
- `quantity` 是数量，默认是 1。`stackable` 表示同类的能不能合成一堆。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#quantity:82-82,stackable) 数量有读、写两个方法。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#quantity:436-438) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#quantity:440-442)
- `level` 和 `durability` 是私有字段，子类也只能走方法。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#level:84-84,durability:85-85) 耐久的初始值在字段初始化时调用 `maxDurability()` 得到，这时子类的字段还没有初始化。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#durability:85-85) 子类覆盖的版本都只用传进来的等级，不读自己的字段，所以没有问题。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#maxDurability) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#maxDurability) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#maxDurability) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#maxDurability) [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#maxDurability)
- `levelKnown` 表示玩家知道等级；`cursed` 表示被诅咒；`cursedKnown` 表示玩家知道有没有诅咒。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#levelKnown,cursed,cursedKnown) 三个都是公开字段，外面直接读写。
- `unique` 为真的物品，英雄用安卡复活时不会丢。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#unique) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:174-175) 复活时只看背包最外层：钥匙另有规则，见[钥匙](#key钥匙)；其他没有穿在身上的都会丢，小包连同里面的东西一起丢。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:168-179)
- `defaultAction` 是放进快捷栏以后点一下执行的动作，没有时是 `null`，这样的物品不能放进快捷栏。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#defaultAction) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onLongClick:428-430)

### 动作

- 动作用字符串表示，同时也是按钮上的字。基类有两个：`AC_DROP` 丢下，`AC_THROW` 投掷。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#AC_DROP,AC_THROW) [WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem:70-95)
- `actions` 每次返回一个新的列表，次序就是按钮的次序。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#actions) 子类先调用父类的版本，再往后加，也有从里面删的：不是法师的职业不能装备法杖，删掉两个穿脱动作；投掷武器只有女猎手和盗贼能装备，别的职业同样删掉。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#actions) [MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#actions) 金币返回空列表，不调用父类。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#actions)
- `execute(hero, action)` 先把英雄和物品记进静态字段 `curUser`、`curItem`，再按动作调用 `doDrop` 或 `doThrow`。不认识的动作什么也不做，但两个静态字段照样改。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#execute:129-143)
- `execute(hero)` 执行默认动作，也会走到子类覆盖的 `execute(hero, action)`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#execute:145-147) 调用处有两个：快捷栏，和濒死时自动喝露水瓶。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#createChildren:81-103) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#autoDrink) 默认动作是 `null` 时会抛空指针，这两处都不会传进这样的物品。
- 时间常量有三个：投掷、捡起、丢下各花多少。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#TIME_TO_THROW,TIME_TO_PICK_UP,TIME_TO_DROP)

### 捡起、丢下

- `doPickUp` 把自己放进背包。放得进去：播放飞进背包图标的动画和声音，花掉捡起的时间，返回真；放不进去：返回假，什么时间也不花。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp) 返回假以后把物品放回地上是调用方的事。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actPickUp:575-597) [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#transport) [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#buy:245-247)
- 覆盖它的类有的不进背包：金币直接加到总数，露珠直接回血，见[露珠](#dewdrop露珠)。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#doPickUp) 有的先做别的事再调用父类，例如先鉴定、先发徽章，所以放不进背包时也已经做了。[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#doPickUp) [RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#doPickUp) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#doPickUp) 护符相反：先调用父类，放进背包以后，第一次得到时才记进统计、发徽章、存档并切到结局画面。[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#doPickUp) [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#showAmuletScene)
- `doDrop` 先花掉丢下的时间，再把整堆从背包取出，放到英雄脚下，播放落地动画。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doDrop) 只有 `EquipableItem` 覆盖它。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doDrop)

### 投掷

1. `doThrow` 请玩家选一个格子。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doThrow) 药水覆盖它：已经认识的、喝了有好处的药水，先弹窗口确认，再调用父类。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#doThrow)
2. 选格子的监听者是静态字段 `thrower`。选中时，对 `curItem` 调用 `cast`，投掷者是 `curUser`；取消时得到 `null`，什么也不做，不花时间。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#thrower) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#onSelect:583-588) 提示文字由 `prompt` 给出。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#prompt)
3. `cast` 用弹道算出真正落在哪一格，播放英雄的投掷动作，把英雄设成忙，播放声音，再告诉快捷栏目标是谁，那一格没有角色时传 `null`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:545-552)
4. 花多少时间在动画开始前就算好了。一般是固定值；投掷武器再乘上武器的速度系数。只对投掷武器，还要看狙击标记：目标格有角色、英雄身上又有标记时，标记指的是这个角色才减半，但不管是不是，标记都会去掉。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:554-568)
5. 投掷物的图飞过去。飞到以后才执行规则：从背包取出一个，对取出来的那个调用 `onThrow`，再花掉时间。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:570-577)
6. 默认的 `onThrow` 是放到那一格，播放落地动画。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#onThrow) 放下以后这堆物品可能已经没了，所以要先查 `isEmpty`。例子有两个：种子在炼金锅里变成了药水，[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#transmute) 或者井不收这件物品，把它挪到旁边。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:95-103) 火焰陷阱不算，它只点起火，物品等火行动时才烧。[FireTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/FireTrap.java#trigger)[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#onThrow:150-153) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:591-597)

- 覆盖 `onThrow` 的有种子、炸弹、蜂蜜罐、药水、投掷武器、燃烧飞镖。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#onThrow) [Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow) [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#onThrow) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#onThrow) [MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#onThrow) [IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#onThrow) 覆盖 `cast` 的有 `EquipableItem` 和回旋镖。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#cast) [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#cast)
- 炼金锅不经过 `execute`，直接对选中的种子调用 `cast`，所以这时 `curUser`、`curItem` 是以前留下的值。[AlchemyPot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/AlchemyPot.java#onSelect)
- 喝药水和种种子直接调用 `onThrow`，不经过 `cast`。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#drink) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#execute:131-137)

### 放进背包

`collect(container)` 依次判断：[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:156-199)

1. 这个背包里已经有这件物品，返回真，什么也不做。只查这一层，不查里面的小包。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:160-162)
2. 背包里有一个小包肯收它（`grab` 返回真），就改放进那个小包，结果也以小包为准。小包满了就算失败，不会再放回外层。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:164-168)
3. 能堆叠，并且有同一个类的物品，把数量加过去，返回真。这时自己没有进背包，调用方手里的对象以后和背包无关。只比较是不是同一个类，不比较等级和诅咒。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:170-180)
4. 还有空位：先检查物品等级的徽章，英雄存在并且活着时才检查；再加到末尾、刷新快捷栏、排序，返回真。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:182-191)
5. 没有空位：发一条日志，返回假。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:193-198) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#TXT_PACK_FULL)

- 排序用 `itemComparator`，按 `Generator.Category.order` 给的次序比较。排序是稳定的，所以同类物品里新来的排在最后。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#itemComparator) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#compare:95-97)
- 第 2 步的递归调用会走到子类覆盖的版本，所以覆盖 `collect` 的类在放进小包时会执行两次自己加的代码，先里层后外层。法杖有判断，第二次不起作用；腐莓种子没有，会吼两次。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#collect) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#charge:192-196) [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#collect) 铁钥匙重新数一遍钥匙，两次结果一样。[IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#collect)
- 不带参数的 `collect()` 放进当前英雄的背包。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:201-203) 只有给新角色发初始物品时用。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon)

### 从背包取出

- `detach` 取出一个。数量不大于 0 时返回 `null`；正好是 1 时等于全部取出，返回自己；大于 1 时自己减一，用无参构造造一个同类的新对象返回。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach)
- 新造的对象是默认状态，等级、诅咒、是否鉴定都不复制。能堆叠的物品没有升级过的，所以看不出差别。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:221-227)
- 新对象没有进过背包，也会调用它的 `onDetach`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:222-224)
- 投掷武器在近战中消耗时传的背包是 `null`。这时数量一定大于 1，用不到背包。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#proc:78-84)
- `detachAll` 取出整堆，会到小包里找。找到时先从列表里删掉，再调用 `onDetach`，再刷新快捷栏。找不到时也返回自己，不调用 `onDetach`，已经脱下来的装备靠这一点丢到地上。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detachAll) [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doDrop)
- `onDetach` 默认什么也不做。覆盖它的有背包、法杖袋、法杖和铁钥匙。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#onDetach) [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#onDetach) [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#onDetach) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onDetach) [IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#onDetach) 法杖在脱下装备时自己调用它。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#doUnequip)
- 两个取出的方法都不能覆盖。

### 等级

- `level()` 读，`level(value)` 直接写，不改耐久和诅咒。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#level:253-255) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#level:257-259) 直接写的例子是两种不能升级的戒指。[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#random) [RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#random)
- `effectiveLevel` 在损坏时返回 0，戒指覆盖成 1。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#effectiveLevel) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#effectiveLevel)
- `upgrade()` 去掉诅咒，标成已知有没有诅咒，等级加一，耐久补满。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#upgrade:265-274) `degrade()` 等级减一，耐久补满，不改诅咒。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#degrade:284-290) 等级可以是负数。
- 带次数的两个重载反复调用上面的版本，会走到子类的覆盖；次数是 0 时什么也不做。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#upgrade:276-282) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#degrade:292-298) 传 0 的例子是鼠王宝库里的护甲。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#L85)
- 四个方法都返回自己，用来连着写。武器和护甲另加了一个收布尔值的 `upgrade`，表示要不要附魔。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#upgrade) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#upgrade:154-154)

### 耐久

- `maxDurability(lvl)` 给出某个等级的上限，基类是 1。`maxDurability()` 用当前等级调用它，不能覆盖。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#maxDurability:350-352) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#maxDurability:354-356)
- `use` 消耗一点耐久。等级不大于 0，或者已经损坏时什么也不做。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:301-301) 耐久从警告线以上掉到以下的那一次，知道等级时发警告。警告线是上限乘一个比例，向零截断。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:302-305) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#DURABILITY_WARNING_LEVEL,TXT_GONNA_BREAK)
- 掉到 0 时调用 `getBroken`，不管知不知道等级。知道等级时才发日志、打断英雄正在做的事、放损坏的特效和声音；特效按武器、护甲、戒指、法杖分四种，别的没有特效。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:306-325) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#TXT_BROKEN)
- `isBroken` 看耐久是否不大于 0。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#isBroken) `getBroken` 默认什么也不做，只有戒指覆盖它，用来重新计算戒指的效果。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#getBroken) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#getBroken)
- `fix` 补满，`polish` 加一点但不超过上限，`durability` 读当前值。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#fix) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#polish) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#durability:346-348) 戒指也覆盖了 `fix`，所以戒指每次升级、降级都重新计算效果。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#fix)
- 调用 `use` 的是武器、护甲、戒指、法杖自己，还有战斗法师的攻击。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#proc) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#wandUsed) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:819-822) 荆棘戒指和讨价戒指把它覆盖成什么也不做。[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#use) [RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#use)

### 鉴定和显示

- `identify` 把等级和诅咒都标成已知，返回自己。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#identify) `isIdentified` 看两者是不是都已知，很多类覆盖成总是真，药水和卷轴看种类是否已经认识。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#isIdentified) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#isIdentified) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#isIdentified) 药水的 `identify` 只标种类，不调用父类。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#identify)
- `visiblyUpgraded` 返回玩家看得到的等级，不知道时是 0。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#visiblyUpgraded) `visiblyCursed` 和 `visiblyBroken` 没有调用处，外面都是自己写同样的判断。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#visiblyCursed) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#visiblyBroken)
- `isUpgradable` 默认是真，不能升级的类覆盖成假。它还决定耐久进不进存档，见[存档](#存档)。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#isUpgradable)
- `isEquipped` 默认是假，由各种装备覆盖。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#isEquipped) [KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#isEquipped) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#isEquipped) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#isEquipped)
- `toString` 是显示用的全名：名字，知道等级并且等级不是 0 时加带符号的等级，数量大于 1 时加数量。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#toString) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#TXT_TO_STRING,TXT_TO_STRING_X,TXT_TO_STRING_LVL,TXT_TO_STRING_LVL_X) 武器、护甲、戒指、法杖、露水瓶、铁钥匙覆盖它。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#toString) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#toString) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#toString) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#toString) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#toString) [IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#toString)
- `info` 是窗口里的说明，默认等于 `desc`，`desc` 默认是空字符串。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#info) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#desc)
- `status` 是物品格左上角的字：数量不是 1 时显示数量，否则是 `null`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#status) [ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#item:129-129) 数量是 0 也显示。
- `glowing` 给出发光的颜色和周期，没有时是 `null`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#glowing) 武器和护甲按附魔返回。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#glowing:221-223) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#glowing:327-329)
- `evoke` 是静态方法，在英雄身上放一次特效，没有规则。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#evoke)

### 价格

- `price` 是整堆的价格，默认是 0，0 表示卖不掉。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#price) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:384-394) 所以能堆叠的类要自己乘数量。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#price)
- `considerState` 按状态调整价格，供武器、护甲、法杖、戒指用。已知被诅咒时减半；知道等级时，正的等级乘上等级加一，损坏再减半，负的等级除以一减等级；最后至少是 1。每一步都是整数除法。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#considerState)

### 造对象、快捷栏

- `random` 把自己变成随机的样子，返回自己，默认什么也不改。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#random) 金币和弹药随机数量，装备随机等级和诅咒。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#random) [Dart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Dart.java#random) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#random:181-181) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#random:265-265) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#random) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#random)
- `virtual` 按类造一个数量是 0 的物品。快捷栏里的那种物品用完以后，靠它继续显示图和 0。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#virtual) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#select:143-146)
- 快捷栏的两个位置各存一个值：能堆叠的存类，不能堆叠的存物品对象。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primaryValue,secondaryValue) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#onSelect:156-165) `updateQuickslot` 按同样的规则判断自己在不在快捷栏里，在的话刷新。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#updateQuickslot)

### 存档

- 写数量、等级、三个布尔值；能升级的才写耐久；最后让快捷栏记下自己是不是在里面。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#storeInBundle) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#QUANTITY,LEVEL,LEVEL_KNOWN,CURSED,CURSED_KNOWN,DURABILITY) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save:274-281)
- 读的时候，等级不是直接赋值，而是从 0 开始反复调用 `upgrade` 或 `degrade`，子类靠这个重新算出跟着等级变的数值。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle:527-532) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#upgrade)
- 先后次序有影响。`upgrade` 会清掉诅咒，所以诅咒在它后面读。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle:534-534) 耐久也在它后面读，因为 `upgrade` 会补满。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle:536-538) 「是否知道诅咒」在它前面读，会被 `upgrade` 改成真。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle:525-530) 结果没有差别：等级大于 0 的物品以前也经过 `upgrade`，本来就是真；直接写等级的两种戒指从来没有诅咒。
- 武器的附魔在父类读完以后才读，所以反复 `upgrade` 时没有附魔可丢。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#restoreFromBundle) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#upgrade:151-155)

### 当前使用者和当前物品

- `curUser`、`curItem` 是静态字段，从动作开始一直留到玩家选完格子或物品、动画放完，回调靠它们知道是谁在用什么。用完不清空。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#curUser,curItem)
- 写它们的有 `Item.execute`，还有自己处理动作、不调用父类的那些，例如读卷轴、放法杖、短剑重铸，后者只写使用者。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#execute:114-116) [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#execute:71-73) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#execute:165-169) [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#execute:76-88) 卷轴写进去的是取出来的那一张，不是背包里的那一堆。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#execute:115-115)
- 吃食物、打开背包、穿脱装备不写它们。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:59-61) [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#execute:56-58) [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#execute)
- 读它们的都是 `Item` 的子类，遍布卷轴、法杖、职业护甲、投掷武器和几种工具。例如需要选物品的卷轴：[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect:73-91)；回旋镖飞回来：[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#circleBack)。

## EquipableItem：能穿戴的物品

- 抽象类。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#EquipableItem) 直接子类是武器一类、护甲和戒指。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#KindOfWeapon) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#Armor) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#Ring)
- 多两个动作：穿上、脱下。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#AC_EQUIP,AC_UNEQUIP) 它不把动作加进列表，由子类按现在有没有穿上加其中一个。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#actions) `execute` 处理这两个，其余交给父类。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#execute)
- `doEquip` 是抽象方法，返回有没有当场穿上。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doEquip) 需要先弹窗口问的返回假，玩家答应以后再穿：投掷武器确认，戒指已经戴满两个时选换掉哪个。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#doEquip) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip:125-149)
- `doUnequip(hero, collect, single)`：有诅咒时发日志、返回假，不花时间。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doUnequip:75-80) [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#TXT_UNEQUIP_CURSED) 否则花掉时间：`single` 为真时花完就轮到别人，为假时只记时间，因为后面还有别的动作。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doUnequip:82-86) `collect` 为真时放回背包，放不下就放到脚下，没有落地动画。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doUnequip:88-90)
- 它不清空身上的位置。子类先调用父类，成功以后再清空。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doUnequip) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#doUnequip) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doUnequip) 所以放回背包的那一刻，它同时还在身上。
- 两个参数的重载把 `single` 当成真，不能覆盖。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doUnequip:95-97)
- `time2equip` 默认是 1，护甲按速度算。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#time2equip) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#time2equip)
- 丢下正穿着的：先脱，不放回背包，脱不下来就不丢。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doDrop) 投掷正拿着的：只剩一个时先脱，脱不下来就不投；还有多个时直接投，手里的少一个。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#cast) 脱和投的时间都要花。
- `equipCursed` 放穿上诅咒装备的特效和声音，没有规则。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#equipCursed) 三种装备的 `doEquip` 调用它，日志由它们自己发。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip:58-62)

## Heap：地上的一堆物品

### 类型

`Type` 有九种，存档里存名字。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#Type)

| 类型 | 是什么 | 怎么得到里面的东西 |
|---|---|---|
| `HEAP` | 普通的一堆 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#HEAP) | 走上去捡 |
| `FOR_SALE` | 商店的货 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#FOR_SALE) | 只有一件、价格大于 0 时买，否则直接捡 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:988-992) |
| `CHEST` | 箱子 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#CHEST) | 打开 |
| `LOCKED_CHEST` | 上锁的箱子 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#LOCKED_CHEST) | 用金钥匙打开 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest:623-632) |
| `CRYSTAL_CHEST` | 水晶箱，看得到里面是什么 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#CRYSTAL_CHEST) [WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#WndInfoItem:83-85) | 用金钥匙打开 |
| `TOMB` | 墓 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#TOMB) | 打开，周围出现怨灵 |
| `SKELETON` | 遗骨 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#SKELETON) | 打开，里面有诅咒物品时出现怨灵 |
| `MIMIC` | 装成箱子的怪物，图和箱子一样 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#MIMIC) | 打开后变成怪物 |
| `HIDDEN` | 看不见的物品，点不到 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#HIDDEN) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:982-982) | 主动搜索时露出来 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1360-1366) |

- `type`、`pos`、`items` 都是公开字段。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#Heap,type,pos,items) 生成关卡时先放物品，再直接改 `type`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems) 擦除卷轴直接把货物和怪物箱子改成普通的一堆。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:95-107)
- `sprite` 是画面上的精灵，由画面赋值，生成关卡时是 `null`。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#sprite) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addHeapSprite)

### 图和次序

- 列表的第一件是最上面的一件，`peek` 看它，`pickUp` 取它。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#peek) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#pickUp)
- 普通的一堆和货物显示最上面那件的图和发光，空的时候图是 0；其余类型的图是固定的，不发光。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#image) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#glowing)
- `size` 是件数，`isEmpty` 看是不是没有东西。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#size) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#isEmpty)
- 取走最后一件时整堆销毁。`destroy` 从关卡里删掉自己、让精灵消失、清空列表，再把 `items` 设成 `null`。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#pickUp:153-158) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#destroy) 销毁以后，读列表的方法都会抛空指针，只有 `isEmpty` 专门判断了 `null`。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#isEmpty) 捡完以后靠它判断还有没有剩下的。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actPickUp:590-592)

### 放进一件

- `drop` 放进一件。能堆叠的先找同一个类的，把数量加过去，再把合并后的那件移到最上面。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:169-181) 露珠放到最下面，别的放到最上面。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:183-187) 最后更新图。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:189-191)
- 它不改 `type`，也不检查箱子有没有上锁，那些由 `Level.drop` 处理。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:569-591) 外面几乎都调用 `Level.drop`，直接调用 `Heap.drop` 的只有它自己、变化之井和藏任务物品的老魔杖匠。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:81-88) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#placeItem:345-345)
- `replace` 在原来的位置换成另一件，找不到时什么也不做，不合并同类。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#replace)

### 打开

`open` 按类型处理：[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open)

- `MIMIC`：在这一格造出怪物，把物品交给它，这堆物品销毁。怪物没有地方站、造不出来时，当作普通箱子打开。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:109-116) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#TXT_MIMIC) 交出去的是复制的列表，所以后面清空不影响。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt:154-155)
- `TOMB`：在英雄四周造怨灵，位置按英雄算，不按墓算。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:117-119)
- `SKELETON`：找到第一件被诅咒的，在这一格造一个怨灵；造不出来时英雄受到当前生命一半的伤害，整数除法，伤害来源是这个 `Heap` 对象。最多触发一次。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:120-132)
- `HIDDEN`：图从透明渐渐显出来，时间是 `FADE_TIME`。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:133-136) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#FADE_TIME)
- 除了怪物箱子成功变成怪物，都变成 `HEAP`，更新图，播放落地动画。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:140-144)

钥匙、开箱时间、开箱声音都不在这里，在英雄的动作里。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete:1277-1289) 吸取法杖也能隔空打开几种，但不能打开上锁的。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:70-86)

### 烧、冻、煮

- `burn`：怪物箱子变成着火的怪物，变不成就什么也不发生。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:204-211) 不是 `HEAP` 的不受影响。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:212-214) 卷轴烧掉，露珠蒸发，神秘的肉变成烤肉，数量不变。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:219-230) [ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#cook) 有东西变化时放特效，烧掉的和蒸发的都有时只放火的特效，看不见的格子不放；全没了就销毁。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:232-248)
- `freeze`：怪物箱子变成被冻住的怪物，持续时间随机。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#freeze:253-259) 普通的一堆里，神秘的肉变成冻肉片。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#freeze:264-278) [FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#cook)
- `transmute`：炼金锅里的种子变成药水，返回药水，不满足时返回 `null`。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute) 要求全部是种子，总数达到 `SEEDS_TO_POTION`；有一件不是种子就不行。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute:286-300) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#SEEDS_TO_POTION) 有总数分之一的机会得到随机药水；其余情况按数量做权重挑一种种子，得到它对应的药水，没有对应的也得到随机药水。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute:305-335) 种子用公开字段 `alchemyClass` 记着对应的类。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#alchemyClass) 成功时这堆销毁，计数加一，检查徽章；放回药水由炼金锅做。[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#transmute)
- `burnFX`、`evaporateFX` 是静态方法，放特效和声音。前者在英雄身上着火时也用。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burnFX) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#evaporateFX) [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:80-97)

### 存档

位置、类型的名字、物品列表。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#storeInBundle) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#restoreFromBundle) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#POS,TYPE,ITEMS) 类型先读字符串再用 `valueOf`，名字缺失或者不认识都抛错，不会变成第一种。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#restoreFromBundle:372-372)

## Dewdrop：露珠

- 能堆叠。[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#Dewdrop) 说明文字覆盖的是 `info`。[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#info)
- 捡起时从不进背包，总是返回真。生命不满，或者没有露水瓶，或者瓶子满了，就直接回血；否则装进瓶子。[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp:43-63) 生命满、又没有瓶子可装时，露珠白白消失。
- 每颗回多少血按深度算，每五层加一，整数除法；女猎手多一。总数不超过缺的生命，大于 0 才显示。[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp:47-57) [Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#TXT_VALUE)
- 两种情况都播放声音，花掉捡起的时间。[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp:65-66)

## Generator：按概率造物品

- 只有静态成员。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#Generator)
- `Category` 是十个大类，每个带四样数据：被抽到的权重 `prob`、这一类的父类 `superClass`、具体的类 `classes`、各个类的权重 `probs`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#Category,prob,superClass,classes,probs) 前两样写在枚举常量后面：[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#WEAPON,ARMOR,POTION,SCROLL,WAND,RING,SEED,FOOD,GOLD,MISC)，后两样在静态初始化块里逐类赋值，两个数组按位置对应。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L77-L194)
- 权重是 0 的有特别的意思。大类里食物是 0，只在指定要食物时才造：首领层以外的每层固定给一份，[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#FOOD) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-162) 储藏室和坑底房间的奖品里还可能另外抽到。[StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#prize) [PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#prize) 具体的类里权重是 0 的不会随机出现，只能从别的地方得到，例如升级卷轴、力量药水、魔法飞弹法杖、荆棘戒指。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L95-L96)
- `categoryProbs` 是大类现在的权重，会变。`reset` 恢复成原始权重，每次换层或读档之前调用。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#categoryProbs,reset) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:110-116) 它不进存档。
- `random()` 按现在的权重抽一个大类，再造。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:202-204) `random(cat)` 先把这个大类的权重减半，再抽具体的类，造出来以后调用它自己的 `random`。直接指定大类时也减半，所以会影响后面不指定大类的结果。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:206-225)
- 护甲和武器抽两件、各自随机，留下力量要求更接近英雄现在力量的那件，一样近时要第二件。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomArmor) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomWeapon) 英雄的力量按初始力量加上已经生成的力量药水数算，不读英雄本身。
- `random(cl)` 直接造指定的类，不减权重，只有怪物掉落用。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:227-237) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#dropLoot:378-390)
- `random(cat)` 和 `random(cl)` 都吞掉异常、返回 `null`，调用方都没有检查 `null`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:220-224)
- `order` 返回第一个 `superClass` 是它的类型的大类的位置。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#order) 最后一类 `MISC` 的父类是 `Item`，任何物品都符合，所以后面给背包和其他物品的两个返回值永远用不到，背包、钥匙、工具都和 `MISC` 一样大。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#order:64-72)
- 枚举构造函数只保存前两样数据。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#Category:59-62)

## Bag：装物品的物品

- 背包本身也是物品，能遍历。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#Bag) 里面有 `items`、容量 `size`、主人 `owner`，都是公开字段。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#items,size,owner) 主背包是它的匿名子类，改了名字和容量，一开始就设了主人。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#Belongings:49-57) 四种小包各自覆盖 `grab`。[Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#grab) [SeedPouch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/SeedPouch.java#grab) [ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#grab) [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#grab)
- 多一个动作：打开，它也是默认动作。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#AC_OPEN) `execute` 打开背包窗口。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#execute) `actions` 只是调用父类，不把「打开」加进按钮。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#actions)
- `grab` 回答肯不肯自动收某件物品，默认不收。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#grab)
- `collect` 先按普通物品放进外层，成功以后记下主人，再把外层里自己肯收的都搬进来，最后检查买齐小包的徽章。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#collect) 搬的时候遍历的是复制的列表。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#collect:73-78) 搬进来失败时物品已经从外层取出，会丢失，见[原版行为的问题](#原版行为的问题)。
- `onDetach` 清掉主人。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#onDetach) 法杖袋覆盖它时没有调用父类，主人会留着。[WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#onDetach)
- 不能升级，总是已鉴定。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#isUpgradable) [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#isIdentified)
- `clear` 清空列表，不调用 `onDetach`，读档前用。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#clear) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle:76-77)
- `contains` 查自己和里面的小包，按同一个对象比较。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#contains)
- 存档在物品的数据之外加一个列表。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#ITEMS,storeInBundle) 读的时候对每件调用 `collect(this)`，不是直接放进列表，所以会排序、合并、触发各类物品加的代码。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#restoreFromBundle) 小包读自己的内容时还没有主人，等它被放进外层时才有；法杖袋在那时给法杖接上充能。[WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#collect)
- 主背包不是单独存的，它直接写进英雄自己的容器，和英雄的数据放在一起，键名不能冲突：物品等级的键是 `level`，英雄等级的键是 `lvl`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#storeInBundle:64-66) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#LEVEL) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#LEVEL)

遍历由内部类 `ItemIterator` 做：先给出一件，如果它是小包，接着给出小包里的，再继续下一件。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#iterator) [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#ItemIterator,index,nested) [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#hasNext) [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#next) 小包自己也会给出来。`remove` 没有代码用到；它按已经加过一的位置删，删的是下一件，不是刚给出的那件。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#remove) 身上装备加背包的遍历在 `Belongings` 里，背包部分用的是这个。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#iterator)

## Key：钥匙

- 三种钥匙的基类，不能堆叠、不能升级、总是已鉴定。[Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#Key) [Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#isUpgradable) [Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#isIdentified)
- `depth` 是能用在哪一层，造的时候取当前深度，存进存档。[Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#depth,Key) [Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#DEPTH,storeInBundle,restoreFromBundle) 找钥匙时要求类完全相同并且深度相同。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getKey) 复活时，直接放在背包最外层的钥匙，只有首领层的那几把会丢，别的留着。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:170-173) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect) 但是钥匙串不是 `unique`，会连同里面的钥匙一起丢。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:176-178) 每个角色开局都有钥匙串，钥匙会自动进去，所以通常全部丢掉。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon) [Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#grab)
- `TIME_TO_UNLOCK` 是开锁时间，开门和打开所有类型的箱子都用它，不需要钥匙的也用。[Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#TIME_TO_UNLOCK) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest:645-645) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actUnlock:683-683)
- `status` 显示深度，后面跟一个控制字符 `\u007F`，原版的点阵字体在这个位置画了一个特别的符号。[Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#status) [BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#LATIN_FULL)

## Food：食物

- 能堆叠、不能升级、总是已鉴定，价格按数量算。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#Food) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#isUpgradable) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#isIdentified) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#price) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#info)
- 多一个动作：吃。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#AC_EAT,actions) 能填多少和吃完说什么是公开字段，子类在初始化块里改。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#energy,message) [MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#MysteryMeat) [Pasty.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Pasty.java#Pasty)
- 吃的次序：先从背包取出一个，再填饥饿、发日志，再按职业给好处，再播放动作和声音，花掉时间，计数加一，检查徽章。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:59-90) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#TIME_TO_EAT)
- 按职业：战士回一点血，不超过上限；法师没有充满的法杖各加一次充能；另外两个职业没有。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:66-80) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#charge)
- 花时间用的是 `spend`，不是 `spendAndNext`，要等吃的动作放完，才轮到别人行动。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:82-87) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onOperateComplete)
- 子类先调用父类的 `execute`，再在动作是吃时加自己的效果。[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute) [FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#execute)

## 外面怎么用

- **按类查找。** `Belongings.getItem(cls)` 找第一件符合的，子类也算；`getKey` 要求类完全相同。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItem) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getKey) 前者的调用处遍布任务角色和窗口，例如 [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:112-112)。
- **比较两件是不是同一类。** 堆叠、铁匠合成、变化之井都用 `getClass()`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:172-178) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:171-178) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#verify:170-170) [WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeRing:132-135)
- **按类造对象。** `detach`、`virtual`、`Generator`、`transmute`，图鉴窗口也自己造。[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem:159-159) 被造的类都要有不带参数就能用的构造函数；弹药另有一个带数量的。[Dart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Dart.java#Dart:32-38)
- **按类当键。** 药水、卷轴、法杖、戒指的外观表和认识表以类为键。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#ItemStatusHandler:39-61)
- **直接写字段。** 三个字段都有外面直接写的。角色的随身物品把背包里的标成知道诅咒，复活时去掉装备的诅咒；[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#observe:155-157) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:181-197) 变化之井把三个都从旧物品抄到新物品；[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeRing:146-148) 小恶魔给奖励加上诅咒，解咒卷轴去掉诅咒；[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#spawn) [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#uncurse) 法杖没有充能、放空的时候标成知道等级。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect) 遗骨把不能堆叠的物品标成有诅咒、已知诅咒，能升级的再标成不知道等级，等级太高时调用 `degrade` 降下来。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:103-113)
- **直接写数量。** 子类和同一个包的类直接写 `quantity` 字段。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:174-174) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#collectDew:139-139) [ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#cook) 没有类覆盖 `quantity` 方法，所以换成调用方法结果一样。
- **直接写背包列表。** 大多数只读。英雄死的时候从复制的列表里随机挑，散落到四周，背包里的不删，同一件物品这时既在背包也在地上。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1205-1214) 随机挑一件时只在最外层挑，可能挑到小包，所以小偷能偷走整个小包。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#randomUnequipped) [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#steal)
- **界面直接改逻辑的数据。** 买卖窗口自己取出物品、改金币、放回地上。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell) [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sellOne) [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#buy) 领奖励的窗口也自己取出任务物品。[WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#takeReward) 移植这些窗口时，要把这部分移进逻辑。

## 对外提供的接口

下面是别的文件要依赖的写法，和 Java 的差别在后面说明。所有逻辑文件共用的规则见[游戏逻辑的代码怎么写](../../architecture/logic-core.md)，这里不重复。

```ts
// src/logic/items/Item.ts
export interface Glowing { readonly color: number; readonly period: number }
export type ItemClass<T extends Item = Item> = new () => T;
export type DegradationKind = 'weapon' | 'armor' | 'ring' | 'wand';

export class Item implements Bundlable {
  static readonly AC_DROP = 'DROP';
  static readonly AC_THROW = 'THROW';
  protected static readonly TIME_TO_THROW: number;
  protected static readonly TIME_TO_PICK_UP: number;
  protected static readonly TIME_TO_DROP: number;
  // 读到 null 时抛错；读写的都是 Item 上的同一个值
  static curUserOrNull: Hero | null;
  static curItemOrNull: Item | null;
  protected static get curUser(): Hero;
  protected static set curUser(value: Hero);
  protected static get curItem(): Item;
  protected static set curItem(value: Item);

  defaultAction: string | null;
  stackable: boolean;
  levelKnown: boolean;
  cursed: boolean;
  cursedKnown: boolean;
  unique: boolean;
  protected nameValue: string;        // Java 的字段 name
  protected imageValue: number;       // Java 的字段 image
  protected quantityValue: number;    // Java 的字段 quantity

  actions(hero: Hero): string[];
  execute(hero: Hero, action: string): void;
  executeDefault(hero: Hero): void;           // execute(hero)
  doPickUp(hero: Hero): boolean;
  doDrop(hero: Hero): void;
  doThrow(hero: Hero): void;
  cast(user: Hero, dst: number): void;
  onThrow(cell: number): void;
  // cast:554-567。投掷武器的版本会去掉狙击标记，每次投掷只能调用一次
  protected throwDelay(user: Hero, enemy: Char | null): number;

  collect(container: Bag): boolean;
  collectToBackpack(): boolean;               // collect()
  detach(container: Bag | null): this | null;
  detachAll(container: Bag): this;
  onDetach(): void;
  isBag(): this is Bag;                       // instanceof Bag
  category(): ItemCategory;                   // Generator.Category.order 用

  level(): number;
  setLevel(value: number): void;              // level(int)
  effectiveLevel(): number;
  upgrade(): this;
  upgradeBy(n: number): this;                 // upgrade(int)
  degrade(): this;
  degradeBy(n: number): this;                 // degrade(int)

  use(): void;
  isBroken(): boolean;
  getBroken(): void;
  fix(): void;
  polish(): void;
  durability(): number;
  maxDurability(): number;
  maxDurabilityAt(lvl: number): number;       // maxDurability(int)，子类覆盖这一个
  protected degradationKind(): DegradationKind | null;   // use:314-322

  visiblyUpgraded(): number;
  visiblyCursed(): boolean;
  visiblyBroken(): boolean;
  isUpgradable(): boolean;
  isIdentified(): boolean;
  isEquipped(hero: Hero): boolean;
  identify(): this;

  toString(): string;
  name(): string;
  trueName(): string;
  image(): number;
  glowing(): Glowing | null;
  info(): string;
  desc(): string;
  status(): string | null;
  quantity(): number;
  setQuantity(value: number): void;           // quantity(int)
  price(): number;
  considerState(price: number): number;
  random(): this;
  updateQuickslot(): void;
  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;

  static evoke(hero: Hero): void;
  static virtual<T extends Item>(cl: ItemClass<T>): T;
}

// src/logic/items/EquipableItem.ts
export abstract class EquipableItem extends Item {
  static readonly AC_EQUIP = 'EQUIP';
  static readonly AC_UNEQUIP = 'UNEQUIP';
  protected static equipCursed(hero: Hero): void;
  protected time2equip(hero: Hero): number;
  abstract doEquip(hero: Hero): boolean;
  doUnequip(hero: Hero, collect: boolean, single?: boolean): boolean;   // 实现写 single = true，子类也要写
}

// src/logic/items/bags/Bag.ts
export class Bag extends Item implements Iterable<Item> {
  static readonly AC_OPEN = 'OPEN';
  owner: Char | null;
  items: Item[];
  size: number;
  isBag(): this is Bag;           // 覆盖，返回 true
  grab(item: Item): boolean;
  contains(item: Item): boolean;
  clear(): void;
  [Symbol.iterator](): Iterator<Item>;
}

// src/logic/items/keys/Key.ts
export class Key extends Item {
  static readonly TIME_TO_UNLOCK: number;
  depth: number;
}

// src/logic/items/food/Food.ts
export class Food extends Item {
  static readonly AC_EAT = 'EAT';
  energy: number;
  message: string;
  category(): ItemCategory;       // 覆盖，返回 'FOOD'
}

// src/logic/items/Dewdrop.ts
export class Dewdrop extends Item {}

// src/logic/items/Heap.ts
export type HeapType =            // 原版的 Heap.Type
  | 'HEAP' | 'FOR_SALE' | 'CHEST' | 'LOCKED_CHEST' | 'CRYSTAL_CHEST'
  | 'TOMB' | 'SKELETON' | 'MIMIC' | 'HIDDEN';
export const HeapType: { readonly [T in HeapType]: T } & { readonly values: readonly HeapType[] };

export class Heap implements Bundlable {
  type: HeapType;
  pos: number;
  get items(): Item[];            // 销毁以后读它要抛错
  image(): number;
  glowing(): Glowing | null;
  open(hero: Hero): void;
  size(): number;
  isEmpty(): boolean;             // 销毁以后是 true
  peek(): Item | null;            // 空的时候是 null
  pickUp(): Item;                 // 空的时候抛错
  drop(item: Item): void;
  replace(a: Item, b: Item): void;
  burn(): void;
  freeze(): void;
  transmute(): Item | null;
  destroy(): void;
  dropped(from?: number): void;   // sprite.drop()、sprite.drop(from)，默认从自己这一格
  changed(): void;                // sprite.link()、sprite.view(…)
  static burnFX(pos: number): void;
  static evaporateFX(pos: number): void;
  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;
}

// src/content/ItemCategory.ts，次序就是原版的声明次序，也是背包里排序的次序
export type ItemCategory =
  | 'WEAPON' | 'ARMOR' | 'POTION' | 'SCROLL' | 'WAND'
  | 'RING' | 'SEED' | 'FOOD' | 'GOLD' | 'MISC';
export const ItemCategory: { readonly [C in ItemCategory]: C } & { readonly values: readonly ItemCategory[] };

// src/content/item-chances.ts，实际的表用 as const 写，编号是字面量类型
export interface ItemChance { readonly id: string; readonly chance: number }
export const categoryChances: Readonly<Record<ItemCategory, number>>;
export const itemChances: Readonly<Record<ItemCategory, readonly ItemChance[]>>;

// src/logic/items/Generator.ts
export interface GeneratedItems {               // 每个大类造出来的是什么
  WEAPON: Weapon; ARMOR: Armor; POTION: Potion; SCROLL: Scroll; WAND: Wand;
  RING: Ring; SEED: PlantSeed; FOOD: Food; GOLD: Gold; MISC: Item;
}
export type GeneratedClasses = {
  readonly [C in ItemCategory]: Readonly<
    Record<(typeof itemChances)[C][number]['id'], ItemClass<GeneratedItems[C]>>
  >;
};
export class Generator {
  static register(classes: GeneratedClasses): void;
  static reset(): void;
  static random(): Item;
  static randomOf<C extends ItemCategory>(category: C): GeneratedItems[C];   // random(Category)
  static randomItem<T extends Item>(cl: ItemClass<T>): T;                    // random(Class)
}

// src/logic/QuickSlot.ts
export type QuickSlotValue = Item | ItemClass | null;
export class QuickSlot {
  static primaryValue: QuickSlotValue;
  static secondaryValue: QuickSlotValue;
  static secondShown: boolean;                  // 第二个快捷栏有没有显示，Toolbar.secondQuickslot()
  static lastTarget: Char | null;
  static valueFor(item: Item): Item | ItemClass;        // onSelect:159-161，能堆叠的存类
  static select(slot: 1 | 2): Item | null;
  static isUsable(slot: 1 | 2): boolean;                // enableSlot
  static refresh(): void;                               // 发 quickslotChanged
  static target(target: Char | null): void;             // target(Item, Char)，物品参数没有用到
  static findTarget(): Char | null;                     // useTargeting 里找目标的部分
  static save(bundle: Bundle): void;                    // save(Bundle)
  static saveItem(bundle: Bundle, item: Item): void;    // save(Bundle, Item)
  static restore(bundle: Bundle): void;                 // restore(Bundle)
  static restoreItem(bundle: Bundle, item: Item): void; // restore(Bundle, Item)
  static compress(): void;
}

// src/logic/items/trade.ts
export function buyPrice(item: Item): number;   // price(Item)
export function sell(item: Item): void;
export function sellOne(item: Item): void;
export function buy(heap: Heap): void;
export function askToSell(): void;              // Shopkeeper.sell，选物品，再问卖几件
export function askToBuy(heap: Heap): void;     // new WndTradeItem(heap, true)

// src/logic/items/bag-mode.ts
export function isSelectable(item: Item, mode: BagMode | 'quickslot'): boolean;
```

和 Java 不同的地方，原因如下：

- **字段和方法重名。** 按[统一的写法](../../architecture/logic-core.md#字段和方法同名)加 `Value`：`nameValue`、`imageValue`、`quantityValue`。`level`、`durability` 的字段是私有的，叫 `levelValue`、`durabilityValue`。
- **重载拆成两个名字。** 规则见[重载](../../architecture/logic-core.md#重载)。武器和护甲收布尔值的 `upgrade` 也要另取名字，不能和 `upgrade()` 合在一起。护甲工具包有一个私有的 `upgrade(Armor)`，和 `Item` 的重名，也要改名。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade)
- **`doUnequip` 用默认参数。** 子类覆盖时也要写同样的默认值 `single = true`。写成必填时类型检查不会报错，通过父类的类型少传这个参数，子类得到的是 `undefined`，当成假。
- **`onThrow`、`onDetach` 改成公开。** 原因见[可见性](../../architecture/logic-core.md#可见性)。
- **`detach` 保留 `null`。** 数量不大于 0 时返回它。造对象失败时抛错。
- **四个新方法。** `isBag`、`category`、`throwDelay`、`degradationKind` 替代 `Item` 里判断自己是不是某个子类的代码，原因见[循环 import](../../architecture/logic-core.md#循环-import)。子类忘了覆盖时不会报错，所以每个覆盖都要有一条测试，本单元里是 `Bag.isBag` 和 `Food.category`。
- **`upgrade` 等返回 `this`。** 覆盖它们的类返回的都是自己，写成 `this` 以后调用处不用转换类型。
- **`name()` 不会是 `null`。** 原版背包窗口给空着的装备格造了一种占位物品，名字是 `null`，窗口靠这个把格子设成不能点。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#Placeholder) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:381-383) 移植窗口时，由界面自己区分空格子，不造假物品，也不把 `name()` 放宽成可以返回 `null`。
- **`Generator.randomOf` 的结果带类型。** 原版调用处要自己转换，例如变化之井要戒指。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeRing:134-134) 登记时每个大类只收那一类的类，所以这里能直接给出类型。实现时把十个大类逐个写进一个对象，不写成按大类循环赋值，那样过不了类型检查。
- **`QuickSlot` 只收规则部分。** 按钮、瞄准标记和「正在瞄准」的状态留在界面。`refresh` 只通知一声，界面用 `select` 和 `isUsable` 取内容。两个存取的重载收的参数个数不同、做的事也不同，拆成两个名字。
- **不移植的**：`Bag.ItemIterator.remove`，没有代码用到；`thrower` 对外不可见，没有子类用到。

### 依赖核心里别的类的哪些成员

```ts
export abstract class Char {
  pos: number; HP: number; HT: number;
  readonly sprite: CharSprite;
  isAlive(): boolean;
  id(): number;
  damage(dmg: number, source: object): void;   // source 会是 Heap
  buff<T extends Buff>(cl: BuffClass<T>): T | null;
  remove(buff: Buff): void;
}
export class Hero extends Char {
  static readonly STARTING_STR: number;
  heroClass: HeroClass;
  belongings: Belongings;
  busy(): void;
  spend(time: number): void;
  spendAndNext(time: number): void;
  interrupt(): void;
}
export interface Belongings {
  backpack: Bag;
  getItem<T extends Item>(cl: ItemClass<T>): T | null;
  charge(full: boolean): number;
}
export class Dungeon {
  static hero: Hero;
  static heroOrNull: Hero | null;
  static level: Level;
  static depth: number;
  static gold: number;
  static potionOfStrength: number;
  static visible: boolean[];
}
export interface Level {
  drop(item: Item, cell: number): Heap;
  readonly heaps: SparseArray<Heap>;
}
```

另外用到的静态方法和字段：`Actor.findChar`、`Ballistica.cast`、`Buff.affect`、`Buff.prolong`、`Frost.duration`、`Mimic.spawnAt`、`Wraith.spawnAt`、`Wraith.spawnAround`、`ChargrilledMeat.cook`、`FrozenCarpaccio.cook`、`ScrollOfRecharging.charge`、`Statistics` 的吃食物和煮药水计数、`Badges` 的四个检查。对象上的有：`Burning.reignite`、`Hunger.satisfy`、`SnipersMark.object`、`DewVial.isFull`、`DewVial.collectDew`、武器和护甲的 `STR`、种子的 `alchemyClass`。

- 读档时英雄和关卡都是 `null`，物品照样要能 `collect`，所以那里用 `heroOrNull` 判断。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:462-463,loadGame:516-517) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:184-186)
- 随机数用 `Float`、`Int`、`IntRange` 和 `chances`，见[随机数、时钟和存档](../../architecture/logic-core.md#随机数时钟和存档)。

## 画面和界面的调用

「要等」指逻辑要停下来，等外面回答或者动画放完才接着执行；「不等」指只通知一声。

| 在哪里 | 要通知什么 | 要不要等 |
|---|---|---|
| `Item.doThrow` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doThrow) | 请玩家选一个格子，带提示文字 | 等玩家选，可以取消 |
| `Item.cast` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:546-549) | 英雄朝某格做投掷动作；投掷声 | 不等 |
| `Item.cast` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:552-552) | 快捷栏的瞄准目标是谁，可以是没有 | 不等 |
| `Item.cast` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:570-577) | 某个图从一格飞到另一格，带图编号和发光 | 等飞到。取出物品、`onThrow`、花时间都在飞到以后 |
| `Item.doPickUp` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp:110-111) | 物品飞进背包图标；捡起声 | 不等 |
| `Item.doDrop`、`Item.onThrow` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doDrop:122-122) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#onThrow:151-153) | 某格的物品从哪一格落下来。落地声由画面在落地时按水面、金币决定 [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#update:160-180) | 不等 |
| `Item.use` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:312-323) | 装备损坏的特效，按四种装备分；声音 | 不等 |
| `Item.collect`、`detach`、`detachAll`、`updateQuickslot` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#updateQuickslot) | 快捷栏要刷新 | 不等 |
| `Item.evoke` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#evoke:391-391)、`EquipableItem.equipCursed` [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#equipCursed:65-66) | 角色身上的特效；后者有声音 | 不等 |
| `Heap.open` [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:121-128) | 骨头响的特效、诅咒的特效和声音 | 不等 |
| `Heap.open` [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:134-135) | 隐藏的物品渐渐显出来 | 不等 |
| `Heap.open` [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:142-143) | 这一堆的样子变了；落地动画 | 不等 |
| `Heap.pickUp`、`drop`、`burn`、`freeze` [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#pickUp:156-158) | 这一堆最上面的图和发光变了 | 不等 |
| `Heap.destroy` [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#destroy:357-359) | 这一堆没了 | 不等 |
| `Heap.burn` [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:208-208) | 怪物身上冒火 | 不等 |
| `Heap.burnFX`、`evaporateFX` [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burnFX:343-344) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#evaporateFX:348-348) | 某格烧起来，有声音；某格冒蒸汽 | 不等 |
| `Heap.transmute` [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute:283-284,transmute:302-303,transmute:307-307) | 炼金锅冒泡、溅水；煮成时的烟和声音；得到随机药水时多一个特效 | 不等 |
| `Dewdrop.doPickUp` [Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp:55-56,doPickUp:65-65) | 回血的特效、头顶的数字；露珠声 | 不等 |
| `Bag.execute` [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#execute:58-58) | 打开这个背包的窗口 | 不等，这里没有后续代码 |
| `Food.execute` [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:70-70) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:82-85) | 回血的特效；吃的动作、头顶的食物图；吃的声音 | 要等动作放完才轮到别人，由英雄的「动作放完」处理，不由食物处理 |

本单元里没有请玩家选物品的地方。选物品的是卷轴、短剑、磨刀石这些子类，它们用 `curUser`、`curItem` 接着执行。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#doRead:47-47) [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect:73-91) [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#execute)

怎么做，共用的规则见[通知画面](../../architecture/logic-core.md#通知画面)：

- 投掷的花费时间在发飞行事件之前算好，取出物品、`onThrow` 和花时间放进 `waitFor`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:554-568) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:570-577)
- 飞行期间英雄是忙的状态，不接受操作。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:547-547)
- 选格子用 `ask`，后续函数里对 `Item.curItem` 调用 `cast`。只留一个后续函数，不再需要静态的 `thrower`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#thrower)
- 换图和落下写 `changed`、`dropped`，规则见[物品堆](../../architecture/logic-core.md#物品堆)。渐渐显出来发 `heapFadeIn`，整堆消失发 `heapRemoved`。擦除卷轴把货物改成普通的一堆时原版没有换图，也不要加上通知。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:97-102)
- `Level.drop` 把物品丢进深渊时，原版先造一个空堆交给画面，再把物品放进去，放进去时才换图。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:572-591) 网页版的事件要带图，而 `changed` 对不在关卡里的堆不发事件，所以先放进物品，再调用 `GameScene.discardHeap`。

## 网页版放在哪里、怎么拆

放置依据是[架构骨架](../../architecture/boundaries.md#五个部分各管什么)。八个类都属于游戏逻辑，规则部分各对应一个 TypeScript 文件，路径写在上面接口的注释里。

归内容数据、放 `src/content/` 的：

- 大类和它们的次序，在 `ItemCategory.ts`。
- `Generator` 的两张表，在 `item-chances.ts`：十个大类各自的权重，每类的物品编号和权重。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L77-L194) 写法见[类表和编号](../../architecture/logic-core.md#类表和编号)。编号对应的类由 `Generator.register` 收下。
- 图的编号，已经在 `ItemSpriteSheet` 里，见[内容表调研](content-tables.md)。背包默认的图写的是数字，不是常量名，照抄数字。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#L36-L40)

名字和说明留在规则类里，见[名字和说明](../../architecture/logic-core.md#名字和说明)。

`superClass` 和 `order` 改成每件物品自己的 `category` 方法：默认返回 `MISC`，`Weapon`、`Armor`、`Potion`、`Scroll`、`Wand`、`Ring`、种子、`Food`、`Gold` 各自覆盖。九个父类互不包含，所以结果和原版一样。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#order:64-72)

从界面搬进逻辑的三个文件：

- `src/logic/QuickSlot.ts`，对应 `QuickSlot.java` 的两个值、上次的目标、选取、存取和整理。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primaryValue,secondaryValue,lastTarget,select,enableSlot,useTargeting,target,save,restore,compress) 按类记的那种存编号，不存类名；读到不认识的编号时留空，和原版找不到类一样。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#restore:283-302)
- `src/logic/items/trade.ts`，对应交易窗口的买卖规则。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell,sellOne,price,buy)
- `src/logic/items/bag-mode.ts`，对应背包窗口里哪些物品能点。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#Mode) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:384-395)

三块各自怎么做、先后次序和容易写错的地方，见[快捷栏](rules-in-windows-and-scenes.md#快捷栏)、[卖](rules-in-windows-and-scenes.md#卖)、[买](rules-in-windows-and-scenes.md#买)、[选物品的窗口](rules-in-windows-and-scenes.md#选物品的窗口)。

### 不能互相 import

规则见[循环 import](../../architecture/logic-core.md#循环-import)。对这个单元来说：

- `Item.ts` 原版引用了六个子类。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#L34-L39) 判断子类的四处改成方法：是不是背包用 `isBag`，排序用 `category`，投掷时间用 `throwDelay`，损坏特效用 `degradationKind`。`throwDelay` 默认返回固定值，速度系数和狙击标记那一段移到 `MissileWeapon` 覆盖的版本里，文件头写明对应 `Item.cast` 的哪几行。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:556-567) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:314-322) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:164-168) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detachAll:239-243)
- `Item`、`EquipableItem`、`Bag`、`Key`、`Food` 都有子类，要用到的具体类从 `classOf` 取。`Food` 用到的有 `Hunger` 和 `ScrollOfRecharging`。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:63-63,execute:75-75)
- `Generator` 被关卡和怪物引用，读英雄的初始力量也写 `classOf('Hero').STARTING_STR`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomArmor:241-241)
- `QuickSlot` 被 `Item` 引用，要用的 `Belongings` 是英雄身上的对象，不用 import。
- `trade.ts` 被店主引用，店主有子类，所以造金币用 `classOf('Gold')`。
- `Heap` 和 `Dewdrop` 没有子类，直接 import 具体的类；`bag-mode.ts` 也是。引用 `Heap` 的底层文件用 `classOf('Heap')`。

## 容易写错的地方

- 子类不能重新声明父类的字段而不赋值，例如只写 `nameValue: string;`，这样会把父类的值变成 `undefined`。
- `collect` 走小包时要调用 `this.collect(小包)`，不能直接操作小包的列表，否则子类加的代码少执行一次。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:166-166)
- Java 的 `remove(对象)` 找不到时什么也不做。写成 `splice(indexOf(x), 1)` 时，找不到得到 -1，会删掉最后一个，所以要先判断。平时就会找不到的有三处：`Heap.drop` 没有合并时，[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:179-179) 投掷武器和法杖删两个穿脱动作时，列表里只有其中一个。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#actions:49-52) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#actions:145-148)
- `collect` 返回真不代表这个对象在背包里，可能已经合并到另一个对象。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:173-177)
- 小包满了就失败，不能退回外层。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:164-168)
- 判断同类用构造函数相等，不用 `instanceof`。烤肉、冻肉和神秘的肉都是食物的子类，用 `instanceof` 会错误合并。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:172-174) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:171-173)
- `detach` 里先减数量、刷新快捷栏，再造新对象，再调用新对象的 `onDetach`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:218-224)
- `use` 里的比较用减之前和减之后的两个值。先比较减之前的，再减，再比较减之后的；不知道等级时也要减。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:303-305)
- 警告线、价格、一半生命、按深度算的回血，都要 `Math.trunc`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:302-302) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#considerState:448-467) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:126-126) [Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp:47-47)
- 读档的次序照原版写，见[存档](#存档)。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle)
- 读档的列表里可能有 `null`，背包和地上那堆都当场抛错，规则见[没有值](../../architecture/logic-core.md#没有值)。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#restoreFromBundle:118-120) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#restoreFromBundle:373-373)
- `Heap` 的类型从存档读时，用 `getString` 再在列表里找，找不到抛错。用 `getEnum` 时，缺了键会变成 `HEAP`。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#restoreFromBundle:372-372)
- 英雄的容器里同时有主背包的数据，`Item` 的键名不能改成和英雄、角色重复的。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#storeInBundle:64-66)
- `Heap.drop` 合并以后要移到最上面，不是留在原位。露珠合并以后也是移到最下面。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:171-187)
- `Level.drop` 返回的那一堆可能已经销毁，用之前先查 `isEmpty`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#onThrow:151-151)
- `burn`、`freeze` 遍历的是复制的列表，里面会删、会换。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:219-219) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#freeze:265-265) 小包搬物品也是。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#collect:73-73) `detachAll` 找到以后马上返回，不用复制。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detachAll:233-245)
- `transmute` 里取随机数的次序：先决定是不是随机药水，再挑种子；先销毁，再造药水。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute:305-335)
- `randomArmor`、`randomWeapon` 先造两件，再依次随机，每一步都取随机数，次序不能换；一样近时要第二件。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomArmor:245-251) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomWeapon:260-266)
- `randomOf` 先把权重减半再抽。没有先调用 `reset` 就用时要抛错，不能算出 `NaN`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:209-209)
- 权重是 0 的条目要留在表里，和原版逐项对照时才对得上。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L158-L162)
- 遍历背包时先给出小包自己，再给出里面的。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#next)
- 钥匙显示的 `\u007F` 在网页字体里没有图形，界面要换成别的符号。[Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#status)
- 动作名用 `===` 比较。原版有几处用 `==` 比较字符串，都是同一个常量，结果一样。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#execute:76-76) [WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem:89-89)

## 有意和原版不同的地方

- 地上那堆物品读档时，列表里有恢复失败的一项就当场抛错。原版先把 `null` 留在列表里，等到显示或者合并时才抛空指针。改成这样，列表的类型里不用有 `null`。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#restoreFromBundle:373-373)
- 造对象失败时直接抛错。原版的 `detach`、`virtual`、`Generator` 和 `transmute` 吞掉异常、返回 `null`，之后调用方多半会抛空指针。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:221-227) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#virtual) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:220-224) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute:329-333)
- `Generator` 没有登记或者没有调用过 `reset` 就用时抛错，原版返回 `null`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:209-209)
- 大类的权重按声明的次序抽。原版放在 `HashMap` 里，次序不固定。概率不变，但是同样的随机数得到的结果不能和原版对照。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#categoryProbs)

## 原版行为的问题

下面几处照原版移植，要改的话另外提交：

- 得到法杖袋时，外层里的法杖比它的容量还多，多出来的会丢失：已经从外层取出，又放不进去。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#collect:73-78) [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#L26-L31) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#BACKPACK_SIZE) 代码对四种小包都一样，但别的遇不到：种子袋和卷轴筒的容量不小于能收的种类数，同类又会合并，装不满；[SeedPouch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/SeedPouch.java#L26-L31) [ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#L26-L31) 钥匙串只在开局发，那时背包里没有钥匙。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon)
- 小包满了以后，外层还有空位也捡不起来。只有法杖袋和钥匙串会装满，因为法杖和钥匙不能堆叠。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:164-168) [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#grab) [Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#grab)
- 有种子袋时捡起腐莓种子，吼声和日志出现两次。[Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#collect) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:166-166)
- 投掷正装备着、并且只剩一个的武器，飞行途中切出游戏，进程随后被杀掉，这件武器就丢了：它已经脱下，还没有落地，切出时写的存档里没有它。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#cast:55-59) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) 进程没有被杀时回来接着飞，不会丢。网页版里这只对切换标签页、切到别的应用成立：离开过的页面（后退、跳到别的网址、刷新）回来时整页刷新，见[离开和回到页面](dungeon-and-badges.md#离开和回到页面)，这时即使进程没被杀也会丢。背包里的物品落地时才取出，也不会丢。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:571-576)
- 法杖袋被取出后，主人没有清掉。[WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#onDetach)
- 生命满、没有露水瓶可装时，走过露珠会白白用掉它。[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp:45-57)
- `Generator.Category.order` 给背包准备的排序值用不到，背包没有排到最后。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#order:71-71)
