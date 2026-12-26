# 各种卷轴和药水调研

本文覆盖 `items.scrolls` 里除 `Scroll`、`InventoryScroll` 以外的 13 个类，和 `items.potions` 里除 `Potion` 以外的 12 个类。阅读、选物品、饮用、投掷的流程，以及外观随机，写在[法杖、戒指、卷轴、药水调研](wands-rings-scrolls-potions.md)里，这里只写每个类和基类不同的地方。

## 共同的地方

- 每个类都在初始化块里设名字，覆盖 `desc` 返回说明。毁灭卷轴的父类和价格与别的不同，见它自己那一段。其余的多数覆盖 `price`：种类已知时用自己的单价乘数量，未知时用基类的价格。没有覆盖 `price` 的有挑战、附魔、镜像、升级四种卷轴，它们鉴定以后仍是基类的价格。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#price) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#price)
- 这 25 个类都没有自己的存档字段。四个旧类名在启动时登记成别名：升级、附魔（两个）和灵能爆炸。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#L41-L43,L59-L61,L102-L108) 另有一个旧名写着镜像卷轴，指的是镜像这个角色，不是卷轴。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#L72-L74)
- 直接读的卷轴自己决定音效、解除隐形、设为已知的先后，各类不一样，逐个写在下面；`readAnimation` 总是最后一步。要选物品的卷轴由基类统一处理，子类只写 `onItemSelected`。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#itemSelector)
- 解除隐形看的是英雄回合开始时记下的可见敌人，不是当时重新数。[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#dispel) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#visibleEnemies)
- 遍历怪物的五种卷轴（挑战、催眠、灵能爆炸、恐惧、毁灭）都先把 `mobs` 复制成数组再遍历，因为途中会有怪物消失。`mobs` 是 `HashSet`，次序不固定。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobs)
- 其中看视野的三种读 `Level.fieldOfView`，挑战卷轴读 `Dungeon.visible`。[ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#doRead:47-47) [ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead:46-46) [ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#doRead:47-47) [ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead:44-44)
- 给角色挂状态的三个静态方法有区别：`affect` 带时长时把时长加到已有的状态上，`prolong` 只把结束时间推到不早于「现在加时长」。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#affect:79-83,prolong) 目标免疫时，两者仍然返回一个没有挂上的状态对象，不返回 `null`。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#attachTo,append:54-62)
- 两种店主收到任何状态或伤害都会带着货物消失，所以催眠、灵能爆炸、恐惧作用到视野里的店主，商店就没了；挑战卷轴也一样。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#add,damage,flee) [ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#flee)
- 幽灵、法杖匠、铁匠、小恶魔、鼠王这五种 NPC 的 `add` 和 `damage` 都是空方法，状态挂不上，也不受伤。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#add,damage) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#add,damage) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#add,damage) [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#add,damage) [RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#add,damage) 它们在各种卷轴下的表现：
  - 挑战：没有变化。
  - 催眠：查不到睡眠，不计数。
  - 恐惧：照样计数，日志可能说它逃跑。
  - 灵能爆炸：没有变化，但失明时长和伤害两次随机数照取，因为参数在调用之前就算好了。
  - 毁灭：直接调用 `die`，会死。
- 镜像和蜜蜂没有改 `add`，状态挂得上。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#MirrorImage) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#Bee)

## 直接读的卷轴

### ScrollOfChallenge：挑战

类声明和说明见 [ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#ScrollOfChallenge,desc)。`doRead` 的次序：[ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead)

1. 每个怪物调用 `beckon`，目标是英雄的位置，看不见的也算。看得见的再加上狂怒，时长是它到英雄的距离。[ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead:42-47) 雕像、尤格和全部 NPC 的 `beckon` 是空方法，但看得见时照样加狂怒；上面说的五种 NPC 挂不上，店主会消失。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#beckon) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#beckon) [NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#beckon)
2. 每个装成箱子的宝箱怪现出原形，也被叫过来，物品堆销毁；周围没有空位、现不了形时保持原样。[ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead:49-57) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt) 和打开箱子不同：没有「这是宝箱怪」的日志，失败时也不改成普通箱子。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:109-116)
3. 日志，设为已知，粒子，声音，解除隐形，阅读动作。[ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead:59-66)

