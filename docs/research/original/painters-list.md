# 房间画师逐个调研

本文覆盖 `levels.painters` 包里除 `Painter` 以外的全部类。画师指把一个房间画到地图上的类，每种房间一个。`Painter` 的写地形方法、房间和门、房间类型怎样分配、画师的异常怎样被吞掉，见[关卡、房间与画房间的工具调研](levels-and-rooms.md)，这里不重复。各层自己的生成步骤见[各关卡逐个调研](levels-list.md)。

## 全部画师共同的地方

- 每个画师只有静态方法，对外的只有 `paint(level, room)`，由 `Room.Type` 用反射取得，没有别的地方调用。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Type:45-87) 所以换成按类型查的表，不会漏掉调用方。
- 画师运行时 `Dungeon.level` 是 `null`，标志数组还是上一层的，画师只能看 `level.map`，不能看 `Level.passable`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:149-154) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:195-205)
- 画师运行时门已经有位置，但还没有画。画师只提高门的类型，由 `paintDoors` 在全部房间画完以后写地形。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paint)
- 除了通道和走廊，每个画师都先把整个房间填成墙，再填里面。通道和走廊只写地板，不填墙，所以在深坑层，它们没写到的格子仍然是深坑。[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint:27-33) [PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#paint:32-46) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:196-196)
- 特殊房间只有一个连接，画师用 `room.entrance()` 取那个门，再按门在左、右、上、下哪条边分四种情况。判断的次序都是左、右、上、下。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#entrance)
- 房间的边长至少是 3：切房间时，切的位置离两端都不小于 3。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split:350-378) 特殊房间、入口和出口另外要求边长不小于 4。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:175-177) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:59-78)

## 怎样数随机数

下文写的“取 1 次”是指从随机数实例取一个数。几种常用的操作取的次数固定：

| 操作 | 次数 | 次序 |
|---|---|---|
| `Random.Int(n)`，`n` 大于 0；`Int(a, b)`；`IntRange(a, b)`；`oneOf`；数组的 `element` | 1 次，范围里只有一个值时也取 [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int,IntRange,oneOf,element) | |
| `room.random()`、`room.random(m)` | 2 次 | 先列后行 [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#random:101-105) |
| `room.center()` | 0 到 2 次：宽是奇数取 1 次，高是奇数再取 1 次 | 先列后行 [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#center) |
| `level.itemToSpanAsPrize()` | 1 次；结果大于 0 时再取 1 次 | 先决定给不给，再决定给哪件 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#itemToSpanAsPrize) |
| `level.drop()` | 画师的用法里是 0 次。它只在落到炼金锅上，或者那一格已有上锁的箱子、水晶箱时才取，画师都避开了 | [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:561-588) |

- “随机造一件”指 `Generator.random(...)`，取的次数不固定，还会改变大类的权重，见[按概率造物品](items-base.md#generator按概率造物品)。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:202-204,random:206-225) 武器和护甲每次造两件、留一件，两件都要取随机数。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomArmor,randomWeapon)
- “随机取一格，直到合格”指反复调用 `room.random()`，每试一次取 2 次，没有次数上限。
- Java 先算完参数再调用方法，参数从左到右算。`level.drop( prize( level ), pos )` 里，`pos` 是前面已经取好的；`level.drop( new Honeypot(), room.random() )` 里，物品先造，格子后取。TypeScript 的次序相同，照抄语句就对，把参数提到前面时不能换次序。
- `level.drop( ... ).type = 表达式` 先执行 `drop`，再算右边。TypeScript 也是这样。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:68-69)

## 普通房间

### StandardPainter：标准房间

[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#StandardPainter,paint)

先填墙，把全部门提高到 `REGULAR`。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:34-37) 然后：

1. 首领层不取随机数，直接画成空房间。其余层取 1 次，五分之一的机会进入下一步，否则画成空房间。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:39-39)
2. 再取 1 次，六选一。选中的那种不满足条件时，画成空房间，不改选别的。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:40-89)

