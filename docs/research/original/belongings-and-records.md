# 随身物品和局外记录调研

本文覆盖 `actors.hero` 的 `Belongings`、`HeroAction`，根包的 `Bones`、`Rankings`、`GamesInProgress`、`Journal`。`Belongings` 是英雄的装备和背包；`HeroAction` 是英雄正在做的动作；`Bones` 是上一个死掉的英雄留下的一件物品；`Rankings` 是排行榜；`GamesInProgress` 是每个职业进行中的游戏的摘要；`Journal` 是本局的日志。

存取文件的办法以 [Dungeon 和 Badges 调研](dungeon-and-badges.md#存取文件)为准，这里只写每个文件的名字、键和读写次序。容器遇到 `null`、读不到键、恢复失败时怎样，见[存档容器调研](bundle.md)。

## Belongings：装备和背包

### 记着什么

- 四个装备格：武器、护甲、两个戒指，空的是 `null`，都是公开字段，外面直接读写。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#Belongings) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#weapon,armor,ring1,ring2) 谁会绕过穿脱的代码直接写，见[武器与护甲](weapons-and-armor.md#谁在用这些类)。
- `backpack` 是一个 `Bag` 的匿名子类，改了名字和容量，主人一开始就是英雄。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#Belongings:49-57) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#backpack,BACKPACK_SIZE) 容量常量还被背包窗口用来算行数。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#WndBag:104-104) 它不经过容器的「写对象」，所以不需要登记编号。
- `owner` 是英雄，私有，激活装备和解咒时用。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#owner)

### 存档

`Belongings` 不是能单独存档的对象。英雄把自己的容器交给它，它往同一个容器里写。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#storeInBundle,restoreFromBundle)

写的次序：[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#storeInBundle)

1. 主背包：先写作为物品的那几个键，再写物品列表 `inventory`。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#storeInBundle,ITEMS) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#storeInBundle)
2. `weapon`、`armor`、`ring1`、`ring2`，空的不写。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#WEAPON,ARMOR,RING1,RING2)

读的次序：[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle)

1. 清空背包，再恢复背包，每件物品走一遍「收进背包」。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle:76-77)
2. 武器，不是 `null` 时激活。只有法杖的激活有作用：接上充能。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle:79-82) [KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#activate) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#activate)
3. 护甲，不用激活。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle:84-84)
4. 两个戒指，各自激活，挂上戒指的效果。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle:86-94) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#activate)

- 键不存在、恢复失败都得到 `null`，装备格就是空的，不报错，那件装备就没了。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle:79-79)
- 英雄先恢复自己的状态，再恢复随身物品。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#restoreFromBundle) 戒指的效果和法杖的充能写得进存档、读不出来，靠这里的激活重新挂上。
- 四个装备格直接赋值，不经过 `collect`，不触发徽章。

### 遍历

`Belongings` 能遍历，次序是武器、护甲、戒指一、戒指二，跳过空的，再是背包，小包里的也会给出来。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#iterator) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#ItemIterator,index,equipped,backpackIndex,backpackIterator,hasNext,next)

- 四个装备在开始遍历时抄进一个数组，遍历途中换装备不影响。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#equipped:249-249) 背包没有复制，途中不能增删。
- `remove` 没有代码用到。它按已经加过一的位置删，删的是下一个装备，不是刚给出的那个。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#remove)

### 查找

- `getItem(类)` 遍历全部，返回第一件符合的，子类也算，找不到返回 `null`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItem) 装备排在前面，所以同类的物品既装备着、背包里也有时，得到的是装备着的那件。调用方：
  - 任务角色查任务物品；[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact:372-372,interact:406-406) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#checkItem:306-306,checkItem:332-332,checkItem:372-372) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:112-112,interact:130-131) [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#interact:122-122)
  - 查重生十字章、护符、露水瓶；[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail:585-585) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:737-737,die:1154-1154) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#autoDrink:154-154) [Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp:43-43)
  - 背包窗口查四种小包；[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#WndBag:121-126,seedPouch:154-154)
  - 快捷栏和排行榜窗口按记下的类查，这时类是变量，不是写死的。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#select:145-145,save:262-262,save:267-267) [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#getQuickslot:290-290)
- `getKey(类, 层数)` 只查背包，要求类完全相同、层数相同。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getKey) 只有开箱和开锁用。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest:625-625,actUnlock:673-673,actUnlock:677-677)
- `randomUnequipped` 在背包最外层随机挑一件，可能挑到整个小包；背包是空的时候返回 `null`，不取随机数。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#randomUnequipped) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#element:117-123) 小偷、燃烧、冰冻用。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#steal:121-121) [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:79-79) [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:42-42)
- `countIronKeys` 数背包里当前层的铁钥匙，写进 `IronKey` 的静态字段。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#countIronKeys) 谁调用它，见[三种钥匙](misc-items-list.md#三种钥匙)。

