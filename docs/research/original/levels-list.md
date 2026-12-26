# 各关卡逐个调研

本文覆盖 `levels` 包里除 `Level`、`RegularLevel`、`PrisonLevel`、`Room`、`Terrain` 以外的全部类：下水道、洞穴、城市、大厅的普通层，五个首领层，最后的商店层、最后一层、死路层，以及生成水和草的 `Patch`。生成一层的总流程、分房间、放怪放物品、踩格子、存档，见[关卡、房间与画房间的工具调研](levels-and-rooms.md)，这里不重复。画师见[房间画师逐个调研](painters-list.md)，“取 1 次”“随机取一格，直到合格”的意思也以那里的[怎样数随机数](painters-list.md#怎样数随机数)为准。

哪一层用哪个类由 `Dungeon.newLevel` 按深度决定，这也是唯一造它们的地方；读档由存档里的编号还原。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:167-222)

## Patch：成片的水和草

[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#Patch,generate)

`generate(seed, nGen)` 返回长度为 `Level.LENGTH` 的布尔数组，为真的格子连成一片一片。`seed` 是一开始每格为真的机会，`nGen` 是整理的遍数。步骤：

1. 按格子编号从 0 到 `LENGTH - 1`，每格取 1 次，小于 `seed` 就为真，写进 `off`。[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#generate:32-34) 取的次数总是 `LENGTH`，和 `nGen` 无关。
2. 重复 `nGen` 遍。每遍逐行从左到右，只算不在地图四边上的格子：数 `off` 里周围八格有几个为真；自己为假时，至少 5 个就变成真；自己为真时，至少 4 个就保持真；否则为假。结果写进 `cur`。[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#generate:36-76) 一遍里只读 `off`、只写 `cur`，先算的格子不影响后算的。
3. 每遍结束交换 `cur` 和 `off`，所以最新的结果总在 `off`。[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#generate:78-80)
4. 返回 `off`。[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#generate:83-83)

两个数组是静态的，每次调用重复使用，由此有三件事要留意：[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#cur,off)

- 返回的是内部数组，不是副本，下一次调用会改写它。原版的调用方都在下一次调用之前用完。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintWater,paintGrass) `paintGrass` 还会往返回的数组里写。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintGrass:265-275)
- 每遍都不写 `cur` 的四边。这次的随机数只写进了一个数组，另一个数组的四边是更早的调用留下的值。第二遍、第四遍等偶数遍读的是另一个数组，所以紧挨四边的格子会读到旧值。[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#generate:38-75) `nGen` 是奇数时，返回的数组四边也是旧值，`paintGrass` 数周围有多少草时会读到。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paintGrass:277-285)
- 所以同样的随机数，结果还取决于这个进程以前生成过哪些层。只固定种子不能重现地图；网页版照原版重复使用两个数组，测试开始前把它们恢复成全为假，和刚启动时一样，这时固定种子就能重现。

全部调用处，参数写在各处：

| 关卡 | 水 | 草 |
|---|---|---|
| 下水道、监狱、洞穴、城市、大厅的普通层 | 水多的层机会更大 [SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#water) [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#water) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#water) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#water) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#water) | 草茂盛的层机会更大 [SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#grass) [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#grass) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#grass) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#grass) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#grass) |
| 下水道首领层、监狱首领层、最后的商店层 | 固定 [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#water) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#water) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#water) | 固定 [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#grass) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#grass) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#grass) |
| 洞穴首领层、大厅首领层 | 固定，直接在 `build` 里调用 [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:141-146) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build:117-122) | 无 |

## 普通层

四个类都继承 `RegularLevel`，`build` 不覆盖。`decorate` 的最后一步相同：在入口房间里随机取一格，直到不是入口，放告示牌。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#decorate:96-102) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:144-150) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#decorate:78-84) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate:97-103) 告示牌不看那一格原来是什么。

### SewerLevel：第 1 到 4 层

[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#SewerLevel) 颜色在初始化块里，砖图和水面图是下水道的。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#L36-L39,tilesTex,waterTex)

`decorate` 依次做：[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#decorate)

1. 第一行，从左到右：是墙，并且下方是水的，取 1 次，可能变成出水口 `WALL_DECO`。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#decorate:62-69)
2. 中间各行：是墙，上方是墙，下方是水的，取 1 次，机会更大。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#decorate:71-79) 上方刚变成 `WALL_DECO` 的不再算墙。
3. 中间各行：是空地的，数上下左右有几面墙，取 1 次，墙越多越可能变成有苔藓的地面；一面墙也没有时也取，但不会变。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#decorate:81-94)
4. 告示牌。

`decorate` 在 `buildFlagMaps` 之前，水还是 `Terrain.WATER`，所以可以直接比较编号。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:202-204)

- `createMobs` 在父类之后试着放幽灵。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createMobs) `Ghost.Quest.spawn` 的条件依次是没出现过、深度大于 1、取随机数命中；命中以后取格子、取任务种类，再造好几件奖品。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#spawn:243-296) 它的参数类型是 `SewerLevel`，首领层不调用。
- `createItems` 在父类之前判断露水瓶：本局还没给过时，用 `Random.Int(4 - 深度)` 判断。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createItems) 第 3 层取 1 次，结果一定是 0；第 4 层参数是 0，不取随机数，结果也是 0。所以最晚第 3 层一定给。瓶子加在 `itemsToSpawn` 末尾，父类放物品时最后才放它。
- 名字只改水，说明改苔藓和书架。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#tileName,tileDesc)

### CavesLevel：第 11 到 14 层

[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#CavesLevel,tilesTex,waterTex) 初始化块把视野距离改成固定值，比平时小，盖掉了黑暗挑战的值。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#L36-L41)

`assignRoomType` 在父类之后试着放铁匠房间。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#assignRoomType) 条件依次是没出现过、深度大于 11、取随机数命中；命中以后找第一个够大的标准房间，找到才再取 1 次决定任务种类。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn) 找不到时什么也不记，下一层再试。这一步在画房间之前，铁匠本人由画师造。

`decorate` 依次做：[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate)

1. 遍历房间，只处理宽高都大于 3 的标准房间：
   - 四个内角依次是左上、右上、左下、右下。每个角都先取 1 次，房间越大越可能通过；通过以后，角的两面都是墙才填成墙，这样不会堵住紧挨墙角的门。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:80-108)
   - 再遍历连接的房间，对方是标准房间或通道的，取 1 次，三分之一把门改成 `EMPTY_DECO`，也就是没有门板。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:110-114) 暗门也会这样消失，但已经计入 `secretDoors`。两边都是标准房间时，两边各试一次。
2. 中间各行：是空地的，数上下左右的墙，取 1 次，墙越多越可能变成 `EMPTY_DECO`，没有墙时也有机会。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:117-136) 循环的上限和别的层不同，多算了一格，那一格在地图最右边，只会是墙，或者深坑层里没有填过的深坑，不会是空地，没有影响。
3. 全部格子：是墙的取 1 次，可能变成矿脉 `WALL_DECO`。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:138-142)
4. 告示牌。
5. 下一层是首领层时到此为止。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:152-154) 否则，相邻但没有连接的两个标准房间，共用的边够长时，把这条边除两端各两格以外的部分改成深坑，不取随机数。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:156-182) 每对房间处理两次，结果一样。这一步直接改 `intersect` 新建的矩形，不影响房间。

