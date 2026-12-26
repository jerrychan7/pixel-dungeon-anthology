# 写在窗口和场景里的规则

原版有一部分游戏规则写在 `windows`、`scenes`、`ui` 这三个界面包里。本文逐条写清这些规则：什么时候触发、按什么次序做、改了哪些逻辑状态，方便把它们搬进逻辑。界面长什么样不写，也不要求覆盖这些类的全部成员。

规则搬到哪个文件、怎样向玩家提问，由[游戏逻辑的代码怎么写](../../architecture/logic-core.md#向玩家提问)统一定。规则代码怎样等画面、怎样停住世界，见[游戏逻辑怎样调用画面、界面和平台](logic-to-view-calls.md)。

## 总表

| 规则 | 写在哪里 | 改了哪些逻辑状态 |
|---|---|---|
| [哪些物品能选](#选物品的窗口) | `WndBag` | 长按时改快捷栏 |
| [对物品做动作](#对物品做动作) | `WndItem` | 由动作决定 |
| [卖](#卖)、[买](#买) | `WndTradeItem` | 背包、金币、累计金币、物品堆、英雄的时间、徽章 |
| [领奖](#领奖) | `WndSadGhost`、`WndWandmaker`、`WndImp` | 背包、物品是否已知、关卡里的角色、任务进度、日志簿 |
| [铁匠重铸](#铁匠重铸) | `WndBlacksmith` | 只收集两件物品，改动都在 `Blacksmith.upgrade` |
| [选职业专精](#选职业专精) | `WndChooseWay` | 只传回选择，改动都在 `TomeOfMastery.choose` |
| [复活](#复活) | `WndResurrect`、`InterlevelScene` | 使用次数、英雄、关卡、排行榜 |
| [开局](#开局) | `StartScene`、`WndGame`、`WndChallenges` | `Dungeon.hero`、挑战、故事 |
| [换层](#换层) | `InterlevelScene` | 几乎全部 |
| [到达以后的结算](#到达以后的结算) | `GameScene.create` | 英雄、怪物、物品堆、植物、掉落列表、徽章、故事 |
| [把东西放进关卡](#把东西放进关卡) | `GameScene.add` | 关卡的怪物、行动者、占住的格子 |
| [点格子和取消](#点格子和取消) | `GameScene`、`CellSelector` | 英雄的当前动作和休息 |
| [工具栏和几个按钮](#工具栏和几个按钮) | `Toolbar`、`AttackIndicator` 等 | 英雄的动作 |
| [快捷栏](#快捷栏) | `QuickSlot` | 两个位置的值，写进存档 |
| [存档的时机](#存档的时机) | `GameScene`、`WndGame` | 存档文件 |
| [护身符页和结局页](#护身符页和结局页) | `AmuletScene`、`SurfaceScene` | 胜利、徽章、删存档 |
| [别的小处](#别的小处) | `WndStory`、`WndJournal`、`StatusPane`、`WndRanking` | 见正文 |

## 窗口关掉和执行规则谁先谁后

世界不会因为开着窗口停住，见[世界停住的几个例外](logic-to-view-calls.md#世界停住的几个例外)。关窗口自己又可能触发规则，所以先后有影响：

| 窗口 | 次序 |
|---|---|
| 任务对话、选项窗口 | 先关，再执行所选的 [WndQuest.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndQuest.java#WndQuest:58-64) [WndOptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndOptions.java#WndOptions:52-58) |
| 选物品，选中一件 | 先关，再通知选中了什么 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onClick:413-424) |
| 选物品，没选就关 | 先通知 `null`，再关 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onBackPressed) |
| 对物品做动作 | 先执行，再关物品窗口，再关背包窗口 [WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem:75-79) |
| 卖 | 先卖，再关；关的时候重新打开选物品窗口 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem:67-70,hide) |
| 买 | 先关，再买 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem:129-132) |
| 重铸 | 先重铸，再关 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith:95-98) |
| 选专精、领小恶魔的戒指、复活 | 先关，再执行 [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay:45-48) [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#takeReward) [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect:66-73) |

返回键、点窗口外面都走 `onBackPressed`，默认就是关掉。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#Window:56-66,onBackPressed) 按窗口上的「算了」按钮走的是 `hide`，不经过 `onBackPressed`。`GameScene.show` 打开窗口前先取消正在进行的选格子。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#show) 换戒指的窗口直接加进场景，不取消。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip:130-147)

## 选物品的窗口

哪些物品能选，由范围决定。没有名字的占位格子一律不能选。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:381-396)

| 范围 | 条件 |
|---|---|
| `ALL` | 全部 |
| `UNIDENTIFED` | 还没有完全鉴定 |
| `UPGRADEABLE` | 能升级 |
| `QUICKSLOT` | 有默认动作 |
| `FOR_SALE` | 价格大于 0，并且没穿在身上，或者没被诅咒 |
| `WEAPON` | 近战武器或者回旋镖 |
| `ARMOR` | 护甲 |
| `ENCHANTABLE` | 近战武器、回旋镖、护甲 |
| `WAND` | 法杖 |
| `SEED` | 种子 |

[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#Mode,ALL,UNIDENTIFED,UPGRADEABLE,QUICKSLOT,FOR_SALE,WEAPON,ARMOR,ENCHANTABLE,WAND,SEED)

- `FOR_SALE` 判断诅咒时读的是真实的值，不看玩家知不知道。穿着的物品选不了，等于告诉玩家它被诅咒。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:386-386)
- 四件装备总是列出来，背包里的金币也列出来，范围是 `ALL` 时可以点。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#placeItems)
- 先打开哪个包：选种子时有种子袋就开种子袋；其他范围和上次相同，并且上次的包还在身上，就开上次的，否则开背包。这条用于菜单键和逻辑、快捷栏、铁匠要选物品时；工具栏的背包按钮不看上次的包，固定打开背包（主包）。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#createChildren:98-101) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#onMenuPressed) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem:596-605) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#lastBag:139-151,seedPouch) 换标签页只是换一个包，不通知监听器。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onClick:225-228)
- 没有监听器时，长按一件有默认动作的物品，把它放进**第一个**快捷栏。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onLongClick)

## 对物品做动作

英雄活着，并且窗口是从背包里打开的，才列出动作；死后和排行榜里只能看。[WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem:70-95) 点动作就调用 `item.execute(英雄, 动作)`。动作的名字有的用 `==` 比较，传回去的必须是 `actions` 给出的那个字符串。

背包按钮只在英雄准备好时能点，死后也能点。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#update:146-158) 但是窗口已经开着时，不再检查英雄是不是准备好。

## 卖

入口：和店主说话，见 [Shopkeeper](npcs-list.md#shopkeeper店主)。

**价格。** 就是物品的 `price()`，和层数、议价戒指无关。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem:63-68) `price()` 是整堆的价格，见[价格](items-base.md#价格)。数量不是 1 时有「卖一件」和「全卖」两个选择，按钮上单价是整堆的价格整数除以数量。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem:77-97)

**全卖**的次序：[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell)

1. 穿在身上的先卸下，不放进背包，花掉卸下的时间。因为诅咒卸不下来时，整个取消；选物品时已经排除了穿着的诅咒物品，所以这只是兜底。
2. 从背包或者里面的小包里整堆取出。
3. 算价格。
4. 造一份金币，调用它的 `doPickUp`：金币增加，**累计金币也增加**，检查金币徽章，花掉一次捡起的时间。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#doPickUp)
5. 写日志。

**卖一件**：数量不大于 1 时等于全卖。否则取出一件，这一件是新造的对象，价格按它算；后面和上面第 4、5 步一样。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sellOne) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:216-228)

**卖完以后。** 不管卖了、取消了还是没卖成，关掉交易窗口都会关掉下面的选物品窗口，再重新打开一个。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#hide) 要停下来，得关掉选物品窗口。这时英雄可能还在忙，怪物照常行动；窗口开着就能接着卖，不检查英雄有没有准备好、店主还在不在、英雄死没死。

改的状态：背包、装备、`Dungeon.gold`、`Statistics.goldCollected`、金币徽章、英雄的时间、快捷栏的显示。

## 买

**入口。** 点一个正在出售的物品堆：只有一件并且价格大于 0 时是买，否则当成普通的捡东西。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:988-992) 走到上面或者旁边时再检查一次类型和件数，打开购买窗口。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actBuy) 查看格子时也用同一个窗口，但没有购买按钮。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#onSelect:209-210)

当成捡东西有几个结果：

- 货架上的物品被挑战换成了金币时，金币的价格是 0，可以直接捡走，金额是原物品的卖价。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:541-559) [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#paint:77-77)
- 灭绝卷轴把全层正在出售的物品堆都改成普通物品堆，整间店可以白拿；店主同时死去。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:88-102)
- 往货物上扔一件别的东西，这一堆就有两件，点它变成捡东西；先捡回来的是扔上去的那件，剩下一件以后又要买。扔上去的是同一种能堆叠的物品时会合成一件，要连它一起买。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:167-187) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actPickUp:572-575)

**价格。** `price() * 5 * (层数 / 5 + 1)`，层数的除法取整；身上有议价戒指的状态，并且价格不小于 2，就再整数除以 2，不看戒指的等级。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#price) 金币不够时按钮不能点。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem:135-135) 执行时不再检查。

**成交**的次序：[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#buy)

1. 从物品堆取出物品。堆空了就从关卡里移除。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#pickUp)
2. 再算一次价格，从金币里减掉。
3. 写日志。
4. 调用物品的 `doPickUp`，放得下就花掉捡起的时间。
5. 放不下就放回原来的格子，不花时间。这时是普通物品堆，已经付过钱，以后随便捡。

改的状态：`Dungeon.gold`、关卡的物品堆、背包、英雄的时间；买袋子时还有徽章，由袋子放进背包的代码判定。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#collect)

## 领奖

三个窗口都是关掉以后再执行，不选就关掉时什么也不改，可以再来。共同的做法：放进背包，成功就写得到物品的日志、花掉捡起的时间；放不下就掉在**任务角色**的脚下，不花时间。

| 次序 | 幽灵 [WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#onSelect) | 法杖匠 [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#onSelect) | 小恶魔 [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#takeReward) |
|---|---|---|---|
| 1 | 有任务物品就取走一件；诅咒任务没有 | 取走一件任务物品 | 取走全部矮人徽记 |
| 2 | 第一个选项是武器，第二个是护甲 | 第一个是攻击用的，第二个是别的 | 只有戒指 |
| 3 | 不鉴定 | 鉴定 | 鉴定 |
| 4 | 放进背包，或者掉在脚下 | 同左 | 同左 |
| 5 | 道别 | 道别，带职业或者专精的名字 | `flee`：道别、移除、死亡动画 |
| 6 | `die` | `destroy`，再放死亡动画 | |
| 7 | 任务的 `complete` | 同左 | 同左 |

- 幽灵走 `die`，英雄看不见它时会多一条远处有东西死了的日志。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#die:366-368)
- `complete` 会把奖励清成 `null`，所以最后才调用。没选的那件随之消失。

## 铁匠重铸

窗口只负责收集两件物品：[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#onSelect:110-124)

1. 两个格子各点一次，用 `UPGRADEABLE` 范围选物品。[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith:73-89) 没选就关掉时格子不变。
2. 两个都有了以后，每次改动都用 `Blacksmith.verify` 检查，不行就说明理由，并让重铸按钮不能点。
3. 点重铸，调用 `Blacksmith.upgrade`，再关窗口。这时不再检查。[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith:94-100)

选好的物品还在背包里，可以被选进两个格子，由检查拦住。检查的次序和重铸的规则见[重铸的规则](npcs-list.md#重铸的规则)。

## 选职业专精

- 由精通之书打开。英雄还没有专精时两个都列出来；已经有一个时只问要不要换成另一个。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#read) 被致盲时打不开。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#execute:66-69)
- 选了就关窗口，调用 `tome.choose`；取消、关掉什么也不改，书还在。[WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay:43-68,WndChooseWay:86-101)
- `choose` 的次序：取走书；花时间并设成忙碌；改 `subClass`；放操作动作、声音、图标、光点；写日志；选了狂战士并且生命不超过上限乘暴怒的界限时，马上加上暴怒。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose)

## 复活

死亡到打开窗口之间的规则见[死亡和胜利](dungeon-and-badges.md#死亡和胜利)。

窗口打开时把自己和死因记在静态字段里，销毁时清掉前者，死因留着。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#instance,causeOfDeath,WndResurrect:49-50,destroy) 返回键不起作用。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#onBackPressed)

- **选「是」：** 关窗口；复活次数加一；过场方式设成 `RESURRECT`；切换到过场页。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect:66-73)
- **选「否」：** 关窗口；提交一次失败；再执行 `reallyDie`。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect:80-85) 死因可能记错，见[原版行为的问题](dungeon-and-badges.md#原版行为的问题)。
- **没回答就切到后台：** 关窗口，直接 `reallyDie`，不提交排行榜。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-445)

过场页里的复活：[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect)

1. 整理时间。
2. 首领层：英雄的 `resurrect` 带当前层数，丢掉这一层的钥匙；层数减一；重新生成这一层，落在入口。
3. 其他层：`resurrect` 传 -1；重置本层的怪物，落在入口。物品堆、地形都不变。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#resetLevel) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#reset)

`resurrect` 做什么见 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resurrect) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect) 和[英雄调研](hero.md)。没穿在身上、又不是必须保留的物品都会丢掉，钥匙另按层数判断。用掉的重生十字章也是这样没的，不是单独扣一个。[Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#L25-L28) 身上有几个都一起没。

这期间游戏文件已经删掉、关卡文件还在。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1161-1161) 到下一次 `saveAll` 之前程序被关掉，这一局就没了。

## 开局

### 选职业页

- 进页面先读徽章。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#create:97-97)
- 女猎手要有打败第三个首领的徽章，没有时不显示开始和继续。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#create:205-205,updateClass:263-297)
- 挑战要有胜利徽章才能打开设置。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onClick:508-519) 每一项对应一位，关掉窗口时合成一个数存进设置；只读打开时不存。[WndChallenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChallenges.java#onBackPressed,WndChallenges:57-61) 这份设置一直保留，下一局也用。
- 一开始选中上次玩的职业。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#create:227-228) 上次玩的职业在每次进地牢场景时存进设置。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:122-122) `curClass` 是静态字段，开局和继续都用它。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#curClass)
- 这个职业有存档时显示层数、等级，可以继续；开新局要先确认。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#updateClass:267-281) [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onClick:131-145) 摘要第一次用时从文件读，以后用内存里的。[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check)
- 继续：过场方式设成 `CONTINUE`，切换到过场页。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onClick:151-154)

### 开新局

`startNewGame`：[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#startNewGame)

1. `Dungeon.hero` 设成 `null`，过场页靠它知道要开新局。
2. 过场方式设成 `DESCEND`。
3. 从来没开过局时，把「要看介绍」设成假，先去介绍页，关掉故事窗口再去过场页；否则直接去过场页。[IntroScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/IntroScene.java#create:37-43)

确认以后**不删旧存档**。旧的游戏文件要到新局第一次存档时才被覆盖，关卡文件则在每次离开那一层时覆盖。在那之前关掉程序，读到的还是旧的一局。如果新局已经下过楼，前几层的关卡文件却是新局的，两局会混在一起。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:210-224) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveLevel)

真正初始化在过场页里做：[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:209-216)

1. `Dungeon.init`，次序见[开新局](dungeon-and-badges.md#开新局)。
2. `noStory` 是真时，把第一章记成已经看过，再把它设回假。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#noStory)
3. 清空屏幕上的日志。[GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#wipe)
4. 接着走下楼的后半段：生成第一层，切换过去。

### 死后从菜单重新开始

只有英雄死了菜单里才有。`Dungeon.hero` 设成 `null`；把**这一局**的挑战写回设置；过场方式设成 `DESCEND`；`noStory` 设成真，不再放第一章的故事；切换到过场页。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:71-83) 职业沿用 `curClass`。

旁边的「排行榜」按钮也把过场方式设成 `DESCEND`，再切换到排行榜页。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:86-92) 从那里再开局或者继续，都会重新设过场方式，所以没有影响。

## 换层

### 参数

过场页用静态字段接收参数，调用方先写好再切换场景：[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#mode,returnDepth,returnPos,noStory,fallIntoPit)

| 方式 | 谁设 | 切换之前还做了什么 |
|---|---|---|
| `DESCEND` | 下楼 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actDescend:709-717)；开新局 | 清掉当前动作；没在挨饿时扣一次饱食度 |
| `ASCEND` | 上楼 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:748-756) | 同上 |
| `FALL` | 掉进深坑 [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:71-80) | 中断动作；从地板薄弱的房间掉下去时 `fallIntoPit` 是真 |
| `RETURN` | 信标 [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:138-142) | 先抄下目标层和格子，再清空信标 |
| `RESURRECT` | 复活窗口 | 见[复活](#复活) |
| `CONTINUE` | 继续游戏；护身符页选留下 [AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#onBackPressed) | 无 |
| `NONE` | 到达以后设回来 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:318-318) | |

[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#Mode,DESCEND,ASCEND,CONTINUE,RESURRECT,RETURN,FALL,NONE)

目标层和当前层相同时，信标不经过过场页，直接传送。[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:132-136)

### 过程

每种方式都先恢复物品生成器的大类权重，[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:116-116) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#reset) 再调用 `Actor.fixTime`：英雄在行动者里时把经过的时间加进总时长，再把所有行动者的时间减到从 0 开始。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#fixTime) 然后：

| 方式 | 次序 | 落点 |
|---|---|---|
| 下楼 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend) | 不是开新局就存当前层；当前层数**不小于**最深层数就生成新层，否则层数加一、读那一层 | 入口 |
| 掉落 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#fall) | 同上，总是先存 | `fallIntoPit` 是真用坑底房间，否则随机格子 |
| 上楼 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#ascend) | 存当前层，层数减一，读 | 出口 |
| 信标 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#returnTo) | 存当前层，层数设成目标，读 | 记下的格子 |
| 继续 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore) | 清空屏幕上的日志，读游戏文件，读那一层 | 存档里英雄的位置 |
| 复活 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect) | 见[复活](#复活) | 入口 |

- 生成新层时层数由 `newLevel` 加一，读旧层时由过场页加一，不能两处都加。
- 存当前层要在改层数之前，因为文件名里有层数。
- 落点是 -1 时，`switchLevel` 改用出口。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:266-266) 掉进随机格子总是返回 -1 的层，或者普通层连续十次没找到位置，都会落在出口。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#randomRespawnCell)
- 坑底房间不存在时也用随机格子。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#pitCell)
- 旧地图放大过时，信标和继续的落点要换算。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#adjustPos) 上下楼不用，入口和出口在读关卡时已经换算过。
- 读档以后层数是 -1，就用最深层数，落在出口。这是给旧存档用的。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore:272-274)

只存关卡文件，不存游戏文件，见[各种换层怎么调用](dungeon-and-badges.md#各种换层怎么调用)。

### 出错

任何异常都被捕获，显示一句话，关掉以后回到选职业页。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:144-152,update:193-202) 已经改过的状态不恢复，例如层数已经减了一。过场途中返回键不起作用，切到后台也不存档：只有地牢场景的 `pause` 会存。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#onBackPressed) [Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#pause)

## 到达以后的结算

`GameScene.create` 在换层以后创建画面，规则夹在里面。搬进逻辑时次序是：[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create)

1. 把职业记成上次玩的。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:122-122)
2. 已经拿到护身符时，全层的怪物都被叫向英雄。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:169-174) 任务角色不理会。
3. 数一遍本层的铁钥匙，藏在状态栏里。[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#createChildren:115-115) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#countIronKeys)
4. 按换层的方式结算：[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:238-272)
   - 复活：让英雄出现在入口。
   - 信标：让英雄出现在原地。
   - 掉落：`Chasm.heroLand`，先残废，再受生命上限三分之一到二分之一的随机伤害，可能死。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroLand) 死了照样往下执行。
   - 下楼：第 1、6、11、16、22 层放故事；英雄活着并且不是第 22 层时，检查不杀怪过层的徽章。
   - 上楼、继续：什么也不做。
5. 掉到这一层的物品落地：按列表的次序，每件取一个随机格子，药水摔碎，种子种下，其他放在地上；全部放完再从列表里删掉这一层。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:274-287) 每种换层方式都做，不只是掉落。
6. 换层方式不是 `NONE` 时写提示：[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:291-321)
   - 比最深层数浅是「欢迎回来」，否则是「欢迎」，并放下楼的声音。
   - 本层的特点：深坑、水、草。
   - 是 `RegularLevel` 时，**取一次随机数**，暗门比它多就提示有很多秘密。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:310-313) 暗门数不进存档，读出来的关卡是 0，但随机数照样取。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#secretDoors,storeInBundle)
   - 夜里，并且不是首领层，提示更危险。
   - 把换层方式设成 `NONE`。