### 成批改动

- `identify` 鉴定全部物品，包括小包和小包里的。通关、死亡时用。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#identify) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#win:592-592) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1192-1192)
- `observe` 只鉴定四件装备，每鉴定一件检查一次物品等级的徽章；背包里的只标成知道有没有诅咒。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#observe) 只有觉察之井用。[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero:52-52)
- `uncurseEquipped` 去掉四件装备的诅咒，传进去的可以有 `null`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#uncurseEquipped) [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#uncurse) 只有治疗之井用；[WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectHero:47-47) 解咒卷轴自己另外处理背包和装备。[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead:48-53)
- `charge(full)` 给每根没有充满的法杖加一次或者充满，刷新快捷栏，返回改了几根；`discharge` 给每根还有的减一次，返回减了几根。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#charge,discharge) 装备着的法杖和法杖袋里的都算。
  - 充满：充能卷轴，它看返回值。[ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#doRead:37-37)
  - 加一次：法师吃东西，闪电陷阱没有电死英雄时。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:74-74) [LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:51-51)
  - 减一次：虚弱状态挂上时，不看返回值。[Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#attachTo:44-44)

### 复活

`resurrect(层数)`：[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect)

1. 遍历背包最外层的一份副本。钥匙：层数等于参数的丢掉，别的留着。`unique` 的留着。其余没有装备着的丢掉。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:169-179) 小包不是 `unique`，连里面的一起丢。原版的 `unique` 物品都进不了任何一种小包，所以不会有 `unique` 物品跟着小包丢掉。钥匙串也是小包，开局就发给英雄，钥匙会自动进去，所以复活时各层的钥匙全部丢掉，和层数参数无关。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon) [Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#grab)
2. 四件装备去掉诅咒，不改「是否知道诅咒」。武器和两个戒指再激活一次。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:181-197)

调用方只有 `Hero.resurrect`，头目层传当前层数，其他层传 -1。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resurrect:1398-1398) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect) 英雄死的时候全部状态已经卸下，所以戒指的效果不会重复；手里的法杖因为 `charger` 字段没有清空，激活不起作用，见[法杖、戒指、卷轴、药水调研](wands-rings-scrolls-potions.md#原版行为有问题的地方)。

## HeroAction：英雄正在做的动作

`HeroAction` 只有数据，没有方法。基类有一个目标格 `dst`，十个静态内部类各代表一种动作。[HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#HeroAction,dst)

| 动作 | 带什么 |
|---|---|
| `Move` 走 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Move) | 要走到的格子 |
| `PickUp` 拾取 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#PickUp) | 物品所在的格子 |
| `OpenChest` 打开 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#OpenChest) | 箱子所在的格子 |
| `Buy` 购买 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Buy) | 货物所在的格子 |
| `Unlock` 开锁 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Unlock) | 锁着的门或出口 |
| `Descend` 下楼 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Descend) | 下楼的楼梯 |
| `Ascend` 上楼 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Ascend) | 上楼的楼梯 |
| `Cook` 煮 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Cook) | 炼金锅 |
| `Interact` 交谈 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Interact,npc) | 任务角色，不设 `dst` |
| `Attack` 攻击 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#Attack,target) | 攻击的对象，不设 `dst` |

- 只有 `Hero.handle` 造它们，点一次格子造一个。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:972-1011) `act` 用 `instanceof` 分给对应的方法，动画放完时再认一次开锁和开箱。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:406-453,onOperateComplete:1264-1284) 十个类互不继承，判断的先后不影响结果。
- 交谈和攻击的 `dst` 是默认值 0。`interrupt` 判断「目标格是不是脚下」时读的是 `dst`，英雄不会站在 0 号格，所以这两种被打断时总会存进 `lastAction`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#interrupt)
- 交谈和攻击拿着角色对象，不是格子，目标走开了会跟过去。
- 不进存档。