| 取到 | 画什么 | 条件 |
|---|---|---|
| 0 | 墓地 | 本层不是草茂盛的层，并且够大；是草茂盛的层时，落到下一行 [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:41-50) |
| 1 | 烧过的房间 | 深度大于 1 [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:51-56) |
| 2 | 条纹 | 长边够长 [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:57-62) |
| 3 | 书房 | 两边都够长 [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:63-68) |
| 4 | 桥 | 本层不是水多的层，正好两个连接，并且够大；是水多的层时，落到下一行 [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:69-78) |
| 5 | 裂缝 | 本层和下一层都不是首领层，短边够长 [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:79-85) |

两处落到下一行是因为 `case` 末尾没有 `break`，是有意的：草茂盛的层没有墓地，烧过的房间出现得更多。落下去以后仍然要满足下一行的条件。

各种画法：

- **烧过的房间** `paintBurned`：里面每一格取 1 次，逐行从左到右，五种地形机会相等：空地、火焰陷阱、隐藏的火焰陷阱、已触发的陷阱、灰烬。它直接写 `level.map`。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintBurned)
- **墓地** `paintGraveyard`：里面铺草，墓的个数由长边决定。先取 1 次决定哪一座放真正的随机物品，再取 1 次决定整排偏移 0 还是 1。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintGraveyard:116-124) 然后每座墓：先取 1 次定位置，再造物品。选中的那座随机造一件，不指定大类；其余的放一枚金币，不取随机数。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintGraveyard:125-130) 宽大于高时墓横着排，否则竖着排，宽高相等时竖着排。每座墓在不同的列或行，不会重叠。
- **条纹** `paintStriped`：先全部填 `EMPTY_SP`，再隔一行或一列铺高草，宽大于高时是竖条，否则是横条。不取随机数。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintStriped)
- **书房** `paintStudy`：靠墙一圈书架，中间是 `EMPTY_SP`，每个门里面的一格改成空地，中心放台座。只有取中心时取随机数。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintStudy)
- **桥** `paintBridge`：里面填深坑或水。下一层不是首领层时取 1 次，三分之一是深坑；下一层是首领层时不取，一定是水。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintBridge:168-171) 然后按两个门的位置铺 `EMPTY_SP`：
  - 左右相对或上下相对：两边各铺到一半，再在中心用一条横的或竖的连起来。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintBridge:183-200) 这里调用一次 `center()`，只用其中一个坐标，但列和行的随机数都会取。
  - 在同一条边上：沿着这条边里面一格铺。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintBridge:203-210)
  - 在相邻的两条边上：各往里铺，在拐角相遇。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintBridge:213-224)
  - 两个门谁是第一个，由 `connected` 的次序决定，不影响铺出来的结果。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintBridge:173-181)
- **裂缝** `paintFissure`：里面先铺空地，离墙至少两格的格子可能变成深坑，逐行从左到右。离四面墙都超过 2 格的一定是深坑，不取随机数；其余的各取 1 次，一半机会。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintFissure)