「出现」走的是角色的 `move`，所以复活和信标都会再踩一次落点的格子；掉落不会。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:62-65)

第 5 步时，角色占住格子的表可能还是旧的，见[切换到一层](dungeon-and-badges.md#切换到一层)。

## 把东西放进关卡

| 方法 | 规则部分 |
|---|---|
| 加怪物 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:473-478) | 放进 `Dungeon.level.mobs`，加进行动者，占住格子 |
| 延迟加怪物 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:480-485) | 同上，但第一次行动推迟给定的时间 |
| 加气体 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:454-459) | 加进行动者。放进关卡由 `Blob.seed` 做 |
| 加植物、加物品堆、丢弃的物品堆 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:448-452,add:461-465,discard) | 没有，只有画面 |

- 加气体、植物、物品堆在没有地牢场景时跳过画面那一步；加怪物不检查，没有场景就抛空指针。所以生成关卡时不能用它，要自己放进列表并占住格子。
- 占住格子用的是怪物当时的位置，要先设位置再加。造镜像的两处没有先设，见 [MirrorImage](npcs-list.md#造它的两处)。
- 已经在行动者里的对象再加一次没有作用，气体可以重复加。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:219-223)

## 点格子和取消

- **点格子：** 英雄准备好、有监听器、格子不是 -1，就先通知监听器，再回到平时的状态；否则算取消。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#select) 能不能点每帧按英雄是否准备好更新。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:358-358)
- **平时的监听器：** 交给 `Hero.handle`，返回真再调用 `next()`。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#defaultCellListener,onSelect:628-632)
- **取消：** 英雄有当前动作或者在休息，就清掉这两样，返回真；否则取消正在进行的选格子，没有时返回假。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#cancel)
- **选格子的提示条**上的关闭按钮也是取消。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#prompt:427-432)
- **取消选格子：** 通知监听器 `null`，再回到平时的状态。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#cancel) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#cancelCellSelector)
- **开始选格子：** 直接换掉监听器，不通知原来的那个。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectCell)
- **回到平时的状态：** 换回平时的监听器，并取消快捷栏的瞄准。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#ready) 英雄每次准备好时也调用。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready:465-471)
- **返回键：** 先取消，没有可取消的就打开菜单。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#onBackPressed) **菜单键：** 英雄准备好时打开背包。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#onMenuPressed)

