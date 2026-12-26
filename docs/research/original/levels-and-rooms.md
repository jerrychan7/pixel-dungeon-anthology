# 关卡、房间与画房间的工具调研

本文覆盖 `levels` 包的 `Level`、`RegularLevel`、`PrisonLevel`、`Room`，和 `levels.painters` 包的 `Painter`。`Level` 是所有关卡的基类，保存一层的地图和上面的东西；`RegularLevel` 是用房间拼出来的关卡；`PrisonLevel` 是监狱层；`Room` 是一个房间；`Painter` 是往地图上写地形的工具，也是各种房间画师的父类。画师指 `levels.painters` 包里把一个房间画到地图上的类，每种房间一个，它们自己不在本文范围内。

要定接口的人先看[对外提供的接口](#对外提供的接口)、[画面和界面的调用](#画面和界面的调用)和[网页版放在哪里、怎么拆](#网页版放在哪里怎么拆)。

## Level：一层的地图和上面的东西

### 尺寸和相邻格子

- 地图固定是 32 乘 32，格子用一个整数编号，编号等于列加行乘 `WIDTH`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#Level,WIDTH,HEIGHT,LENGTH)
- `NEIGHBOURS4`、`NEIGHBOURS8`、`NEIGHBOURS9` 是相邻格子的编号差，`NEIGHBOURS9` 第一项是自己。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#NEIGHBOURS4,NEIGHBOURS8,NEIGHBOURS9) 次序有意义：`NEIGHBOURS4` 的下标决定水面小图的编号；另外两个有的地方用随机下标去取，有的地方按次序逐个处理。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#getWaterTile:465-473) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:562-566) [SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:60-65)
- `distance` 是两格的列差和行差中较大的一个。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#distance) `adjacent` 只看编号差，不看是不是换了行，所以上一行的最后一格和下一行的第一格也算相邻。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#adjacent)

### 每个关卡自己的数据

| 成员 | 内容 | 存进存档吗 |
|---|---|---|
| `map` | 每格的地形编号 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#map) | 存 |
| `visited`、`mapped` | 每格是不是看见过、是不是由地图卷轴等显示过 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#visited,mapped) | 存 |
| `entrance`、`exit` | 上楼、下楼的格子。没有时的值不统一：没有出口的死路层用 -1，封住入口的 Boss 层有的用 0、有的用 -1 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#entrance,exit) [DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#build:66-66) [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#seal) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:193-194) | 存 |
| `mobs`、`heaps`、`blobs`、`plants` | 怪物、地上的物品堆、气体这类区域效果、植物 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobs,heaps,blobs,plants) | 存 |
| `viewDistance` | 这一层的视野距离，构造时算出：开了黑暗挑战是 3，否则是 8；有的子类在初始化时改掉它 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#viewDistance) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#L36-L41) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L37-L44) | 不存，恢复时由构造重新算 |
| `feeling` | 这一层的特点，取 `Feeling`（网页版叫 `LevelFeeling`）的一个值 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#Feeling,NONE,CHASM,WATER,GRASS,feeling) | 不存，读档后是 `NONE` |
| `itemsToSpawn` | 还没放下去的指定物品 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#itemsToSpawn) | 不存 |
| `color1`、`color2` | 树叶粒子的两端颜色 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#color1,color2) | 不存，由构造重新得到 |

- `heaps` 和 `plants` 的键是格子编号；`blobs` 的键是区域效果的类，一种效果一层只有一个对象。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#heaps,blobs,plants)

### 全局的标志数组

下面这些数组是静态的，长度都是 `LENGTH`，永远只描述当前这一层，换层时原地改写，不换新数组。

- `passable`、`losBlocking`、`flamable`、`secret`、`solid`、`avoid`、`water`、`pit`：能走、挡视线、能烧、藏着东西、实心、怪物要避开、是水、是坑。它们由地形编号查 `Terrain` 的标志得到。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#passable,losBlocking,flamable,secret,solid,avoid,water,pit)
- `discoverable`：这一格有没有可能被看见。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#discoverable)
- `fieldOfView`：最近一次算视野的那个角色看得见的格子。英雄和怪物共用它，后算的覆盖先算的。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#fieldOfView) 英雄的结果由 `Dungeon.observe` 复制到 `Dungeon.visible`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe)

其余静态变量：

- `pitRoomNeeded`、`weakFloorCreated`：下一节说明，它们把上一层的情况带到下一层。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#pitRoomNeeded,weakFloorCreated)
- `resizingNeeded`、`loadedMapSize`：恢复旧尺寸的存档时用。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#resizingNeeded,loadedMapSize)

## 生成一层的次序

### create：总流程

`create` 按下面的次序做。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create)

1. 新建地图数组和四个容器。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:148-159) `itemsToSpawn` 不在这里新建，因为地狱层在调用父类的 `create` 之前先往里放一支火把。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#create)
2. 不是 Boss 层时，准备一定要出现的物品：一份食物，再依次判断要不要力量药水、升级卷轴、附魔卷轴，要就放进去并把 `Dungeon` 里的计数加一。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-174)
3. 不是 Boss 层、深度大于 1 时，取一个随机数决定 `feeling`：深坑、水、草各十分之一。下一层是 Boss 层时抽到深坑不算，仍是 `NONE`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:176-190)
4. 记下要不要建接住掉落者的房间：深度大于 1，并且上一层有薄地板房间（`weakFloorCreated` 为真）。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:193-193)
5. 循环：用墙填满地图（`feeling` 是深坑时用深坑填满），把 `pitRoomNeeded` 设成上一步的结果，把 `weakFloorCreated` 清掉，调用 `build`；返回假就重来。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:195-201) 没有次数上限。
6. `decorate` 加装饰，`buildFlagMaps` 算标志数组，`cleanWalls` 算 `discoverable`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:202-205)
7. `createMobs` 放怪，`createItems` 放物品。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:207-208)

- `build`、`decorate`、`createMobs`、`createItems` 是抽象方法。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#build,decorate,createMobs,createItems)
- 重来时只有地图和那两个静态变量恢复原样。`itemsToSpawn`、`mobs`、`heaps`、`blobs` 不清空，随机数也已经用掉。`RegularLevel.build` 返回假都发生在画房间之前，所以没有残留。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:55-57,build:74-76,build:127-128) 监狱 Boss 层在画完房间以后还会返回假，但它的房间画师不放东西，`entrance` 和 `exit` 下一次会重写。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:151-156)
- 整个生成过程里 `Dungeon.level` 是 `null`，角色占格表已经清空，`Dungeon.visible` 全是假。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:151-165) 所以画师写地形只能用 `Painter.set`，不能用 `Level.set`；`drop` 也靠这个 `null` 判断现在是在生成。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set:525-526) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:593-595)

### build：分房间、选入口和出口、连起来

以下是 `RegularLevel.build`。它的成员变量是：全部房间、入口房间、出口房间、这一层还能用的特殊房间类型、暗门的个数。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#RegularLevel,rooms,roomEntrance,roomExit,specials,secretDoors)

1. `initRooms` 把整张地图切成房间，不到 8 个时返回假；再两两检查相邻。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#initRooms) 几个 Boss 层和最后的商店层不看它的返回值。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:60-60) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:91-91) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:53-53)
2. 随机取入口房间，宽高都要不小于 4；再取出口房间，要求相同，且不能是入口。算出入口到出口的距离，小于房间总数的平方根（截断）就重取；最多有 11 次机会，第 12 次取完以后不管距离合不合格都返回假，因为超限的检查在比较距离之前。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:59-78)
3. 设好两个房间的类型，沿最短路把房间依次连起来。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:80-94)
4. 把这条路上每个房间的代价设成入口到出口的距离，再找一次最短路并连起来，这样多半会得到另一条路，形成环。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:96-106)
5. 再随机连房间，直到连上的房间数达到总数的一半到七成：每次从已连的里取一个，从它的相邻房间里取一个，没连过才连。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:108-116)
6. 这一层有商店时，在和入口直接相连的房间里找第一个只有一个连接、宽高都不小于 5 的当商店，找不到就返回假。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:118-132)
7. 从 `Room.SPECIALS` 复制一份特殊房间类型，下一层是 Boss 层时去掉薄地板。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:134-137)
8. `assignRoomType` 定类型，`paint` 画房间，`paintWater` 铺水，`paintGrass` 铺草，`placeTraps` 放陷阱。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:138-146)

