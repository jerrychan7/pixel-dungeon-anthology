# 其余物品调研

本文覆盖这些类：

- `items` 包里别的调研文档没有写的：`Amulet`、`Ankh`、`ArmorKit`、`Bomb`、`DewVial`、`Gold`、`Honeypot`、`LloydsBeacon`、`TomeOfMastery`、`Torch`、`Weightstone`。
- `items.bags` 的四种小包，`items.food` 除 `Food` 外的五种食物，`items.keys` 的三种钥匙，`items.quest` 的七种任务物品。

基类的机制在[物品基类调研](items-base.md)里：动作、投掷、收进背包、取出、存档的次序都不重复。`Bag`、`Key`、`Food` 也在那里。鹤嘴锄的父类见[武器与护甲调研](weapons-and-armor.md#weapon力量附魔鉴定)。任务怎么推进见[怪物与任务角色调研](mobs-and-npcs.md)。动作要不要等画面放完，见[游戏逻辑怎样调用画面](logic-to-view-calls.md#全部要等的地方)。

这一版没有刻笔（`Stylus`）这个类。它以前的名字只作为附魔卷轴的旧类名登记着，用来读旧存档。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:106-108)

## 这些类共同的地方

- 名字、图、能不能堆叠、默认动作都写在实例初始化块里，下面只写和默认值不同、又影响规则的。
- 全部不能升级、总是已鉴定。工具和任务物品自己覆盖 `isUpgradable`、`isIdentified`；食物、小包、钥匙用父类的，结果相同。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#isUpgradable,isIdentified) [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#isUpgradable,isIdentified) [Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#isUpgradable,isIdentified) 不能升级的物品，耐久不写进存档。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#storeInBundle)
- `info` 都返回固定的说明，不经过 `desc`；说明会变的只有金币、信标和法杖袋，下面单独写。
- 没有覆盖 `price` 的，价格是 0，商店不收。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#price)
- `unique` 为真的，英雄用安卡复活时不会丢。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:174-175)
- 时间分两种花法。写 `spend` 加 `busy` 再播放操作动作的，要等动作放完才轮到别人；写 `spendAndNext` 的当场交出回合。下面每个动作都写明是哪一种。
- 自己处理动作、没有调用父类 `execute` 时，静态字段 `curUser`、`curItem` 不会更新。护甲工具包、磨刀石、精通之书后面要用 `curUser`，所以自己写了它；`curItem` 都没有写。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#execute:61-61) [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#execute:65-65) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#execute:70-70)
- 列表里没有的动作也可能被执行：快捷栏直接执行 `defaultAction`，不看 `actions` 里有没有。空的露水瓶就是这样。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#createChildren)

## 不用选目标的工具

### Ankh：重生十字章

[Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#Ankh) 能堆叠，没有自己的动作，价格按数量算。[Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#isUpgradable,isIdentified,info,price)

- 它自己没有任何效果，效果都在别处按类查找：英雄死的时候决定要不要弹复活窗口；[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1154-1164) 登记死因时，有它就先不提交排行榜。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail:585-587) 复活窗口只用它的图和名字。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect)
- 没有代码专门消耗它。它不是 `unique`，复活时和别的物品一起丢掉，所以身上有几个都会一次丢光。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:176-178)
- 来源只有商店，每家商店一个。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:146-146)

### Torch：火把

[Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#Torch) 能堆叠，默认动作是点燃，价格按数量算。[Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#AC_LIGHT,TIME_TO_LIGHT,actions,isUpgradable,isIdentified,price,info)

- 点燃的次序：花时间，设成忙，放操作动作，取出一个，加上光亮状态，放火焰特效。[Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#execute:55-65) 要等动作放完。
- 光亮用的是带时长的 `Buff.affect`，会在剩余时间上再加一份，所以连点几个火把时间累加。[Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#execute:62-62) [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#affect:79-83) 视野在第一次挂上状态时就更新了。[Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#attachTo)
- 来源：恶魔大厅的每个普通层固定放一个，在关卡生成之前就加进待放物品；第 21 层的商店放两个。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#create) [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:128-129)
- `PrisonLevel` 里还有一个同名的内部类，是墙上火把的画面，和这个物品无关。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#L165-L167)

### DewVial：露水瓶

[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#DewVial) 唯一，默认动作是喝，存一个 `volume`，键名 `volume`。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#volume,VOLUME,storeInBundle,restoreFromBundle)

- `actions` 只在有水时才加上「喝」；从快捷栏执行时瓶子可以是空的，这时只发一条日志，不花时间。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#actions,AC_DRINK) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#execute:111-113) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#TXT_EMPTY)
- 喝的次序：算回血量，不超过缺的生命，大于 0 才加血、放特效和飘字；水量清零；花时间、设成忙；播放声音和操作动作；刷新快捷栏。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#execute:91-109) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#TIME_TO_DRINK,TXT_VALUE) 生命满的时候喝也会把水喝光。
- 回血量是水量的幂乘生命上限，再向上取整；指数使得满瓶正好对应生命上限。两个常量是 `double`，指数在类加载时算出来。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#execute:93-93) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#NUM,POW)
- 装水：`collectDew` 加上露珠的数量，超过上限就取上限，装满时多发一条日志；`fill` 直接装满。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#collectDew,fill,isFull,MAX_VOLUME,TXT_COLLECTED,TXT_FULL) 前者由露珠调用，[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp:58-63) 后者由治疗之井调用，井只对没满的瓶子起作用。[WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectItem)
- `autoDrink` 是静态方法，英雄死亡时最先调用。只有瓶子是满的才喝，走的是默认动作，所以花时间、设成忙、放操作动作都照样发生，之后再放光柱特效、发日志。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#autoDrink,TXT_AUTO_DRINK) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1145-1149)
- 显示：满的时候发光，颜色是淡黄色，常量名却叫 `WHITE`；左上角总是显示「水量/上限」；全名后面也加上这一段。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#WHITE,glowing,status,TXT_STATUS,toString) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#isUpgradable,isIdentified,info)
- 来源：每局只生成一个，只在下水道生成关卡时按层数的概率放，放过以后把 `Dungeon.dewVial` 设成假。这个标志为假时不取随机数。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createItems:114-117)

### Gold：金币

[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#Gold) 能堆叠，`quantity` 就是金额。无参构造的金额是 1，另一个构造函数带金额，参数可以是 0。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#Gold:48-50,Gold:52-54)

- 不进背包。`actions` 返回空列表。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#actions) `doPickUp` 依次：加到总数，加到统计，检查徽章，飞进背包图标的动画，飘字，花掉捡起的时间并交出回合，播放声音；总是返回真。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#doPickUp,TXT_VALUE) 声音的音高取一次随机数，用的是规则的那个随机数源。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#doPickUp:72-72)
- 卖东西也是造一个金币再调用 `doPickUp`，所以卖得的钱计入统计、徽章和排行榜的分数，也要花一次捡东西的时间。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell:206-206,sellOne:221-221)
- `random` 按当前深度取一次随机数。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#random) 金额写了两遍：父类写 `quantity`，自己再写 `value`，读的时候以后读的 `value` 为准，两个值总是相等。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#VALUE,storeInBundle,restoreFromBundle)
- 说明按金额分三种，0 是专门的一种：背包窗口最后一格用当前金币数造一个占位的金币，点它时看到的就是这段说明。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#info,TXT_COLLECT,TXT_INFO,TXT_INFO_1) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#placeItems:187-191) [Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#isUpgradable,isIdentified)
- 外面按类判断或者造它的地方：
  - `Generator` 有金币大类，豺狼人和蛮兵掉落时按类造，走 `Generator.random(Class)`，会调用它的 `random`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#GOLD) [Gnoll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Gnoll.java#L38) [Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#L46)
  - 关卡放物品时，几种挑战把禁止的物品换成同价的金币；价格是 0 的物品会变成 0 个金币。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:541-559)
  - 遗骨、宝箱怪偷钱、小偷在逃跑状态下被打中时掉钱、墓地、宝库、鼠王宝库都直接造。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave:58-64) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#attackProc:84-84) [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#defenseProc:113-113) [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintGraveyard:129-129) [TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint:45-45,paint:54-54) [RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#addChest:88-88)
  - 画面用 `instanceof` 认它，决定落地声和要不要闪光。[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#drop:124-124,update:176-176)

### LloydsBeacon：劳埃德信标

[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#LloydsBeacon) 唯一，记着一个层数和一个格子，层数是 -1 表示没有设置。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#returnDepth,returnPos)

- 动作：总有「设置」；设置过才有「返回」。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#AC_SET,AC_RETURN,actions)
- 两个动作先做同样的检查：[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:101-115)
  1. 头目层不能用，发日志。这时调用了 `spend`，但没有 `busy`，也没有交出回合，玩家可以接着操作；等他做完下一个动作，两份时间一起算，别的角色才轮到。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#TIME_TO_USE,TXT_PREVENTING)
  2. 四周八格里有任何角色就不能用，发日志，不花时间。任务角色和友方也算。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#TXT_CREATURES)
- 设置：记下层数和位置，花时间、设成忙，放操作动作和声音，发日志。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:117-128) [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#TXT_RETURN)
- 返回同一层：先清掉设置，再把英雄移过去，再踩一次落点，再更新视野。全程不花时间。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:132-136) [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear) 英雄的 `move` 在不会飞时自己已经踩过一次，这里又踩一次；会飞时只有这里的一次，所以漂浮着返回也会触发陷阱。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1226-1237)
- 返回别的层：把层数和位置写进过场页的静态字段，清掉设置，再切换到过场页。次序不能换，否则写进去的是 -1。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:138-142) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#returnTo)
- `reset` 只清层数，位置留着，因为存档只在设置过时才写位置。存档键是 `depth`、`pos`，没有写位置时读出来是 0。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#reset,DEPTH,POS,storeInBundle,restoreFromBundle)
- 设置过时发光，说明后面加一句设在第几层。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#WHITE,glowing,info,TXT_INFO,TXT_SET) [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#isUpgradable,isIdentified)
- 来源：粘液怪按概率掉落。掉落的是造怪物时就造好的那个对象，不经过 `Generator`。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#L56-L57) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#dropLoot)