每种动作怎么做，见[英雄与职业调研](hero.md#各种动作)。

## Bones：上一个英雄留下的物品

只有静态成员。文件只有一个，叫 `bones.dat`，四个职业、所有局共用。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#Bones,BONES_FILE) 键是 `level` 和 `item`，先写层数，再写物品。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#LEVEL,ITEM)

两个静态字段记着现在的情况：[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#depth,item)

| `depth` | 意思 |
|---|---|
| -1 | 这次打开游戏以后还没有读到过文件，也没有留下过 |
| 0 | 已经被捡走，这次打开游戏期间不会再有，直到又有英雄死去 |
| 其他 | 有一件物品，在这一层等着 |

### 留下

`leave` 由英雄死亡的流程调用，在鉴定全部物品之前。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1188-1192)

1. 取一次随机数，四种机会相同：武器、护甲、戒指一、戒指二。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave:43-57)
2. 那一格是空的就改成金币：有金币时数量在 1 到全部金币之间随机，没有时是 1 个。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave:58-64) 没有金币时不取第二次随机数。
3. 记下当前层数，写文件，写失败时什么也不做。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave:66-78)

静态字段里留的就是英雄身上的那个对象，不是副本。文件写完以后它还会继续变：紧接着被鉴定。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1192-1192)

通关不留下遗骨；有重生十字章并选择复活时，也还没有走到这一步。

### 取出

`get` 由关卡放物品时调用，拿到以后放成一堆遗骨。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get) 会调用的有普通关卡和六种特殊关卡；最后一层没有。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems:622-625) [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#createItems:191-198) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#createItems:292-299) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#createItems:198-198) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#createItems:155-155) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#createItems:167-174) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#createItems:147-147)

1. `depth` 是 -1 时读文件，记下层数和物品，再从头判断一次。读写异常，也就是文件不存在时，返回 `null`；这时 `depth` 还是 -1，下一层会再读一次文件。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:82-96)
2. 层数和当前层不同，返回 `null`。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:120-122)
3. 相同：删文件，把 `depth` 设成 0，再处理物品。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:99-101)
   - 不能堆叠的：加上诅咒，标成已知诅咒。能升级的再按层数算一个等级上限，比它高的降下来，标成不知道等级。上限是整数除法。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:103-113)
   - 能堆叠的，例如金币和飞镖，原样给出。
   - 戒指重新取一次宝石的图和名字，因为每局的外观重新分配过。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:115-117) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#syncGem)

`get` 不取随机数；放在哪一格由关卡决定，会取。返回 `null` 时关卡也不取。所以有没有遗骨会影响后面的随机数。

### 物品来自内存还是文件

同一次打开游戏期间，下一局用的是内存里的那个对象；关掉再打开，用的是从文件恢复的。两种情况的差别：

- 内存里的已经鉴定过，文件里的保持死的时候的样子。能升级的会被重新标成不知道等级，所以主要差在别的鉴定状态上，例如法杖知不知道充能。
- 内存里的法杖还留着上一局的 `charger`，捡起来以后不会充能，直到从背包取出过一次。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#charge:192-196,L199-L208)
- 内存里的法杖的图和木材名是上一局的，没有像戒指那样重新取。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Wand:131-137) 从文件恢复的在构造时取当时的外观；但读文件的那一局和捡到的那一局也可能不是同一局，这时同样是旧的。
- 从文件恢复时，如果这件物品死的时候在快捷栏里，恢复的代码会把它放进现在的快捷栏。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#restore:304-311)

**网页版和原版不同**：`leave` 写完文件以后不在内存里留物品，`get` 总是从文件恢复，读进来的物品只给读它的那个英雄用，换了英雄（开新局、读档）就重新读。网页上经常不刷新页面接着开下一局，照原版做的话，上面前三种差别每次都会遇到。一个结果是上面最后一条现在不刷新页面也会遇到，而且遗骨还没被捡走时，之后每一局读文件都会遇到。

## Rankings：排行榜

原版写成只有一个常量的枚举，到处通过 `Rankings.INSTANCE` 使用。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#Rankings,INSTANCE)

### 记着什么

- 四个公开字段：记录列表，最近一局在列表里的位置，一共玩过几局，赢过几局。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#records,lastRecord,totalNumber,wonNumber) 列表最多留 `TABLE_SIZE` 条。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#TABLE_SIZE)
- 每条记录是 `Record`：死因或者胜利的文字、是否胜利、职业、护甲阶数、分数、那一局的游戏文件名。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#Record,info,win,heroClass,armorTier,score) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#gameFile:175-175) 护甲阶数只写不读，没有页面用它。