### split：切房间

`split` 递归切一个矩形，相邻的两块共用一条边。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split) 边长上下限是 `minRoomSize`、`maxRoomSize`，地狱层把下限改成 6。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#minRoomSize,maxRoomSize) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L38-L38)

- 一边超过上限、另一边不足下限时，切长的那边。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split:350-363)
- 否则判断要不要停下来成为房间。条件里的 `minRoomSize * minRoomSize / rect.square()` 是整数除法，所以两边都不小于下限时，只有正好是下限乘下限才等于 1、必定停下，更大的都是 0，几乎不会停。任何一边小于下限也停下。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split:364-366)
- 其余情况按宽高的比例随机选切哪一边。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split:370-378)

### assignRoomType：定房间类型

- 第一轮遍历还没有类型、并且只有一个连接的房间。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:169-173) 特殊类型还有剩、宽高都大于 3、随机数命中（已有的特殊房间越多越难）时，变成特殊房间，按次序判断：[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:175-209)
  - 需要接住掉落者的房间时，定为 `PIT`，并从可选类型里去掉会锁住或者不适合一起出现的几种。
  - 深度除以 5 余 2、本层可选的类型里还有实验室时，定为实验室。
  - 否则取两个随机下标中较小的一个，所以排在前面的类型更常出现；抽到薄地板时把 `weakFloorCreated` 设为真。
  - 最后调用 `Room.useType` 把用过的类型移到全局次序的末尾，并从本层可选的里去掉。
- 没变成特殊房间的，有一半机会再连一个相邻房间，被连的不能是特殊房间或 `PIT`；可选的不足两个时不连。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:211-225)
- 第二轮把剩下有连接的房间定为标准房间或通道，连接越多越可能是通道，只有一个连接的一定是标准房间。没有连接的保持 `NULL`，不画。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:229-242)
- 第二轮定出的标准房间不到 4 个时，随机把通道改成标准房间，直到够 4 个。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:244-250) 这个循环没有上限，通道不够时会一直转下去。

### paint：画房间和门

- `paint` 先遍历房间：有类型的先 `placeDoors` 定门的位置，再由画师画；没有类型的，在深坑层有一半机会填成墙。全部画完以后再遍历一次，用 `paintDoors` 画门。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paint)
- `placeDoors` 在两个房间共用的那条边上随机取一格当门，不取两端。同一个门对象放进两个房间的 `connected`，任何一边改了类型，另一边也看得到。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#placeDoors)
- `paintDoors` 先试 `joinRooms`，不成再按门的类型写地形。普通门在第一层不会变成暗门，第 2 到第 5 层越深越可能，第 6 层起固定是六分之一；路障有三分之一机会是书架。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintDoors)
- 每个门画两次，因为连接的两个房间各遍历一次。随机的那几种以第二次为准，`secretDoors` 可能把一个门数两次，也可能数到最后没有变成暗门的门。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintDoors:424-424,paintDoors:444-448)
- `joinRooms` 把两个相邻的标准房间打通：共用的边够长，又不等于较大房间的整条边，并且两个房间垂直于这条边的尺寸之和不超过 `maxRoomSize`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#joinRooms)

### 铺水、铺草、放陷阱

- `paintWater` 和 `paintGrass` 各向子类要一张布尔图，只改 `EMPTY` 的格子。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintWater,paintGrass,water,grass) 草茂盛的层先在布尔图里把房间的四个内角设为真，没有类型的房间、走廊和通道除外；这些角同样只有地形是 `EMPTY` 才变成草。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintGrass:265-278) 一格草周围的草越多，越可能是高草。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintGrass:277-287)
- `placeTraps` 随机取格子，是 `EMPTY` 才放，不是就浪费一次。陷阱种类按 `trapChances` 的权重取，八种都是隐藏的。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#placeTraps,trapChances) 个数由 `nTraps` 决定，第一层没有。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#nTraps)

### buildFlagMaps 和 cleanWalls

- `buildFlagMaps` 先按地形编号填八个标志数组。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#buildFlagMaps:420-430) 再把地图四条边上的 `passable` 和 `avoid` 设成假，其余标志不动。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#buildFlagMaps:432-440)
- 然后改写 `map` 自己：水按上下左右各是不是标志为 `UNSTITCHABLE` 的地形，换成 `WATER_TILES` 起的 16 种水面小图之一；水自己也带这个标志，所以四面都是水的格子得到 63，正好等于 `Terrain.WATER`；第一行和最后一行不改写；坑的上方不是坑时，换成带边缘的深坑，边缘的样子由上方的地形决定。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#buildFlagMaps:442-462) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#getWaterTile) 所以之后读 `map`，水不一定等于 `Terrain.WATER`，深坑不一定等于 `Terrain.CHASM`，要查 `Level.water` 和 `Level.pit`。
- `cleanWalls` 算 `discoverable`：自己和周围八格里至少有一格既不是 `WALL` 也不是 `WALL_DECO`（门、暗门、书架都不算墙），并且至少有一格不是坑。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#cleanWalls) 墙不是坑，所以第二个条件只排除周围全是坑的格子。它只防止编号越出数组，不防止换行，所以左右两边的格子会看到隔壁行的另一端。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#cleanWalls:501-507)
- `cleanWalls` 只在生成和恢复时调用；`Level.set` 不更新 `discoverable`，也不重算周围的水面和坑边。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:204-205) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#restoreFromBundle:275-276) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set)

### 放怪和放物品

- `RegularLevel.createMobs` 按 `nMobs` 的个数造怪，每只找到格子为止，加进 `mobs`，并登记占格，让后面的怪不会重叠。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createMobs)
- `RegularLevel.nMobs` 每次调用都取一个随机数；`Level.nMobs` 返回 0。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#nMobs) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#nMobs)
- `RegularLevel.createItems` 先放随机物品：至少 3 件，每次有四成机会再加一件；每件先决定堆的样子，再取物品，再取格子。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems:586-610) 再放 `itemsToSpawn` 里剩下的，升级卷轴不会放在火焰陷阱上。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems:612-620) 最后放上一局留下的遗骸。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems:622-625)
- `drop` 返回物品堆，调用方随后改它的 `type`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems:609-609)
- `randomDropCell` 只在标准房间里找能走的格子，没有上限。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomDropCell)

### 画师拿奖品和加钥匙

- 画师用 `addItemToSpawn` 加一定要出现的物品，例如上锁房间的钥匙；传 `null` 时忽略。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#addItemToSpawn) [ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#paint:62-62)
- `itemToSpanAsPrize` 从 `itemsToSpawn` 里随机拿走一件当奖品，有一定机会返回 `null`，这时画师自己另取。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#itemToSpanAsPrize) 有的画师拿到不合适的会放回去。[LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#prize)
- `tunnelTile` 是通道和通道门用的地形：深坑层用不会被铺水铺草的 `EMPTY_SP`，其余用 `EMPTY`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#tunnelTile)

## Room：一个房间

- `Room` 继承 `Rect`，四条边都是墙，能走的部分在边以内。它同时是寻路图的节点，也能存进存档。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Room)
- `neigbours` 是相邻的房间，`connected` 是连上的房间和对应的门，刚连上时门是 `null`，画房间时才定。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#neigbours,connected) 两个房间共用的边长度不小于 3 才算相邻，双方互相加。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#addNeigbour) `connect` 已经连过就什么也不做，否则双方互相加。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#connect)
- `distance` 和 `price` 是寻路用的字段，各有同名的读写方法；`edges` 返回 `neigbours`。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#distance,price,edges)
- `random()` 等于 `random(0)`，返回房间内随机一格的编号；`random(m)` 离墙再远 `m` 格。先取列，再取行。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#random)
- `center` 返回中心，边长是奇数时在中间两格里随机选一个，所以连着调用两次可能得到不同的点。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#center)
- `entrance` 返回 `connected` 里的第一个门，没有连接时抛错。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#entrance) 只有一个连接的特殊房间都用它。
- `inside` 判断一个格子编号是不是在边以内，和父类接受 `Point` 的同名方法不是一回事：父类把左边和上边也算在内。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#inside)