名字改草、高草、水，说明改楼梯、高草、矿脉、书架。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#tileName,tileDesc)

### CityLevel：第 16 到 19 层

[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#CityLevel,tilesTex,waterTex) 颜色在初始化块里。[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#L33-L36)

- `assignRoomType` 在父类之后把全部通道改成走廊，和监狱层一样。[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#assignRoomType)
- `decorate` 从头到尾一遍：空地取 1 次，墙取 1 次，可能变成 `EMPTY_DECO` 或 `WALL_DECO`，别的地形不取。[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#decorate:70-76) 每格最多取 1 次：空地没有变时，后面的判断先看是不是墙，不是就不取。然后放告示牌。
- `createItems` 在父类之后试着放小恶魔。[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#createItems) 条件依次是没出现过、深度大于 16、取随机数命中；命中以后取格子，直到取得到并且没有物品，再取任务种类，再反复造戒指，直到没有诅咒。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#spawn) 传进去的入口房间没有用到。
- 名字改水和高草，说明改楼梯、两种装饰、地毯、雕像、书架。[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#tileName,tileDesc)

### HallsLevel：第 22 到 24 层

[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#HallsLevel,tilesTex,waterTex)

- 初始化块改三样：房间的最小边长；视野距离按深度算，越深越短；颜色。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L37-L44) 视野在构造时读 `Dungeon.depth`，也盖掉了黑暗挑战的值。
- `create` 先往 `itemsToSpawn` 放一支火把，再调用父类。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#create) 所以火把排在最前面，在房间奖品里也可能被抽走。
- `decorate` 一遍处理两种格子：[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate:73-95)
  - 空地：数周围八格里能走的有几格，取 1 次，越多越可能变成 `EMPTY_DECO`。能不能走查的是 `Terrain.flags`，因为这时标志数组还是上一层的。
  - 墙：左边和上边都不是 `WALL_DECO` 时才取 1 次，可能变成 `WALL_DECO`，所以两个 `WALL_DECO` 不会左右或上下相邻。
  - 然后放告示牌。
- 名字改水、草、高草、雕像，说明改水、雕像、书架。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#tileName,tileDesc)

## 首领层共同的地方

- `Level.create` 对首领层不准备固定的物品，也不取 `feeling`，所以 `feeling` 总是 `NONE`，也没有深坑。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-191)
- `respawner` 返回 `null`，不补充怪物。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#respawner) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#respawner) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#respawner) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#respawner) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#respawner)
- `randomRespawnCell` 总是返回 -1。下水道首领层没有覆盖它，用的是父类的：那里没有标准房间，要试完全部次数、取完随机数才返回。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell) 其余四层直接返回。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#randomRespawnCell) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#randomRespawnCell) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#randomRespawnCell) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#randomRespawnCell)
- 除下水道以外，`createMobs` 是空的，首领在开战时才造。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#createMobs) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#createMobs) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#createMobs) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#createMobs)
- `createItems` 放上一局的遗骸：有遗骸时，在入口附近随机取一格，直到不是入口也不是告示牌。没有遗骸时不取随机数。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#createItems) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#createItems:292-299) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#createItems) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#createItems) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#createItems)
- 英雄在首领层复活时，整层重新生成，换成新的对象，下面说的几个字段都从头开始。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect:285-289)
- `Bestiary.mob` 在只有一种首领时也取 1 次随机数。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mob:27-35,mobClass:85-88)
- 五种首领都带 `SkeletonKey`，用它打开锁住的出口。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actUnlock:671-679)