### 文件

| 文件 | 内容 |
|---|---|
| `rankings.dat` [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#RANKINGS_FILE) | 排行榜自己 |
| `game_<时间>.dat` [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#DETAILS_FILE) | 每条记录对应的一份完整的游戏，内容和普通的游戏文件一样 |

`rankings.dat` 的键依次是：`records`，记录的列表；`latest`，最近一局的位置；`total`，局数；`won`，胜局数。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#RECORDS,LATEST,TOTAL,WON) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#save)

每条记录的键，写的次序：`reason`、`win`、`score`、`class`、`tier`、`gameFile`。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#storeInBundle,REASON,WIN,SCORE,TIER,GAME) `class` 由职业自己写。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#storeInBundle,CLASS) 读的次序相同，次序不影响结果。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#restoreFromBundle) 死因是 `null` 时不写这个键，读回来是空字符串。

### 提交一局

`submit(是否胜利)` 的次序：[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit)

1. 读排行榜，已经读过就不读。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:50-50)
2. 造一条记录，填上死因、胜负、职业、护甲阶数、分数。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:52-58) 分数是金币总数加上等级乘最深层数再乘 100，胜利时整个乘 2。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#score:99-101)
3. 用当前时间起文件名，把整局存进去。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:60-63) 时间是引擎每帧更新一次的毫秒数。[SystemTime.java](/pd.ignore/original/PD-classes/com/watabou/utils/SystemTime.java#now) 存失败时文件名应该是空的，但 `saveGame` 自己吞掉了异常，这个分支走不到。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:64-66) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:416-419)
4. 加到末尾，按分数从高到低排序。排序是稳定的，分数相同的，新的排在后面。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:68-70) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#scoreComparator)
5. 记下新记录的位置。超过上限时去掉一条：新记录正好在最后时，去掉它前面的那条，位置减一；否则去掉最后一条。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:72-82) 所以新的一局总会留在榜上，哪怕分数最低。
6. 被去掉的记录有游戏文件时，删掉那个文件。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:84-86)
7. 局数加一，胜利时胜局数加一，检查「玩过多少局」的徽章，再写文件。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:89-96) 徽章读的就是刚加过的局数。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateGamesPlayed)