### 房间类型和画师

`Room.Type` 的每个常量对应一个画师类：

- `NULL` 没有画师。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Type,NULL)
- 普通房间：`STANDARD`、`ENTRANCE`、`EXIT`、`BOSS_EXIT`、`TUNNEL`、`PASSAGE`。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#STANDARD,ENTRANCE,EXIT,BOSS_EXIT,TUNNEL,PASSAGE)
- 由任务或关卡指定的房间：`SHOP`、`BLACKSMITH`、`RAT_KING`、`PIT`。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#SHOP,BLACKSMITH,RAT_KING,PIT)
- 特殊房间：`TREASURY`、`ARMORY`、`LIBRARY`、`LABORATORY`、`VAULT`、`TRAPS`、`STORAGE`、`MAGIC_WELL`、`GARDEN`、`CRYPT`、`STATUE`、`POOL`、`WEAK_FLOOR`、`ALTAR`。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#TREASURY,ARMORY,LIBRARY,LABORATORY,VAULT,TRAPS,STORAGE,MAGIC_WELL,GARDEN,CRYPT,STATUE,POOL,WEAK_FLOOR,ALTAR)

枚举的构造用反射取出画师类的静态方法 `paint(Level, Room)`，存在常量的 `paint` 字段里，`NULL` 取不到，字段是 `null`；`paint` 方法调用它，任何异常都只写进系统日志，不往外抛。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Type:73-79,paint:71-71,paint:81-87) [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#reportException)

这个吞掉异常的行为有实际影响。花园房间有机会种两株植物，两株抽到同一格时，`plant` 会先让旧的枯萎，而枯萎要用 `Dungeon.level`，这时它是 `null`，于是抛空指针；画师停在半路，这个花园没有光照效果，关卡照常生成。[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:41-58) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant:601-604) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither)

### 特殊房间的全局次序

- `SPECIALS` 是静态的列表，属于一局游戏的状态，不只是常量。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#SPECIALS) 新游戏时 `shuffleTypes` 打乱它，`useType` 把用过的移到末尾，让各种房间轮着出现；类型不在列表里时什么也不做。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#shuffleTypes,useType) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:132-132)
- 存档时 `storeRoomsInBundle` 把次序写成名字的数组，读档时 `restoreRoomsFromBundle` 清空后重新装入，没有这个键就打乱。键是 `ROOMS`。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#storeRoomsInBundle,restoreRoomsFromBundle,ROOMS) 它写在游戏的存档里，不在关卡的存档里。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:396-396) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:501-501)

### Door：房间之间的门

- `Room.Door` 继承 `Point`，多一个 `type`，初始是 `EMPTY`。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Door,type)
- `Door.Type` 的次序就是优先级：`EMPTY`、`TUNNEL`、`REGULAR`、`UNLOCKED`、`HIDDEN`、`BARRICADE`、`LOCKED`。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Type:229-231,EMPTY,TUNNEL,REGULAR,UNLOCKED,HIDDEN,BARRICADE,LOCKED) `set(type)` 只在新类型更靠后时才改，所以两边的画师不管谁先画，结果都一样。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#set)

## Painter：往地图上写地形

- `set` 有三个重载：按编号、按列和行、按点。它只改 `map`，不改标志数组。[Painter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/Painter.java#Painter,set)
- `fill` 有四个重载：给出左上角和宽高；填整个矩形（右边和下边也算，所以宽高要加一）；四边各缩进 `m`；四边分别缩进。[Painter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/Painter.java#fill) 最后一个没有调用处。
- `drawInside` 从房间边上的一点往里走，写 `n` 格，返回走完以后的下一格；`value` 是 -1 时只走不写。[Painter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/Painter.java#drawInside) 起点不在边上时步子是 0，一直停在原地。返回值会被调用方继续修改。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:37-40)
- `fill` 的宽度是负数时原版抛错，高度是负数时什么也不做。[Painter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/Painter.java#fill:41-49)

## 游戏进行中改地形

- 静态方法 `Level.set` 改当前关卡的地形，并更新这一格的八个标志。它不看参数是哪个关卡，总是改 `Dungeon.level`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set) 它不通知画面，调用方各自接着调用 `GameScene.updateMap`。[Door.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Door.java#enter)
- 它判断是不是水用的是编号，不是标志，和 `buildFlagMaps` 写法不同、结果相同。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set:536-536) 它也不把地图边上的 `passable` 设成假。
- `destroy` 处理被烧掉、炸掉的格子：没有 `UNSTITCHABLE` 标志的地形变成灰烬；有的（例如门、书架），旁边有水时变成水，否则变成灰烬。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#destroy)

## 踩格子触发什么

### press：英雄踩上去，或者东西落上去

`press` 的 `ch` 可以是 `null`，表示物品落在上面，或者被法术触发。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:593-595) [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:88-88)

1. 格子是坑，并且来的是英雄：掉下去，后面都不做。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:624-627)
2. 按地形处理：八种陷阱各调用对应的 `trigger`，隐藏的先在日志里写一句提示；高草被踩倒；井起作用；炼金锅只在 `ch` 是 `null` 时起作用；门打开。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:631-706,TXT_HIDDEN_PLATE_CLICKS)
3. 是陷阱时：放声音，来的是英雄就打断他的动作，把格子改成已触发的陷阱，通知画面。这些都在陷阱生效之后。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:708-715)
4. 这一格有植物就触发它。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:717-720)

### mobPress：怪物踩上去

- 不会飞的怪物掉进坑里，后面都不做。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress:727-730)
- 只有看得见的陷阱会触发，隐藏的不会；高草、井、炼金锅都不处理；门会打开。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress:732-772)
- 声音只在英雄看得见这一格时放。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress:774-780) 植物照样触发。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress:782-785)

怪物也可能走 `press`：例如两个角色互换位置以后，按是不是 `Mob` 分开调用。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish) 飘浮效果结束时不区分，一律调用 `press`，这时怪物会触发隐藏陷阱，但不会掉进坑里。[Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#detach) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:624-627)

## 物品和植物放到地上

- `drop` 先按挑战换东西：开了对应的挑战时，食物、护甲、治疗药水、种子袋、卷轴和卷轴筒换成等价的金币，升级卷轴不换。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:541-559)
- 落在炼金锅上、又不是种子的，随机挪到旁边一格 `EMPTY_SP`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:561-567)
- 这一格没有物品堆时新建一堆。是深坑，或者游戏进行中这一格是坑时，物品交给 `Dungeon.dropToChasm`，新建的堆不放进 `heaps`，只让画面表现它掉下去；否则放进 `heaps`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:569-580)
- 已有上锁的箱子或水晶箱时，随机换旁边一格重新 `drop`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:582-590)
- 然后把物品放进堆，游戏进行中再 `press` 这一格，返回这个堆。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:591-597) 返回值从不为 `null`，掉进深坑时返回的是不在 `heaps` 里的堆。调用方大多接着写 `.sprite.drop()` 播放落地动画。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#dropLoot)
- `plant` 让旧植物枯萎，再由种子造出新植物放进 `plants` 并返回。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant) `uproot` 只从 `plants` 里删掉。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#uproot)

## 视野

`updateFieldOfView` 改写并返回静态的 `fieldOfView`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView) `Char.act` 调用它，英雄和绝大多数怪物每次行动都会走到；`Dungeon.observe` 也调用。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#act) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe:608-608) 例外是店主，它的 `act` 不调用父类的；还有离开水的食人鱼和到期的蜜蜂，它们直接死掉。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#act) [Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#act) [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#act) 这时 `fieldOfView` 还是上一个角色的。