### 开战和结束的比较

| | 什么时候开战 | 封住哪里 | 结束时 |
|---|---|---|---|
| 下水道 | 首领自己第一次移动 | 入口变成水 | 首领死亡时恢复入口 |
| 监狱 | 英雄走进出口房间 | 出口房间的门锁上 | 掉出骷髅钥匙时，门变成普通的门 |
| 洞穴 | 英雄走到入口房间外面 | 入口房间的门变成墙 | 掉出骷髅钥匙时，变成 `EMPTY_DECO` |
| 城市 | 英雄走进大厅 | 大厅的门锁上 | 掉出骷髅钥匙时，门变成普通的门 |
| 大厅 | 英雄离开入口那一格 | 入口消失，同时入口房间的墙消失 | 掉出骷髅钥匙时恢复入口 |

后四层都在 `press` 里开战，都先调用父类的 `press`，再判断 `enteredArena` 和是不是英雄。英雄走路、闪现都经过 `Hero.move`，不在飘浮时由它调用 `press`；飘浮结束时也调用一次。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1226-1238) [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:60-65) [Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#detach) 所以飘着走进场不会开战，落地时才判断。战士和盗贼护甲的技能不同，移动以后直接再调用一次 `press`，不看是不是飘着，会当场开战。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#L105-L106) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#L100-L104) 触及法杖让两个角色换位时，由 `Swap` 直接改位置再调用 `press`，飘着的不调用。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish)复活后进入场景也会在入口那一格调用一次，大厅因此要排除入口。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:239-240) [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:60-65)

“英雄看不见”查的是 `Dungeon.visible`。走路时 `press` 在重算视野之前执行，所以洞穴和城市查的是走这一步之前的视野；大厅先重算再取位置。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1236-1236,onMotionComplete) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:180-189)

后四层都在 `drop` 里结束：没有掉过钥匙，并且放下的是 `SkeletonKey` 时，先开门，再调用父类把钥匙放下。`keyDropped` 保证只做一次。

## SewerBossLevel：第 5 层，软泥怪

[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#SewerBossLevel,tilesTex,waterTex) 颜色在初始化块里。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#L40-L43)

### 生成

`build` 自己重写，次序是：[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build)

1. `initRooms`，不看返回值。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:60-60) 房间的边长不超过 `maxRoomSize`，整张地图至少切成 12 个房间，所以实际上不会不到 8 个。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#split:350-364) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#initRooms:151-155)
2. 取入口房间，每次 1 次，最多取 11 次，不成返回假。再取出口房间，要求更大，不能是入口，不能靠着地图上边。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:66-80) 距离不够时两个都重取，第 12 次算完距离以后返回假。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:82-89)
3. 定类型：入口、首领层出口。按最短路加价，再找一次路，只连接第二次找到的路。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:91-106) 普通层两条路都连，这里只有一条。
4. 出口房间唯一的连接在它上面时返回假，因为上边墙要放出口和出水口。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:108-111)
5. 有连接的其余房间都是通道。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:113-117)
6. 出口房间左、右、下三面相邻、还没有连接的房间里，有就取 1 次挑一个，连上，定为鼠王房间；没有就没有鼠王，不取随机数。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:119-130)
7. `paint`、`paintWater`、`paintGrass`、`placeTraps`，都用父类的。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:132-137) 所以这一层有隐藏的陷阱和暗门。

- `decorate` 不取装饰的随机数：出口房间的上边墙除出口以外全变成出水口，它们下面一格变成水，出口下面一格变成空地。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#decorate:152-161) 再放告示牌。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#decorate:163-169)
- `createMobs` 先取 1 次造首领，再在出口房间里取一格，2 次，加进 `mobs`。不登记占格，后面也没有别的怪物会放。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#createMobs)

### 封住和恢复入口

- `seal`：`entrance` 不是 0 时，把入口改成水，通知画面更新这一格，再放一圈水波；把入口记在 `stairs`，`entrance` 设成 0。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#seal,stairs) 写的是 `WATER_TILES`，也就是四面都画岸边的水；四面都没有岸边的是 `WATER`。读档后才按周围重算。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#getWaterTile)
- `Goo.move` 每次都先调用 `seal`，只有第一次有作用。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#move) 首领睡着时不动，醒来走路、跳跃都算移动。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:125-131) 它不管英雄看不看得见。
- `unseal`：`stairs` 不是 0 时恢复入口，通知画面。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#unseal) `Goo.die` 的次序是父类的死亡、`unseal`、首领被击败的提示、掉出钥匙。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#die) 首领没动过就死了时，`stairs` 是 0，什么也不做。
- `Goo` 把 `Dungeon.level` 强制转换成这个类，所以它只能出现在这一层。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#move,die)

存档多一个 `stairs`，键是 `STAIRS`。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#STAIRS,storeInBundle,restoreFromBundle) 名字只改水，说明只改苔藓，没有改书架。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#tileName,tileDesc)

## PrisonBossLevel：第 10 层，天狗