### Amulet：护符

[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#Amulet) 唯一。

- 捡起时先调用父类，放进背包以后，如果是本局第一次得到：记进统计，发胜利徽章，切到护符页并显示文字。[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#doPickUp) 父类已经花了时间并交出回合。捡不起来返回假。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp)
- 多一个动作「结束游戏」，也切到护符页，但不显示文字。[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#AC_END,actions,execute)
- 切换之前先 `Dungeon.saveAll`，存档抛读写异常时就不切换，异常被吞掉。[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#showAmuletScene) 护符页选择留下时，用「继续游戏」的方式重新读档，所以统计和徽章要在存档之前改好。[AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#onBackPressed)
- 外面用到的地方：带着它走上第一层的入口算通关，按类查找；[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:737-745) 统计里的标志让怪物更快重生，并且一进层就赶过来。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#act:375-380) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:171-173)
- 来源只有最后一层的台座。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#createItems) [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#isIdentified,isUpgradable,info)

## 要玩家再选一次的工具

### ArmorKit：护甲工具包

[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#ArmorKit) 唯一，不能堆叠。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#isUpgradable,isIdentified,info)

- 动作「使用」：记下 `curUser`，请玩家选一件护甲，取消时什么也不做。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#AC_APPLY,actions,execute,TXT_SELECT_ARMOR) [ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#itemSelector) 哪些能选由背包窗口决定：任何护甲都行，包括已经是职业护甲的。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:390-390)
- 选好以后依次：取出工具包；放特效；花时间、设成忙；用旧护甲的名字发日志；造出职业护甲；换掉旧的；放操作动作和声音。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade,TIME_TO_UPGRADE,TXT_UPGRADED) 怎么造、复制哪些数据，见[职业护甲](weapons-and-armor.md#classarmor职业护甲)。
- 旧护甲正穿着时，直接给 `belongings.armor` 赋值，再让英雄的图更新，不经过穿脱的代码，所以有诅咒也能换掉。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade:92-95) 旧护甲在背包里时，先取出旧的，再放进新的。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade:97-101) 新护甲的 `collect` 返回值没有检查；刚取出两件，所以放得下。
- 来源只有矮人国王。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#die:140-140)

### Weightstone：磨刀石

[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#Weightstone) 能堆叠，价格按数量算。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#price,isUpgradable,isIdentified,info)

- 动作「使用」：记下 `curUser`，请玩家选武器，[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#AC_APPLY,actions,execute,TXT_SELECT_WEAPON) 再弹出窗口问要速度还是要准确，可以取消。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#itemSelector,WndBalance) 能选的只有近战武器和回旋镖，这条规则写在背包窗口里；鹤嘴锄直接继承 `Weapon`，不能选。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:389-389)
- 窗口里只列出和武器现在的配重不同的选项，没有配过重时两个都列。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#WndBalance:154-180) 窗口的文字和尺寸是界面的常量。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#TXT_CHOICE,TXT_SPEED,TXT_ACCURACY,TXT_CANCEL,WIDTH,MARGIN,BUTTON_WIDTH,BUTTON_HEIGHT) 窗口里还有一个空的 `onSelect(int)`，没有用处。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#onSelect:194-194)
- 确认以后依次：取出一个磨刀石；把武器的耐久补满；改 `imbue`；发日志；放操作动作和声音；花时间、设成忙。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#apply,TIME_TO_APPLY,TXT_FAST,TXT_ACCURATE) 补满耐久没有写在说明里。
- 来源：第 6、11、16 层的商店各一个。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:99-99,range:106-106,range:113-113)

### TomeOfMastery：精通之书

[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#TomeOfMastery) 唯一，不能堆叠。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#isUpgradable,isIdentified,info)

- 名字在造对象的那一刻决定：英雄存在并且已经有子职业时叫「再精通」，否则叫「精通」。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#L49) 名字不进存档。读档恢复背包时 `Dungeon.hero` 是 `null`，[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:516-517) 所以背包里的「再精通之书」读档后变成「精通之书」，效果不变。
- 捡起时先登记精通徽章，再放进背包，放不下也已经登记了。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#doPickUp) 开局送的那一本用 `collect`，不走这里。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero:106-108)
- 动作「读」：失明时发日志，不花时间；否则按职业取两个子职业，打开选择窗口。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#AC_READ,actions,execute,TXT_BLINDED) 已经是其中一个时只给另一个，否则两个都给。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#read) 窗口的按钮调用 `choose`，取消时书留着。[WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay:43-49,WndChooseWay:86-92)
- `choose` 依次：取出书；花时间、设成忙；改子职业；操作动作、声音、特效；发日志；选了狂战士并且生命已经低到狂怒的界线时，马上加上狂怒。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose,TIME_TO_READ) 界线的比较是小数，等于也算。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose:142-142)
- 来源：天狗，条件是还没有解锁本职业的精通徽章，或者已经有子职业；[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#die:80-97) 解锁过徽章的职业开局直接送。

## 会炸的和会碎的

### Bomb：炸弹

[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#Bomb) 能堆叠，默认动作是投掷，价格按数量算。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#isUpgradable,isIdentified,price,info) `random` 取一次随机数决定个数。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#random)

`onThrow` 的次序：[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow)

1. 落在深坑里时按普通物品处理，掉到下一层，不爆炸。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow:49-50)
2. 播放爆炸声；落点看得见时放火花。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow:52-56)
3. 按 `NEIGHBOURS9` 的次序处理九格，格子号在地图范围内才处理。每一格先放烟，再烧掉可燃的地形，再伤害站在上面的角色。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow:59-86)
4. 伤害等于按深度的随机数减去一个按防御的随机数，前者先取。防御是 0 时后者不取随机数。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow:74-74) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:37-39) 每一格有角色才取，同一次爆炸里各角色分别取。
5. 伤害大于 0 才结算。结算完还活着的，加上麻痹；是英雄并且死了，登记死因、发日志。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow:75-83) [ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#BOMB) 麻痹用 `prolong`，不和已有的累加。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#prolong:85-89)
6. 有地形烧掉时，最后更新一次视野。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow:88-90)

