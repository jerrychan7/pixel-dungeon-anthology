# 各种戒指和外观分配调研

本文覆盖 `items.rings` 包里除 `Ring`、`RingOfElements` 以外的 11 种戒指，和给药水、卷轴、法杖、戒指分配外观的 `ItemStatusHandler`。

戒指怎样戴上、效果怎样挂上和更换、耐久和鉴定，在[戒指基类调研](wands-rings-scrolls-potions.md#ring戒指)里，这里只写每种戒指不同的地方。

## ItemStatusHandler：外观和认识

一个 `ItemStatusHandler` 管一类物品：每个类分到哪个外观的名字和图，玩家认不认识它。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#ItemStatusHandler) 四个基类各有一个静态的，怎样用见[外观随机](wands-rings-scrolls-potions.md#外观随机怎样用-itemstatushandler)。

### 字段

- `items` 是参加分配的类，次序就是传进来的次序，它决定取随机数的次序和存档的次序。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#items)
- `images`、`labels` 以类为键，存图的编号和外观的名字。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#images,labels) `known` 是已经认识的类的集合。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#known:34-34)

### 新分配

三个参数的构造函数：先复制一份名字和图的列表，再按 `items` 的次序，对每个类取一个随机下标，把两个列表里这个下标的项给它，并从两个列表里删掉。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#ItemStatusHandler:36-59)

- 每个类取一个随机数，范围是剩下的个数。最后一个类只剩一项，也照样取一次。
- 不改传进来的数组。
- 名字比类少时，取到空列表会抛错。

### 存

`save` 对每个类写三项：图、名字、认不认识，键是类的文本加三个后缀。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#save) [ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#PFX_IMAGE,PFX_LABEL,PFX_KNOWN) 类的文本是 `Class.toString()` 的结果，前面带 `class ` 和一个空格，不是单纯的类名。四类物品写进同一个存档容器，靠类名区分，不会撞键。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:403-406)

### 读

四个参数的构造函数建空表，再调用 `restore`。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#ItemStatusHandler:61-70) `restore` 按 `items` 的次序处理每个类：[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#restore)

- 存档里有这个类的名字：读出名字和图，从剩下的两个列表里各删掉一个等于它的项；读出认不认识。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#restore:95-107) 只看名字在不在，图缺了读成 0。
- 没有：和新分配一样，从剩下的里面取一个随机下标。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#restore:109-119) 正常的存档每个类都有，不会走到这里，也就不取随机数。
- 删图用的变量是 `Integer`，所以按值删；新分配时的下标是 `int`，按位置删。名字和图分别按值删，存下来的一对如果和现在的表不配套，两个列表就不再对齐。
- 读完不检查“只剩一个不认识”。

### 查和记

- `image`、`label`、`isKnown` 都按对象的类查。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#image,label,isKnown) 类不在表里时，`image` 把 `null` 拆成整数，抛空指针；`label` 返回 `null`；`isKnown` 返回假。魔弹法杖的构造函数靠 `image` 抛错。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Wand:131-136)
- `know` 把类加进 `known`。加完以后个数正好等于总数减 1 时，按次序找到剩下的那一个，也加进去。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#know) 它不检查传进来的类在不在表里，也不触发徽章；徽章由调用它的 `setKnown` 检查。
- `known` 返回内部的集合，不是副本。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#known:149-151) `unknown` 每次新建一个集合。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#unknown) 图鉴窗口遍历这两个结果，原版的次序不固定。[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#updateList:125-141)

## 戒指共同的地方

- 每种戒指都在初始化块里设名字，覆盖 `buff()` 返回自己的效果对象，覆盖 `desc`：认识时返回自己的说明，否则返回父类的。
- 效果的类都是空的，继承 `RingBuff`，只用来按类查找，数值在 `level` 里。
- 都没有多存存档字段。只有取等级时的随机数，由基类的 `random` 取；议价和荆棘覆盖了它，不取。
- `level` 是戒指的有效等级，可以是负数。戴两个同类的戒指时，有的规则把等级相加，有的只取找到的第一个，取哪个不固定，因为状态存在 `HashSet` 里。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buff:332-339) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buffs:321-329)
- 规则都不在戒指里，在下表的位置：