[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#PrisonBossLevel,tilesTex,waterTex) 颜色在初始化块里。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#L44-L47)

### 生成

`build` 的次序：[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build)

1. `initRooms`；取入口和出口房间，办法和下水道首领层一样，出口要求更大。检查次数在每轮开头，最多 11 轮。路上要走至少 3 步。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:91-125)
2. 定类型，加价后再找一次路，只连接这条路。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:127-143)
3. 路上倒数第二个房间是 `anteroom`，定为标准房间，钥匙放在里面。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#anteroom,build:136-137) 首领层的标准房间不取随机数，总是空房间。[StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#paint:39-39) 其余有连接的房间都是走廊。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:145-149)
4. `paint`。画完以后，出口房间的门在上边墙时返回假，整个重来。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:151-156) 这时画房间的随机数已经用掉。
5. `paintWater`、`paintGrass`、`placeTraps`。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:158-161)

- 覆盖了 `paintDoors`：两个走廊之间是空地，其余都是门。没有暗门，不打通房间，不取随机数。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#paintDoors)
- 覆盖了 `placeTraps`：取 1 次定个数，每个取 1 次位置，是空地就放看得见的毒镖陷阱。不取种类。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#placeTraps)

`decorate`：[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#decorate)

1. 血迹、第一行的火把、其余行的火把、告示牌，和 `PrisonLevel` 的步骤一样，机会不同。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#decorate:214-262) 见 [PrisonLevel：监狱层](levels-and-rooms.md#prisonlevel监狱层)。
2. 出口房间的门记在 `arenaDoor`，改成锁住的门。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#arenaDoor,decorate:264-266)
3. 出口房间里面，除去紧贴墙的一圈，中间部分全部填成已触发的陷阱，盖掉原来的水、草和陷阱。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#decorate:268-273) 天狗跳走时会把看得见的这种格子重新变成毒镖陷阱。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:134-148) 靠墙的一圈没有填，可能还留着看得见的毒镖陷阱。

`createItems`：在 `anteroom` 里随机取一格，直到能走，放一把铁钥匙，类型是箱子；然后才是遗骸。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#createItems) 这时标志数组已经算好，可以用 `passable`。

### 开战和结束

`press` 的次序：[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press)

1. 父类的 `press`。
2. 是英雄、没有开过战、这一格在出口房间里面时继续。门那一格不算里面。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#inside)
3. `enteredArena` 设为真。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#enteredArena,press:309-309)
4. 在出口房间里随机取一格，直到不是英雄踩的格子，也没有角色。不检查能不能走。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press:311-314)
5. 取 1 次造首领，设成追击，加进关卡，显示感叹号。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press:316-320) 先取位置后造首领，和别的首领层相反。
6. `mobPress`：首领站的格子有看得见的陷阱时会触发。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press:322-322)
7. 门改成锁住的门，通知画面，重算视野。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press:324-326)

`drop` 放下骷髅钥匙时：`keyDropped` 设为真，门改成普通的门，通知画面，重算视野，再放下钥匙。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#drop,keyDropped)

存档的键是 `ARENA`、`DOOR`、`ENTERED`、`DROPPED`，`ARENA` 存的是出口房间，因为开战前要用它判断位置。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#ARENA,DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle) `anteroom` 不存，生成以后不再用。名字改水，说明改血迹。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#tileName,tileDesc)

## CavesBossLevel：第 15 层，DM-300

[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#CavesBossLevel,tilesTex,waterTex) 直接继承 `Level`，没有房间。初始化块改颜色和视野距离，和洞穴层一样。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#L42-L47)

入口房间在地图正中，用四个常量表示里面的范围，墙在外面一圈。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#ROOM_LEFT,ROOM_RIGHT,ROOM_TOP,ROOM_BOTTOM) 它们在加载时用 `WIDTH`、`HEIGHT` 算出。

### 生成

`build` 不会返回假。取随机数的次序：[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build)

1. 重复 8 次，每次挖一个包住入口房间的矩形：[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:93-116)
   1. 取 1 次，决定左边还是右边是随机的，再取 1 次定它；另一边是固定的。
   2. 取 1 次，决定上边还是下边是随机的，再取 1 次定它；另一边是固定的。
   3. 填成空地。
   4. 上边比以前的都高时，才再取 1 次定出口的列，出口在上边再往上一行。
2. 放锁住的出口。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:118-118)
3. 全部格子：是空地的取 1 次，可能变成已触发的陷阱。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:120-124) DM-300 走到这种格子上会回血。[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move:87-95)
4. 填入口房间：先是墙，再是空地，最上面一行换成看得见的毒气陷阱。不取随机数。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:126-132)
5. 取 1 次定门的列，门在下边墙上，记在 `arenaDoor`。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#arenaDoor,build:134-135)
6. 取 2 次定入口，先列后行。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:137-139)
7. `Patch.generate`，空地变成水。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:141-146)

`Int(a, b)` 不含 `b`，所以门不会在最右一列，入口只会在房间中间靠左上的四格里，出口不会在矩形的最右一列。

`decorate`：空地取 1 次，墙越多越可能变成 `EMPTY_DECO`；然后全部墙取 1 次，可能变成矿脉；最后取告示牌的位置，每试一次取 2 次，先列后行，直到不是入口。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#decorate) 告示牌的范围包括毒气陷阱那一行，会盖掉其中一格。遗骸的范围不包括那一行。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#createItems:202-202)

### 开战和结束

`press` 的次序：[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press)