1. 没有失明、没有躲在阴影里、活着时，按 `viewDistance` 投影；否则全部清空。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:793-798)
2. 感知距离至少是 1，有灵视效果时取其中最大的 `distance`。看不见，或者感知距离大于 1 时，把周围正方形里的格子设为真，再去掉 `discoverable` 为假的格子。去掉这一步作用于整张图，不只是新加的部分。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:800-823)
3. 活着时：有灵视，就看见每只怪物和它周围一圈；没有灵视、但角色是女猎手英雄，就看见距离正好是 2 的怪物和周围一圈。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:825-854) 有觉察效果，就看见每堆物品和周围一圈。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:855-868)

## 随机取格子

| 方法 | `Level` | `RegularLevel` |
|---|---|---|
| `randomRespawnCell` | 一直取，直到能走、英雄看不见、没有角色 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#randomRespawnCell) | 只在标准房间里取，最多试 10 次，不成返回 -1 [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell) |
| `randomDestination` | 一直取，直到能走 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#randomDestination) | 在任意房间里取，直到能走 [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomDestination) |
| `pitCell` | 等于 `randomRespawnCell` [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#pitCell) | 有 `PIT` 房间时取里面任意一格，不检查能不能走；没有时用父类的 [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#pitCell) |

- 直接继承 `Level` 的关卡、最后的商店层和监狱 Boss 层覆盖 `randomRespawnCell`，总是返回 -1，所以调用方都要处理 -1。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#randomRespawnCell) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#randomRespawnCell) 下水道 Boss 层没有覆盖，用的是 `RegularLevel` 的，但它没有标准房间，结果也总是 -1，只是要取完 100 次随机数。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:91-130) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell:544-560) 有的调用方检查，例如传送卷轴。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero) 换层时把 -1 当成“放在出口”。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:266-266) 也有不检查的：掉下来的物品、魔杖匠任务的物品，直接拿返回值去放。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:276-284) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#placeItem)
- `randomRoom` 按类型取房间，试 `tries` 次，取不到返回 `null`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRoom)
- `room(pos)` 返回一个格子所在的房间，没有类型的房间不算，在墙上时返回 `null`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#room) 只有掉进坑里时用它判断是不是薄地板房间。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:74-79)

## 补充怪物和重置关卡

- `respawner` 返回一个匿名的 `Actor`：怪物数量少于 `nMobs` 时造一只游荡的怪物放进关卡，拿到护符以后还让它朝英雄去；然后等待 `TIME_TO_RESPAWN`，夜间或拿到护符以后减半。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner,TIME_TO_RESPAWN) 取不到格子时，怪物已经造出来、随机数已经用掉，只是不放进去。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner:370-378)
- 五个 Boss 层和最后的商店层返回 `null`。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#respawner) `Dungeon.switchLevel` 先调用一次看是不是 `null`，再调用一次拿来用。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:261-264) 它不进存档，每次换层、读档都新建，计时从头开始。
- `reset` 在英雄于普通层复活时调用：遍历怪物的副本，`mob.reset()` 返回假的去掉，再调用一次 `createMobs`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#reset) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#resetLevel) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect) 这之前占格表已经清空，留下的怪物没有登记，所以新怪可能和它重叠。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#resetLevel:233-237) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createMobs)

## 存档与恢复

- 关卡写进存档的键是 `MAP`、`VISITED`、`MAPPED`、`ENTRANCE`、`EXIT`、`HEAPS`、`PLANTS`、`MOBS`、`BLOBS` 这些常量。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#storeInBundle,MAP,VISITED,MAPPED,ENTRANCE,EXIT,HEAPS,PLANTS,MOBS,BLOBS) `RegularLevel` 再写房间。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#storeInBundle)
- 房间只写四条边和类型的名字。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#storeInBundle,restoreFromBundle) 相邻、连接、门都不写。`RegularLevel` 也不写哪个是入口房间、出口房间，不写 `secretDoors`。所以读档以后 `roomEntrance` 和 `roomExit` 是 `null`，房间之间没有连接；仍然能用的只有按格子找房间、随机取格子。监狱 Boss 层还要用出口房间，自己另存了一份，恢复出来的是和 `rooms` 里不同的对象。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#storeInBundle,restoreFromBundle)
- 恢复的次序：先读数组和入口、出口，清掉 `weakFloorCreated`，调整地图尺寸，再读物品堆、植物、怪物、区域效果，最后重算标志数组和 `discoverable`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#restoreFromBundle) `RegularLevel` 接着读房间，有薄地板房间就把 `weakFloorCreated` 设为真，让下一层知道。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#restoreFromBundle)
- 恢复怪物时跳过 `null`，另外三种和房间不检查，遇到 `null` 抛空指针；异常被 `Bundle.get` 吞掉，结果是整个关卡变成 `null`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#restoreFromBundle:240-273) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#restoreFromBundle:682-688) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadLevel)
- 恢复时重算水面和坑边，所以游戏进行中没有更新的边缘，读档以后会变正确。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#buildFlagMaps:442-462)

### 旧存档的地图尺寸

1.6.3 以前的地图更小。`adjustMapSize` 发现数组比 `LENGTH` 短时，把旧地图放在新地图左上角，其余填墙，并设置 `resizingNeeded` 和 `loadedMapSize`；否则把 `resizingNeeded` 设成假。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#adjustMapSize) `adjustPos` 把旧编号换成新编号。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#adjustPos) 恢复物品堆、植物、怪物、区域效果时，以及换层代码处理英雄的位置时，都要看 `resizingNeeded`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#restoreFromBundle:243-265) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#restoreFromBundle:100-110) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#returnTo:262-262,restore:277-277)

网页版没有这样的存档。不移植这一组：`resizingNeeded`、`loadedMapSize`、`adjustMapSize`、`adjustPos`，以及上面几处对它们的使用；恢复时检查三个数组的长度都等于 `LENGTH`，不等就抛错。这几个成员写进排除清单。

## PrisonLevel：监狱层

- `PrisonLevel` 给出自己的颜色、地砖图和水面图。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#PrisonLevel,tilesTex,waterTex) [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#L34-L37) `Level` 里这两个图片方法返回 `null`，由子类覆盖。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#tilesTex,waterTex)
- `water` 和 `grass` 用 `Patch.generate` 生成布尔图，水或草茂盛的层比例更高。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#water,grass)
- `assignRoomType` 在父类之后把全部通道改成走廊。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#assignRoomType)
- `createMobs` 在父类之后试着放魔杖匠，把入口房间传过去。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#createMobs)
- `decorate` 依次做：空地按旁边墙角的个数变成有血迹的地面；第一行的墙、其余行的墙，下方是空地时可能变成有火把的墙，两段的概率不同，后一段还要求上方是墙；最后在入口房间里放一块告示牌，不和楼梯重叠。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#decorate)
- 名字和说明只改水、血迹、书架，其余交给父类。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#tileName,tileDesc)

## 地形的名字和说明

- `tileName` 先处理水面小图和带边缘的深坑，再按编号查名字，查不到返回三个问号。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#tileName) `tileDesc` 类似，查不到返回空字符串。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#tileDesc)
- 只有查看格子的窗口调用它们，它先把水和坑换成 `Terrain.WATER` 和 `Terrain.CHASM`。[WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell:42-64)
- 子类用 `switch` 改几种，其余交给父类。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#tileName,tileDesc)

## 对外提供的接口