监听器在 `onSelect` 里又开始选另一个格子时，会马上被后面的「回到平时的状态」换掉。

每帧更新的次序：先更新画面，再推进行动者，再更新能不能点。`Dungeon.hero` 是 `null` 时整帧跳过。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update)

## 工具栏和几个按钮

工具栏的按钮只在英雄准备好时能点。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#update)

| 按钮 | 做什么 |
|---|---|
| 等待 | 点一下休息一回合，长按一直休息，直到满血或者被打断 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#onClick:75-77,onLongClick:78-81) |
| 搜索 | `search(true)` [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#onClick:86-88) |
| 查看 | 选一格，见下 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer) |
| 背包 | 点一下打开背包，长按打开图鉴 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#onClick:101-103,onLongClick:104-107) |
| 攻击 | 对最近的目标调用 `Hero.handle` [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#onClick) |
| 捡东西 | 对自己脚下调用 `Hero.handle` [LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#onClick) |
| 继续 | `Hero.resume` [ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#onClick) |

- 继续按钮是例外：英雄没有准备好时也能点。[ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#onClick) 影响和网页版的处理见[世界停住的几个例外](logic-to-view-calls.md#世界停住的几个例外)和[两边各实现什么](logic-to-view-calls.md#两边各实现什么)。
- 攻击、捡东西、继续三个按钮不看返回值，点格子在返回真时再调用一次 `next()`，规则的结果相同：`act` 只有在 `getCloser` 走了一步时返回真，那一步的 `sprite.move` 已经通过 `onMotionComplete` 调用过 `next()`，再调用一次没有作用；其余分支都返回假。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:370-459,getCloser:946-956) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#move:136-152) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onMotionComplete) 唯一的不同是点格子以后还会调用 `GameScene.ready()`，取消快捷栏的瞄准。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#select:57-60) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#ready) 所以攻击和捡东西的按钮在网页版里都走 `tapCell`。
- 攻击按钮的目标：英雄每次行动、执行当前动作之前检查相邻的敌人，原来的目标不在其中就随机挑一个，没有就清掉。[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#checkEnemies) 英雄每次攻击放完动作时，不管打没打中，目标改成打的那个。[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#target)
- 捡东西的按钮在脚下有不是隐藏的物品堆时出现，普通箱子、上锁的箱子、宝箱怪、墓碑、骷髅只显示容器，不透露里面是什么；水晶箱不在其中，会显示里面的物品。[LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#update)
- 继续按钮在有上一次动作时出现。[ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#update)

**查看一格**按下面的次序，第一条符合的就停：[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#onSelect:180-224)

1. 没去过也没画出来：说不知道。
2. 现在看不见：只说地形。
3. 英雄自己：英雄窗口。
4. 有怪物：怪物说明。
5. 有不是隐藏的物品堆：正在出售、只有一件、价格大于 0 的显示价格，其他显示物品或者容器。
6. 有植物：植物说明。
7. 地形。

第 1 条的上限写成 `cell > Level.LENGTH`，等于时会越界；点出来的格子不会是这个数。

## 快捷栏

### 两个值

两个静态字段，值有三种：`null`；能堆叠的物品存它的**类**；不能堆叠的存**物品对象**。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primaryValue,secondaryValue,onSelect:156-165)

写它们的地方：

- 开新局先都清空，再由职业设第一个。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:134-135) [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior:139-139,initMage:150-150,initRogue:162-162,initHuntress:175-175)
- 玩家选：点一个现在不能用的格子，或者长按，用 `QUICKSLOT` 范围选。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#onClick:125-127,onLongClick:130-133) 选 `null` 时不变，所以不能清空。
- 背包里长按，只改第一个。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onLongClick)
- 读档，见下。

物品用完、丢掉、卖掉时，值都不变。

### 值对应哪件物品

`select`：是对象就用它；是类就在身上找第一件属于这个类的，先装备后背包，找不到就造一个数量是 0 的；是 `null` 就没有。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#select) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#virtual) 找的时候子类也算。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItem)

能不能用：数量大于 0，并且在背包里（包括小包）或者穿在身上。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#enableSlot) 工具栏不能点时也不能用。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#enable)

### 点一下

正在瞄准就点目标的格子，相当于玩家自己点了那一格；没有就先找目标，再执行物品的默认动作。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#onClick:83-90)

找目标：[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#useTargeting)

1. 上次的目标活着、看得见，并且投掷的路线能直接到它那一格，就用它。
2. 否则按看得见的敌人的次序，用第一个路线到得了的。
3. 找到以后，目标不在行动者里就清掉。

上次的目标在投掷和用法杖时更新，目标是英雄自己时不更新，可以是 `null`。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#target) 英雄准备好时取消瞄准，保留目标。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#cancel) 离开地牢场景时清掉目标。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#destroy)

第一步和第二步调用 `Ballistica.cast`，会改写它的静态结果。

### 存档

分两部分，用同样的两个键名：[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#QUICKSLOT1,QUICKSLOT2)

- **类**写在游戏文件的最外层，存类名。条件是身上还有这种物品。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save:258-272)
- **对象**写在物品自己的容器里，存一个真值，由 `Item.storeInBundle` 调用。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save:274-281) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#storeInBundle:518-518)
- 第二个位置还要求界面上第二个快捷栏正显示着。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#secondQuickslot) 这个开关不单独存：进地牢场景时，第二个值不是 `null` 就显示。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#createChildren:123-123) 在设置里关掉以后，值还在，但不会存进存档。[WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#WndSettings:153-159)

读的次序不能换：[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:511-519)

1. 先把两个值清空，再按类名恢复。找不到类时留空。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#restore:283-302)
2. 恢复英雄，途中每件物品发现自己的真值就填进去。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#restore:304-311) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle:540-540)
3. 整理：第一个空、第二个不空，或者两个相同，就把第二个移到第一个，第二个清空。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#compress)

类名直接查找，不经过存档容器的别名表。

地上的物品和掉落列表里的物品也走同一段代码：不能堆叠的物品放在快捷栏里、又丢在某一层，离开时关卡文件里也写了真值；以后读回这一层，快捷栏就被改成地上的那件，不管中间换成了什么。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#restore:304-311) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadLevel)

## 存档的时机

`saveAll` 存什么见[什么时候存](dungeon-and-badges.md#什么时候存)。界面里触发它的有：

- 切到后台：存全部，再存徽章。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) 只有地牢场景有。
- 菜单里回主菜单：存全部，再切换。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:96-105) 离开地牢场景、选职业页、徽章页时存徽章。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#destroy) [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#destroy) [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#destroy)
- 菜单里退出：只关程序，靠切到后台那一步存。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:106-111)
- 打开护身符页。[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#showAmuletScene)

读写错误都被忽略。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause:337-339) [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:101-103) 菜单随时能打开，不要求英雄准备好，所以存档时可能有动作放到一半，见[存档时正在等的动作会丢](logic-to-view-calls.md#存档时正在等的动作会丢)。

## 护身符页和结局页

- 第一次捡到护身符：先记下已经拿到、检查胜利徽章，再存全部、打开护身符页，带说明文字。以后用它的「结束」动作打开，没有文字。[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#doPickUp,execute:50-59,showAmuletScene)
- **选结束：** `Dungeon.win`；删掉这个职业的全部存档；带文字的去排行榜，不带文字的去标题页。[AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#create:67-74)
- **选留下或者返回：** 过场方式设成 `CONTINUE`，也就是把刚存的读回来。[AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#onBackPressed) 英雄、关卡都是新对象。
- 带着护身符从第一层上楼：`Dungeon.win`，删存档，去结局页。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:735-744) 结局页给走出地牢的徽章，离开时存徽章。[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create:169-169,destroy) 它还读夜间标记和职业。[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create:93-93,create:124-124)

## 别的小处

- **故事：** 每章一局只放一次。看过的直接返回，否则显示并记下。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#showChapter) 章节编号会写进存档，不能改。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#ID_SEWERS,ID_PRISON,ID_CAVES,ID_METROPOLIS,ID_HALLS)
- **日志簿窗口**打开时直接给 `Journal.records` 排序，深的在前，之后存档也是这个次序。[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WndJournal:59-59) [Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#compareTo)
- **看排行榜的记录**会把那一局读进 `Dungeon` 的静态字段，盖掉原来的。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#WndRanking:68-79) 能进排行榜的有标题页、死后的菜单和护身符页的「结束」。

## 容易写错的地方

- 卖和买用的是两个不同的价格，议价戒指只影响买。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell:204-204,price)
- 买价先乘 5 再乘层数那一项，层数的除法先取整；议价以后再取整。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#price)
- 卖东西走金币的 `doPickUp`，不能只加 `Dungeon.gold`：累计金币影响徽章和排行榜的分数。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#doPickUp) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#score) 买东西不减累计金币。
- 卖掉穿着的物品花两次时间：卸下一次，收钱一次。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell:199-206)
- 买的时候先付钱、后放进背包，放不下也不退钱。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#buy)
- 诅咒任务领奖没有任务物品，参数是 `null`。[WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#onSelect:45-47)
- 下楼判断生成还是读取，比较的是改动之前的层数，用大于等于。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:222-222)
- 复活到首领层要先调用英雄的 `resurrect`，再减层数，否则丢错钥匙。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect:285-287)
- 到达以后的结算在每种方式下都要处理掉落的物品，也都要取那一次随机数。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:274-287,create:310-311)
- 不杀怪过层的徽章只在下楼时检查，掉下去不检查。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:246-270)
- 快捷栏恢复在恢复英雄之前清空，整理在之后。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:511-519)
- 整理的条件里，两个都是 `null` 也算相同，结果仍然是两个 `null`。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#compress)
- 攻击按钮挑目标时可能取一次随机数：相邻有敌人、原来的目标不在其中时取，只有一个候选也取。原版在 `Hero.act` 里、处理当前动作之前取。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:383-384) [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#checkEnemies) 网页版有意把它挪到界面，用界面自己的随机数，见[告诉界面更新](logic-to-view-calls.md#告诉界面更新)。它只决定按钮指着谁，不影响规则；原版的随机数没有种子，规则少取这一次，各种结果的机会不变。所以逻辑的 `Hero.act` 里不能补上这次取数。
- 取消时先看英雄的动作，有动作就不取消选格子。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#cancel)

## 原版的行为问题

移植时照原版写，要改的话单独提交：

- 掉到这一层的物品取落点时不检查 -1。普通层连续十次没找到位置时程序崩溃。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:276-284) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell) 出错的地方不同：普通物品在 `Level.drop` 读地图时越界；多数药水在 `shatter` 里读 `visible` 时越界，冰霜和净化先调用 `buildDistanceMap`，在那里越界；[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#shatter) [PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter) [PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter) 种子的越界被捕获，`Level.plant` 把 `null` 放进 -1 号格，到画面造图时抛空指针。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#couch) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant:606-609) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addPlantSprite) 网页版三种都当场抛错，不能悄悄存进空植物。
- 开新局不删旧存档，见[开新局](#开新局)。
- 离开过的层里有快捷栏放过的物品，回来时会改掉快捷栏，见[存档](#存档)。
- 关掉第二个快捷栏再存档，里面的设置就丢了。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save:266-271,save:278-280)
- 快捷栏找到目标以后又发现它不在行动者里，只清了目标，没有清掉「正在瞄准」，下一次点会抛空指针。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#useTargeting:214-222,onClick:84-85) 正常玩走不到：角色被移除时生命同时变成 0，前面已经排除了；英雄准备好以后、点快捷栏之前，也没有别的角色行动。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#destroy)
- 店主逃走、英雄死亡以后，已经打开的收购窗口仍然能成交。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#hide)
- 选物品窗口用能不能选泄露了装备是不是被诅咒。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:386-386)

## 网页版要处理的地方

等玩家的地方：

| 规则 | 问什么 | 能不能不选 |
|---|---|---|
| 卖 | 选物品；再选卖一件、全卖或算了 | 能。第二步不选会回到第一步 |
| 买 | 买或者算了；金币不够时「买」不能点 | 能 |
| 领奖 | 幽灵、法杖匠二选一；小恶魔一个按钮 | 能，可以再来 |
| 重铸 | 两件物品，检查不通过要说明理由 | 能，可以再来 |
| 专精 | 一个或两个专精 | 能 |
| 复活 | 是或否 | 不能。切到后台时由逻辑收回问题 |
| 开新局 | 覆盖存档的确认，在进入逻辑之前 | 能 |

等画面的地方：买卖、领奖、重铸都不等。选专精放的是操作动作，要等。换层原来在另一个线程里做，做完并且淡入放完才切换；规则不依赖这个等待。

规则读界面状态的地方：

- 开局读选中的职业和设置里的挑战。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:101-101,init:142-142) 继续读选中的职业。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore:271-276)
- 存快捷栏读第二个快捷栏有没有显示。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save:266-271)
- 存档读复活窗口在不在和死因。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-443)
- 到达以后的结算读换层的方式。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:238-238)