1. 父类的 `press`。
2. 没有开过战、这一格在入口房间和墙以外、是英雄时继续。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:218-218,outsideEntraceRoom)
3. `enteredArena` 设为真。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#enteredArena,press:220-220)
4. 取 1 次选首领，构造时不取随机数。设成追击。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:222-223) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#L50-L60) [RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#random)
5. 在整张地图上取格子，每试一次取 1 次，直到能走、在入口房间以外、英雄看不见。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:224-229)
6. 加进关卡。没有调用 `notice`。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:230-230)
7. 门改成墙，通知画面，重算视野，再放落石的特效、震动、声音。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:232-238)

`drop` 放下骷髅钥匙时：`keyDropped` 设为真，先放落石特效，门改成 `EMPTY_DECO`，通知画面，重算视野，再放下钥匙。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#drop,keyDropped)

存档的键是 `DOOR`、`ENTERED`、`DROPPED`。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle) 名字和说明与洞穴层相同，只少书架。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#tileName,tileDesc)

## CityBossLevel：第 20 层，矮人国王

[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#CityBossLevel,tilesTex,waterTex) 直接继承 `Level`。颜色在初始化块里。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#L39-L42) 布局几乎固定：上面是长方形大厅，下面是入口小室，尺寸和位置都是常量。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#TOP,HALL_WIDTH,HALL_HEIGHT,CHAMBER_HEIGHT,LEFT,CENTER)

### 生成

`build` 的次序：[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#build)

1. 大厅铺空地，中间一列是地毯。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#build:89-90)
2. 地毯两侧隔一行放一对雕像。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#build:92-97)
3. 两个台座在大厅正中一行，正好也是放雕像的行，盖掉那一对；两个台座之间铺地毯。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#build:99-104)
4. 上边墙正中是锁住的出口，下边墙正中是门，记在 `arenaDoor`。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#arenaDoor,build:106-110)
5. 小室铺空地，左右两列是书架。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#build:112-114)
6. 取 2 次定入口，先行后列。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#build:116-117) 这是唯一先取行的地方。

- `pedestal(left)` 是公开的静态方法，返回左边或右边台座的格子。矮人国王走到台座上召唤手下。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#pedestal) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#getCloser,canAttack,canTryToSummon,attack)
- `decorate` 和城市层一样，每格空地或墙取 1 次；告示牌固定在门的右下方，不取随机数，不会和入口重叠，因为入口至少再低一行。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#decorate)

### 开战和结束

`press` 的次序：[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press)

1. 父类的 `press`。
2. 没有开过战、这一格的行在门以上、是英雄时继续。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:177-177,outsideEntraceRoom) 门那一行不算。
3. `enteredArena` 设为真，取 1 次造首领，设成追击。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#enteredArena,press:179-182)
4. 在整张地图上取格子，每试一次取 1 次，直到能走、在大厅里、英雄看不见；因为看得见而被拒绝满 20 次以后，看得见的也接受。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:183-189) 计数只在前两个条件都满足、并且看得见时才加。
5. 加进关卡。英雄看得见首领时，显示感叹号，从透明渐渐显出来。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:190-196)
6. 门改成锁住的门，通知画面，重算视野。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:198-200)

`drop` 和监狱首领层一样，门改成普通的门。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#drop,keyDropped)

存档的键是 `DOOR`、`ENTERED`、`DROPPED`。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle) 名字和说明与城市层相同。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#tileName,tileDesc)

## HallsBossLevel：第 25 层，尤格

[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#HallsBossLevel,tilesTex,waterTex) 直接继承 `Level`。初始化块改颜色和视野距离。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#L39-L44) 入口房间在地图正中，范围是四个常量，比洞穴首领层的小。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#ROOM_LEFT,ROOM_RIGHT,ROOM_TOP,ROOM_BOTTOM)

### 生成

`build` 的次序：[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build)

1. 从左到右挖 5 条竖的矩形，每条：[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build:88-104)
   1. 取 1 次定上边，取 1 次定下边，填空地。
   2. 第三条时定出口，不取随机数。
   3. 重复 4 次：取 1 次，一半机会放一块 `WALL_DECO`，要放时再取 1 次定行。
2. 放锁住的出口。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build:106-106)
3. 填入口房间：一圈墙，里面空地。没有门。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build:108-111)
4. 取 2 次定入口。范围里都只有一个值，所以入口总在正中，但随机数仍然取。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build:113-115)
5. `Patch.generate`，空地变成水。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build:117-122)

`WALL_DECO` 的列没有加上矩形左边的 2，所以整体偏左两格：每条的前两块落在前一条里，第一条的前两块落在地图最左边的墙里。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build:92-92,build:101-101) 照原版写。

- `decorate` 只把一部分空地变成 `EMPTY_DECO`，每格空地取 1 次。没有告示牌。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#decorate)
- 遗骸只会在入口房间的下面两行。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#createItems:151-151)

### 开战和结束

`press` 的次序：[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press)

1. 父类的 `press`。
2. 没有开过战、是英雄、这一格不是入口时继续。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:167-167)
3. `enteredArena` 设为真。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#enteredArena,press:169-169)
4. 用 `doMagic` 把入口房间的一圈墙改成 `EMPTY_SP`，每格放火焰特效：先上下两边，从左到右，每列先上后下；再左右两边。最后是入口自己。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:171-179,doMagic)
5. 通知画面更新整张地图，重算视野。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:180-182) 必须在取首领的位置之前，因为墙没了，看得见的范围变了。
6. 直接造 `Yog`，不经过 `Bestiary`，所以不取随机数。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:184-184)
7. 在整张地图上取格子，每试一次取 1 次，直到能走并且英雄看不见。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:185-189)
8. 加进关卡，再造两只拳头。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:190-191) `spawnFists` 每试一次取 2 次，在首领周围各取一格，直到都能走并且不相同。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#spawnFists)
9. 入口记在 `stairs`，`entrance` 设成 -1。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#stairs,press:193-194) 放在最后。