下面的类型用 TypeScript 写，名字尽量和原版一致。循环 import、登记表、事件、全局状态、枚举这些各单元共用的规则见[游戏逻辑的代码怎么写](../../architecture/logic-core.md)，这里只写本单元怎么用。和原版不同的地方在[网页版放在哪里、怎么拆](#网页版放在哪里怎么拆)里说明原因。

### 谁在用、怎么用

- **静态数组**：角色、物品、寻路、投影、画面都直接用下标读 `Level.passable` 等，网页版改读 `LevelGrid.passable`；也把整个数组传给别的函数，例如传给寻路，传给 `BArray` 做运算。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#getCloser) [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:60-60) 八个地形标志只在 `Level` 里写，别处通过 `Level.set` 改；`discoverable` 只由 `cleanWalls` 写；`fieldOfView` 由 `updateFieldOfView` 写，它还把数组交给 `ShadowCaster.castShadow` 直接写。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set,cleanWalls,updateFieldOfView:795-795) [ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow) 国王要改能走的格子，先复制了一份。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L161-L161) 食人鱼把 `Level.water` 当成“能走”传给寻路。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#getCloser)
- **`map`**：别处大多是读。生成时直接写的有各子类、`Painter`，以及标准房间和商店的画师。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paintBurned) [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper) 游戏进行中也有一处直接写：花园的光照效果把灰烬改成草，不经过 `Level.set`，标志数组不更新，这一格到读档重算以前都不能烧。[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:50-53) 地砖图层拿着同一个数组的引用，所以 `map` 在关卡存在期间不能换成新数组。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap)
- **`visited`、`mapped`**：`Dungeon.observe`、英雄死亡、魔法地图卷轴直接写。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe:611-611) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie) [ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead)
- **`heaps`、`mobs`、`blobs`、`plants`**：别处直接增删。物品堆销毁时把自己从 `heaps` 删掉，怪物销毁时把自己从 `mobs` 删掉，区域效果按类取，没有就造一个放进去。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#destroy) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#seed:194-210) 遍历时会删除元素的调用方先复制，例如几种卷轴用 `toArray`。[ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead)
- **`entrance`、`exit`**：英雄用来判断上下楼，画师和 Boss 层会改。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle) [EntrancePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/EntrancePainter.java#paint)
- **按具体类型转换**：`Goo` 转成下水道 Boss 层调用 `seal`、`unseal`；掉进坑里和进入场景的代码判断是不是 `RegularLevel`；商店画师判断是不是最后的商店层，告示牌判断是不是死路层。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#notice,die) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:74-75) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:310-313) [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:161-165) [Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#read:76-76)

子类覆盖了哪些：

| 成员 | 谁覆盖 |
|---|---|
| `tilesTex`、`waterTex`、`decorate` | 全部具体关卡 |
| `build`、`createMobs`、`createItems` | 直接继承 `Level` 的关卡、五个 Boss 层和最后的商店层整个重写；普通层里，监狱和下水道在 `createMobs` 后面追加，下水道在 `createItems` 前面、城市在 `createItems` 后面追加，洞穴和地狱不改 [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#createMobs) [SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createMobs,createItems) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#createItems) |
| `create` | 地狱层 [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#create) |
| `water`、`grass` | 全部 `RegularLevel` 的子类 |
| `assignRoomType` | 监狱、洞穴、城市；洞穴层在这里放铁匠房间 [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#assignRoomType) |
| `paintDoors`、`placeTraps` | 监狱 Boss 层 [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#paintDoors,placeTraps) |
| `press`、`drop` | 监狱、洞穴、城市、地狱四个 Boss 层，用来开战、封门和开门 [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press,drop) |
| `respawner` | 五个 Boss 层和最后的商店层，都返回 `null`；最后一层和死路层不覆盖，用父类的，但 `nMobs` 是 0，不会放怪 |
| `randomRespawnCell` | 下水道以外的四个 Boss 层、最后的商店层、最后一层、死路层，都返回 -1 |
| `storeInBundle`、`restoreFromBundle` | 五个 Boss 层 |
| `tileName`、`tileDesc` | 除死路层以外的全部具体关卡 |
| `addVisuals` | 除死路层以外的全部具体关卡 |

`Level` 的 `reset`、`plant`、`uproot`、`destroy`、`mobPress`、`updateFieldOfView`，`RegularLevel` 的 `split`、`paint`、`joinRooms`、`nTraps`、`trapChances`、`randomDestination`、`pitCell`、`room` 没有被别的子类覆盖。

### 关卡

```ts
// src/logic/levels/LevelGrid.ts：不 import 任何文件
export class LevelGrid {
  static readonly WIDTH: number;
  static readonly HEIGHT: number;
  static readonly LENGTH: number;
  static readonly NEIGHBOURS4: readonly number[];
  static readonly NEIGHBOURS8: readonly number[];
  static readonly NEIGHBOURS9: readonly number[];
  static distance(a: number, b: number): number;
  static adjacent(a: number, b: number): boolean;

  // 数组本身从不更换，内容原地改。
  static readonly fieldOfView: readonly boolean[];
  static readonly passable: readonly boolean[];
  static readonly losBlocking: readonly boolean[];
  static readonly flamable: readonly boolean[];
  static readonly secret: readonly boolean[];
  static readonly solid: readonly boolean[];
  static readonly avoid: readonly boolean[];
  static readonly water: readonly boolean[];
  static readonly pit: readonly boolean[];
  static readonly discoverable: readonly boolean[];
}
// 和上面是同一批数组，只给 Level.ts 和 ShadowCaster.ts 用。
export type GridFlag =
  | 'fieldOfView' | 'passable' | 'losBlocking' | 'flamable' | 'secret'
  | 'solid' | 'avoid' | 'water' | 'pit' | 'discoverable';
export const writableGrid: Readonly<Record<GridFlag, boolean[]>>;

// src/logic/levels/Level.ts
// LevelFeeling 对应原版的 Level.Feeling，按枚举的写法写，这里只列类型。
export type LevelFeeling = 'NONE' | 'CHASM' | 'WATER' | 'GRASS';

export abstract class Level implements Bundlable {
  map: number[];
  visited: boolean[];
  mapped: boolean[];
  viewDistance: number;
  feeling: LevelFeeling;
  entrance: number;
  exit: number;
  mobs: Set<Mob>;
  heaps: SparseArray<Heap>;
  blobs: Map<unknown, Blob>; // 键是类。按类读取用下面的 blobOf，放进去用 blobs.set
  plants: SparseArray<Plant>;
  color1: number;
  color2: number;

  create(): void;
  reset(): void;
  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;

  tilesTex(): string | null;
  waterTex(): string | null;
  tileName(tile: number): string;
  tileDesc(tile: number): string;
  tunnelTile(): number;

  nMobs(): number;
  respawner(): Actor | null;
  randomRespawnCell(): number; // 找不到时是 -1
  randomDestination(): number;
  pitCell(): number; // 可能是 -1
  room(pos: number): Room | null; // 原版只有 RegularLevel 有；这里返回 null

  addItemToSpawn(item: Item | null): void;
  itemToSpanAsPrize(): Item | null;
  drop(item: Item, cell: number): Heap;
  plant(seed: PlantSeed, pos: number): Plant;
  uproot(pos: number): void;
  blobOf<T extends Blob>(c: new () => T): T | null; // 原版没有；这一层没有这种效果时是 null
  destroy(pos: number): void;
  set(cell: number, terrain: number): void; // 原版是静态的，外面写 Dungeon.level.set(…)
  press(cell: number, ch: Char | null): void;
  mobPress(mob: Mob): void;
  updateFieldOfView(c: Char): readonly boolean[];

  // 给子类用。两个静态变量在类里的 static 块用 onReset 登记重置
  protected static pitRoomNeeded: boolean;
  protected static weakFloorCreated: boolean;
  protected itemsToSpawn: Item[];
  protected abstract build(): boolean;
  protected abstract decorate(): void;
  protected abstract createMobs(): void;
  protected abstract createItems(): void;
}

// src/logic/levels/RegularLevel.ts
export abstract class RegularLevel extends Level {
  secretDoors: number;
  override room(pos: number): Room | null;

  protected rooms: Set<Room>;
  protected roomEntrance: Room | null; // 读档以后是 null
  protected roomExit: Room | null;
  protected specials: RoomType[];
  protected minRoomSize: number;
  protected maxRoomSize: number;
  protected initRooms(): boolean;
  protected split(rect: Rect): void;
  protected assignRoomType(): void;
  protected paint(): void;
  protected paintDoors(r: Room): void;
  protected joinRooms(r: Room, n: Room): boolean;
  protected paintWater(): void;
  protected paintGrass(): void;
  protected placeTraps(): void;
  protected nTraps(): number;
  protected trapChances(): number[];
  protected randomRoom(type: RoomType, tries: number): Room | null;
  protected randomDropCell(): number;
  protected abstract water(): boolean[];
  protected abstract grass(): boolean[];
}
```

### 房间和画师

```ts
// src/logic/levels/Room.ts
// 两个枚举都按枚举的写法写，这里只列类型。
export type RoomType =
  | 'NULL' | 'STANDARD' | 'ENTRANCE' | 'EXIT' | 'BOSS_EXIT' | 'TUNNEL' | 'PASSAGE' | 'SHOP'
  | 'BLACKSMITH' | 'TREASURY' | 'ARMORY' | 'LIBRARY' | 'LABORATORY' | 'VAULT' | 'TRAPS'
  | 'STORAGE' | 'MAGIC_WELL' | 'GARDEN' | 'CRYPT' | 'STATUE' | 'POOL' | 'RAT_KING'
  | 'WEAK_FLOOR' | 'PIT' | 'ALTAR';
export type RoomDoorType =
  | 'EMPTY' | 'TUNNEL' | 'REGULAR' | 'UNLOCKED' | 'HIDDEN' | 'BARRICADE' | 'LOCKED';

export class RoomDoor extends Point {
  type: RoomDoorType;
  raiseType(type: RoomDoorType): void; // 原版的 set(type)
}

// GraphNode 是 @shared/Graph 导出的 Node。
export class Room extends Rect implements GraphNode, Bundlable {
  static readonly SPECIALS: RoomType[]; // 内容会变
  static shuffleTypes(): void;
  static useType(type: RoomType): void;
  static storeRoomsInBundle(bundle: Bundle): void;
  static restoreRoomsFromBundle(bundle: Bundle): void;

  type: RoomType;
  readonly neigbours: Set<Room>;
  readonly connected: Map<Room, RoomDoor | null>;

  distance(): number;
  distance(value: number): void;
  price(): number;
  price(value: number): void;
  edges(): Iterable<Room>;

  random(m?: number): number;
  center(): Point;
  containsCell(p: number): boolean; // 原版的 inside(int)
  entrance(): RoomDoor; // 没有连接，或者门还是 null 时抛错
  doors(): RoomDoor[]; // connected 的全部门，按连接的次序；有 null 时抛错
  addNeigbour(other: Room): void;
  connect(room: Room): void;
  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;
}

// src/logic/levels/painters/Painter.ts
export class Painter {
  static set(level: Level, cell: number, value: number): void;
  static set(level: Level, x: number, y: number, value: number): void;
  static set(level: Level, p: Point, value: number): void;
  static fill(level: Level, x: number, y: number, w: number, h: number, value: number): void;
  static fillRect(level: Level, rect: Rect, value: number): void;
  static fillRect(level: Level, rect: Rect, m: number, value: number): void;
  static fillRect(
    level: Level, rect: Rect, l: number, t: number, r: number, b: number, value: number,
  ): void;
  static drawInside(level: Level, room: Room, from: Point, n: number, value: number): Point;
}

// src/logic/levels/painters/roomPainters.ts：只有 import type
export type PaintRoom = (level: Level, room: Room) => void;
export function registerPainters(painters: Readonly<Record<Exclude<RoomType, 'NULL'>, PaintRoom>>): void;
export function paintRoom(level: Level, room: Room): void; // 原版的 Room.Type.paint
```

### 反过来依赖别的类的哪些成员

```ts
interface UsedFromDungeon {
  readonly level: Level; // 没有时抛错
  levelOrNull: Level | null; // 生成期间必须是 null
  readonly hero: Hero;
  depth: number;
  visible: boolean[];
  nightMode: boolean;
  potionOfStrength: number;
  scrollsOfUpgrade: number;
  scrollsOfEnchantment: number;
  isChallenged(mask: number): boolean;
  bossLevel(depth?: number): boolean;
  shopOnLevel(): boolean;
  posNeeded(): boolean;
  souNeeded(): boolean;
  soeNeeded(): boolean;
  dropToChasm(item: Item): void;
}
interface UsedFromActor { // 前两个是静态的
  findChar(pos: number): Char | null;
  occupyCell(ch: Char): void;
  act(): boolean; // respawner 覆盖它
  spend(time: number): void;
}
interface UsedFromChar {
  pos: number;
  viewDistance: number;
  flying: boolean;
  isAlive(): boolean;
  buff<T extends Buff>(c: abstract new (...args: never[]) => T): T | null;
  buffsOf<T extends Buff>(c: abstract new (...args: never[]) => T): Set<T>;
}
interface UsedFromHero { heroClass: HeroClass; interrupt(): void }
interface UsedFromMob { state: unknown; WANDERING: unknown; reset(): boolean; beckon(cell: number): void }
interface UsedFromHeap { pos: number; type: HeapType; drop(item: Item): void } // 无参构造
interface UsedFromItem { price(): number }
interface UsedFromPlant { pos: number; wither(): void; activate(ch: Char | null): void }
interface UsedFromPlantSeed { couch(pos: number): Plant }
interface UsedFromMindVision { distance: number }
interface UsedFromTrap { trigger(cell: number, ch: Char | null): void } // 八种陷阱，静态
```

`Level`、`RegularLevel` 有子类，它们和它们在运行时 import 的 `Room`、`Painter`、`roomPainters` 都是[底层文件](../../architecture/logic-core.md#循环-import)，用到别的类时分两种：

- 直接 import：`Actor`、`Dungeon`、`GameScene`、`Bestiary`、`Generator`、`Chasm`、`HighGrass`、`features` 包里的 `Door`、`ShadowCaster`、`Patch`、`Statistics`、`Terrain`、`HeapType`、`Bones`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press,mobPress,respawner,updateFieldOfView) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createMobs,createItems)
- 用 `classOf` 取：
  - 要造的：`Heap`、`Gold`、`PotionOfStrength`、`ScrollOfUpgrade`、`ScrollOfEnchantment`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-174,drop:541-573)
  - 要判断类型的，写 `item instanceof classOf('Food')`：`Food`、`Armor`、`PotionOfHealing`、`SeedPouch`、`Scroll`、`ScrollHolder`、`ScrollOfUpgrade`、`PlantSeed`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:541-561) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems:614-614)
  - 查状态用的：`Blindness`、`Shadows`、`MindVision`、`Awareness`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:793-855)
  - 调用静态方法的：八种陷阱、`Alchemy`。`WellWater` 有子类，可以直接 import。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:631-701)