标准房间画完以后，`joinRooms` 还可能把它和相邻的标准房间打通，见[画房间和门](levels-and-rooms.md#paint画房间和门)。

### EntrancePainter、ExitPainter：入口和出口

- 入口房间铺空地，门提高到 `REGULAR`，用 `room.random(1)` 取一格当入口，写进 `level.entrance` 和地图。取 2 次。[EntrancePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/EntrancePainter.java#EntrancePainter,paint)
- 出口房间一样，写的是 `level.exit`。[ExitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ExitPainter.java#ExitPainter,paint)
- 参数 1 让楼梯离墙至少隔一格，所以楼梯不会挡在门口。

### BossExitPainter：首领层的出口房间

铺空地，门提高到 `REGULAR`，出口在上边墙的正中，是锁住的出口。[BossExitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BossExitPainter.java#BossExitPainter,paint) 正中用左右两边之和整除 2，不用 `center()`，所以不取随机数。下水道和监狱的首领层用它。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:92-92) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:128-128)

### TunnelPainter：通道

[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#TunnelPainter,paint)

1. 地板用 `level.tunnelTile()`。[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint:29-29)
2. 取中心，0 到 2 次。[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint:31-31)
3. 宽大于高时画横的主干；高大于宽时画竖的；相等时取 1 次决定，只有相等时才取。[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint:33-33)
4. 横的主干在中心那一行。遍历每个门：左右两边的门，沿着墙里面一格走到中心行，并把主干延长到那一侧；上下两边的门，直着走到中心行，并把主干延长到那一列。最后铺主干。[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint:35-72) 竖的主干对称。[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint:76-113)
5. 门提高到 `TUNNEL`。[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint:116-118)

主干的两端 `from`、`to` 一开始是反的，分别在右边和左边，只由门来收紧。只有一个门时，主干可能只有一格。

### PassagePainter：走廊

[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#PassagePainter,paint)

走廊沿着墙里面的一圈走，把全部门连起来，空出相邻两个门之间最长的那一段。不取随机数。

- 一圈的格子用一个整数表示，从左上角开始顺时针。`xy2p` 把门换成它里面那一格的编号，`p2xy` 换回坐标。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#xy2p,p2xy) 宽和高减 2 存在两个静态字段里，每次 `paint` 开头重新写，一圈的长度是两者之和的两倍。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#pasWidth,pasHeight,paint:34-46)
- 左边的门紧挨左上角时，`xy2p` 单独返回 0，因为按公式算会得到一圈的长度。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#xy2p:86-93)
- 把门的编号升序排好，先把跨过起点的那一段当作最长，再逐段比较，严格更长才换。最长一段后面的门是起点，前面的门是终点。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#paint:39-58)
- 从起点一直铺到终点。循环先铺再判断，所以只有一个门、或者全部门的编号相同时，会铺满一整圈。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#paint:60-66)
- 门提高到 `TUNNEL`。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#paint:68-70)

只有监狱、城市这两种普通层，以及监狱首领层、最后的商店层有走廊。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#assignRoomType) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#assignRoomType) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:145-149) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:103-111)

## 由关卡或任务指定的房间

### ShopPainter：商店

[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#ShopPainter,paint)

次序是：填墙，铺 `EMPTY_SP`，准备货物，摆货物，放店主，最后把门提高到 `REGULAR`。

`range` 准备货物：[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range)

1. 按深度放装备和工具。前三个商店各取 1 次，在两种武器里选一种；第 21 层取 1 次，在两种武器和一种护甲里选一件，再加两支火把。别的深度这一步什么也不加。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:93-131)
2. 治疗药水，再随机造三瓶药水。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:133-136)
3. 鉴定、解咒、魔法地图卷轴，再随机造一张卷轴。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:138-141)
4. 两份高价口粮，一个重生十字章。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:143-146)
5. 打乱，取的次数是件数减一。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:148-149)

摆货物：[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#paint:59-80)

- 沿着墙里面的一圈摆，起点是门的编号加上“一圈的格子数减去货物数”的一半：从门往前空出一半的空格才开始摆，所以货物集中在门的对面，空格在门的两边。编号的规则和走廊相同，两个方法、两个静态字段都是照抄的一份。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#xy2p,p2xy,pasWidth,pasHeight)
- 起点可能是负数，所以用 `(pos + per) % per` 取编号。货物比一圈的格子多时，`(per - range.length) / 2` 是负数，要向零截断。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#paint:65-68)
- 那一格已经有货物时，随机取一格，直到没有货物。货物比一圈的格子多时才会发生。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#paint:71-75)
- 门不止一个时，按 `connected` 的第一个门算。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#paint:65-65)

`placeShopkeeper` 放店主：[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper)

- 随机取一格，直到没有货物。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:156-159)
- 关卡是最后的商店层时，店主是 `ImpShopkeeper`，并且把店主自己和周围共九格里的 `EMPTY_SP` 改成水；否则是 `Shopkeeper`。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:161-172) 这时地图里的水还是 `Terrain.WATER`，水面小图由 `buildFlagMaps` 换。
- 只加进 `mobs`，不登记占格。生成时别的怪物只放进标准房间，所以不会重叠。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell)

普通层的商店房间两边都不小于 5，里面最少 16 格，前三个商店正好 15 件货物加 1 个店主，刚好放满。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:118-132) [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range:95-146) 多加一件货物，最小的房间里找空格的循环就停不下来。

### BlacksmithPainter：铁匠房间

[BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#BlacksmithPainter,paint)

1. 外圈是看得见的火焰陷阱，里面是 `EMPTY_SP`。[BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#paint:32-34)
2. 两件物品，每件：随机取一格，直到是 `EMPTY_SP`；取 1 次在护甲和武器里选大类；随机造一件。只看地形，不看有没有物品，所以两件可能在同一堆。[BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#paint:36-46)
3. 每个门提高到 `UNLOCKED`，门里面的一格改成空地，当作安全的入口。[BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#paint:48-51)
4. 造 `Blacksmith`，用 `room.random(1)` 取格子，直到没有物品，加进 `mobs` 并登记占格。[BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#paint:53-58)

它由 `Blacksmith.Quest.spawn` 从标准房间里挑出来改类型，所以可能有好几个门。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn)

### RatKingPainter：鼠王房间

[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#RatKingPainter,paint)

1. 铺 `EMPTY_SP`，门提高到 `HIDDEN`。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint:35-40)
2. 沿墙一圈放箱子：先从左到右，每列先上后下；再从上到下，每行先左后右，跳过四个角。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint:42-50)
3. 随机取一格，直到有箱子，把它改成怪物箱子。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint:52-58)
4. 造 `RatKing`，用 `room.random(1)` 取格子，2 次。不检查有没有箱子，也不登记占格。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint:60-62)

`addChest` 放一个箱子：和门上下左右相邻的格子不放，这时一次随机数也不取。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#addChest:67-72) 否则取 1 次，十分之一是武器，十分之一是护甲，其余是几枚金币，金币再取 1 次。武器是投掷武器时数量改成 1，不再取；别的武器和护甲再取 1 次决定降几级。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#addChest:74-92)

只有下水道首领层有鼠王房间，那里挑房间时不检查大小，最小可以是边长 3。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:119-130) 这时里面是两格乘两格，至少有一个箱子，找箱子的循环会停。房间有一边是 3 时，`room.random(1)` 只会取到贴墙的那一列或一行，鼠王可能站在箱子上；两边都不小于 4 时它取的都是里面的格子，不会。

### PitPainter：接住掉落者的房间

[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#PitPainter,paint)

1. 铺空地，门提高到 `LOCKED`。[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint:34-38)
2. 取 1 次，在门对面的两个角里选一个放枯井。[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint:40-50)
3. 随机取一格，直到不是枯井。[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint:52-55) 后面的物品都放在这一格，叠成一堆。
4. 放铁钥匙，这一堆的类型是遗骨。[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint:57-57) 钥匙直接放在房间里，不用 `addItemToSpawn`，因为英雄是掉进来的，要从里面开门。
5. 取 1 次：五分之一随机造一枚戒指；否则取 1 次在武器和护甲里选大类，随机造一件。[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint:59-66)
6. 取 1 次决定再放一件还是两件，每件用 `prize` 造。[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint:68-71) `prize` 先从 `itemToSpanAsPrize` 拿，拿不到时取 1 次选大类，随机造一件。[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#prize)

## 特殊房间

每种的门、钥匙和补给：

| 房间 | 门提高到 | 交给 `addItemToSpawn` 的物品 |
|---|---|---|
| 军械库、墓室、实验室、图书馆、雕像、宝库 | `LOCKED` | 铁钥匙 |
| 珍品室 | `LOCKED` | 铁钥匙，前两种摆法另有金钥匙 |
| 储藏室 | `BARRICADE` | 液火药水 [StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#paint:46-47) |
| 水池 | `REGULAR` | 隐形药水 [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:41-41,paint:72-72) |
| 陷阱房间 | `REGULAR` | 飘浮药水 [TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:42-42,paint:77-77) |
| 花园、魔法井、薄地板 | `REGULAR` | 无 |
| 祭坛 | `EMPTY` | 无 |

### AltarPainter：祭坛

[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#AltarPainter,paint)

- 里面填深坑；下一层是首领层时填高草，因为首领层不接住掉下来的东西。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:31-32)
- 取中心，0 到 2 次。没有别的随机数。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:34-34)
- 从门往里铺 `EMPTY_SP`，一直到离中心两格的那一格，再在离中心一格的那一列或行转弯，走到和中心对齐。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:35-46) 门离中心最少两格，这时步数是 0，`drawInside` 一格也不写，但仍然返回门里面的一格。
- 以中心为准的九格填灰烬，中心放台座。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:48-49)
- 祭火取已有的或新建，在中心放上由深度决定的量，再放回 `blobs`。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:51-56) `SacrificialFire.seed` 是直接设定，不是累加，见[子类覆盖了哪些](blobs-and-plants.md#子类覆盖了哪些)。
- 门提高到 `EMPTY`，也就是没有门板。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:58-58)

