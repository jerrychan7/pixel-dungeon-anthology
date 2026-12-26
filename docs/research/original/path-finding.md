# 寻路调研

本文覆盖引擎的 `PathFinder` 和嵌套在里面的 `Path`。它在格子地图上算每一格到终点要走几步，再据此选下一步往哪走。角色走路、怪物逃跑、按范围起作用的药水和法杖都用它。

## 地图大小和共用的数组

- `PathFinder` 只有静态成员。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#PathFinder) 格子用一个整数编号，等于行号乘宽度加列号。
- `distance` 是公开的数组，存每一格的步数，走不到的格子是整数最大值。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#distance) 另外几个字段是私有的：`goals` 标记一组终点，`queue` 是队列，`size` 是格子总数，`dir` 是八个方向的编号差。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#goals,queue,size,dir)
- `setMapSize` 只比较格子总数。总数变了才新建三个数组和方向表；总数没变就什么都不做，`distance` 的内容保留，宽度变了方向表也不更新。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#setMapSize)
- 它只有两个调用处：开新游戏时，和完整读取存档时。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:105-105) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:465-467) 传的都是固定的宽和高，所以换楼层不用再调用，数组也一直是同一个。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#WIDTH,HEIGHT,LENGTH) 排行榜读存档时不是完整读取，不调用它。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#L73)

## 算步数

- 算法是广度优先搜索：先把 `distance` 全部填成整数最大值，把终点放进队列、步数记 0，再依次取出格子，按 `dir` 的次序看周围八格。能通行，并且原来的步数比新步数大的，记下新步数，放进队列。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:134-174)
- 终点放进队列时不看能不能通行，所以终点站着人、或者本身是墙，也能算。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:147-149)
- 判断相邻的格子时只看编号在不在 0 到格子总数之间，不看有没有跨行。最左一列和上一行的最右一列会被当成相邻。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:161-170)
- `buildDistanceMap` 有四个重载：
  - 从一个终点算到起点 `from`，私有，返回能不能走到。起点就是终点时直接返回 `false`，不改 `distance`。从队列里取出起点就停，更远的格子不一定有步数。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:134-174)
  - 从一组终点算到起点，私有，其余和上一个相同；起点本身是终点之一时返回 `false`。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:210-254)
  - 从一个终点向外算，步数不超过 `limit`，公开，没有返回值，结果留在 `distance` 里。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:176-208)
  - 不带 `limit` 的，私有，没有调用处。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:302-331)
- 前两个重载对起点有例外：相邻的格子是起点时，不看能不能通行，也不看步数有没有变小，直接写步数、放进队列。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:164-168) 角色自己站的格子因此可以标成不能通行。起点可能重复放进队列，步数也可能被改大一，但选出的下一步不受影响，因为周围最小的步数仍然更小。

## 选下一步

- `getStep` 返回从 `from` 去 `to` 的下一格；走不到，或者两者相同，返回 -1。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#getStep)
- `find` 返回整条路径，不含起点、含终点；走不到，或者两者相同，返回 `null`。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#find) 路径的类型 `Path` 是整数链表的空子类。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#Path) 原版没有调用 `find`，也没有别处用到 `Path`。
- 选格子时按 `dir` 的次序看周围八格，步数严格更小才替换，所以步数相同时选排在前面的。次序是左、右、上、下、左上、右上、左下、右下。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#getStep:87-101) [PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#setMapSize:44-44) 它和 `Level` 的 `NEIGHBOURS8` 次序不同，不能换着用。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#NEIGHBOURS8)
- 选格子时读周围八格的步数，不检查编号。起点在地图最上或最下一行、第 1 行第 0 列、倒数第 2 行最后一列（行和列都从 0 数），又走得到终点时，会读越界抛错。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#getStep:93-99)

## 逃跑