`PrisonLevel` 没有子类，直接 import `Wandmaker`。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#createMobs)

其余：

- 常量：`Challenges` 的六个挑战编号、`Assets` 的图片和声音名、`Generator.Category.FOOD`、`Heap.Type` 的六个值、`HeroClass.HUNTRESS`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#viewDistance,create:162-162,drop:541-582,press:709-709,updateFieldOfView:839-839) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems:592-624)
- `GLog.i`、`SparseArray`、`Rect`、`Point`、逻辑的 `Bundle` 接口。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:634-634,storeInBundle)
- `Statistics.amuletObtained`、`Terrain` 的编号和标志、`Graph` 的三个方法。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner:375-380) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:86-99)
- 随机数：`Float`、`Int`、`chances`、`elementOfCollection`，以及打乱房间用的 `shuffle`，都从 [`outside.ts`](../../architecture/logic-core.md#随机数时钟和存档) 的 `Random` 取。

## 画面和界面的调用

生成关卡时没有地牢场景，`GameScene` 的几个静态方法检查到场景是 `null` 就什么也不做。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:461-465,discard) 网页版由 `GameScene.isOpen` 判断，建好场景时由画面自己读关卡里的全部内容。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:141-189)

### 要通知什么

都用[统一的事件](logic-to-view-calls.md#逻辑发出的事件)，规则见[通知画面](../../architecture/logic-core.md#通知画面)。

| 原版的调用 | 位置 | 网页版的写法 | 归哪一部分 |
|---|---|---|---|
| `GameScene.add(heap)` | [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:577-580) | `GameScene.addHeap(heap)` | 画面 |
| `GameScene.discard(heap)` | [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:574-576) | `GameScene.discardHeap(heap)`，发 `itemFell`；这个堆不在 `heaps` 里，图随事件带上 | 画面 |
| `GameScene.add(plant)` | [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant:609-609) | `GameScene.addPlant(plant)` | 画面 |
| `GameScene.add(mob)` | [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner:374-374) | `GameScene.addMob(mob)`，里面有规则 | 逻辑加画面 |
| `GameScene.updateMap(cell)` | [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:714-714,mobPress:779-779) | `GameScene.updateMap(cell)` | 画面 |
| `Sample.INSTANCE.play` | [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:709-709,mobPress:775-777) | `notify({ kind: 'sound', name: Assets.SND_TRAP })` | 平台服务 |
| `GLog.i` | [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:633-683) | `GLog.i` | 界面 |
| `PixelDungeon.reportException` | [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#paint:84-86) | 见[网页版放在哪里、怎么拆](#网页版放在哪里怎么拆) | 平台服务 |

- `drop` 新建物品堆时，先把物品放进堆，再分两种情况：掉进深坑的，交给 `Dungeon.dropToChasm`，再调用 `GameScene.discardHeap`；其余的放进 `heaps`，再调用 `GameScene.addHeap`。最后都 `press`。原版是先通知画面，再放物品，放的时候更新一次图。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:569-595) 事件要带图，堆是空的时候没有图；先放进 `heaps` 再放物品，又会在“出现”之前多发一次“换图”。放物品只改堆自己，所以规则的结果不变。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop)
- 调用方接在 `drop` 后面的 `.sprite.drop()` 写成 `.dropped()`，见[物品堆](../../architecture/logic-core.md#物品堆)。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#dropLoot)
- 陷阱、门、深坑、高草内部的特效和声音归它们自己的单元。
- 界面读的有 `waterTex`、`tileName`、`tileDesc`、`feeling`、`secretDoors`；画面读的有 `tilesTex`、`waterTex`、`color1`、`color2` 和各个容器。[WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell:42-64) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:298-313) [LeafParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/LeafParticle.java#LEVEL_SPECIFIC)

### 写在关卡类里的粒子和装饰

`addVisuals` 往场景里加长期存在的装饰，只在建场景时调用一次，不影响规则，整个移到画面。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:144-144)