- 伤害来源是这个炸弹对象。它没有实现 `Hero.Doom`，所以死因在伤害结算完以后登记，那时英雄的死亡流程已经走完。
- 炸到的地上的物品不受影响。敌我不分，投掷的人自己也会受伤。
- 来源：`Generator` 的杂项大类；军械库的奖品，这里另外调用一次 `random`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L190-L192) [ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#prize:66-67)

### Honeypot：蜂蜜罐

[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#Honeypot) 能堆叠，默认动作是投掷，价格按数量算。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#isUpgradable,isIdentified,price,info)

- 多一个动作「打碎」：先放抬手动作，在脚下打碎，再取出一个，再花掉投掷的时间并交出回合。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#AC_SHATTER,actions,execute) 投掷时落在深坑里按普通物品处理，否则打碎。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#onThrow)
- `shatter`：播放声音，看得见时溅出蜂蜜。落点有角色时，在上下左右四格里找能走并且没有角色的，随机挑一格；一格都没有时不出蜜蜂，罐子照样没了。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter) 只有落点有角色、并且有空格时才取随机数。落点没有角色时直接用落点，不检查能不能走。
- 造蜜蜂：等级是当前深度，生命先由 `spawn` 算出上限再补满，设位置，加进关卡，再加一个把它从落点推到新位置的动画，图从透明变成不透明。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:100-113) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#spawn) 没有推开时，推动的起点和终点相同，也照样加。
- 来源：`Generator` 的杂项大类；花园房间有一半机会放一个。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L192) [GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:38-39)

## 四种小包