谁调用：登记死因时身上没有重生十字章；登记胜利；复活窗口选「否」。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail:585-587,win:599-599) [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#onClick:80-85)

### 读和写

- `save` 吞掉一切异常。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#save:115-120)
- `load` 只在列表是 `null` 时读一次。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#load:125-129) 任何异常都吞掉：文件不存在时，列表是空的，其余是 0。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#load) 内容坏了时结果一样，下一次提交会把坏文件覆盖掉。网页版有意不同：整个文件读不出来时先另存一份，再从空的开始。
- 局数读出来是 0 时用记录的条数代替；胜局数是 0 时数一遍列表里的胜利。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#load:141-153) 这是给没有这两个键的旧文件用的。
- 列表里恢复失败的记录是 `null`，原样加进去，以后读它的时候才抛错。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#load:136-138)
- 网页版有意不同：恢复失败的记录，以及不是记录的项，读的时候跳过，原版是整个榜打不开。最近一局的位置跟着前移；坏的正是它时记成 -1，不标任何一条。局数和胜局数用文件里存的，不减。跳过时先把原文件另存一份，再马上写回读出来的记录。漏登记类编号的错误照常抛出。

### 页面怎么用

- 排行榜页先 `load`，再直接读四个字段；`lastRecord` 那一行加光芒；局数达到榜的上限才显示总计。[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#create:75-124) 点一行，有文件名就打开那一局，没有就提示没有信息。[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#onClick:239-245)
- 打开那一局时，用不完整读取把整局读进 `Dungeon`，会覆盖当前的英雄、统计、日志等。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#WndRanking:68-79)

## GamesInProgress：进行中的游戏的摘要

只有静态成员，不进存档，是选职业页的缓存。[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#GamesInProgress,state) 摘要 `Info` 有三项：层数、等级、有没有开挑战。[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#Info,challenges) [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#depth:71-71,level:72-72)

表里每个职业有三种情况，要分清：

| 表里 | 意思 | 谁造成 |
|---|---|---|
| 没有这个键 | 不知道，要读文件 | 刚打开游戏；存游戏文件失败 [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#setUnknown) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:418-418) |
| 值是 `null` | 知道没有存档 | 删掉存档；读文件失败 [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#delete) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#deleteGame:562-562) |
| 有摘要 | 有存档 | 存档以后；读文件成功 [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#set) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:438-438) |

`check` 有键时直接返回；没有键时读那个职业的游戏文件，取出层数、挑战和等级，任何异常都当成没有存档，结果记进表里。[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#preview) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#preview) 调用它的只有选职业页，返回 `null` 时不显示「继续」。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onClick:132-132,updateClass:267-289)

## Journal：本局的日志

只有静态成员。`records` 是本局的记录列表，开新局时换成空列表，此前是 `null`；网页版的初值就是空列表。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Journal,records,reset) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:113-113)

- `Feature` 是能记的十一种东西，每种带一段显示的文字。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Feature,desc) [Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#WELL_OF_HEALTH,WELL_OF_AWARENESS,WELL_OF_TRANSMUTATION,SACRIFICIAL_FIRE,ALCHEMY,GARDEN,STATUE,GHOST,WANDMAKER,TROLL,IMP)
- 每条记录是一种东西加层数。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Record,feature) [Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#depth:54-54) 有一个不带参数的构造函数，给读档用。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Record:56-57) 比较时层数大的在前，层数相同算相等。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#compareTo)
- `add` 记的是当前层；同一层已经有同一种时不重复加。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#add) `remove` 去掉当前层的那一条，没有就什么也不做；人不在那一层时去不掉。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#remove)

### 存档

写进游戏文件的最外层，在统计之后、快捷栏之前。键是 `journal`，值是记录的列表。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#storeInBundle:90-92) [Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#JOURNAL) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:398-401) 每条记录的键是 `feature` 和 `depth`，前者是枚举常量的名字。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#FEATURE,DEPTH) [Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#storeInBundle:75-79)

读的时候先换成空列表，再逐条加；没有这个键时是空的。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#restoreFromBundle:94-99) 名字不认识时 `valueOf` 抛错，[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#restoreFromBundle:69-73) 容器把这条变成 `null`，留在列表里，下一次 `add` 或者打开日志窗口时抛空指针。网页版有意和原版不同，和排行榜里的坏记录同样处理：读不出来的记录，以及不是记录的项，跳过并用 `console.error` 记下，其余照常读进来，整局不会因此读不了。漏登记类编号的错误照常抛出。

### 谁记、谁去掉

| 种类 | 记 | 去掉 |
|---|---|---|
| 三种井 | 每回合扩散时，看得见就记 [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#evolve) | 用掉井时 [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectHero:56-56,affectItem:65-65) [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero:75-75,affectItem:90-90) [WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#affectItem:60-60,changeWeapon:123-123) |
| 献祭的火 | 看得见时 [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve:75-75) | 献祭完成 [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:115-115) |
| 炼金锅、花园 | 看得见时 [Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#evolve:49-49) [Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:72-72) | 从不 |
| 会动的雕像 | 看得见时 [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#act:80-80) | 雕像被移除时 [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#destroy:134-134) |
| 幽灵 | 第一次交谈 [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact:384-384,interact:418-418,interact:460-460) | 任务完成 [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#complete:327-327) |
| 老魔杖匠 | 第一次交谈 [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#interact:285-285) | 任务完成 [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#complete:260-260) |
| 铁匠 | 接任务的对话打开时 [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:107-107) | 重铸完成 [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:223-223) |
| 小恶魔 | 第一次交谈 [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#interact:134-134) | 任务完成 [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#complete:249-249) |

日志窗口打开时直接对 `records` 排序，次序会带进存档。[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WndJournal:59-68) 除了显示的次序，没有规则依赖它。网页版让 `GameQueries.journal()` 返回排好的副本，不改原列表，见[日志簿](html-windows.md#日志簿-wndjournal)。

## 网页版要处理的地方

只列事实，写法由统一的约定决定。

**读写文件的地方**，都在规则代码里同步执行，见[浏览器存储是异步的，影响哪些地方](dungeon-and-badges.md#浏览器存储是异步的影响哪些地方)：

| 类 | 文件 | 读 | 写 | 删 |
|---|---|---|---|---|
| `Bones` | `bones.dat` | 生成关卡途中 [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:84-96) | 英雄死亡途中 [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave:72-78) | 取出时 [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:100-100) |
| `Rankings` | `rankings.dat` | 第一次提交，或者打开排行榜页 [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#load:131-134) | 提交时 [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#save:115-120)；网页版读到坏记录时也会写回其余的 | 原版从不。网页版在整个文件坏了、或者有坏记录时先另存一份，原文件随之删掉 |
| `Rankings` | `game_<时间>.dat` | 打开旧的一局 [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#run:73-73) | 提交时，由 `Dungeon.saveGame` 写 [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:62-62) | 被挤出榜时 [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:84-86) |
| `GamesInProgress` | 各职业的游戏文件 | 选职业页 [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check:40-42) | 从不 | 从不 |

**文件不存在和内容坏了，三个类的反应不同**：

- `Bones` 只接住读写异常。文件不存在时返回 `null`；内容不是合法的 JSON 时，原版的 `Bundle.read` 返回 `null`，随后抛空指针，一直传到过场页，每次生成关卡都这样，直到文件被覆盖。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:86-96)
- `Rankings` 和 `GamesInProgress` 接住一切异常，当成没有。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#load:155-156) [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check:44-46)

**逻辑需要外面提供**：当前时间的毫秒数，给排行榜起文件名；[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:60-60) 随机数，给 `Bones` 和 `randomUnequipped`。

**会成环的 import**：

- `Belongings` 要用铁钥匙、钥匙、法杖、解咒卷轴，它们都是 `Item` 的子类，而 `Item`、`IronKey` 又用到英雄。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getKey:113-113,countIronKeys:126-126,uncurseEquipped:161-161,charge:205-205)
- `HeroAction` 只把 `NPC`、`Char` 当字段的类型，运行时不需要。[HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#npc,target)
- `Bones` 造金币，判断是不是戒指。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave:60-60,get:115-115)
- `Rankings`、`Dungeon`、`Badges` 互相调用：`Dungeon.fail` 调 `submit`，`submit` 调 `Dungeon.saveGame` 和 `Badges`，`Badges` 读局数。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:62-62,submit:94-94) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateGamesPlayed:831-840)
- `GamesInProgress` 和 `Dungeon` 互相调用；它的 `Info` 类型还被 `Hero` 用。[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check:40-42) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#preview:229-229)

**加载时就要取值的静态字段**：没有取别的类的。`GamesInProgress` 建一张空表，`Bones` 的层数从 -1 开始，`Rankings` 造自己。

**一局之外也留着的静态状态**：`Bones` 的两个字段、`Rankings` 的全部、`GamesInProgress` 的表。开新局不清，刷新页面才清。测试之间要自己恢复。

**写在界面里的规则**：日志窗口排序的是逻辑的数据；[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WndJournal:59-59) 网页版的查询 `journal()` 返回排好的副本，不改原列表。排行榜页负责第一次读文件；[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#create:75-75) 复活窗口的「否」负责提交排行榜。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#onClick:83-83)

**重名**：`Journal.Record`、`Rankings.Record` 和排行榜页自己的 `Record` 是三个不同的类。前两个都进存档，编号要分开。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Record) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#Record) [RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#Record) `Journal` 里 `storeInBundle`、`restoreFromBundle` 各有两个，一个是外层的静态方法，一个是记录的实例方法。

**类和枚举进存档的名字**：`Feature` 的常量名写进存档，和显示的文字是两回事。

## 可以并行移植的小组

| 组 | 文件 | 要先有 |
|---|---|---|
| 一 | `HeroAction` | `Char`、`NPC` 的类型 |
| 二 | `Journal` | 只要 `Dungeon.depth` 和容器，可以很早做 |
| 三 | `GamesInProgress` | `Dungeon` 的 `gameFile`、`gameBundle`、`preview` |
| 四 | `Belongings` | `Bag`、`Key`、`IronKey`、`Wand`、`Ring`、`Armor`、`KindOfWeapon` |
| 五 | `Bones`、`Rankings` | `Belongings`、`Gold`、`Ring`、存取文件的接口、`Dungeon.saveGame` |

五组互不依赖，除了第五组要读第四组的装备格。

## 容易写错的地方

- `Belongings` 遍历时，装备排在背包前面；`getItem` 的结果取决于这个次序。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#next)
- `getItem` 算子类，`getKey` 不算。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItem:101-101,getKey:113-113)
- `countIronKeys` 写的是 `IronKey` 的静态字段，要写在 `IronKey` 自己上。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#countIronKeys:123-127)
- `resurrect` 遍历的是副本，途中会从背包里取出。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:169-169)
- `resurrect` 里钥匙先判断，层数不同的钥匙一律留着，不再看 `unique`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:170-179)
- 复活时不改 `cursedKnown`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:181-197)
- `charge` 和 `discharge` 不改「知不知道充能」。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#charge:206-212,discharge:225-231)
- `HeroAction` 的交谈和攻击，`dst` 要是 0，不能是 `undefined` 或 `null`；换成别的写法时，被打断后要照样存进 `lastAction`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#interrupt:473-478)
- `Bones.leave` 先取随机数再看装备格，空格也已经取过。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave:44-64)
- `Bones.get` 里 `(层数 - 1) * 3 / 5 + 1` 先乘后除，除法截断。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:107-107)
- `Bones.get` 先删文件、把层数设成 0，再处理物品。处理时抛错的话，这件物品就没了，下一次不会再抛。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:100-119)
- `Bones` 没有东西时层数是 0，不是 -1；写成 -1 会再读一次文件。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:101-101)
- 降级要用带次数的 `degrade`，逐级调用子类覆盖的版本。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:109-109)
- 排行榜的排序要稳定，分数相同的新记录排在后面。比较时分数相减，原版先算 `int` 再取符号；分数大到溢出才有差别。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#compare:207-207)
- 去掉多余记录时，新记录在最后就去掉倒数第二条。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:77-82)
- 局数先加、徽章再判定、最后写文件。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:89-96)
- 死因可能是 `null`，容器不接受 `null` 字符串，要自己跳过这个键。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#storeInBundle:193-193)
- `GamesInProgress` 判断有没有键，要用 `has`，不能看取出来的值是不是空：「没有键」和「值是 `null`」意思不同。[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check:31-31)
- 日志的 `add` 把新的加在末尾，不是开头。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#add:110-110) 排序要稳定，同层的保持记下的先后。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#compareTo:65-67)
- 日志按常量名找种类时，要用 `Object.hasOwn` 之类的办法，不能让 `toString` 这种继承来的名字也算找到。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#restoreFromBundle:71-71)