`drop` 放下骷髅钥匙时：`keyDropped` 设为真，恢复 `entrance` 和地形，通知画面，再放下钥匙。不重算视野。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#drop,keyDropped)

存档的键是 `STAIRS`、`ENTERED`、`DROPPED`。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#STAIRS,ENTERED,DROPPED,storeInBundle,restoreFromBundle) 名字和说明与大厅层相同，只少书架。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#tileName,tileDesc)

## LastShopLevel：第 21 层

[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#LastShopLevel,tilesTex,waterTex) 继承 `RegularLevel`，外观是城市。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#L35-L38) 它不是首领层，所以 `Level.create` 照样准备物品、取 `feeling`，可能是深坑层。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-191)

`build` 的次序：[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build)

1. `initRooms`；取入口和出口房间，和下水道首领层一样。距离用路上的步数算。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:53-82)
2. 定类型，加价后再找一次路，只连接这条路。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:84-99)
3. 有连接的其余房间都是走廊；其中面积最大的当商店，面积相同取先遍历到的。没有或者不够大时返回假。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:101-114)
4. 小恶魔的任务完成了，商店房间是 `SHOP`，否则是标准房间。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:115-117) 任务是否完成读的是小恶魔的静态字段。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#isCompleted)
5. `paint`、`paintWater`、`paintGrass`，不放陷阱。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:119-124)

- `decorate`：空地取 1 次，墙取 1 次，暗门改成普通的门，不取随机数。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#decorate:130-144) 任务完成了才放告示牌。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#decorate:146-154)
- `createMobs` 是空的，没有怪物；`respawner` 返回 `null`；`randomRespawnCell` 返回 -1。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#createMobs,respawner,randomRespawnCell)
- `createItems` 只放遗骸。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#createItems)
- `ShopPainter` 判断是不是这个类，决定店主是谁、要不要在店主周围放水。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:161-172)
- 名字与城市层相同，说明少雕像和书架，出口的说明不同。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#tileName,tileDesc)

## LastLevel：第 26 层，护符