| 效果 | 规则在哪里 | 两个同类戒指 | 等级为 0 或负时 |
| --- | --- | --- | --- |
| `Accuracy` | [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackSkill:258-262) | 相加 | 负的降低命中 |
| `Evasion` | [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseSkill:278-282) | 相加 | 负的降低闪避 |
| `Haste` | [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#spend:356-362) | 相加 | 负的让每个动作更慢 |
| `Shadows` | [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#stealth) | 相加 | 负的更容易被发现 |
| `Detection` | [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1299-1315) | 正的取最高，负的全部相加 | 搜索距离减到 0 或更小时，改成 1，并降低发现的概率 |
| `Rejuvenation` | [Regeneration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Regeneration.java#act:35-40) | 相加 | 负的回血更慢 |
| `Satiety` | [Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act:75-80) | 相加 | 负的饿得更快 |
| `Power` | [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#power) | 只取一个 | 负的减少法杖强度，最低到 0 |
| `Herbalism` | [HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample:44-61) | 只取一个 | 负的不掉种子和露珠；0 和没戴一样 |
| `Haggling` | [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#price:226-233) | 有就算 | 不看等级 |
| `Thorns` | [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:848-854) | 只取一个 | 不看等级 |

## 每种戒指

### RingOfAccuracy：命中

[RingOfAccuracy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfAccuracy.java#RingOfAccuracy,buff,desc,Accuracy) 等级作指数，乘到英雄的攻击技能上；总和是 0 时不算乘方。

### RingOfDetection：侦测

[RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#RingOfDetection,buff,desc,Detection)

- 覆盖 `doEquip`：父类返回真，才让 `Dungeon.hero` 做一次不主动的搜索。[RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#doEquip) 搜索在父类花掉戴戒指的时间之后。
- 两格都满时父类先返回假，不搜索；玩家选好摘哪个以后，父类再调用一次 `doEquip`，走的是这个覆盖，这时才搜索。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#onSelect:141-142)
- 不主动的搜索，对范围内看得见的每个秘密格子取一个随机数。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1339-1345)

### RingOfEvasion：闪避

[RingOfEvasion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfEvasion.java#RingOfEvasion,buff,desc,Evasion) 等级作指数，乘到英雄的防御技能上。

### RingOfHaste：急速

[RingOfHaste.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaste.java#RingOfHaste,buff,desc,Haste) 等级取负作指数，乘到英雄花掉的时间上。所有经过 `Hero.spend` 的时间都受影响，不只是移动。

### RingOfHerbalism：草药

[RingOfHerbalism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHerbalism.java#RingOfHerbalism,buff,desc,Herbalism)

- 踩倒高草时，种子和露珠各判断一次，每次取两个随机数，等级越高越容易掉。[HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample:52-60) 等级是 0 时，每次的第二个随机数也照样取，只是一定得 0。
- 看的是踩草的角色身上的效果，没有角色时当作 0。被触及法杖或雪崩踩倒的草不受戒指影响，除非英雄自己站在上面。
- 禁草药的挑战模式里什么也不掉。

### RingOfMending：回复

[RingOfMending.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfMending.java#RingOfMending,buff,desc) 效果的类名是 `Rejuvenation`，和戒指名不同。[RingOfMending.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfMending.java#Rejuvenation) 等级作指数，缩短每次自然回血的间隔。读旧存档时有一个别名。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:47-49)

### RingOfPower：力量

[RingOfPower.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfPower.java#RingOfPower,buff,desc,Power) 等级加到法杖的 `power()` 上，只对正在充能的法杖有效。瓦解法杖的射程不受影响，见[瓦解](wands-list.md#wandofdisintegration瓦解)。读旧存档时有一个别名。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:85-87)

### RingOfSatiety：饱食

[RingOfSatiety.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfSatiety.java#RingOfSatiety,buff,desc,Satiety) 每次饥饿增加时减去等级。等级总和超过每次增加的量时，饥饿会越来越少，原版没有下限。已经在挨饿时不起作用。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act:65-80)

### RingOfShadows：暗影

[RingOfShadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfShadows.java#RingOfShadows,buff,desc) 等级加到英雄的潜行值上，怪物发现英雄的随机判断用它。它的效果 `Shadows` 和阴影状态 `actors.buffs.Shadows` 同名，是两个类。[RingOfShadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfShadows.java#Shadows) [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#Shadows)

盗贼开局戴着一个，升过一级、已鉴定，直接写进 `ring1` 再调用 `activate`。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initRogue:157-160)

### RingOfHaggler：议价

[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#RingOfHaggler,buff,desc,Haggling)

- 只来自疯狂小偷和它的子类 `Bandit` 的掉落。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#Bandit) 那里记的是类，掉落时才造对象，再调用 `random`。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#L41-L55) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#dropLoot:382-384) 随机生成的权重是 0。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L164-L177)
- `random` 直接把等级设成 1，不经过 `upgrade`，不取随机数。[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#random)
- `doPickUp` 先鉴定，再检查两个徽章，最后才调用父类放进背包。[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#doPickUp) 背包满了没捡起来，也已经鉴定、发了徽章。徽章的检查另造一个同类的戒指，问它认不认识。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRingOfHaggler)
- 不能升级，也不消耗耐久。[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#isUpgradable,use) 不能升级带来的结果：升级卷轴选不了它；铁匠不收；存档不写耐久；从遗骨里得到时不降级，但仍会带诅咒。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#L186) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#storeInBundle:515-517) [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:103-113)
- `isUpgradable` 只是给别处查询的，`upgrade` 本身照样能用。读档就靠它恢复等级。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle:527-532)
- 戴着时，在商店买东西的价格减半取整，价格小于 2 时不减。卖出的价格不变。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#price:226-233)

### RingOfThorns：荆棘

[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#RingOfThorns,buff,desc,Thorns)

- `random`、`doPickUp`、`isUpgradable`、`use` 和议价之戒写法相同，徽章换成自己的。[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#random,doPickUp,isUpgradable,use) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRingOfThorns)
- 只来自 DM-300 的掉落。那里在造怪物时就造好了戒指对象，不管最后掉不掉。[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#L50-L60) 所以造 DM-300 之前，戒指的外观必须已经分配好。
- 英雄被打中时，取一个随机数，在 0 到这次伤害之间，大于 0 就反伤给对方，伤害来源是这个效果对象。这时的伤害已经减过防御值，也经过了对方的 `attackProc`，但还没有经过土根护甲和护甲刻印；英雄自己受的伤害不变。只有走 `Char.attack` 的攻击才会反伤，术士的远程攻击和眼魔的射线直接调用 `damage`，不反伤。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:140-149) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap) [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#attack:126-127)[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:848-863)

## 容易写错的地方

- `restore` 按值删图和名字时，JavaScript 的 `indexOf` 找不到会得到 -1，`splice( -1, 1 )` 会删掉最后一项；Java 的 `remove` 找不到时什么也不删。要先判断。
- `image` 查不到要抛错，不能返回 `undefined`。图的编号 0 是合法的值，不能用真假判断。
- `know` 里的自动补全用的是“正好等于总数减 1”。
- `random` 用 `level( 1 )`，不能换成 `upgrade()`，后者还会改诅咒和 `cursedKnown`。
- 议价和荆棘的 `doPickUp`，鉴定和徽章在前，放进背包在后。
- 侦测之戒的 `doEquip` 要能被父类里的回调再次调用到。
- `Herbalism` 要区分等级 0 和负数。
- 戒指表的次序和 `Generator` 的次序不同，分配外观时取随机数按前者。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#rings) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L164-L177)

## 原版行为的问题

先照原版移植，要改的话单独提交。

- “认识全部戒指”的徽章在认识的个数正好是总数减 2 时发，本意是不算议价和荆棘。但这两种捡到时也会算进已认识的个数，所以捡到过它们的玩家，还有普通戒指不认识时就拿到了徽章。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#allKnown) [RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#doPickUp:43-43)
- 存档里缺某个类、而它排在前面时，它随机分到的外观可能是后面某个类存下来的，两个类就共用一个外观。只有读版本更旧、类更少的存档才会遇到。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#restore:109-118)
- 嬗变之井能把议价或荆棘变成一个 1 级的普通戒指，但反过来得不到它们。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeRing)

## 网页版要处理的地方

写法照[游戏逻辑的代码怎么写](../../architecture/logic-core.md)。

**已经定下的接口：** `ItemStatusHandler` 新增 `has(item)`，返回这件物品的类有没有登记。魔弹法杖不参加外观分配，`Wand` 的构造函数先用它判断，没有登记就不查外观，不再靠捕获异常。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Wand:131-136) 登记过的类查不到时，`image` 和 `label` 照样抛错。

**要等画面或玩家的：** 这些类自己没有。两格都满时的窗口在基类里。

**会引回父类的 import：**

- `Ring` 的表列出 12 个子类，子类又继承 `Ring`。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#rings)
- `Ring` 用 `Badges`，`Badges` 又直接造 `RingOfHaggler` 和 `RingOfThorns`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRingOfHaggler:717-717,validateRingOfThorns:725-725)
- 只为按类查效果而 import 戒指的：`Hero`（命中、闪避、急速、侦测、暗影、荆棘、元素）、`Regeneration`、`Hunger`、`Wand`、`HighGrass`、`WndTradeItem`。这些类又被 `Ring` 直接或间接用到。
- `Thief` 的掉落记的是 `RingOfHaggler` 的类，`DM300` 直接造 `RingOfThorns`，`HeroClass` 直接造 `RingOfShadows`。

**加载时就取别的类的静态字段：** 只有 `Ring` 和 `Generator` 里的两张表。11 种戒指自己没有静态字段。

**规则藏在界面里的：** 议价之戒的折扣写在交易窗口的 `price` 里。升级卷轴能选哪些物品写在背包窗口里，靠 `isUpgradable` 排除这两种戒指。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:387-387)

**存档里的名字：** 11 种戒指的类名会写进存档，回复和力量各有一个旧名。效果的类名也会写进去，但读回来是 `null`，原因见[存档容器调研](bundle.md#bundlable能存进存档的对象)。`ItemStatusHandler` 的键里有类的文本，网页版改用 `idOfClass` 查到的编号。`RingOfShadows.Shadows` 在网页版叫 `RingShadows`。

## 可以并行移植的小组

`ItemStatusHandler` 只依赖存档容器和随机数，不等别的类就能做，而且 `Wand`、`Ring`、`Scroll`、`Potion` 都要用它，应该先做。

11 种戒指互不依赖，都要等 `Ring` 的接口定好：

| 组 | 文件 | 另外要先有的 |
| --- | --- | --- |
| 外观分配 | `ItemStatusHandler`，1 个 | 无 |
| 只有名字、说明和空的效果类 | `RingOfAccuracy`、`RingOfEvasion`、`RingOfHaste`、`RingOfHerbalism`、`RingOfMending`、`RingOfPower`、`RingOfSatiety`、`RingOfShadows`，8 个 | 无 |
| 有自己的行为 | `RingOfDetection`、`RingOfHaggler`、`RingOfThorns`，3 个 | `Hero.search`、`Badges` 的两个检查 |

第二组写法完全相同，一个人一次做完即可。