- `Level.addVisuals`：每个坑加一阵风；坑的上方是水时，加往下流的水。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#addVisuals)
- `PrisonLevel` 的实例方法先调用父类的，再调用自己的静态方法：每个 `WALL_DECO` 加一支火把。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#addVisuals) 监狱 Boss 层只调用静态方法，所以没有风。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#addVisuals)
- 火把是私有的嵌套类 `Torch`，继承粒子发射器：记住自己的格子 `pos`，不断喷出火焰粒子，再加一圈光晕；`update` 只在英雄看得见这一格时更新和显示。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#Torch,pos,update)
- 装饰在建场景时按当时的地图决定，之后地形变了不增也不减。

画面里放一张“关卡类到装饰函数”的表，按关卡的具体类查；父类的装饰由各函数自己决定要不要调用。`Torch` 单独一个文件。

## 随机数在哪几步用、次序是什么

原版没有种子，而且房间存在 `HashSet` 里，遍历次序由对象的内存标识决定，同样的随机数也不会得到同样的地图。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#rooms,initRooms:150-150) 网页版用固定种子重现的是网页版自己的地图，不能和原版逐张对照，只能对照概率和规则。

网页版每层取随机数的次序如下，移植后不能改变：

1. `create`：食物；力量药水、升级卷轴、附魔卷轴的判断，各由 `Dungeon` 取；`feeling`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-190)
2. 每次尝试 `build`：
   1. `split` 先判断停不停，再选方向，再选位置，再依次递归左右或上下两块。前两种特别窄的情况只选位置。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split:350-378) 判断停不停时，即使后面的条件已经决定结果，也先取一个随机数。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split:364-364)
   2. 房间不少于 8 个时打乱一次，取的个数是房间数减一。这一步原版没有，原因见[容易写错的地方](#容易写错的地方)。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#initRooms:153-157)
   3. 反复取入口房间和出口房间。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:62-78)
   4. 连接比例，然后反复取已连的房间和它的相邻房间。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:108-116)
   5. `assignRoomType` 第一轮逐个房间取；第二轮逐个房间取；补标准房间。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType)
   6. 子类追加的部分，例如铁匠房间。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#assignRoomType)
   7. 画房间：逐个房间先取门的位置，再由画师取；没有类型的房间在深坑层取一次。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paint:385-394)
   8. 画门：逐个房间、逐个连接取，每个门两遍。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paint:396-398)
   9. 水的布尔图；草的布尔图；每格草取一次。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintWater,paintGrass)
   10. 陷阱个数；每个陷阱先取位置，位置合格才取种类。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#nTraps,placeTraps)
3. `decorate`：逐格取，告示牌最后。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#decorate)
4. `createMobs`：个数；每只怪物先取种类，再取位置，位置是先取房间再取格子。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createMobs,randomRespawnCell) 子类追加的任务角色在最后。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#createMobs)
5. `createItems`：件数；每件依次取堆的样子、物品、位置；再给指定的物品取位置；最后是遗骸。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems) 下水道层在这一切之前先判断要不要露水瓶，城市层在这一切之后再判断要不要放小恶魔，各自还要取随机数。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createItems) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#createItems)

取随机数的条件用 `&&` 连着时，前面不成立就不取，移植时不能调换条件。例如特殊房间的判断先看宽高再取。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:175-177) 食物、力量药水的判断和画师造物品时用到的随机数在各自单元里。

## 网页版放在哪里、怎么拆

| 原版 | 网页版 | 归哪一部分 |
|---|---|---|
| `Level` 的尺寸、相邻格子、`distance`、`adjacent`、标志数组和 `fieldOfView` | `src/logic/levels/LevelGrid.ts` | 逻辑 |
| `Level` 其余部分 | `src/logic/levels/Level.ts` | 逻辑 |
| `RegularLevel`、`PrisonLevel` | `src/logic/levels/` 下同名文件 | 逻辑 |
| `Room`、`Room.Door`、`Room.Door.Type` | `src/logic/levels/Room.ts` | 逻辑 |
| `Room.Type` 的名字 | `src/logic/levels/RoomType.ts`，加载时就要用到名字的文件不用为此引用 `Room` | 逻辑 |
| `Room.Type` 的画师和 `paint` | `src/logic/levels/painters/roomPainters.ts` | 逻辑 |
| `Painter` | `src/logic/levels/painters/Painter.ts` | 逻辑 |
| 各关卡的 `addVisuals`、`Torch` | `src/render/levels/` | 画面 |

拆分和改名的原因：