[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#LastLevel,SIZE,tilesTex,waterTex) 直接继承 `Level`，外观是大厅。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#L32-L35) 视野距离没有改。

`build` 不取随机数，布局固定在地图左上角：先把整张地图填成墙，盖掉深坑；一圈水，里面空地，中间九格是 `EMPTY_SP`；入口在下边，锁住的出口在上边，中心是台座，两边是雕像。最后把 `feeling` 设成 `NONE`。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#build,pedestal)

- `decorate` 每格空地取 1 次。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#decorate)
- `createItems` 在台座上放护符。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#createItems) `createMobs` 是空的，`randomRespawnCell` 返回 -1。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#createMobs,randomRespawnCell)
- `pedestal` 不进存档，生成以后不再用。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#pedestal)
- 没有覆盖 `respawner`，但 `Level.nMobs` 是 0，不会补怪。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#nMobs)
- 名字和说明与大厅首领层相同。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#tileName,tileDesc)

## DeadEndLevel：再往下的层

[DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#DeadEndLevel,SIZE) 直接继承 `Level`，砖图是洞穴的，水面图是大厅的。[DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#L29-L32,tilesTex,waterTex)

- `build` 不取随机数：整张地图填墙，左上角一小块空地，外面一圈水，入口在下边，出口是 -1，中心是告示牌。[DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#build) 和最后一层不同，它不改 `feeling`。
- `decorate` 每格空地或墙取 1 次。[DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#decorate)
- 没有怪物和物品，`randomRespawnCell` 返回 -1。[DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#createMobs,createItems,randomRespawnCell)
- 告示牌判断是不是这个类，显示另一句话。[Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#read:76-78)
- 没有覆盖名字和说明，查看水时的问题见[原版行为的问题](levels-and-rooms.md#原版行为的问题)。正常流程到不了这里。

## 各层的粒子和装饰

全部归画面，只在建场景时调用一次 `addVisuals`。它们取的随机数用画面自己的实例，不影响地图。普通层的实例方法先调用父类的，再调用本类的静态方法；首领层等只调用同一地区的静态方法，所以没有深坑里的风。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#addVisuals:122-126,addVisuals:128-134) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#addVisuals:217-221,addVisuals:223-229) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#addVisuals:128-132,addVisuals:134-140) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#addVisuals:138-142,addVisuals:144-150) [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#addVisuals) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#addVisuals) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#addVisuals) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#addVisuals) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#addVisuals) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#addVisuals) [LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#addVisuals) 死路层没有覆盖，用父类的。

每种装饰记住自己的格子 `pos`，`update` 只在英雄看得见时更新和显示：

- **出水口** `SewerLevel.Sink`：每个 `WALL_DECO` 一个，是粒子发射器，不断喷 `WaterParticle`；每隔 `rippleDelay` 在下面一格放一圈水波。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#L163-L170,Sink,pos,rippleDelay,factory,emit,update) `WaterParticle` 往下加速，颜色在新建时随机，横向速度在每次 `reset` 时随机。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#WaterParticle,reset)
- **矿脉** `CavesLevel.Vein`：每个 `WALL_DECO` 一个，是一组粒子，每隔 `delay` 在格子里随机的位置闪一下 `Sparkle`。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#Vein,pos,delay,update:246-262) `Sparkle` 先变大变亮，再变小变暗。矿脉不只是装饰：在第 11 到 15 层，铁匠任务的镐按 `WALL_DECO` 挖矿，挖掉后变成墙。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute:87-95) 矿脉只在建场景时按当时的地图加，所以挖掉以后还会继续闪，直到重新进入这一层。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#Sparkle,reset,update:277-282)
- **烟** `CityLevel.Smoke`：每个 `WALL_DECO` 一个，是粒子发射器，喷 `SmokeParticle`。[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#L146-L153,Smoke,pos,factory,emit,update:167-171) `SmokeParticle` 是黑色的，速度在新建时随机，重复使用时不变；越来越大，先变浓再变淡。`effects.particles` 包里另有一个同名的类，不是同一个。[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#SmokeParticle,reset,update:193-198)
- **熔岩火星** `HallsLevel.Stream`：每个编号是 `WATER` 的格子一个，每隔 `delay` 冒一颗 `FireParticle`，用相加混合画，画完恢复原来的混合方式。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#Stream,pos,delay,update:167-183,draw) 它判断的是 `map[i] == 63`，也就是 `Terrain.WATER`：上下左右都带 `UNSTITCHABLE` 标志，例如水、墙、门、深坑、`EMPTY_SP`、书架。旁边有普通地面的水不算。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#addVisuals:144-150) `FireParticle` 往上抛再落下，逐渐变小。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#FireParticle,reset,update:217-221)

## 网页版要处理的地方

写法照[游戏逻辑的代码怎么写](../../architecture/logic-core.md)，这里写这些类的具体情况。

- 文件和 Java 一对一，放在 `src/logic/levels/`。`addVisuals` 和嵌套的粒子类归画面，不写在这些文件里。
- 这些关卡都没有子类，也没有父类的文件 import 它们，所以照常 import 具体的类。画师在启动时登记，关卡不会通过画师绕回自己，见[画师](../../architecture/logic-core.md#画师)。
- 首领层的 `press`、`drop` 里，原版的 `set(…)` 改的是当前关卡，写成 `Dungeon.level.set(…)`；加首领写 `GameScene.addMob(boss)`。
- 任务的 `spawn` 参数是 `RegularLevel`。

- 没有一处要等画面或玩家。首领渐渐显出来的动画不等。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:192-196)
- 逻辑里直接用画面的地方：
  - `GameScene.updateMap`：五个首领层都用。`Dungeon.observe` 是规则，不是通知画面；监狱、洞穴、城市开战和结束都调用，大厅只在开战时调用，下水道不调用。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#seal,unseal) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:180-182)
  - `GameScene.ripple`：封住下水道入口。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#seal:206-206)
  - 落石、火焰特效，震动，声音。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:236-238,drop:249-249) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#doMagic)
  - 直接改首领精灵的透明度，加补间动画。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:192-196)
  - 各层的 `addVisuals` 和嵌套的粒子类。
- 藏在画面里的规则：`GameScene.add(mob)` 里把怪物加进关卡、行动队列、占格表。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:473-478) 首领的感叹号要在这之后，因为它用到精灵。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#press:319-320)
- 会成环或引回父类的 import：`SewerLevel` 用到 `Ghost`，`CavesLevel` 用到 `Blacksmith`，`CityLevel` 和 `LastShopLevel` 用到 `Imp`，`HallsLevel` 用到火把，`HallsBossLevel` 用到 `Yog`，`LastLevel` 用到护符；反过来，`Ghost` 和 `Imp` 用到 `SewerLevel`、`CityLevel`，只当参数类型，`Goo` 用到 `SewerBossLevel`，`King` 用到 `CityBossLevel`，`ShopPainter` 用到 `LastShopLevel`，`Sign` 用到 `DeadEndLevel`。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createMobs) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#assignRoomType) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#createItems) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:116-116) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#create) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:184-184) [LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#createItems) [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#move) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#getCloser) [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:161-161) [Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#read:76-76)
- 加载时就取别的类的静态字段：洞穴、城市、大厅首领层的常量用 `Level` 的 `WIDTH`、`HEIGHT` 算；`Patch` 的数组用 `LENGTH`。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#ROOM_LEFT,ROOM_TOP) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#LEFT,CENTER) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#ROOM_LEFT,ROOM_TOP) [Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#cur,off)
- 构造时读全局状态：大厅层的视野距离读 `Dungeon.depth`。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L40-L40)
- `arenaDoor`、`stairs` 这几个字段是各个首领层自己的，没有公共父类；存档的键 `DROPPED` 四处都拼成三个 p。[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#DROPPED) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#DROPPED) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#DROPPED) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#DROPPED)

## 可以并行移植的小组

五个首领层和对应的首领一起移植，分组以[首领调研](bosses.md)为准；下表里的首领层只列出它们还需要什么。各组互不依赖。先移植 `Patch`，它只需要地图尺寸和随机数。[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#generate) 除 `Patch` 外都需要 `Level`，用到房间的还需要 `RegularLevel`、`Room` 和对应的画师。

| 组 | 文件 | 另外需要 |
|---|---|---|
| 单独 | `Patch` | 无 |
| 下水道 | `SewerLevel`、`SewerBossLevel` | `Ghost`、露水瓶、鼠王房间的画师、`Bestiary`；`Goo` 依赖 `SewerBossLevel` |
| 监狱 | `PrisonBossLevel` | `Bestiary`、`Tengu`、铁钥匙、骷髅钥匙 |
| 洞穴 | `CavesLevel`、`CavesBossLevel` | `Blacksmith`、`Bestiary`、`DM300`、骷髅钥匙 |
| 城市 | `CityLevel`、`CityBossLevel`、`LastShopLevel` | `Imp`、商店画师、`Bestiary`、骷髅钥匙；`King` 依赖 `CityBossLevel` |
| 大厅 | `HallsLevel`、`HallsBossLevel`、`LastLevel`、`DeadEndLevel` | 火把、`Yog`、骷髅钥匙、护符 |
| 画面 | 五个地区的 `addVisuals` 和粒子类 | 粒子发射器，不依赖关卡的规则 |

洞穴、城市、大厅的首领层，以及最后一层和死路层，生成时不用房间和画师，只用 `Painter` 写地形，可以在 `Level` 完成以后最先移植，用固定种子测试。

## 容易写错的地方

- `Patch` 的四边：每遍不写，交换后读到旧值，见 [Patch](#patch成片的水和草)。
- 先列后行还是先行后列要照抄：城市首领层的入口先取行，其余都先取列。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#build:116-116) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:137-138,decorate:183-183) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#build:113-114)
- 装饰的条件用 `&&` 连着，前面不成立就不取随机数，次序不能换；空地那一支没有变时，不能再按墙取一次。[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#decorate:70-76) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate:87-94)
- 装饰是边走边改同一张图，前面改过的格子会影响后面的判断，不能先算完再一起写。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#decorate:71-79) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate:88-92)
- 下水道第 4 层 `Random.Int(0)` 不取随机数。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createItems:114-114) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:37-39)
- 开战时先设 `enteredArena`，再做别的，免得过程中再次触发。[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:167-169)
- 父类的 `press` 在最前面，父类的 `drop` 在最后面。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:216-216,drop:256-256)
- 没有入口时，下水道首领层用 0，大厅首领层用 -1，`stairs` 的初始值也分别是 0 和 -1。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#stairs,seal:202-209) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#stairs,press:193-194)
- 行、列的计算要截断：`cell / WIDTH`，以及用尺寸算出的常量。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#outsideEntraceRoom) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#outsideEntraceRoom,LEFT,CENTER) [LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#build:55-63) [DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#build:63-68)
- `roomExit.connected.keySet().toArray()[0]` 是出口房间唯一的连接。下水道首领层要在加鼠王房间之前取。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:108-109)
- 房间之间不连通时，`buildPath` 返回 `null`，接着用它就抛空指针，不会重试。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:95-97) [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#build:123-123) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:76-76) [Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#buildPath:81-83)
- 子类改父类字段的初始值，只能在构造函数里赋值，不能重新声明。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L37-L44) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#L36-L41)

## 原版行为的问题

移植时照原版写，要改的另外提交。

- **第 21 层会丢物品。** 最后的商店层不是首领层，`Level.create` 照样准备食物，还可能准备力量药水、升级卷轴、附魔卷轴，并把已生成的计数加一；但它的 `createItems` 只放遗骸，会用到这些物品的画师在这一层也不出现，所以准备好的物品直接消失。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-174) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#createItems,build:101-117) 计数已经加了，后面的层不会补。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#posNeeded,souNeeded,chance) 第 26 层也一样，但只会丢食物和可能有的附魔卷轴：力量药水和升级卷轴的定额分别到第 24 层和第 25 层为止，之后不取随机数、直接不给。[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#createItems)
- `Patch` 的两个数组在两次调用之间不清空，所以水和草在地图边缘附近的样子受以前生成过的层影响。[Patch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Patch.java#cur,off,generate:38-80)
- 最后的商店层把暗门改成普通的门，`secretDoors` 没有减，所以进入时可能提示有很多秘密，其实一个也没有。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#decorate:139-142) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:310-313) 洞穴层打掉的暗门也照样计入。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#decorate:110-114)
- 开新的一局时，小恶魔任务的 `reset` 不清除“已完成”；读取小恶魔还没出现过的存档、再次放出小恶魔时也不清除。所以同一个进程里上一局完成过任务，新的一局即使没有完成，第 21 层也会有商店。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#reset,restoreFromBundle,spawn,isCompleted) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:116-116)
- 洞穴首领层挖矩形时，上边的固定值用了 `ROOM_LEFT`，下边的随机下限用了 `ROOM_TOP`，和左右两边的写法不对称。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#build:95-108) 地图是正方形，前者没有影响；后者让矩形可能盖不到入口房间的下方，八个矩形全都这样时，门外面是墙，出不去，机会极小。
- 城市首领层的入口可能落在左边那一列书架上，永远不会落在右边两列，因为少加了 1，源码里这个 1 被注释掉了。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#build:113-116)
- 城市首领层取首领的位置时不检查有没有角色。被拒绝满 20 次以后，看得见的格子也接受，这时可能取到英雄站的那一格。从门口走进去时很难发生；飘到大厅中间才落地时，整个大厅几乎都看得见，20 次很快用完，机会大约是大厅里能走的格子数分之一，也就是百分之一左右。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:183-189)
- 大厅首领层的 `WALL_DECO` 整体偏左两格，见[生成](#生成-4)。
- 这几层取首领位置的循环都没有上限。[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press:224-229) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#press:185-189)