`getStepBack` 返回 `cur` 躲开 `from` 的下一格，分三步：[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#getStepBack)

1. `buildEscapeDistanceMap` 从敌人的位置 `from` 向外算步数，决定要去的格子离敌人几步。遇到 `cur` 时，把目标定为 `cur` 的步数乘 `factor`、去掉小数、再加一；`factor` 固定传 2。地图没有那么远时，返回能走到的最远步数。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildEscapeDistanceMap)
2. 把步数正好等于这个值的格子全部标成终点。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#getStepBack:106-109)
3. 从这一组终点算到 `cur`，再选下一步。走不到，或者 `cur` 已经是终点之一，返回 -1。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#getStepBack:110-131)

第一步没有对 `cur` 的例外。`cur` 不能通行时，第一步遇不到它，目标变成敌人能走到的最远格子，结果可能反而走向敌人。所以 `Dungeon.flee` 在调用之前把自己的格子标成能通行。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#flee:659-661)

## 谁在用

### 走路和逃跑

- `getStep` 只由 `Dungeon.findPath` 调用，`getStepBack` 只由 `Dungeon.flee` 调用。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath,flee) 两处传的都是 `Dungeon` 自己的一个静态数组：先从调用方给的通行数组复制过来，会飞的角色再加上要避开的格子，`findPath` 对狂乱、狂怒的角色也这样做，最后把看得见的角色站的格子改成不能通行。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:624-637,flee:645-659) `PathFinder` 不改这个数组。
- 通行数组的来源有三种：一般的怪物用 `Level.passable`，食人鱼用 `Level.water`，英雄用能通行、并且去过或者在地图上显示过的格子。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#getCloser,getFurther) [Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#getCloser,getFurther) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:932-941)
- 起点和终点相邻时，`findPath` 自己处理，不调用 `getStep`。两者相同不算相邻，会传进来，靠返回的 -1 表示走不了。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:620-622) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#adjacent)
- 调用方都用「不等于 -1」判断能不能走。追击时走不了就改成游荡，逃跑时走不了就进入无路可逃的处理。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#L521-L532) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#L554-L565)

### 按范围起作用

公开的 `buildDistanceMap` 有六个调用处，调用以后都直接读 `PathFinder.distance`：

| 调用处 | 通行数组 | 怎么用 `distance` |
| --- | --- | --- |
| [Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#activate) | 新建的数组：不挡视线的格子 | 小于整数最大值的格子受影响 |
| [PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter) | 同上 | 同上 |
| [PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter) | 同上 | 同上，再单独看英雄站的格子 |
| [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap) | 新建的数组：不是实心的格子 | 步数越小，伤害上限越高 |
| [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap) | 新建的数组：能通行或要避开的格子，去掉有角色的 | 从近到远逐个放羊，放过的改成整数最大值 |
| [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon) | `Level.passable` 的副本，去掉有角色的 | 从近到远逐个召唤，自己的格子和用过的改成整数最大值 |

- 后两处会直接改 `distance`，用整数最大值表示「不再选这一格」。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:65-68,onZap:86-86) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon:170-170,summon:186-186)
- 遍历 `distance` 的途中，它可能被重新计算，外层循环接着读到的是新结果。起因都是有东西踩到冰冠花：`Icecap.activate` 会再调用 `buildDistanceMap`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress:782-785,press:717-720) 如果先把数组复制一份再遍历，结果就和原版不同。踩到花的途径有：
  - 放羊法杖放下的羊，和雪崩砸到的格子。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:82-82) [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:80-88)
  - 矮人国王召唤的手下：`WandOfBlink.appear` 会让它走到那一格，落地时踩到花。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon:179-186) [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:64-64) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#move)
  - 羊或雪崩触发召唤陷阱，召唤出来的怪物也用 `WandOfBlink.appear` 落地。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:79-84)
  - 冰冻药水和冰冠花冻到伪装成宝箱的怪物时，站在上面的角色被推开，踩到新的格子。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#freeze:253-259) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt:138-148)
  - 冰冻药水和冰冠花冻住英雄时，背包里的神秘肉变成冻肉，背包放不下就掉在脚下，掉落的物品也会踩到花。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo:40-51) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:593-595)