### ArmoryPainter：军械库

[ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#ArmoryPainter,paint)

1. 取 1 次，在门对面的两个角里选一个放雕像。[ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#paint:37-50)
2. 取 1 次决定三件还是四件。[ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#paint:52-52)
3. 每件：随机取一格，直到是空地并且没有物品；再用 `prize` 造。[ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#paint:53-59) `prize` 取 1 次，六分之一是炸弹，数量再取 1 次；否则取 1 次在护甲和武器里选大类，随机造一件。[ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#prize) [Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#random)
4. 锁门，加铁钥匙。[ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#paint:61-62)

### CryptPainter：墓室

[CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#CryptPainter,paint)

- 取中心，0 到 2 次。后面只用其中一个坐标，另一个换成离门对面的墙两格的位置，但两个坐标的随机数都已经取了。[CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#paint:36-38,paint:45-61)
- 先锁门、加铁钥匙，再在门对面的两个角放雕像。[CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#paint:40-61)
- `prize` 随机造四件护甲，留等级最高的，等级相同留先造的。放在算好的位置，这一堆的类型是墓。[CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#prize,paint:63-63)

### GardenPainter：花园

[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#GardenPainter,paint)

1. 外圈高草，里面是草，门提高到 `REGULAR`。[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:32-36)
2. 取 1 次：一半机会放一个蜂蜜罐，再取一格；否则再取 1 次决定种两株还是一株，每株取一格，把那一格改成草，种下 `Sungrass`。[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:38-47)
3. 光照效果 `Foliage` 取已有的或新建，里面每一格各加一份，再放回 `blobs`。[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:49-58)

两株抽到同一格时第 3 步不会执行，见[房间类型和画师](levels-and-rooms.md#房间类型和画师)。这时随机数已经取完，后面的次序不受影响。

### LaboratoryPainter：实验室

[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#LaboratoryPainter,paint)

1. 铺 `EMPTY_SP`，取 1 次，在门对面的两个角里选一个放炼金锅。[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:35-50)
2. 新建 `Alchemy`，在锅的位置放一份，直接放进 `blobs`，不看有没有旧的。[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:52-54)
3. 取 1 次决定两件还是三件。每件：随机取一格，直到是 `EMPTY_SP` 并且没有物品；再用 `prize` 造。[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:56-65)
4. 锁门，加铁钥匙。[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:67-68)

`prize` 从 `itemToSpanAsPrize` 拿，是药水就用；不是药水就放回去，再随机造一瓶药水。[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#prize) 放回去是加到列表末尾，所以列表的次序变了，之后按下标抽到的物品也跟着变。

### LibraryPainter：图书馆

[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#LibraryPainter,paint)

1. 铺空地，门对面的墙边放一排书架。[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#paint:34-57)
2. 门里面那一格的两侧各放一座雕像，那一格不是空地时不放：门靠近墙角时，其中一侧是墙。要先放书架再判断。[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#paint:58-63)
3. 取 1 次决定两件还是三件。每件：随机取一格，直到是空地并且没有物品；再用 `prize` 造。[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#paint:65-72)
4. 锁门，加铁钥匙。[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#paint:74-75)

`prize` 和实验室一样，要的是卷轴。[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#prize)

### MagicWellPainter：魔法井

[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#MagicWellPainter,paint)

- 取中心，0 到 2 次，放井。[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#paint:40-41)
- 取 1 次，在 `WATERS` 的三种井水里选一种，机会相等。[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#WATERS,paint:43-45)
- 井水取已有的或用反射新建，放一份，再按类放回 `blobs`。[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#paint:47-56) 新建失败时变量是 `null`，下一句就抛空指针；三种井水都能无参构造，走不到。
- 门提高到 `REGULAR`。[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#paint:58-58)

### PoolPainter：水池

[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#PoolPainter,paint)

1. 里面全是水。奖品在门对面墙边的正中，正中用边长整除 2，不取随机数。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:37-67)
2. 用 `prize` 造奖品放下，然后取 1 次，三分之一是箱子，否则是普通的一堆。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:68-69) 再把这一格改成台座。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:70-70)
3. 加隐形药水。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:72-72)
4. 放 `NPIRANHAS` 条食人鱼，每条先造，再随机取一格，直到是水并且没有角色，加进 `mobs` 并登记占格。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#NPIRANHAS,paint:74-81) 判断用的是 `Terrain.WATER`，这时水面小图还没有换，所以是对的。

`prize` 先从 `itemToSpanAsPrize` 拿；拿不到时，五次“取 1 次在武器和护甲里选大类，再随机造一件”，留等级最高的，相同留先造的。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#prize)

### StatuePainter：雕像房间

[StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#StatuePainter,paint)

- 取中心，0 到 2 次，和墓室一样只用一个坐标。[StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#paint:35-37)
- 锁门，加铁钥匙。门对面的墙边放一整排雕像，活雕像站在这排前面一格。[StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#paint:39-64)
- 造 `Statue`，加进 `mobs` 并登记占格。[StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#paint:66-69) 随机数都在它的构造里取：反复随机造武器，直到是近战武器并且等级不是负数，再加附魔。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#Statue:49-61)

### StoragePainter：储藏室

[StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#StoragePainter,paint)

取 1 次决定三件还是四件。每件：随机取一格，直到是 `EMPTY_SP`，不看有没有物品，所以可能叠成一堆；再用 `prize` 造。[StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#paint:32-44) `prize` 先从 `itemToSpanAsPrize` 拿；拿不到时取 1 次，在五个大类里选一个，随机造一件。[StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#prize)

### TrapsPainter：陷阱房间

[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#TrapsPainter,paint)

1. 取 1 次，从六项里选一种填满里面：毒气陷阱占三项，麻痹陷阱占两项，最后一项是深坑，下一层是首领层时换成召唤陷阱。陷阱都是看得见的。[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:34-39)
2. 门对面的一排：里面是深坑时仍是深坑，否则改成空地。[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:44-64)
3. 奖品在这一排的正中，用边长整除 2。取 1 次：三分之一放箱子，这一排是深坑时先把这一格改成空地；否则先放台座，再放普通的一堆。[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:66-75) 地形必须在 `drop` 之前改，否则奖品会掉进深坑。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:574-576)
4. 加飘浮药水。[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:77-77)

`prize` 和水池一样，但只造四件。[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#prize)

### TreasuryPainter：宝库

[TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#TreasuryPainter,paint)

1. 取中心，0 到 2 次，放雕像。[TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint:35-35)
2. 取 1 次，决定都是箱子还是都是普通的一堆。[TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint:37-37)
3. 取 1 次决定两堆还是三堆。每堆：随机取一格，直到是空地并且没有物品；再取 1 次决定金币的数量。都是箱子时，第一个是怪物箱子。[TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint:39-46) [Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#random)
4. 都是普通的一堆时，再撒六次零钱。每次：随机取一格，直到是空地，不看有没有物品；再取 1 次决定数量。[TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint:48-56) 落在已有的金币上时合成一堆。
5. 锁门，加铁钥匙。[TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint:58-59)

### VaultPainter：珍品室

[VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#VaultPainter,paint)

外圈 `EMPTY_SP`，里面空地。中心用整除算，不取随机数。[VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#paint:34-40) 取 1 次，三选一：[VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#paint:42-64)

- 上锁的箱子：用 `prize` 造一件，加金钥匙。
- 两个水晶箱：反复用 `prize` 造两件，直到两件的类不同；第一件放中心，再取 1 次，第二件放周围八格之一；加一把金钥匙。
- 台座：造一件放下，再把地形改成台座。

最后锁门，加铁钥匙。[VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#paint:66-67) `prize` 取 1 次在法杖和戒指里选大类，随机造一件。[VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#prize)

### WeakFloorPainter：薄地板

[WeakFloorPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/WeakFloorPainter.java#WeakFloorPainter,paint)

里面填深坑，门提高到 `REGULAR`。从门所在的那面墙往里铺 `EMPTY_SP`，每行或每列取 1 次决定铺多长，至少一格，至少留一格深坑。[WeakFloorPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/WeakFloorPainter.java#paint:36-52) 门在左右时逐行从上到下，在上下时逐列从左到右。

## 这些类之外的规则

- 怪物、店主、铁匠的行为不在画师里，见[怪物与任务角色调研](mobs-and-npcs.md)。
- 从 `itemsToSpawn` 拿奖品的有坑底房间、图书馆、实验室、水池、储藏室、陷阱房间六个。[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#prize) [LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#prize) [LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#prize) [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#prize) [StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#prize) [TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#prize) 前面画的房间放进去的钥匙和药水，后面画的房间也可能抽到当奖品。铁钥匙只可能成为水池、陷阱房间、储藏室的奖品：图书馆和实验室会把它放回去；有坑底房间的层，其余上锁的房间都不会出现。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:179-191) 所以钥匙不会锁在另一个上锁的房间里。
- 下一层是首领层时，画师里的四处和分配房间的一处都不造深坑：祭坛、陷阱房间、标准房间的桥和裂缝，以及不分配薄地板房间。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:32-32) [TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:37-37) [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:80-81,paintBridge:169-169) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:135-137) 首领层的 `randomRespawnCell` 总是返回 -1，而接住掉落物品的代码不检查 -1。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:274-287)
- 同样的判断在画师之外还有两处：`Level.create` 抽到深坑层时不算，洞穴层不在房间之间开深坑。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:178-182) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:152-154)
- 挑战模式换物品发生在 `drop` 里，画师已经取过的随机数不变。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:541-559)

## 网页版要处理的地方

写法照[画师](../../architecture/logic-core.md#画师)一节：每个画师一个文件，导出函数 `paint`，私有的方法写成同一个文件里不导出的函数，在 `src/logic/register/levels-painters.ts` 里登记。几个画师里完全相同的片段合成一份：走廊和商店的一圈格子在 `perimeter.ts`，选门对面角落在 `far-corner.ts`，造几件留最好的在 `best-of.ts`，奖品放在正中哪一格在 `far-middle.ts`。

- 没有一处要等画面或玩家。
- 用到画面的地方都在被调用的方法里：`drop` 和 `plant` 会通知画面，生成期间没有场景，不通知。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:574-579,plant:609-609)
- `ShopPainter` import `LastShopLevel` 来判断类型，`LastShopLevel` 又通过 `Room` 用到画师，成环。网页版的画师在启动时登记，`Room` 和 `RegularLevel` 都不 import 画师，所以不成环。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:161-165)
- 会引回怪物或物品基类的 import：`BlacksmithPainter`、`PoolPainter`、`RatKingPainter`、`ShopPainter`、`StatuePainter` 要造角色；造具体物品的有军械库、墓室、花园、实验室、图书馆、坑底、水池、鼠王、商店、标准、雕像、储藏室、陷阱、宝库、珍品室。
- `MagicWellPainter.WATERS` 在加载时取三个井水类，网页版写在函数里。[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#WATERS)
- 按类判断的地方：图书馆判断 `Scroll`，实验室判断 `Potion`，鼠王判断 `MissileWeapon`，珍品室比较两件物品的具体类。[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#prize:81-81) [LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#prize:74-74) [RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#addChest:78-78) [VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#paint:54-54)
- `blobs` 的键是类：祭坛、花园、实验室、魔法井。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:51-56) [GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:49-58) [LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:52-54) [MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#paint:47-56)
- 可变的静态字段只有走廊和商店的 `pasWidth`、`pasHeight`，每次 `paint` 都先写后读，不跨调用保存数据，改成参数不影响行为。

## 可以并行移植的小组

画师之间互不依赖，都依赖 `Painter`、`Room`、`Level`、`Terrain` 和随机数。祭坛、商店、标准房间、陷阱房间另外读 `Dungeon` 的深度；造物品的都要 `Generator`，除了花园和宝库；铁匠、水池、雕像房间用 `Actor` 登记占格，水池还用它查角色。[Painter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/Painter.java#Painter) 按还需要别的什么分组：

| 组 | 画师 | 另外需要 |
|---|---|---|
| 只写地形 | `EntrancePainter`、`ExitPainter`、`BossExitPainter`、`TunnelPainter`、`PassagePainter`、`WeakFloorPainter` | 无 |
| 区域效果和植物 | `AltarPainter`、`MagicWellPainter`、`GardenPainter`、`LaboratoryPainter` | `SacrificialFire`、井水、`Foliage`、`Alchemy`、`Sungrass`，后两个另需物品 |
| 只放物品 | `ArmoryPainter`、`CryptPainter`、`LibraryPainter`、`StoragePainter`、`TrapsPainter`、`TreasuryPainter`、`VaultPainter`、`PitPainter`、`StandardPainter` | `Generator` 和少数具体物品 |
| 还要造角色 | `BlacksmithPainter`、`PoolPainter`、`RatKingPainter`、`StatuePainter`、`ShopPainter` | 对应的角色；商店另需 `LastShopLevel` 和很多具体物品 |

第一组可以最先移植，用固定种子测试。

## 容易写错的地方

- 不要省掉“看起来没用”的随机数：墓室、雕像房间、桥和通道都调用 `center()`，但不是两个坐标都有用；`Int(n)` 的范围只剩一个值时也取。[CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#paint:36-38) [StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#paint:35-37) [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintBridge:190-190,paintBridge:200-200)
- 陷阱房间先取“放箱子还是台座”，再造奖品；水池先造奖品，再取“箱子还是普通的一堆”。两处次序相反，不能写成一样。[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:67-75) [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:68-69)
- 不要多取：通道只有宽高相等时才取方向；裂缝中间的格子不取；首领层的标准房间一次也不取。[TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#paint:33-33) [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintFissure:234-234,paint:39-39) 原因都是 `&&`、`||` 前面的条件已经决定了结果，条件的次序不能换。
- `Collections.sort` 按数值排序；JavaScript 的 `sort` 不给比较函数时按字符串排，12 会排在 2 前面。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#paint:43-43)
- 走廊的循环是先做后判断，写成先判断的 `while`，只有一个门时会少铺一整圈。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#paint:60-64)
- `p`、`joints` 的比较在原版里是整数和 `Integer` 对象，会自动拆开按数值比，不是比对象。[PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#paint:64-64)
- 整除要截断：奖品的正中、出口的正中、珍品室的中心、墓的个数、桥的一半、商店的起点。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:45-65) [BossExitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BossExitPainter.java#paint:35-35) [VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#paint:38-40) [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintGraveyard:120-120,paintBridge:186-186) [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#paint:65-65)
- `rect` 的宽高是右减左、下减上，比格子数少一。里面的格子是宽减一乘高减一，所以各处写的是 `room.width() - 1`。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintStriped:134-134)
- 标准房间的两处落到下一个 `case`，TypeScript 的检查不允许，要改写成等价的判断。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:48-51,paint:76-79)
- 保留最好的一件用的是严格大于，相同时留先造的。[CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#prize:72-74)
- 判断“没有物品”用的是 `heaps.get(...)` 是不是 `null`。[TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#paint:44-44)

## 原版行为的问题

- 开了五种挑战之一时，商店的一部分货物会被 `drop` 换成金币，数量是 `item.price()`，这一堆仍然标成出售：不许吃东西时换掉两份口粮，不许穿护甲时换掉护甲，不许治疗时换掉治疗药水，不许用草药时换掉种子袋，不许用卷轴时换掉全部卷轴和卷轴筒。[Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java#NO_FOOD,NO_ARMOR,NO_HEALING,NO_HERBALISM,NO_SCROLLS)金币的价格是 0，所以玩家可以直接捡走，不用花钱。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#paint:77-77) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:541-559) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:988-992) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#price)
- 房间有一边是 3 时，鼠王可能站在箱子上，因为取格子时没有检查。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint:60-62)
- 花园两株植物抽到同一格时没有光照效果，见[原版行为的问题](levels-and-rooms.md#原版行为的问题)。