都继承 `Bag`，各自只收一类物品，价格是固定值。[Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#Keyring,grab,price,info) [ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#ScrollHolder,grab,price,info) [SeedPouch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/SeedPouch.java#SeedPouch,grab,price,info) [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#WandHolster,grab,price,info) 收进、搬移、装满以后怎样，见[Bag](items-base.md#bag装物品的物品)。

| 小包 | 收什么 | 从哪来 |
|---|---|---|
| `Keyring` 钥匙串 | 三种钥匙 | 开局发 [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon:116-116) |
| `SeedPouch` 种子袋 | 种子 | 第 6 层商店 [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:98-98) |
| `ScrollHolder` 卷轴筒 | 卷轴 | 第 11 层商店 [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:105-105) |
| `WandHolster` 法杖袋 | 法杖 | 第 16 层商店 [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:112-112) |

- 判断收不收用 `instanceof`，子类都算。
- **法杖袋**多做两件事。放进背包成功以后，给里面每根法杖接上充能；从背包取出时，让每根法杖停止充能，但没有调用父类，主人留着没清。[WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#collect,onDetach) 刚搬进来的法杖在 `Wand.collect` 里已经接上了，第二次不起作用。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#charge) 真正需要这一步的是袋子里原来就有法杖的时候：读档，或者整个袋子丢下再捡起。说明里的容量读的是 `size`。[WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#info:67-68)
- 燃烧、冰冻、偷窃都只从背包最外层随机挑一件，所以放在小包里的卷轴不会烧掉；卷轴筒的说明写了这一点。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:79-79) [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:42-42) [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#steal:121-121) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#randomUnequipped)
- 复活时小包不是 `unique`，连同里面的物品一起丢。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:176-178)
- 外面按类判断的地方：徽章认除钥匙串以外的三种；[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateAllBagsBought) 背包窗口按固定的次序找四种小包做标签页，并给每种配图标；[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#WndBag:121-126,icon:272-282) 选种子时直接打开种子袋；[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#seedPouch) 禁止草药的挑战把种子袋换成金币，禁止卷轴的挑战把卷轴筒换成金币。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:550-558)

## 五种食物

都继承 `Food`，吃的流程和职业加成见[Food](items-base.md#food食物)。`energy` 用饥饿状态的两个常量算，在造对象时取值。价格都按数量算。

### ChargrilledMeat：烤肉

[ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#ChargrilledMeat) 没有额外效果。[ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#info,price) 静态方法 `cook` 用一份神秘的肉造出同样数量的烤肉，不改原来的。[ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#cook) 调用它的只有地上那堆物品着火。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:226-227) 英雄身上着火时不用它，而是取出一份肉、直接造一个，放不进背包就落在脚下。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:87-96)

### FrozenCarpaccio：冻肉片

[FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#FrozenCarpaccio,info,price) `cook` 和烤肉的一样，由地上那堆物品冻住时调用；英雄被冻住时直接造一个。[FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#cook) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#freeze:266-267) [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:42-50)

吃完以后取一次随机数，五种结果机会相同：[FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#execute)

- 隐身，用带时长的 `affect`，时间累加。
- 树皮，等级是生命上限的四分之一，整数除法；已有的等级更高时不变。[Barkskin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Barkskin.java#level:48-52)
- 去掉中毒、残废、虚弱、流血。
- 回血，生命上限的四分之一，整数除法，不超过上限；生命满时只发日志。
- 第五种什么也没有，也不发日志。

### MysteryMeat：神秘的肉

[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#MysteryMeat) 吃完的那句话和默认的不同。[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#info,price) 吃完以后取一次随机数，五种结果机会相同：[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute)

- 着火。
- 定身，时长借用麻痹的计算。
- 中毒，时长是系数乘生命上限再除以 5，系数是小数，所以不截断。[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute:59-59)
- 减速。
- 第五种什么也没有。

定身和减速用 `prolong`，不累加。四种时长都受元素之戒影响，由各状态的静态方法算。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#duration) [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#duration) [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#durationFactor) [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#reignite)

来源是怪物掉落：螃蟹、蜘蛛的掉落物是造怪物时就造好的一个对象，食人鱼必掉，蝎子自己写掉落。[Crab.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Crab.java#L39) [Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#L46) [Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#die:81-81) [Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#dropLoot:96-96) 它在 `Generator` 的食物表里，权重是 0。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L158-L162)

### OverpricedRation 和 Pasty

- `OverpricedRation` 填得少、卖得贵，每家商店两份。[OverpricedRation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/OverpricedRation.java#OverpricedRation,info,price) [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:143-144)
- `Pasty` 填得多，来自 `Generator` 的食物表。[Pasty.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Pasty.java#Pasty,info,price) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L160)

## 三种钥匙

都继承 `Key`，造的时候记下当前层数，见[Key](items-base.md#key钥匙)。找钥匙要求类完全相同、层数相同。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getKey)

- **`GoldenKey`** 开上锁的箱子和水晶箱。[GoldenKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/GoldenKey.java#GoldenKey,info) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest:623-632) 由宝库房间加进这一层的待放物品。[VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#paint:46-46,paint:57-57)
- **`SkeletonKey`** 开锁着的出口。[SkeletonKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/SkeletonKey.java#SkeletonKey,info) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actUnlock:675-677) 五个头目死的时候各掉一把。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#die:202-202) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#die:100-100) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#die:131-131) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#die:141-141) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#die:149-149) 后四个头目层覆盖了 `drop`：第一次有骷髅钥匙落地时打开竞技场的门，所以造它并放到地上这件事本身会改变地形。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#drop:331-343) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#drop:245-245) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#drop:207-207) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#drop:206-206)
- **`IronKey`** 开锁着的门。[IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#IronKey,info) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actUnlock:671-673) 八种房间和天狗层会放。[ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#paint:62-62) [CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#paint:43-43) [LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:68-68) [LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#paint:75-75) [PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint:57-57) [StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#paint:42-42) [TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint:59-59) [VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#paint:67-67) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#createItems:290-290) 全名写着是第几层的钥匙。[IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#TXT_FROM_DEPTH,toString)

铁钥匙还维护一个静态计数 `curDepthQuantity`，表示背包里有几把当前层的铁钥匙，给状态栏显示。[IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#curDepthQuantity) [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#update:229-235)

- 放进背包成功、层数是当前层、英雄存在时，重新数一遍。[IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#collect) 从背包取出时也重新数，但没有检查英雄是不是 `null`。[IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#onDetach) 数的办法在 `Belongings` 里。网页版换层和读档以后由 `src/logic/LevelChange.ts` 的 `enterLevel()` 调用 `countIronKeys`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#countIronKeys)
- 换层和读档以后靠状态栏创建时再数一次，这一步在界面里。[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#createChildren:115-115) 计数不进存档。
- 读档恢复背包时层数是 -1，英雄是 `null`，不会数。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:462-463)

## 七种任务物品

### CorpseDust：尸尘

[CorpseDust.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/CorpseDust.java#CorpseDust) 唯一，造出来就有诅咒，并且已知。[CorpseDust.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/CorpseDust.java#isUpgradable,isIdentified,info) 诅咒对背包里的物品没有别的作用，但有两个后果：放进遗骨里，打开时会出现怨灵；[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:120-132) 读解咒卷轴时它算一件被解咒的物品。[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead:48-48) 老魔杖匠的任务把它放进一堆看不见的遗骨，没有合适的就新造一堆。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#placeItem:336-356) 按类查找。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#checkItem:332-332)

### DarkGold：黑金矿石

[DarkGold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DarkGold.java#DarkGold) 唯一、能堆叠，价格等于数量。[DarkGold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DarkGold.java#isUpgradable,isIdentified,info,price) 只由鹤嘴锄挖出来。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#call:111-111) 铁匠要够数才收，收的时候整堆拿走，多出来的不退。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:131-141)

### DriedRose、DwarfToken、RatSkull

- **干枯的玫瑰**：唯一，不能卖。[DriedRose.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DriedRose.java#DriedRose,isUpgradable,isIdentified,info) 幽灵的任务里杀怪时按概率掉落，交任务时按类查找。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#processSewersKill:304-304,interact:372-372) 它换过包，旧类名登记过别名。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:69-71)
- **矮人徽记**：唯一、能堆叠，能卖。[DwarfToken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DwarfToken.java#DwarfToken,isUpgradable,isIdentified,info,price) 小恶魔的任务里每杀一个目标掉一个，够数以后整堆拿走。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#process:240-240,interact:122-124) [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#takeReward)
- **巨鼠头骨**：唯一，能卖，价格是固定值，不乘数量，因为它不能堆叠。[RatSkull.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/RatSkull.java#RatSkull,isUpgradable,isIdentified,info,price) 恶臭巨鼠死的时候掉。[FetidRat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/FetidRat.java#die:79-79) [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact:406-406)

### PhantomFish：幻影鱼

[PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#PhantomFish) 唯一。[PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#isUpgradable,isIdentified,info) 能吃，但不是 `Food`：不填饥饿，不计入吃东西的统计和徽章，也没有职业加成，禁食挑战不会换掉它。[PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#AC_EAT,TIME_TO_EAT,actions)

吃的次序：取出，操作动作，设成忙，两种声音，发日志，加隐身，花时间。[PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#execute) 要等动作放完。隐身时间会累加。

老魔杖匠的任务随机试一百次找水面，找到就放成隐藏的一堆；都没找到就放在普通格子上，这时不隐藏。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#placeItem:376-394)

### Pickaxe：鹤嘴锄

[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#Pickaxe) 唯一，直接继承 `Weapon`，所以能装备。力量要求、最小和最大伤害都是自己的固定值，不随等级变。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#min,max) 默认动作是挖矿。不能升级，总是已鉴定，说明是固定的一段，不列武器数据。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#isUpgradable,isIdentified,info)

- `proc` 覆盖父类而且不调用它：没有附魔效果，不累计鉴定，不耗耐久。它只看一件事：还没有沾血，打的是蝙蝠，并且对方现在的生命不大于这次伤害，就沾上血，刷新快捷栏。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#proc,bloodStained) 这时伤害还没有扣。
- 沾血存进存档，键名 `bloodStained`，在父类之后写、之后读；沾血时发光，覆盖了武器按附魔发光的规则。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#BLOODSTAINED,storeInBundle,restoreFromBundle,BLOODY,glowing)
- 挖矿：层数不在矿洞的范围内，或者四周没有矿脉，都只发日志，不花时间。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#AC_MINE,actions,TXT_NO_VEIN) [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute:87-90,execute:132-132) 不要求装备着。
- 有矿脉时取 `NEIGHBOURS8` 次序里的第一格，花时间、设成忙，放攻击动作。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute:92-100) [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#TIME_TO_MINE) 动作放完才依次：特效和声音，把矿脉改成普通的墙，造一块黑金收进背包、放不下就落在脚下，没有饿坏时消耗一点饱食度，最后结束操作。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#call:103-125)
- 收进背包时父类的 `doPickUp` 又花一次捡东西的时间并交出回合；放不下时没有这一份。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp)
- 来源是铁匠：接任务时造一把给英雄。交任务时按类查找，正装备着就先卸下；杀蝙蝠的任务看 `bloodStained`。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#onBackPressed:98-103,interact:112-125,interact:130-145)

## 网页版要处理的地方

只列事实，写法由统一的约定决定。

**要等玩家回答的**：护甲工具包选护甲；磨刀石选武器，再选配重；精通之书选子职业。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#execute:62-62) [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#execute:66-66,onSelect:120-120) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#read) 等的时候要留着 `curUser` 和物品自己。

**要等画面放完的**：火把、露水瓶、信标的设置、护甲工具包、磨刀石、精通之书、幻影鱼、各种食物，规则在动作之前已经生效，放完只交出回合。挖矿不同，改地形和拿黑金都在放完以后。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute:100-126) 炸弹和蜂蜜罐的投掷用 `Item.cast` 的等待。

**写在界面里的规则**：

- 护甲工具包能选什么、磨刀石能选什么。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:389-390)
- 磨刀石的选项按现在的配重筛选。磨刀石的窗口就写在 `Weightstone.java` 里，窗口归界面，筛选归规则。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#WndBalance:154-154,WndBalance:168-168)
- 换层、读档以后重新数铁钥匙（网页版的 `countIronKeys` 现在在 `src/logic/LevelChange.ts` 的 `enterLevel()` 里调用）。[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#createChildren:115-115)
- 护符页的「结束」：登记胜利、删存档、决定去哪一页。[AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#create:67-74)
- 信标通过过场页的静态字段传层数和位置。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:138-140)

**会成环的 import**：

- 基类或被到处引用的文件用到了这里的类：`Heap` 用烤肉、冻肉片、神秘的肉；`Level` 用金币、种子袋、卷轴筒；`Badges` 用三种小包；`Dungeon` 用重生十字章；`Hero` 用护符、重生十字章、露水瓶、三种钥匙；`Belongings` 用铁钥匙；`Burning`、`Frost` 用三种肉。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn:226-227,freeze:266-267) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:541-558) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateAllBagsBought:482-487) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail:585-585) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest:625-625,actUnlock:673-673,actUnlock:677-677,actAscend:737-737,die:1145-1145,die:1154-1154) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#countIronKeys:123-127)
- 这里的类反过来用到：蜂蜜罐造蜜蜂；信标用闪现法杖的静态方法；鹤嘴锄用蝙蝠和黑金；精通之书用狂怒；烤肉、冻肉片的 `cook` 只把神秘的肉当类型和读数量。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:101-101) [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:134-134) [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#call:111-111,proc:153-153) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose:142-143)

**加载时就要取值的静态字段**：露水瓶、信标、鹤嘴锄的发光颜色，各造一个 `Glowing` 对象；露水瓶的指数。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#WHITE,POW) [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#WHITE) [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#BLOODY) 其余常量都是字面量。食物的 `energy` 在造对象时才读 `Hunger` 的常量。

**同名的成员**：`ArmorKit` 私有的 `upgrade(Armor)` 和 `Item.upgrade()` 重名；`Gold` 有两个构造函数，要能不带参数造；`LloydsBeacon` 的字段 `returnDepth`、`returnPos` 和过场页的静态字段同名。

**逻辑里要登记编号的类**：本文全部 30 个物品类都会进存档。`Weightstone.WndBalance` 是窗口，不进。

## 可以并行移植的小组

前提是各自的父类已经移植。组和组之间没有运行时的依赖，除了注明的。

| 组 | 文件 | 另外需要 |
|---|---|---|
| 食物 | `ChargrilledMeat`、`FrozenCarpaccio`、`MysteryMeat`、`OverpricedRation`、`Pasty` | 十来个状态类 |
| 钥匙和小包 | `GoldenKey`、`IronKey`、`SkeletonKey`、`Keyring`、`ScrollHolder`、`SeedPouch`、`WandHolster` | `Belongings`、`Scroll`、`Plant.Seed`、`Wand` |
| 简单的任务物品 | `CorpseDust`、`DarkGold`、`DriedRose`、`DwarfToken`、`RatSkull`、`PhantomFish` | `Invisibility` |
| 鹤嘴锄 | `Pickaxe` | `DarkGold`、`Weapon`、`Bat` |
| 简单的工具 | `Ankh`、`Torch`、`Gold`、`DewVial` | `Light` |
| 炸弹和蜂蜜罐 | `Bomb`、`Honeypot` | `Bee`、关卡的 `destroy` |
| 要选择的工具 | `ArmorKit`、`Weightstone`、`TomeOfMastery` | `ClassArmor`、提问的接口 |
| 切换页面的 | `Amulet`、`LloydsBeacon` | 存档、换层的接口、闪现法杖的 `appear` |

`Gold` 最先被别人用到，应当最早做。`GoldenKey`、`SkeletonKey`、`Ankh` 和五种简单的任务物品只有数据和固定返回值，可以放在一个人手里一次做完。

## 容易写错的地方

- 满瓶露水算出来的回血量是生命上限加 1，不是正好等于上限：幂的结果比 20 大一点点，向上取整多出 1。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#execute:93-93) 平时被「缺的生命」限制住，看不出来；濒死时生命可能是负数，缺的生命比上限多，这时能多回 1 点。照原式用双精度算，不要化简成「满瓶等于上限」。
- 露水瓶的「喝」用 `equals` 比较，护甲工具包等用 `==`，两种写法结果相同，都写成 `===`。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#execute:89-89) [ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#execute:59-59)
- `Gold` 的构造函数参数是 0 时要得到 0，不能用 `value || 1` 这种写法。
- `Gold.actions` 返回新的空列表，不能返回共用的常量，调用方可能往里加。
- 炸弹先烧地形再结算伤害，角色按 `NEIGHBOURS9` 的次序结算；英雄先死时后面的格子照样处理。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow:59-86)
- 炸弹的伤害写成 `Random.Int(a, b) - Random.Int(dr)`，左边先取。`Random.Int(0)` 不取随机数，不能改成总是取。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow:74-74)
- 蜂蜜罐先打碎、后取出，火把先花时间、后取出，护甲工具包先取出、后花时间，都照原来的次序。
- 蜂蜜罐挑位置只看四个方向，不是八个。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:90-90)
- 神秘的肉中毒的时长不截断，冻肉片的树皮等级和回血要截断。[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute:59-59) [FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#execute:56-56,execute:68-68)
- `MysteryMeat` 和 `FrozenCarpaccio` 先完整执行父类的吃，再取随机数。法师吃东西会给法杖充能，战士会回血，都在随机结果之前。
- 信标写过场页的字段之后才能 `reset`。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:138-142)
- 护符的父类 `doPickUp` 要先成功；统计里已经得到过的，再捡起不切换页面。[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#doPickUp:64-73)
- 鹤嘴锄比较的是还没扣伤害的生命，用「不大于」。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#proc:153-153)
- 鹤嘴锄的「拿黑金」用 `Dungeon.hero`，其余用执行动作时的英雄，两者是同一个对象。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#call:112-112,call:115-118)
- 铁钥匙的 `onDetach` 在从列表里删掉以后才调用，重新数的时候不含自己。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detachAll)

## 原版行为的问题

照原版移植，要改的话单独提交。

- 普通层用重生十字章复活时，本意是保留全部钥匙（传给 `resurrect` 的层数是 -1），实际钥匙串不是 `unique`，连里面的钥匙一起丢光。已经捡到的钥匙对应的锁着的门和箱子再也打不开。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect) [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon)
- 濒死时自动喝满瓶露水，如果这一击超出的伤害比生命上限还多，喝完生命仍然不大于 0，露水用掉了，人还是死。[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#autoDrink) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:275-284) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1145-1149)
- 信标返回同一层时不检查记下的格子上有没有角色，可能和别的角色重叠在一格。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:132-136) 返回别的层也不检查。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#returnTo)
- 信标在头目层用不了，却花掉时间；被旁边的角色挡住时不花。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:103-114)
- 钥匙串有价格，能卖给商店，里面的钥匙一起没了；其他小包也一样，里面的物品不算钱。[Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#price) [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell)
- 整个钥匙串被卖掉、丢下或偷走时，里面的铁钥匙不会各自收到通知，状态栏的钥匙数不变，直到下一次重新数。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#onDetach) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detachAll)
- 背包里的「再精通之书」读档后变名字。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#L49)
- 磨刀石会补满耐久，说明没有写。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#apply:89-89)
- 幻影鱼和干枯的玫瑰等任务物品是 `unique`，任务结束后没有交出去的会一直留着；价格是 0 的卖不掉，只能丢下。