## 原版行为的问题

照原版移植，要改的话单独提交。

- 普通层用重生十字章复活时，本意是保留全部钥匙（传给 `resurrect` 的层数是 -1），实际钥匙串不是 `unique`，连里面的钥匙一起丢光。已经捡到的钥匙对应的锁着的门和箱子再也打不开。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect) [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon)
- 不能堆叠的遗骨如果是法杖，并且没有关过游戏，下一局捡到以后不充能，图和名字也可能是上一局的。网页版已经改掉，见[物品来自内存还是文件](#物品来自内存还是文件)。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:103-119) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#charge:192-196)
- 遗骨从文件恢复时可能占掉新英雄的快捷栏：开局先设好快捷栏，生成第一层时才读遗骨文件，读的时候就会改，不管那件物品在哪一层。法师装备着快捷栏里的法杖死去时会遇到。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#restore:304-311) [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:89-90)
- 遗骨文件的内容坏了，或者里面的物品恢复失败，生成关卡会抛空指针。前一种每次都抛，后一种只在那一层抛一次。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:86-90,get:103-103)
- 选择不复活时，提交排行榜在登记这次的死因之前。`Dungeon.resultDescription` 是静态字段，开新局不清：同一次打开游戏期间登记过死因或者通关文字时（例如上一局死过或通关过），这条记录记的是以前那段文字；一次都没登记过时才是 `null`。同一次打开游戏期间去看排行榜，原版的多行文字遇到 `null` 会抛空指针；重新打开以后变成空字符串，就正常了。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:54-54) [RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#Record:181-182) [BitmapTextMultiline.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapTextMultiline.java#measure) 死因为什么没有登记，见 [Dungeon 和 Badges 的问题](dungeon-and-badges.md#原版行为的问题)。
- 每次存游戏文件失败，摘要先被标成不知道，随后 `saveAll` 又写上摘要，见同一处。
- 老魔杖匠、幽灵这类记录，任务没有完成就离开，会一直留在日志里；炼金锅和花园也不会去掉。
- 幽灵的诅咒任务，玩家拒绝了也会记进日志。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact:442-460)