- **尺寸和标志数组放 `LevelGrid`。** 规则见[几个大类怎么拆](../../architecture/logic-core.md#几个大类怎么拆)。加载时就要用尺寸的有：`Dungeon`、`Actor`、`Ballistica`、`Patch` 建静态数组，`Blob` 和 `ShadowCaster` 复制了尺寸。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#visible) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#chars) [Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#trace) [Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#cur,off) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#WIDTH,HEIGHT,LENGTH) [ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#WIDTH,HEIGHT)
- **`room(pos)` 提到 `Level` 上，默认返回 `null`。** `Level` 要用 `Chasm`，而 `Chasm` 原版判断当前关卡是不是 `RegularLevel`，import 它就成了父类间接 import 子类。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:624-626) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:74-79) 改成直接调用 `Dungeon.level.room(pos)`，结果相同：不是 `RegularLevel` 时得到 `null`，和找不到房间一样都当作不是薄地板。
- **`respawner` 里的匿名类改成 `Level.ts` 里的 `Respawner`**，继承 `Actor`，构造时传入关卡。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner)
- **`Room.distance`、`Room.price` 只留方法。** TypeScript 的类不能有同名的字段和方法。原版直接读字段的地方改成调用方法。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:96-96) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:131-131)
- **`Door.set(type)` 改叫 `raiseType`，`Room.inside(int)` 改叫 `containsCell`。** 它们和父类 `Point.set`、`Rect.inside` 参数不同，TypeScript 不允许子类这样覆盖。`Room.Door` 叫 `RoomDoor`，和 `levels.features` 包的 `Door` 区分开。
- **`Painter.fill` 按矩形填的重载改叫 `fillRect`。** 四边分别缩进的那个虽然没有调用处，也并进 `fillRect`。
- **画师用表，不用反射。** 每个画师文件提供一个 `paint` 函数，由 `register-all.ts` 交给 `registerPainters`。`RegularLevel` 不能直接 import 画师：商店画师要判断是不是最后的商店层，而那一层继承 `RegularLevel`。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:161-165) 写法见[画师](../../architecture/logic-core.md#画师)。画师自己抛出的异常照原版捕获并继续，用 `console.error` 写到控制台；`NotRegisteredError` 不捕获，见[漏登记](../../architecture/logic-core.md#漏登记)。
- **`Room` 加一个 `doors()`。** 画师都在遍历 `connected.values()`，这时门都已经定好；集中检查一次 `null`，画师不用各自判断。
- **`Level` 加一个 `blobOf(c)`。** 原版写 `blobs.get(类)` 再强制转换类型的地方，一律改成调用它，写法见[类当键和参数](../../architecture/logic-core.md#类当键和参数)。恢复时的键用 `blob.constructor`。
- **枚举**的写法见[枚举怎么写](terrain-statistics-subclass.md#枚举怎么写)。存档里写的就是名字，读档时不认识的抛错。`RoomDoor.raiseType` 比较先后，写法见[枚举的比较](../../architecture/logic-core.md#枚举的比较)。
- **静态变量**一律写声明它的类名，例如在 `RegularLevel` 里写 `Level.weakFloorCreated = true`，原因见[全局状态](../../architecture/logic-core.md#全局状态)。`Room.SPECIALS` 的内容会变，测试之间要恢复成最初的次序。
- **魔法井画师的 `WATERS`** 在加载时就用到三个类，要放进函数里，见[模块顶层和静态字段](../../architecture/logic-core.md#模块顶层和静态字段)。[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#WATERS)
- **关卡要能不带参数构造**，并在启动时登记编号，见[存档容器调研](bundle.md)。`Room` 也要登记。
- `tilesTex`、`waterTex` 返回 `Assets` 里的常量，逻辑可以读内容数据。地形的名字和说明留在关卡类里，见[名字和说明](../../architecture/logic-core.md#名字和说明)。

## 容易写错的地方

- `split` 里的除法要截断。不截断时，较大的矩形也会停下来，房间普遍变大。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split:364-364) 这里用的是 `Math.random()`，要改用 `Random.Float()`。
- 房间集合的遍历次序会影响结果：先遍历到的更容易成为特殊房间，铁匠房间取第一个合格的。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:171-177) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn) 原版的次序近似随机；TypeScript 的 `Set` 按放入的次序，也就是从左上到右下，特殊房间会偏向左上。所以网页版在 `initRooms` 里把房间打乱一次：在“不到 8 个返回假”的判断之后、两两检查相邻之前，用 `shuffle` 打乱，再按新次序重建 `rooms`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#initRooms:153-162) 放在判断之后，不合格的尝试就不多取随机数；放在检查相邻之前，`neigbours` 的次序也跟着打乱。
- 房间按对象身份比较，不按坐标。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#neigbours,connected)
- 每个门画两遍，不要“优化”成一遍，否则暗门和书架的概率不变，但 `secretDoors` 不同，“这里有很多秘密”的提示出现的机会也不同。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintDoors) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:310-313)
- `placeDoors` 判断门是不是 `null`。TypeScript 的 `Map` 取不到时是 `undefined`，连上以后要明确存 `null`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#placeDoors:403-404)
- `build` 找路时，两个房间不连通会得到 `null`，原版接着遍历它就抛空指针，网页版同样抛错。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:87-94)
- `mobPress` 的门没有 `break`，落到 `default` 把 `trap` 设成假；改写时在门的分支里自己写 `trap = false` 再 `break`，否则门会变成已触发的陷阱。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress:767-772)
- `press` 里隐藏陷阱的 `case` 也没有 `break`，写完日志接着触发。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:633-638) 类型检查不允许这种写法。改成在 `switch` 之前判断：地形是八种隐藏陷阱之一就写日志；`switch` 里把同一种陷阱的隐藏和显露两个 `case` 并排写，中间没有语句是允许的。判断要逐个列出八种，不能只看 `SECRET` 标志，因为暗门也有这个标志。
- `create` 不能清空 `itemsToSpawn`。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#create)
- 父类字段的初始值先执行，子类再改。TypeScript 里子类重新声明同名字段会把父类的值盖成 `undefined`，子类只能在构造函数里赋值。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L37-L44) [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#L34-L37)
- `viewDistance` 在构造时读 `Dungeon` 的挑战和深度，所以造关卡之前要先设好它们，读档时也一样。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#viewDistance) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L40-L40) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#returnTo:260-261)
- 格子编号是 -1，或者周围一圈越出地图时，原版抛数组越界；TypeScript 会悄悄读到 `undefined`，或者把数组加长。`Painter.set`、`Level` 的 `set`、`drop`、`press`、`updateFieldOfView` 要自己检查。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:827-866) `plant` 传 -1 时原版不是在这里越界：`couch` 吞掉越界并返回 `null`，`null` 被放进 `plants`，有场景时建精灵才抛空指针。网页版的 `couch` 自己检查格子编号，越界就抛错，不返回 `null`，所以 `plant` 不用再检查；往区域效果里加量的 `Blob.seed` 也自己检查。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant:606-609) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#couch)
- `Painter.fill` 宽度为负时要抛错；TypeScript 的 `Array.fill` 不会，遇到负的起点还会从末尾数起。[Painter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/Painter.java#fill:41-49)
- 列、行、中心点的除法都要截断。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#center,inside) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#distance)
- `drop` 的两个随机挪位循环没有上限，也不检查越界；移植时照写。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:561-567,drop:582-588)
- `respawner` 每次行动都先比较 `mobs` 的大小再调用 `nMobs`，后者会取随机数，不能缓存。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner:368-368)
- `reset` 和卷轴遍历的是副本。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#reset:213-217)
- `fieldOfView` 是共用的数组，要留着以后用的必须复制。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe:608-609)
- `Level` 的 `set` 改成了实例方法，画师在生成期间调用 `level.set` 不会像原版那样抛空指针。画师仍然只能用 `Painter.set`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set:525-526)
- 花园的光照效果直接改 `map`，不更新标志数组，不要换成 `Dungeon.level.set`，否则新长的草马上就能烧。[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:50-53)
- `Level.set` 不改 `discoverable`，也不修水面和坑边，不要顺手补上。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set)

## 原版行为的问题

移植时照原版写，要改的另外提交。

- 名字表漏了两种隐藏陷阱：隐藏的抓捕陷阱和召唤陷阱显示成三个问号，而别的隐藏陷阱显示成地板，玩家查看格子就能发现它们。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#tileName:900-909,tileName:971-972)
- `Level.tileName` 遇到水会无限递归：`Terrain.WATER` 自己也不小于 `WATER_TILES`，所以又调用自己，后面返回水的名字的那一行永远走不到。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#tileName:889-891,tileName:912-913) 别的关卡都覆盖了水的名字；只有死路层没有覆盖，它又有水，查看那里的水会栈溢出。[DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#DeadEndLevel,build:55-61) 正常流程到不了死路层：它在最后一层下面，而最后一层的出口是锁住的。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:216-221) [LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#build:60-61)
- 补标准房间的循环没有次数上限，通道不够时会一直转。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#assignRoomType:244-250)
- 魔杖匠要种浆果灌木时不检查 -1：`couch` 出错后返回 `null`，`plants` 里留下一个空的植物，随后建精灵时抛空指针。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#placeItem:311-315) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#couch) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant:606-609)
- 监狱第 7、8 层是从存档文件恢复出来的时候（继续游戏，或者离开以后再回来），英雄死亡并复活，如果魔杖匠还没出现过、这次又抽中，入口房间是 `null`，抛空指针，显示换层出错的窗口。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#createMobs) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:182-189) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect,ascend:251-252)
- 花园里两株植物抽到同一格时，花园没有光照效果，见[房间类型和画师](#房间类型和画师)。
- 复活重置关卡时，新怪可能和留下的怪物、任务角色在同一格，见[补充怪物和重置关卡](#补充怪物和重置关卡)。
