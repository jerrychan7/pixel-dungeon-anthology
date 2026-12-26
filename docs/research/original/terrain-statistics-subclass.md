# 地形表、本局统计与子职业调研

本文覆盖原版游戏的三个小类：`levels` 包的 `Terrain`、根包的 `Statistics`、`actors.hero` 包的 `HeroSubClass`。它们都不依赖别的规则类，互相也没有关系，放在一起是因为都小。`HeroSubClass` 是第一个移植的 Java 枚举，[枚举怎么写](#枚举怎么写)一节定下的写法以后的枚举照用。

## Terrain：地形编号和标志位

`Terrain` 只有静态成员，没有状态。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#Terrain)

### 编号

- 每种地形是一个整数常量。普通地形：[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#CHASM,EMPTY,GRASS,EMPTY_WELL,WALL,DOOR,OPEN_DOOR,ENTRANCE,EXIT,EMBERS,LOCKED_DOOR,PEDESTAL,WALL_DECO,BARRICADE,EMPTY_SP,HIGH_GRASS,EMPTY_DECO,LOCKED_EXIT,UNLOCKED_EXIT,SIGN,WELL,STATUE,STATUE_SP,BOOKSHELF,ALCHEMY)
- 隐藏的门、各种陷阱和对应的隐藏陷阱，以及触发过的陷阱：[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#SECRET_DOOR,TOXIC_TRAP,SECRET_TOXIC_TRAP,FIRE_TRAP,SECRET_FIRE_TRAP,PARALYTIC_TRAP,SECRET_PARALYTIC_TRAP,INACTIVE_TRAP,POISON_TRAP,SECRET_POISON_TRAP,ALARM_TRAP,SECRET_ALARM_TRAP,LIGHTNING_TRAP,SECRET_LIGHTNING_TRAP,GRIPPING_TRAP,SECRET_GRIPPING_TRAP,SUMMONING_TRAP,SECRET_SUMMONING_TRAP)
- 深渊上边缘的四种画法，由关卡按上面一格是什么来选：[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#CHASM_FLOOR,CHASM_FLOOR_SP,CHASM_WALL,CHASM_WATER) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#buildFlagMaps:448-461)
- 水面占 16 个编号，从 `WATER_TILES` 起，`WATER` 是其中最后一个。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#WATER_TILES,WATER) 关卡看上下左右四格有没有 `UNSTITCHABLE` 标志，算出用哪一个。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#getWaterTile) 所以判断是不是水要看范围，不能只和 `WATER` 比：[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set:536-536) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#tileName:889-891) 四格都有这个标志时得到的恰好是 `WATER`；地狱层直接用数字 63 找这种格子来放火焰。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#addVisuals:144-150)
- 编号不能改，有两个原因。地图数组原样写进存档：[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#storeInBundle:281-281) 地图数组也直接当成地砖图里小图的序号：[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap:38-38)

### 标志位

- 九个标志位各占一个二进制位：能走、挡视线、能烧、隐藏、实心、避开、液体、坑，以及 `UNSTITCHABLE`。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#PASSABLE,LOS_BLOCKING,FLAMABLE,SECRET,SOLID,AVOID,LIQUID,PIT,UNSTITCHABLE) 最后一个用来给相邻的水面选图：上下左右哪几格有这个标志，决定用 16 种水面里的哪一种，水面自己也有这个标志。地形被毁掉时也用到它：有这个标志、旁边又有水的，变成水，其余变成灰烬。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#getWaterTile:468-468) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#destroy)
- `flags` 是长度 256 的数组，下标是地形编号，值是标志位的组合。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#flags) 静态初始化块依次赋值，有的地形直接取前面已经赋好的值，所以次序不能随便换：例如 `WALL_DECO` 取 `WALL`，`BOOKSHELF` 取 `BARRICADE`，隐藏陷阱取 `EMPTY`。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#L86-L141)
- 初始化块最后把 16 种水面都设成和 `WATER` 一样，包括 `WATER` 自己。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#L138-L140) 没有赋值的编号保持 0。

### discover

`discover` 把隐藏的门和陷阱变成被发现以后的样子，别的地形原样返回。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#discover) 四个调用处都先确认了这一格有隐藏标志：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1181-1182) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1345-1351) [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#L57-L59) [ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#L57-L59)

### 谁在用

- 关卡把标志位拆成八个布尔数组，生成和读档以后整张算一遍，改一格时更新一格。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#buildFlagMaps:420-430) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set:528-536) 其余规则大多读这些数组，不直接读 `flags`。
- 直接读 `flags` 的都写成 `Terrain.flags[编号]` 再和一个标志位做与运算，编号来自地图。没有代码遍历或者修改这个数组。

## Statistics：本局统计

`Statistics` 只有静态成员，全局一份，记当前这一局。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#Statistics)

### 每个字段谁写、谁读

| 字段 | 谁写 | 谁读 |
|---|---|---|
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#goldCollected) `goldCollected` | 捡金币时加数量 [Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#L65) | 徽章、排行榜分数、英雄窗口和排行榜窗口 |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#deepestFloor) `deepestFloor` | 生成新的一层 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:155-156,newLevel:221-221) | 见下一节 |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#enemiesSlain) `enemiesSlain` | 英雄活着时，敌对的怪物死亡 [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:333-333) | 徽章、排行榜窗口 |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#foodEaten) `foodEaten` | 吃东西 [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#L89) | 徽章、排行榜窗口 |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#potionsCooked) `potionsCooked` | 炼金 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#L311) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#L323) | 徽章、排行榜窗口 |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#piranhasKilled) `piranhasKilled` | 食人鱼死亡 [Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#L84) | 徽章 |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#nightHunt) `nightHunt` | 英雄活着时，敌对的怪物死亡，夜间加一，白天清零 [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:337-341) | 徽章 |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#ankhsUsed) `ankhsUsed` | 在复活窗口点确认 [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#L69) | 排行榜窗口 |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#duration) `duration` | 角色时钟归零前加上已经过去的时间 [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#fixTime:119-121) | 排行榜窗口 [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#L196) |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#qualifiedForNoKilling) `qualifiedForNoKilling` | 生成新的一层以后设成“不是首领层” [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:226-226)，杀死敌人时设成假 [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:335-335) | 生成下一层时 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:158-162) |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#completedWithNoKilling) `completedWithNoKilling` | 生成新的一层时，取上面那个字段的值 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:158-162) | 徽章 [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateNoKilling) |
| [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#amuletObtained) `amuletObtained` | 第一次捡到护符 [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#doPickUp:66-68) | 是否再次弹出护符画面；拿到以后怪物会朝英雄走，补怪更快 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#L171-L173) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#L375-L380) |

写完字段马上检查徽章的，次序是先改字段再检查。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:333-342) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#L311-L312)

### deepestFloor

- 决定下楼时是生成新的一层还是读已有的一层：[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:222-227) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#fall:237-242)
- 决定首领用本名还是用重复挑战时的名字。名字在造对象时就定下来，读档恢复首领时也会重新算。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#L49) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#L52) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#L51) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L55) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#L60)
- 决定读档时检查到哪一层为止有没有掉落的物品。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:528-536)
- 决定进入一层时显示“欢迎回来”还是“欢迎”，后一种还播放下楼的声音。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#L292-L297)
- 存档里的当前深度是 -1 时，读档后用它当作当前深度。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore:272-274)
- 显示在英雄窗口和排行榜窗口里。[WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#L144) [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#L200)
- 参与排行榜分数。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#score:99-101)
- 走到没有内容的深度时，先随深度增加，再减回去。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:219-222)

### 重置的次序

- `reset` 清零所有字段，唯独漏了 `completedWithNoKilling`。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#reset) 只有开新的一局时调用。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:112-112) 紧接着生成第一层，这时 `deepestFloor` 是 0，一定会给 `completedWithNoKilling` 重新赋值，所以新的一局不受影响。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:210-223)
- 开新的一局之前会先调用 `fixTime`，但这时英雄是 `null`，不会把上一局的时间加进来。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:209-211) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#fixTime:119-121)

### 存取的次序

- 十个字段直接写进存档的最外层，不另建子容器；两个不杀怪的字段不存。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#storeInBundle)
- 键名是十个私有常量：[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#GOLD,DEEPEST,SLAIN,FOOD,ALCHEMY,PIRANHAS,NIGHT,ANKHS,DURATION,AMULET) 有三个和字段名不同：金币叫 `score`，最深层数叫 `maxDepth`，食人鱼叫 `priranhas`，是原版的拼写错误。读存档摘要的代码不经过 `Statistics`，直接用字符串 `maxDepth` 读同一个键。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#preview:577-579)
- 正常存档之前先调用 `fixTime`，把时间加进 `duration`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:434-435) 提交排行榜时直接存档，不再调用 `fixTime`：英雄死亡、拿到护符打开护符画面时，前面已经调用过；带着护符从第一层的入口离开时没有，上一次 `fixTime` 以后过去的时间不计入。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:60-63) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1151-1151) [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#showAmuletScene:81-83) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#L741)
- 读档时，先恢复英雄，再恢复统计，再按 `deepestFloor` 读掉落的物品，最后才读关卡。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:516-536) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore:271-277) 恢复英雄和背包的代码不能依赖统计；恢复关卡里的首领依赖它，次序不能换。
- `restoreFromBundle` 直接覆盖十个字段，不先调用 `reset`，另外两个字段保持内存里原来的值。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#restoreFromBundle) 在排行榜里查看一局旧记录，也会用那一局的数据覆盖这些全局字段。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#L73)
- 键不存在时，整数得到 0，布尔得到假，`duration` 得到 `NaN`，见[存档容器调研](bundle.md#读基本类型)。`NaN` 再加时间还是 `NaN`，写的时候会跳过，以后每次读档都一样。原版显示时转成整数，`NaN` 变成 0。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#L196)

## HeroSubClass：子职业

- 枚举有九个常量：没有子职业的 `NONE`，加上四个职业各两个。[HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#HeroSubClass,NONE,GLADIATOR,BERSERKER,WARLOCK,BATTLEMAGE,ASSASSIN,FREERUNNER,SNIPER,WARDEN)
- 每个常量带名字和说明，由构造器存进字段，用同名方法读。`NONE` 的两样都是 `null`。[HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#HeroSubClass:56-59) [HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#title,desc)
- 名字首字母是小写，显示时由调用处改成大写或者加冠词。[WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#L43) [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#L84) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose:141-141) 说明里的下划线是给文字窗口看的强调标记，原样保留。
- 原版没有代码会取 `NONE` 的名字或说明。显示职业名时先排除了 `NONE`：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#className) 其余调用处传的都是具体的子职业：[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#execute:73-86) [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#L157-L166)
- 英雄的子职业一开始是 `NONE`，读完精通之书后改变，从不设成 `null`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#subClass) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose:134-134)

### 存取

- `storeInBundle` 把 `toString()` 的结果写进 `subClass` 这个键。枚举没有改写 `toString`，得到的就是常量名。[HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#storeInBundle,SUBCLASS)
- `restoreInBundle` 先读字符串再用 `valueOf` 找。键不存在时读到空字符串，`valueOf` 抛错，被捕获，返回 `NONE`；名字不认识时一样返回 `NONE`。[HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#restoreInBundle)
- 读字符串写在 `try` 外面，所以容器的数据是 `null` 时，异常会抛给调用方。[HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#restoreInBundle:76-77)
- 只有英雄存取时调用这两个方法。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#storeInBundle:196-197) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#restoreFromBundle:214-215)

同样是先读字符串再找名字，别的枚举出错时的处理不一样，不能照抄这一个：职业的键不存在时得到盗贼，名字不认识时抛错。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#restoreInBundle) 用 `getEnum` 的，键不存在时得到第一个常量，名字不认识时抛错，见[存档容器调研](bundle.md#读基本类型)。

## 网页版放在哪里、怎么拆

放置依据是[架构骨架](../../architecture/boundaries.md#五个部分各管什么)。三个类都属于游戏逻辑，各对应一个 TypeScript 文件，不拆不并：`src/logic/levels/Terrain.ts`、`src/logic/Statistics.ts`、`src/logic/actors/hero/HeroSubClass.ts`。它们没有越界的代码，需要外面提供的只有存档容器，用逻辑已经声明的 `Bundle` 接口。

- `Terrain` 的编号和标志位写成静态只读常量。`flags` 从公开的数组改成方法，调用处把 `Terrain.flags[terr]` 写成 `Terrain.flags(terr)`。原因是数组下标越界时 Java 抛错，JavaScript 得到 `undefined`，和标志位做与运算得到 0，不会报错；改成方法以后只在一个地方检查。原版没有代码遍历或修改这个数组，方法够用。
- `Statistics` 保持静态可变字段，规则代码照原版的写法读写。界面里有一处写：复活窗口给 `ankhsUsed` 加一。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#L69) 界面不能直接改逻辑内部的数据，移植那个窗口时，把这一行移进逻辑里处理复活的方法。
- `HeroSubClass` 的名字和说明和枚举放在同一个文件里，它们和枚举常量一一对应，类型检查能保证不漏。按[名字和说明](../../architecture/logic-core.md#名字和说明)的规则，文本先留在规则类里。

### 枚举怎么写

原版有的枚举只有一个常量 `INSTANCE`，是借枚举做全局唯一的对象，不按这一节写：[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#INSTANCE) [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#INSTANCE) [Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#INSTANCE) [Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#INSTANCE)

枚举值就是它的名字，是一个字符串。文件里依次写：

1. 一个 `names` 对象，每个常量一行，键和值都是名字，按原版的声明次序排列，末尾加 `as const`。
2. 同名的类型，`export type HeroSubClass = keyof typeof names`。
3. `values` 数组，`Object.values(names)`，对应原版的 `values()`。
4. 常量带数据的，写一张以枚举值为键的 `Record` 表。漏写或者多写一个常量，类型检查都会报错。表里只放普通数据，和不引到具体类的函数。数据是类的，或者要用到具体类的，不放进表，包在函数里也不行：枚举的文件仍然要 import 那个类，会绕成循环。这种数据按[类表和编号](../../architecture/logic-core.md#类表和编号)登记：枚举的文件里不出现那些类，由用到它们的类提供 `register`，收一张以枚举值为键的 `Record`，启动时填进来，漏登记一个，类型检查就报错。例如房间类型的枚举只留名字，每种房间用哪个画师由启动时登记。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#L44-L69)
5. 原版枚举里的方法写成普通函数，常量自己的方法把枚举值当第一个参数。
6. 同名的对象，`export const HeroSubClass = { ...names, values, title, … }`，把上面这些合在一起导出。原版有的才放进去。

原版写在别的类里面的枚举，单独导出，名字是外面的类名加枚举名，例如 `RoomType`、`HeapType`。一个文件里可以有几个枚举，这时第 1 步的对象和第 3、4 步的数组、表也带上枚举的名字，例如 `roomTypeNames`。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#L44) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#L61)

调用处的对应关系：

| 原版 | 网页版 |
|---|---|
| `HeroSubClass.SNIPER`，`==` 比较 | `HeroSubClass.SNIPER`，`===` 比较 |
| `Room.Type.X` | `RoomType.X` |
| `case SNIPER:` | `case HeroSubClass.SNIPER:` |
| 公开字段 `badge.image` | 函数 `Badge.image(badge)` |
| `a.compareTo(b) > 0` | `X.values.indexOf(a) > X.values.indexOf(b)` |
| `Collections.sort(list)` | `list.sort((a, b) => X.values.indexOf(a) - X.values.indexOf(b))` |
| `way.title()` | `HeroSubClass.title(way)` |
| `HeroSubClass.values()` | `HeroSubClass.values` |
| `way.name()`、`way.toString()` | `way` |
| `way.ordinal()` | `HeroSubClass.values.indexOf(way)` |
| `valueOf(text)` | `HeroSubClass.values.find((name) => name === text)`，找不到时得到 `undefined`，由调用处照原版抛错或者用默认值 |
| `bundle.put(KEY, x.toString())` | `bundle.put(KEY, x)`。`x` 是 `null` 时原版抛空指针，所以类型里不能有 `null` |
| `bundle.put(KEY, x)`，`x` 是枚举 | `bundle.putEnum(KEY, x)`。`x` 是 `null` 时什么也不写 |
| `bundle.getEnum(key, X.class)` | `bundle.getEnum(key, X.values)` |

这样写的原因：

- 存档存名字，存档容器的 `getEnum` 和 `putEnum` 收的也是字符串，枚举值本身是名字就不用转换。打包时字符串不会被改短。
- 对外接口的命令和事件只能用普通数据，字符串可以直接放进去，对象不行。
- 值是字符串字面量的联合类型，`switch` 漏了某个常量时，不管有没有 `default`，lint 都会报错；如果写成类的实例，比较靠的是同一个对象，`switch` 也查不出漏掉的常量。
- 不用 TypeScript 自带的 `enum`：它的成员类型不接受同样内容的字符串，从存档读回来的名字要用类型断言才能变成枚举值，而 lint 不允许不安全的断言。
- 不写公共的枚举工具：每个枚举只重复几行，而找不到名字时的处理各不相同。

使用时要注意：

- 不能直接用 `<`、`>` 比较两个枚举值，也不能对枚举值的数组调用不带参数的 `sort()`：它们按字母排，类型检查和 lint 都不报错。原版按声明次序比较，有两处用到：房间的门只换成次序更靠后的种类，徽章列表排序。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#set:239-239) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#L928)
- `switch` 要写出每个常量。原版交给 `default` 处理的常量，逐个写成 `case`，和 `default` 放在一起。
- 按名字找必须在 `values` 里找，不能用 `text in HeroSubClass` 或者 `HeroSubClass[text]`，那样会把 `title`、`values`、`toString` 也当成名字。
- 名字不能是纯数字，否则 `Object.values` 的次序不是书写的次序。Java 的常量名不会是纯数字。
- 某个常量的数据是 `null`、而调用处都已经排除了它时，像 `title` 这样写重载：参数排除了 `NONE` 时返回 `string`，否则返回 `string | null`。没有这种情况的枚举不用写。调用处要把枚举值再传给 `title`、`desc` 的，参数类型写成 `Exclude<HeroSubClass, 'NONE'>`，例如选择子职业的窗口和精通之书的 `choose`。[WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#L34) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose:127-127)

## 容易写错的地方

- 地形编号写错一个，存档和地砖图都会错，但程序不会报错。测试按编号和标志位逐项核对。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#L22-L83)
- `flags` 的赋值次序。先取了还没赋值的地形，得到的是 0，不会报错。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#L100-L136)
- `SECRET_DOOR` 带着墙的全部标志，不能走；隐藏陷阱带着空地的标志，能走。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#L119-L121)
- `STATUE` 没有 `UNSTITCHABLE`，`STATUE_SP` 有；`BARRICADE` 没有，`BOOKSHELF` 有。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#L101) [Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#L109-L111)
- 判断水要包括 16 种编号，不能只和 `WATER` 比较。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set:536-536)
- `reset` 不重置 `completedWithNoKilling`；读档不恢复两个不杀怪的字段，也不把它们设成假。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#reset,restoreFromBundle)
- 键名 `score`、`maxDepth`、`priranhas` 和字段名不同，`maxDepth` 还有别处直接读。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#GOLD,DEEPEST,PIRANHAS) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#preview:578-578)
- `duration` 的默认值是 `NaN`。显示时原版转成整数得到 0，`Math.trunc` 得到 `NaN`，移植排行榜窗口时要处理。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#L196)
- `restoreInBundle` 遇到不认识的名字返回 `NONE`，不抛错；容器的数据是 `null` 时抛错，不返回 `NONE`。[HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#restoreInBundle)
- 英雄攻击时按子职业分支的 `switch`，战斗法师那一支没有 `break`，会继续执行狙击手那一支。效果要保留，但 TypeScript 的 `noFallthroughCasesInSwitch` 不允许照抄：把狙击手那一支抽成函数，两支都调用。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:817-837)

## 原版行为的问题

下面几处照原版移植，没有改：

- 两个不杀怪的字段不进存档，读档也不重置。刚启动就读档时它们是假，这一层即使没有杀怪也拿不到徽章；如果同一次运行里先玩了另一局，留下的是那一局的值。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#storeInBundle,restoreFromBundle)
- 钩爪陷阱和召唤陷阱隐藏时，查看格子得到的名字是三个问号，不是“Floor”，因为取名字的方法漏了这两种。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#tileName:900-909,tileName:971-972)