界面直接写规则状态的地方：`Dungeon.hero`、`Dungeon.depth`、`Dungeon.gold`、`Dungeon.chapters`、`Dungeon.droppedItems`、`Statistics.ankhsUsed`、`IronKey.curDepthQuantity`、英雄的 `curAction` 和 `restoreHealth`、快捷栏的两个值、`Journal.records` 的次序。

静态字段：换层的五个参数、`StartScene.curClass`、复活窗口的两个、快捷栏的两个值和上次的目标、`WndBag` 上次的范围和包，都跨场景保留。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#lastMode,lastBag)

加载时取别的类：故事的文字表在加载 `WndStory` 时建立，是内容数据。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#CHAPTERS) 快捷栏的规则被 `Item` 调用，自己又要按类找物品。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#updateQuickslot) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#select)

需要平台提供：清空屏幕日志、记住上次的职业和挑战、记住看没看过介绍。

## 可以并行移植的小组

| 组 | 规则 | 依赖 |
|---|---|---|
| 交易 | 卖、买、选物品的范围 | `Item`、`Gold`、`Heap`、`Hero`；范围要用到武器、护甲、法杖、种子的类 |
| 快捷栏 | 两个值、存取、整理、找目标 | `Item`、`Belongings`、`Ballistica` |
| 换层和开局 | `InterlevelScene` 的六种方式、复活、开新局 | `Dungeon` 的开局、换层、存档 |
| 到达以后的结算 | `GameScene.create` 里的规则 | `Chasm`、`Potion`、`Plant`、徽章；和上一组用同一个换层方式 |
| 输入 | 点格子、取消、工具栏 | `Hero` |

领奖和重铸跟着各自的任务角色做，见[可以并行移植的小组](npcs-list.md#可以并行移植的小组)；专精跟着精通之书做。