- `limit` 是 0 或负数时，只有终点有步数。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:192-195) 两种药水和冰冠花传固定的正数；矮人国王只在手下数量没到上限时召唤，所以也大于 0；两种法杖按法杖的等级算。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#canTryToSummon,summon:168-169) [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:59-60) [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:47-49)

### 地图边缘

- `Level` 生成标记时，把最外一圈的 `passable` 和 `avoid` 都改成 `false`，角色因此走不到边上，用这两个数组计算时不会跨行，也不会越界。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#buildFlagMaps:432-440)
- `losBlocking` 和 `solid` 没有这样处理，要看最外一圈是什么地形。一般的楼层先用墙填满，最外一圈一直是墙，不会跨行。
- 裂谷楼层（`LevelFeeling.CHASM`）先用裂谷填满，没有画上墙的地方，最外一圈就留下裂谷。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:176-196) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#paint:385-394) 裂谷不挡视线，也不是实心的，用这两个数组算范围时会从地图的一边跨到另一边。
- 跨行以后先到对面的最外一圈，那里没有角色；再往里一格才可能有，从最靠边的角色能站的格子算起是第三步。药水和冰冠花最多算两步，到不了。雪崩法杖等级够高时算得到，会伤到地图另一边的角色。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:59-60) 网页版照原样保留。
- `water` 在最外一圈总是 `false`，因为那里只会是墙或裂谷，食人鱼不会跨行。

## 网页版放在哪里、怎么拆

- 属于游戏逻辑，放 `src/logic/PathFinder.ts`，和 Java 文件一对一，依据是[架构骨架](../../architecture/boundaries.md#游戏逻辑)。它不画图、不读写文件、不用随机数，不需要对外声明接口。
- 保留静态成员的写法。`distance` 仍然公开、可以改。
- 「走不到」的步数对外提供成公开的只读常量 `PathFinder.UNREACHABLE`，值是 2147483647，就是原版的 `Integer.MAX_VALUE`。调用方比较和写回 `distance` 都用它。
- TypeScript 的重载在运行时分不开，所以公开的 `buildDistanceMap` 保留原名，两个有返回值的私有重载改名为 `buildDistanceMapToCell` 和 `buildDistanceMapToGoals`。
- 没有调用处的那个私有重载不单独写。格子的步数总是小于格子总数，所以公开方法的 `limit` 传整数最大值时，结果和它一样。
- 几个方法里重复的代码抽成私有方法：看周围八格放进队列、一直算到起点、选步数最小的相邻格。
- `Path` 是空子类，写成 `number[]` 的类型别名。

## 容易写错的地方

- 方向的次序、「严格更小才替换」都决定走哪一格，不能改。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#setMapSize:44-44,getStep:95-98)
- 每次计算都改写同一个 `distance` 数组，不换新数组。调用方要每次从 `PathFinder.distance` 读，不能先复制一份再遍历，否则途中重新计算时结果和原版不同。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:178-178)
- 走不到的步数是 2147483647，不能换成无穷大：调用方拿它比较，也往数组里写它。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:65-67)
- 起点的例外只在两个有返回值的重载里，公开的 `buildDistanceMap` 和 `buildEscapeDistanceMap` 没有。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:200-200,buildEscapeDistanceMap:290-290)
- 读写越界时 Java 抛异常，JavaScript 读到 `undefined`，比较结果为假，会悄悄跳过；写则会把数组加长。读写 `distance`、`queue` 和通行数组都要检查，越界就抛错。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#find:66-68)
- 队列的长度等于格子总数。起点重复放进队列，加上几乎所有格子都能通行时，会放不下而抛错。原版的地图最外一圈不能通行，遇不到。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#setMapSize:43-43,buildDistanceMap:164-168)
- 没有调用过 `setMapSize` 时，原版的 `distance` 是 `null`，一算就抛错。网页版是空数组，计算时同样抛错；但直接读 `distance` 会得到 `undefined`，不报错。调用方读到 `undefined` 时要抛错，不要写 `?? 0`，否则这一格会被当成 0 步。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#distance)
- `getStepBack` 每次都要把 `goals` 的每一格重写一遍，不能只写 `true`。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#getStepBack:107-109)