宝箱怪现形时，站在那一格的角色会被推开，英雄也可能被推开。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt:129-152) 后面的循环每次都重新读 `curUser.pos`，不能提前存成局部变量。推开时取一次随机数，`doRead` 自己不取。

### ScrollOfLullaby：催眠

类声明、说明、价格见 [ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#ScrollOfLullaby,desc,price)。`doRead`：[ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#doRead)

- 先放粒子和声音、解除隐形，再对视野里的每个怪物挂上睡眠，然后按个数写三种日志之一，设为已知。
- 挂完以后重新查一次有没有睡眠，查得到才计数，所以免疫的不算。[ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#doRead:48-52) 只有一个时，日志写最后一个计入的怪物的名字。
- 睡眠没有给时长。让怪物睡着的是 `Mob.add`：它把状态改成睡觉，并把下一次行动推后。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add) 睡眠这个对象自己很快就结束，怪物的状态不会因此改回来。[FlavourBuff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/FlavourBuff.java#act)
- 已经睡着的怪物也计数。镜像也是 NPC，也会睡着。

### ScrollOfMagicMapping：魔法地图

类声明、说明、价格见 [ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#ScrollOfMagicMapping,desc,price)。`doRead`：[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead)

1. 从 0 开始看每一格，`discoverable` 为真的标成地图上已知。[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead:50-56)
2. 其中隐藏的门和陷阱改成显露的地形，并通知地图更新。判断用的是地形表的标志，不是 `Level.secret` 数组。[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead:57-60) [Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#discover)
3. 那一格看得见时，再播放显露的动画，传的是改之前的地形；放粒子，并记下「看见了」。[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead:62-67)
4. 更新视野，日志 `TXT_LAYOUT`；看见过才多放一个声音；再依次是法术图标、阅读声音、解除隐形、设为已知。[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead:71-84,TXT_LAYOUT)

藏着的物品堆不会显露。静态方法 `discover` 只放粒子，搜索和天狗放陷阱时也用它。[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#discover) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1355-1355) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:146-146)

### ScrollOfMirrorImage：镜像

类声明和说明见 [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#ScrollOfMirrorImage,desc)。`doRead`：[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead)

1. 按 `NEIGHBOURS8` 的次序收集周围没有角色、能通行或属于「避开」的格子。[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead:45-50)
2. 最多造 `NIMAGES` 个镜像，格子用完就停。每个依次：取一个随机下标，造镜像，`duplicate` 抄下英雄的护甲等级、命中，并掷一次伤害，加入场景，出现在那一格，从列表去掉这个下标。[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead:52-63,NIMAGES) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#duplicate)
3. 至少造出一个才设为已知。一个也没有时，卷轴照样用掉，种类仍然未知，也没有日志。[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead:65-67)
4. 声音，解除隐形，阅读动作。

- 镜像加入场景时位置还是 0，随后由 `appear` 移过去。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:473-478) [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear)
- 「避开」的格子包括显露的陷阱和深坑。`appear` 会调用 `move`，再触发踩踏，所以镜像会触发陷阱，出现在深坑上就直接掉下去。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#move) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress) [Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#L87-L87,L120-L134)
- `respawnPoints.remove( index )` 的参数是 `int`，按下标删除，不是按值删除。[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead:61-61)

### ScrollOfPsionicBlast：灵能爆炸

类声明、说明、价格见 [ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#ScrollOfPsionicBlast,desc,price)。`doRead`：[ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead)

1. 闪光，声音，解除隐形。
2. 视野里的每个怪物：先掷失明的时长并挂上，再掷伤害并造成伤害。[ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead:45-50) 伤害上限是生命上限的三分之二，先乘后除，整数除法。
3. 英雄自己掷一次时长、失明，更新视野，设为已知，阅读动作。[ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead:52-57)

- 随机数的次序是每个怪物「时长、伤害」，再加上 `damage` 内部取的；最后是英雄的时长。时长用 `Random.Int(min, max)`，不含上界；伤害用 `IntRange`，含上界。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:41-43,IntRange)
- 伤害来源传的是卷轴自己。免疫和抗性按来源的类查，所以好几种怪物的集合里放着这个类。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:259-264) 免疫的有宝箱怪、元素、尤格；抗性的有粘咕、天狗、DM-300、矮人国王、魔像、雕像和尤格的两只拳头。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#IMMUNITIES) [Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#L98-L104) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#L167-L178,L258-L258,L375-L375) [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#L226-L226) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#L188-L188) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#L155-L155) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L217-L217) [Golem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Golem.java#L86-L86) [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#L157-L157) 免疫只免伤害，不免失明。
- 失明结束时会更新英雄的视野，怪物身上的也一样。所以怪物被炸死、身上的状态被卸下时，循环中途就会更新一次。[Blindness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Blindness.java#detach) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onRemove)
- 镜像在视野里也会受伤。它的生命上限是 1，伤害上限算出来是 0，取的是 `IntRange(1, 0)`，结果总是 1，所以必死，随机数照取一次。`IntRange` 不能加上「下界不大于上界」的检查。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#L28-L34)
- 循环途中骷髅被炸死时，会炸伤周围的角色，包括英雄。英雄因此死亡时，死因记的是骷髅；`doRead` 不检查英雄是不是还活着，后面照样执行。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die) 被骷髅炸死的怪物如果排在后面，照样取两次随机数，`damage` 发现生命不大于 0 就返回。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:253-255)

### ScrollOfRecharging：充能

类声明、说明、价格见 [ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#ScrollOfRecharging,desc,price)。`doRead` 先把全部法杖充满，得到充了几根，再放粒子、声音、解除隐形；大于 0 时日志按单复数写，并显示法术图标，等于 0 时写没有效果；设为已知。[ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#doRead) 已经满的法杖不计数，手里的和小包里的都算。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#charge)

静态方法 `charge` 只放粒子，不充能。法师吃东西、战斗法师用法杖打中时也用它。[ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#charge) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:73-76) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:829-829)

### ScrollOfRemoveCurse：解除诅咒

类声明、说明、价格见 [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#ScrollOfRemoveCurse,desc,price)。`doRead`：[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead)

1. 光芒，声音，解除隐形。
2. 先对背包最外层的物品调用 `uncurse`，再对武器、护甲、两枚戒指调用一次。第二次写在 `||` 的左边，所以不管第一次的结果都会执行。[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead:48-53)
3. 去掉虚弱，按有没有解除过写 `TXT_PROCCED` 或 `TXT_NOT_PROCCED`，设为已知。只去掉虚弱、没有诅咒时，写的是没有效果。[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead:55-63,TXT_PROCCED,TXT_NOT_PROCCED)

静态方法 `uncurse` 收英雄和若干物品，物品可以是 `null`；把诅咒改成假，至少解除一件时放一次粒子，返回有没有解除过。它不改 `cursedKnown`。[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#uncurse) 升级、附魔卷轴对选中的一件调用它，生命之井通过 `uncurseEquipped` 对穿戴的四件调用它。[ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#onItemSelected:41-41) [ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#onItemSelected:42-42) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#uncurseEquipped) [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#L47-L47)

### ScrollOfTeleportation：传送

类声明、说明、价格见 [ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#ScrollOfTeleportation,desc,price)。`doRead` 依次是声音、解除隐形、`teleportHero`、设为已知、阅读动作；传送失败也设为已知。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#doRead)

静态方法 `teleportHero`：[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero)

- 反复向关卡要一个随机格子，得到 -1 就再要，最多要 11 次：计数从 10 开始，先取格子再判断。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero:54-61)
- 普通楼层每次要格子，自己最多试 10 轮，每轮最多抽 10 次房间、找一个 `STANDARD` 房间，再在里面取一格；都不行才返回 -1。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell,randomRoom)
- 有八种层总是传送不成：
  - 监狱、矿洞、城市、大厅四个首领层，和最后的商店、死路层、最后一层，都覆盖成直接返回 -1，一个随机数也不取。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#randomRespawnCell) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#randomRespawnCell) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#randomRespawnCell) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#randomRespawnCell) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#randomRespawnCell) [DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#randomRespawnCell) [LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#randomRespawnCell)
  - 下水道首领层没有覆盖，用的是普通楼层的算法。它的房间只有入口、首领出口、通道和鼠王房，没有 `STANDARD`，所以也总是 -1，但每次要格子都抽满 100 次房间。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build)
- 一直是 -1：只写日志 `TXT_NO_TELEPORT`。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#TXT_NO_TELEPORT)
- 得到格子：出现在那里，踩那一格，更新视野，写日志 `TXT_TELEPORTED`。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero:69-73,TXT_TELEPORTED)
- 出现时英雄的 `move` 已经踩过一次，这里又踩一次。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move) 第一次踩把陷阱变成失效的，第二次通常没有事。英雄飘浮时，`move` 不踩，这一次却照样踩，会触发隐藏的陷阱。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press)
- 第一次踩可能踩到消逝草，又传送一次。这时第二次踩的仍是外层的 `pos`，不是英雄现在的位置。[Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#activate)

传送法杖打到自己、英雄踩到消逝草时调用 `teleportHero`；传送法杖移动别的角色时只用 `TXT_NO_TELEPORT`，移动的代码另写了一份。[WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#onZap) 事件的先后见[使用传送卷轴](logic-to-view-calls.md#使用传送卷轴)。

### ScrollOfTerror：恐惧

类声明、说明、价格见 [ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#ScrollOfTerror,desc,price)。`doRead`：光芒，声音，解除隐形；视野里的每个怪物加上恐惧，并把状态的 `object` 设成英雄的编号；再按个数写日志，设为已知。[ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#doRead)

- 和催眠不同，这里不检查有没有挂上。免疫的、`add` 是空方法的 NPC、随即消失的店主都计数，日志照样说它逃跑。[ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#doRead:46-53)
- `object` 写在返回的对象上。免疫时这个对象没有挂到任何角色身上，写了也没有作用，但不能是 `null`。[Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#object)

### ScrollOfWipeOut：毁灭

它直接继承 `Item`，不是 `Scroll`，图固定，可堆叠，默认动作是阅读。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#ScrollOfWipeOut,L49-L55) 动作 `AC_READ`、时间 `TIME_TO_READ`、失明时的提示 `TXT_BLINDED` 和阅读流程都自己写了一份。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#AC_READ,TIME_TO_READ,TXT_BLINDED,actions,execute) 总是已鉴定，不能升级，价格是单价乘数量，和认不认识无关。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#isIdentified,isUpgradable,desc,price)

`doRead` 是私有的：[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)

1. 闪光，解除隐形。
2. 不是首领的怪物全部直接调用 `die`，不经过 `damage`，所以免疫、抗性不起作用；看不见的、NPC、店主都死。每个死之前放一次声音，音高取一次随机数。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:88-93) [Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#isBoss)
3. 再取一次物品堆的列表，这时已经包括刚掉下来的。待售的变成普通的，看得见时放粒子；宝箱怪变成普通的一堆，更新图，放声音，音高又取一次随机数；其他类型不变。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:95-110)
4. 花时间，设为忙，播放阅读动作。骷髅死时可能炸死英雄，死因记的是骷髅；这里不检查，照样执行。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:112-114)

因为不是 `Scroll`：不会被火烧掉，不进卷轴筒，禁卷轴的挑战不拦它，嬗变之井不收，不计入全部卷轴已鉴定的徽章。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:220-222) [ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#grab) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:553-559) [WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#affectItem) 只有献祭完成时才造它。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:119-119)

## 要选一件物品的卷轴

`onItemSelected` 执行以后，阅读动作、声音、解除隐形由基类做。被选中的物品用参数传进来，使用者是 `curUser`；升级和附魔解除诅咒时传的是 `Dungeon.hero`。

- **ScrollOfEnchantment（附魔）**：能选近战武器、回旋镖、护甲。[ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#ScrollOfEnchantment,L33-L37) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#L391-L391) 次序：解除诅咒，武器调用 `enchant`、其余当作护甲调用 `inscribe`，修好耐久，粒子，附魔动画，日志 `TXT_GLOWS`。[ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#onItemSelected,TXT_GLOWS,desc) 日志里的名字是附魔以后的。两个方法都反复随机，直到和原来的不同类，取随机数的次数不定。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchant:205-214) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#inscribe:311-320) 不改等级，不查徽章。
- **ScrollOfIdentify（鉴定）**：能选没有完全鉴定的物品。[ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#ScrollOfIdentify,L28-L32) 次序：动画，鉴定，日志，物品等级的徽章。[ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#onItemSelected,desc,price) 日志用鉴定以后的 `toString`。
- **ScrollOfUpgrade（升级）**：能选 `isUpgradable` 为真的物品。[ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#ScrollOfUpgrade,L32-L36) 次序：解除诅咒，损坏的只修好、不升级，没损坏的升级，粒子，日志 `TXT_LOOKS_BETTER`，物品等级的徽章。[ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#onItemSelected,TXT_LOOKS_BETTER,desc) `upgrade` 会走到各子类覆盖的版本，有附魔或刻印的可能取一次随机数、失去附魔。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#upgrade) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#upgrade) 静态方法 `upgrade( hero )` 只放粒子，铁匠、短剑、魔法飞弹法杖也用。[ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#upgrade) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#L205-L205) [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#L109-L109) [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#L132-L132)

## 喝下去起作用的药水

这些类覆盖 `apply`。扔到英雄自己那一格也执行 `apply`；扔进井或深坑不打碎；落在别的格子上走基类的 `shatter`，没有效果。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#onThrow)`apply` 的第一步都是设为已知。

- **PotionOfExperience（经验）**：给英雄正好升一级所缺的经验，升级以后经验是 0。[PotionOfExperience.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfExperience.java#PotionOfExperience,apply,desc,price) 走的是 `earnExp`，术士的回血和充饥也会触发。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp)
- **PotionOfHealing（治疗）**：调用静态方法 `heal`，写日志。传的是 `Dungeon.hero`，不是参数。[PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#PotionOfHealing,apply,desc,price) `heal` 把生命补满，依次去掉中毒、残废、虚弱、流血，放粒子；生命之井也用它。[PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#heal) [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#L46-L46) 禁治疗的挑战模式里，落到地上的这种药水换成金币。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:547-549)
- **PotionOfInvisibility（隐形）**：用 `affect` 加上隐形，再写日志、放声音。重复喝时时长累加。[PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#PotionOfInvisibility,apply,desc,price) 英雄身上已有花园的 `Shadows` 时，按类查会查到它，因为它是隐形的子类；`affect` 把药水的时长加到 `Shadows` 的下一次行动上，没有挂上新的隐形。`Shadows` 要行动时才判断该不该结束，所以隐形延长了这么久，有 `Shadows` 时看不见远处的限制也延长了这么久。[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#Shadows,act) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:793-798) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buff) 静态方法 `melt` 让角色渐渐变成透明度 `ALPHA`，没有父节点时直接设；它只被精灵调用，属于画面。[PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#melt,ALPHA) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#add:265-267)
- **PotionOfLevitation（飘浮）**：用 `affect` 加上飘浮，写日志。[PotionOfLevitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLevitation.java#PotionOfLevitation,apply,desc,price) 去掉缠绕是状态第一次挂上时做的，已经飘浮时再喝不会去掉。[Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#attachTo)
- **PotionOfMindVision（心灵视觉）**：用 `affect` 加上状态，更新视野，按这一层有没有怪物写两种日志；NPC 也算怪物。[PotionOfMindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMindVision.java#PotionOfMindVision,apply,desc,price)
- **PotionOfStrength（力量）**：力量加一，飘字，日志，力量的徽章。[PotionOfStrength.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfStrength.java#PotionOfStrength,apply,desc,price)
- **PotionOfMight（神力）**：继承 `PotionOfStrength`，但 `apply` 整个重写，不调用父类：力量加一，生命和生命上限都加，飘字和价格不同。[PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#PotionOfMight,apply,desc,price) 继承关系影响所有 `instanceof PotionOfStrength` 的判断，见[原版行为的问题](#原版行为的问题)。

## 打碎起作用的药水

- **PotionOfLiquidFlame（液火）**、**PotionOfToxicGas（毒气）**、**PotionOfParalyticGas（麻痹）**：只覆盖 `shatter`，三个写法相同。那一格看得见时设为已知、溅射、放声音；不管看不看得见，都放下火或气体，加进场景。看不见时种类仍然未知。[PotionOfLiquidFlame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLiquidFlame.java#PotionOfLiquidFlame,shatter,desc,price) [PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#PotionOfToxicGas,shatter,desc,price) [PotionOfParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfParalyticGas.java#PotionOfParalyticGas,shatter,desc,price) 喝下去走基类的 `apply`，在脚下打碎。放气体的规则见[放进去和拿掉](blobs-and-plants.md#放进去和拿掉)。
- **PotionOfFrost（冰冻）**：从落点算 `DISTANCE` 步以内、不被挡视线的格子，按格子编号从小到大对每格调用 `Freezing.affect`；火只查一次，可能是空。[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#PotionOfFrost,DISTANCE,shatter,desc,price) 有一格看得见才溅射、放声音、设为已知，这些在冻结之后。每格的调用写在 `||` 左边，不能因为已经看见就跳过。[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter:47-47) [Freezing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Freezing.java#affect) 喝下去会冻住自己。取随机数的次数：
  - 范围里每个角色取一次，算时长用；食人鱼免疫冰冻，照取一次。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#L131-L143)
  - 英雄第一次被冻、并且背包不空时，再取一次，抽背包里的一件，看是不是神秘肉；已经冻着时不抽。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#randomUnequipped)
  - 火元素被冻时先受伤，再挂上冰冻，伤害取两次随机数。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#NormalIntRange)
  - 伪装成箱子的宝箱怪现形以后再取一次；要推开站在上面的角色时，还要抽一个格子。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#freeze) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt)
- **PotionOfPurity（净化）**：`apply` 和 `shatter` 都覆盖，游戏里的名字是 Potion of Purification。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#PotionOfPurity,L43-L45,desc,price)
  - 喝：先写日志 `TXT_NO_SMELL`，再用 `prolong` 加上气体免疫，最后设为已知。重复喝不累加。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#apply,TXT_NO_SMELL)
  - 打碎：范围算法和冰冻一样。先清毒气，再清麻痹气，每格直接把浓度写成 0、从总和里减掉，看得见时放粒子。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter:50-83,DISTANCE)
  - 清掉过：落点看得见才溅射、放声音，但一定设为已知；英雄在范围里就写日志 `TXT_FRESHNESS`。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter:85-98,TXT_FRESHNESS)
  - 什么也没清掉：先走基类的 `shatter`，英雄在范围里再写一条日志、设为已知；不在就仍然未知。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter:100-109)

遍历范围的途中，`PathFinder.distance` 可能被重新计算，见[按范围起作用](path-finding.md#按范围起作用)。

## 在别处按类判断或造对象

上面没有写到的：

- **生成的权重**：12 种卷轴、12 种药水都在表里，次序和外观表不同。升级、力量、神力的权重是 0，不会随机出现。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L83-L111)
- **每层必有的物品**：关卡按进度放力量药水、升级卷轴、附魔卷轴。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:163-174) 房间画师为解开自己的机关放隐形、液火、飘浮药水。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#L72-L72) [StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#L47-L47) [TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#L77-L77)
- **商店**固定卖治疗药水和鉴定、解除诅咒、魔法地图三种卷轴。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:133-141)
- **掉落**：蝙蝠、蝎子、虫群掉治疗药水，元素掉液火，魅魔掉催眠。蝙蝠、蝎子、元素、魅魔在造怪物时就造好物品，所以造怪物之前外观表必须已经初始化。[Bat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bat.java#L44-L44) [Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#L49-L49,L94-L94) [Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#L135-L135) [Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#L48-L48) [Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#L56-L56)
- **种子**的 `alchemyClass` 指向八种药水：冰冻、隐形、液火、心灵视觉、毒气、治疗、力量、麻痹。煮药时按类造对象。[Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#L67-L67) [Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#L59-L59) [Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#L63-L63) [Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#L89-L89) [Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#L65-L65) [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#L66-L66) [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#L56-L56) [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#L69-L69) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute:318-334)
- **开局就认识**：战士认识力量药水，法师认识鉴定卷轴，盗贼认识魔法地图。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#L141-L141,L152-L152,L164-L164)
- **捡起时醒目地报告**：已知的升级、附魔卷轴和力量、神力药水。英雄捡起和牵引法杖各写了一份。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actPickUp:580-587) [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#transport)
- **禁卷轴的挑战**放过升级卷轴。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:553-559) 普通楼层放物品时，升级卷轴不放在火焰陷阱上，落到了就重新取格子。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#L612-L620)
- **图书馆和实验室的奖品**：从必有的物品里抽一件，是卷轴、是药水才用，否则放回去，另外随机造一件。[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#prize) [LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#prize)
- **着火**：燃烧的英雄每回合抽背包里的一件，是卷轴就烧掉一张；燃烧的小偷偷的是卷轴，也会烧掉。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:77-104)
- **图鉴窗口**列出已知和未知的卷轴、药水。[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#L125-L134)
- **嬗变之井**按类互换，见[原版行为的问题](#原版行为的问题)。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeScroll,changePotion)
- **掉进坑里的药水**到下一层时，由场景对一个随机格子直接调用 `shatter`，不经过 `onThrow`。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:274-287) 随机格子可能是 -1，原版在各种 `shatter` 里读写数组时越界崩溃。网页版也要当场抛错，不能悄悄往下算。
- **有害和有益的确认窗口**在 `Potion` 里按类判断。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#execute:126-129,doThrow:156-163)

## 容易写错的地方

- 冰冻、解除诅咒里 `||` 两边的次序，写反了会因为短路而少执行。净化没有用 `||`，清掉一格就直接把标记设成真。[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter:47-47) [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead:49-53)
- 催眠用「挂完再查」计数，恐惧不查，两者不能写成同一个函数。
- 传送最多取 11 次格子，不是 10 次；每次都会消耗随机数。
- 灵能爆炸的失明时长不含上界，伤害含上界；伤害上限先乘 2 再除 3，向下取整。
- 镜像取随机数的次序是先下标、后伤害；没有空格子时一次也不取。
- 毁灭卷轴的物品堆列表要在怪物死后再取。
- 升级卷轴对损坏的物品只修理，但两种情况都写同一条日志。
- 治疗用 `Dungeon.hero`，其余药水用参数 `hero`。
- 隐形、飘浮、心灵视觉用 `affect` 累加，净化用 `prolong` 不累加。
- `PotionOfMight` 必须仍是 `PotionOfStrength` 的子类。

## 原版行为的问题

先照原版移植，要改的话单独提交。

- 神力药水放进嬗变之井，先被 `instanceof PotionOfStrength` 匹配，得到的还是神力药水，后面换成力量药水的分支永远走不到。井水照样用掉。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changePotion:200-207)
- 恐惧卷轴把免疫的怪物也算进去，日志说它逃跑，其实没有。[ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#doRead:46-53)
- 解除诅咒的说明写着对携带的物品起作用，但不查小包里面，法杖袋里被诅咒的法杖不受影响。[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead:48-48)
- 传送会踩两次；飘浮时也触发隐藏的陷阱。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero:69-70)
- 灵能爆炸、毁灭卷轴不检查英雄是不是已经被骷髅炸死。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die)
- 毁灭卷轴的怪物数组是事先复制的。骷髅死时炸死旁边的怪物，那个怪物还在数组里，会再死一次：击杀数和经验算两遍，掉落再判定一次。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy,die)
- 净化药水不清眩晕气，说明却写着清除全部有害气体。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter:54-57,desc)
- 有 `Shadows` 时喝隐形药水，隐形和视野受限一起被延长。[PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#apply:40-40)
- 催眠、恐惧、挑战、灵能爆炸会让视野里的店主消失，货物一起没了；灵能爆炸先挂状态再造成伤害，店主会执行两次消失。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#flee) [ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead:47-48)

## 网页版怎么写

共同的规则见[游戏逻辑的代码怎么写](../../architecture/logic-core.md)。

**放在哪里**：卷轴放 `src/logic/items/scrolls/`，药水放 `src/logic/items/potions/`，和 Java 文件一对一。

**怎么 import**：25 个类里只有 `PotionOfStrength` 有子类，是底层文件，它只用到 `Potion`、`Badges`、`GLog`。其余的照常 import 具体的类，例如 `Mimic`、`MirrorImage`、`WandOfBlink`、`Sleep`、`Terror`。下面这些底层文件反过来用到它们，要用 `classOf`：

| 谁用 | 用到的类 |
|---|---|
| `Level` | `PotionOfHealing`、`PotionOfStrength`、`ScrollOfUpgrade`、`ScrollOfEnchantment` |
| `RegularLevel` | `ScrollOfUpgrade` |
| `Food` | `ScrollOfRecharging` |

不是底层文件、直接 import 的：

- `Belongings` 用解除诅咒。`Hero` 用升级、附魔、充能、魔法地图和力量、神力。`initHero` 用力量、鉴定、魔法地图。
- 牵引法杖和嬗变之井用升级、附魔、力量、神力。传送法杖和消逝草用传送，生命之井用治疗。
- 魔法飞弹法杖、短剑、铁匠用升级的粒子，天狗用魔法地图的粒子。
- 献祭之火用毁灭。各种怪物的免疫、抗性集合用灵能爆炸，掉落用治疗、液火和催眠。
- 商店、水池、仓库、陷阱房的画师，和各种植物的种子。

`Generator`、`Scroll`、`Potion` 的类表在启动时登记。`Potion` 里的 `instanceof` 换成 `isHarmful` 和 `isBeneficial`，由子类覆盖。

**画面**：全部发事件，不等。要等的只有基类的阅读、饮用动作和选物品，以及毁灭卷轴自己的阅读动作。

- `melt` 只被精灵调用，逻辑里不写。隐形状态发 `state` 事件，变透明由画面做。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#add:265-267)
- `discover`、`charge`、`upgrade( hero )` 只有粒子，别的规则代码会调用，照原版写成静态方法。
- 毁灭卷轴的音高是只影响表现的随机数，事件里写范围，不从逻辑的随机数里取。
- 能选哪些物品写在 `src/logic/items/bag-mode.ts`。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#L385-L394)

## 可以并行移植的小组

基类、状态和气体移植好以后，下面各组互不依赖：

| 组 | 类 | 还要先有 | 文件数 |
| --- | --- | --- | --- |
| 1 | 解除诅咒、升级、附魔、鉴定。升级和附魔调用解除诅咒，要放在同一组 | `Weapon`、`Armor` | 4 |
| 2 | 挑战、催眠、恐惧、灵能爆炸、毁灭：遍历怪物 | `Mob`；挑战要 `Mimic`、`Heap`，毁灭要 `isBoss`、`Heap` | 5 |
| 3 | 魔法地图、镜像、充能、传送 | 镜像要 `MirrorImage`；镜像和传送要 `WandOfBlink.appear` | 4 |
| 4 | 经验、治疗、隐形、飘浮、心灵视觉、力量、神力。神力继承力量 | `Hero` | 7 |
| 5 | 液火、毒气、麻痹、冰冻、净化 | `Fire`、`ToxicGas`、`ParalyticGas`、`Freezing` | 5 |
