# 各种法杖、弹道和视野投影调研

本文覆盖 `items.wands` 包里除 `Wand` 以外的 13 种法杖，包括 `WandOfFlock.Sheep`；还有 `mechanics` 包的 `Ballistica`（算飞行物经过哪些格子）和 `ShadowCaster`（算一个角色看得见哪些格子）。

施放的流程、充能、鉴定和存档在[法杖基类调研](wands-rings-scrolls-potions.md#wand法杖)里，这里只写每种法杖不同的地方。写 `Ballistica`、`ShadowCaster` 的，只看下面两节。

## Ballistica：弹道

`Ballistica` 只有静态成员。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#Ballistica) `cast` 从 `from` 朝 `to` 逐格前进，返回最后打到的格子。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast) 它另外留下两个静态的结果：

- `trace` 是依次经过的格子，第 0 项是起点；`distance` 是其中有效的项数，起点也算一项。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#trace,distance)
- `trace` 是固定长度的数组，每次 `cast` 从头覆盖，不清空，`distance` 之后的内容是以前留下的，不能读。长度取地图宽和高里较大的一个。
- `distance` 会被外面改写：雪崩和瓦解两种法杖把它改小。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:57-57) [WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#onZap:51-51)

### 参数

- `magic` 为真时，到了 `to` 也不停，沿同一方向一直走，直到被挡住；为假时到 `to` 为止。
- `hitChars` 为真时，遇到有角色的格子就停；为假时穿过角色。起点上的角色不算。

### 准备

1. 把 `from`、`to` 拆成列和行：列是对宽度取余，行是除以宽度取整。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:30-35)
2. `dx`、`dy` 是列差、行差。步进的方向：差大于 0 取 1，否则取 -1，差为 0 时也是 -1。然后把 `dx`、`dy` 换成绝对值。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:37-44)
3. 选主方向：`dx` 严格大于 `dy` 时主方向是横向，否则是纵向，两者相等时也是纵向。`stepA`、`dA` 是主方向的编号差和格数，`stepB`、`dB` 是另一个方向的。横向的编号差是正负 1，纵向的是正负宽度。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:51-65)
4. `distance` 设为 1，`trace` 第 0 项设为 `from`，当前格设为 `from`，误差 `err` 设为 `dA` 除以 2 取整。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:67-72)

### 每一步

只要“当前格不是 `to`，或者 `magic` 为真”就重复：[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:73-92)

1. 当前格加 `stepA`。
2. `err` 加 `dB`。如果 `err` 大于等于 `dA`，`err` 减去 `dA`，当前格再加 `stepB`。
3. 把当前格写进 `trace[distance]`，`distance` 加 1。
4. 当前格既不在 `Level.passable` 里，也不在 `Level.avoid` 里：`distance` 减 1，返回 `trace[distance - 1]`，也就是被挡住之前的那一格。挡住的格子仍留在 `trace[distance]`，但不算有效项。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:85-87)
5. 否则，当前格挡视线，或者 `hitChars` 为真并且格子上有角色：返回当前格，它算有效项。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:89-91)

第 4、5 步的次序不能换：墙既不能走又挡视线，要返回它前面的一格；关着的门和高草能走但挡视线，要返回它们自己。雕像不挡视线，但不能走，也在前面一格停下。裂谷、井和看得见的陷阱属于要避开的地形，弹道能越过。[Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#flags)

循环因为到达 `to` 而结束时，把当前格再写进 `trace` 一次，`distance` 加 1，返回 `to`。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:94-96) 所以这时 `trace` 的最后两项都是 `to`。只有 `magic` 为假，而且 `to` 能走、不挡视线、没有因角色停下时，才会走到这里。

### 几种特殊的输入

- 第一步就被挡住：`distance` 是 1，返回 `from`。施放法杖的人朝紧挨着的墙施放时，打到的是自己，各种法杖的“打到自己”都由此而来。
- `from` 等于 `to`、`magic` 为假：循环不执行，`trace` 前两项都是 `from`，`distance` 是 2。
- `from` 等于 `to`、`magic` 为真：两个方向都取 -1，`err` 总是大于等于 `dA`，于是向左上方斜着走到被挡住。`Wand` 先排除了自己的格子，所以法杖不会走到这里。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:417-420)
- 地图最外一圈的 `passable` 和 `avoid` 在建标志时都设成假，所以弹道在出界、跨行之前就停下。前提是游戏进行中也没有把最外一圈改成能走的地形，各种关卡都不这样做。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#buildFlagMaps:432-440) `cast` 自己不检查边界。

### 谁在用

| 调用处 | `magic`、`hitChars` | 之后怎样读结果 |
| --- | --- | --- |
| [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:426-426) | 真；法杖的 `hitChars` | 飞行效果播完以后，`onZap` 才读 `trace`、`distance` |
| [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:545-545) | 假、真 | 只用返回值 |
| [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#onSelect:88-91) | 假、真 | 落点有别的角色时退到 `trace[distance - 2]` |
| [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#useTargeting:194-206) | 假、真 | 返回值等于目标的位置才算瞄得到 |
| [Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#canAttack) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#canAttack) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#canAttack) [Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#canAttack) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#canAttack:323-323) | 假、真 | 同上 |
| [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:122-123) | 假、真 | 跳到 `trace[distance - 2]` |
| [Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#blink) | 真、真 | 有角色而且 `distance` 大于 1 时退到 `trace[distance - 2]` |
| [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#canAttack) | 真、假 | `doAttack` 和 `attack` 读整条 `trace`，中间可能隔着一段动画 [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#doAttack:99-103) [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#attack:117-119) |

- 读 `trace[distance - 2]` 的几处都是因为角色而停下的，这时最后一项没有重复，倒数第二项正好是角色前面的一格。
- 等动画的两处依赖这期间没有别处再调用 `cast`。快捷栏的点击也会调用，但英雄忙的时候工具栏整个停用。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#update:146-157)

## ShadowCaster：视野投影

`ShadowCaster` 只有静态成员。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#ShadowCaster) 唯一的入口是 `castShadow`，唯一的调用处是 `Level.updateFieldOfView`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:795-795) 什么时候算视野，见[视野](levels-and-rooms.md#视野)。

`castShadow` 的参数是中心的列、行，要写入的数组，和看得见的距离。结果写进传进来的数组。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow) 其他字段都只是一次计算里共用的：`distance`、`limits`、`losBlocking`、`fieldOfView`、`obs`。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#distance,limits,losBlocking,fieldOfView,obs) 尺寸取自 `Level`。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#WIDTH,HEIGHT)

### 圆形范围的表

`rounding` 在加载类时算好，`rounding[i][j]` 表示看得见的距离是 `i` 时，离中心第 `j` 行最多看到第几格。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#rounding) 距离上限是 `MAX_DISTANCE`。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#MAX_DISTANCE)

- `i` 从 1 到上限，`j` 从 1 到 `i`：先算 `asin( j / (i + 0.5) )`，取余弦，乘以 `i`，四舍五入，再和 `j` 取较小的。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#L39-L45) 全部用双精度算，这里的数都不为负，也没有正好是一半的，所以 `Math.round` 直接可用；离一半最近的约是 2.513，双精度足够分清。
- 每一行的第 0 项没有赋值，保持 0；循环从第 1 行开始，读不到它。
- 和 `j` 取较小的，保证每个扇区只算到对角线。`j` 接近 `i` 时值反而变小，这样外缘是圆的。
- 第 0 行是 `null`。距离是 0 时循环一次也不执行，不会读到它。距离大于上限时，原版读越界抛错。各处设的 `viewDistance` 都没有超过上限。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#viewDistance) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#viewDistance) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L40) [Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#attachTo:33-33)

### 主流程

1. 取 `Level.losBlocking` 的引用和这个距离对应的那一行表。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow:52-57)
2. 目标数组全部设成假，再把中心设成真。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow:58-59)
3. 对八个扇区各调用一次 `scanSector`，参数 `m1` 到 `m4` 决定方向。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow:61-68) 前四次 `p` 是行、`q` 是列，后四次反过来，正负号取遍四种。扇区之间只共用坐标轴和对角线上的格子，任何一个扇区看得见就算看得见，所以八次的先后不影响结果。

### 一个扇区

`scanSector` 先清空障碍，然后 `p` 从 1 到距离，逐行处理：[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#scanSector)

1. `dq2` 是 0.5 除以 `p`，是半格的宽度。`pp` 是表里这一行最多到第几格。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#scanSector:77-79)
2. `q` 从 0 到 `pp`（含）。格子的列是 `cx + q * m1 + p * m3`，行是 `cy + p * m2 + q * m4`。不在地图里就跳过，既不算看见，也不算障碍。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#scanSector:82-85)
3. 算三个斜率：中间 `a0` 是 `q / p`（小数除法），两边 `a1`、`a2` 是 `a0` 减去、加上 `dq2`。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#scanSector:87-89)
4. 三个斜率全都被挡住才算看不见；只要有一个没被挡住，就把格子设成真。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#scanSector:93-97)
5. 不管这一格看不看得见，只要它挡视线，就把 `a1` 到 `a2` 加进障碍。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#scanSector:99-101) 所以墙本身看得见，墙后面看不见。
6. 一行处理完，调用 `nextRow`，这一行的障碍从下一行起才起作用。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#scanSector:106-106)

中心格子挡不挡视线没有影响，因为 `p` 从 1 开始。

### 障碍的记录

私有的嵌套类 `Obstacles` 存一组斜率区间，`a1`、`a2` 两个数组存两端。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#Obstacles,a1,a2) `length` 是已有的个数，`limit` 是前面各行一共有几个。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#length,limit)

- `reset` 把两个数都清零。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#reset)
- `add( o1, o2 )`：本行已经加过（`length` 大于 `limit`），而且 `o1` 小于等于最后一个区间的右端时，把最后一个区间的右端改成 `o2`；否则新加一个。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#add) 只和本行的最后一个合并，不和前面行的合并。
- `isBlocked( a )` 只查前 `limit` 个，两端都含。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#isBlocked)
- `nextRow` 把 `limit` 设为 `length`。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#nextRow)
- 数组长度 `SIZE` 是上限加 1 的平方，除以 2 取整。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#SIZE) 即使一个扇区里每一格都单独成为一个障碍，总数也小于这个长度，不会越界。

### 单精度会影响结果

斜率和区间两端都是单精度的 `float`，比较大小用的也是它们。相邻两格的边界在数学上相等，算出来却可能差一点；差的方向决定两个区间合不合并，和正好落在边界上的斜率算不算被挡住。改用双精度时，少数地形下看得见的格子会不同。

例子：距离是 8 的一个扇区里，挡视线的只有 `(p, q)` 是 (3, 2) 和 (4, 4) 的两格。用单精度，(6, 5) 看不见；用双精度，(6, 5) 看得见。

[技术选型](../../architecture/tech-stack.md)规定一般不模拟单精度，要和原版逐位一致的行为单独处理。这里就是一处：差的不是末位，而是看得见哪些格子，会影响怪物发现英雄和玩家看到的地图。所以 `ShadowCaster.ts` 给四处加 `Math.fround`，和原版逐格一致：`0.5 / p`、`q / p`、`a0 - dq2`、`a0 + dq2`。`rounding` 表原版就用双精度算，不加。

## 法杖共同的地方

- 每种法杖都在初始化块里设名字，覆盖 `onZap` 和 `desc`，除魔弹法杖外都覆盖 `fx`。没有一种多存存档字段。
- 下面写的“打到的格子”是 `onZap` 的参数，由 `Ballistica.cast` 返回。`power()` 是计入力量之戒的强度，`level()` 是法杖自己的等级。
- 朝紧挨着的墙施放时，打到的格子是英雄自己的位置，`distance` 是 1，见[几种特殊的输入](#几种特殊的输入)。
- 造成伤害时，除闪电法杖外，伤害来源都是法杖对象自己，免疫和抗性按它的类判断。原版只用到两种：火焰元素免疫火焰法杖，眼魔和矮人国王抵抗瓦解法杖。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#IMMUNITIES,L98-L104) [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#RESISTANCES,L153-L158) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#RESISTANCES,L213-L219)
- 死于自己的法杖，记录死因时用的是 `name` 字段，不是 `name()`。[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap:68-71)
- 随机造法杖按 `Generator` 的次序和权重；分配外观按 `Wand` 里表的次序。两张表的次序不同，不能共用。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L113-L127) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#wands)
- 法杖匠的任务直接造对象：先从雪崩、瓦解、火焰、闪电、毒里挑一根，再从狂乱、闪现、再生、减速、触及里挑一根，每根都随机升级后再升一级。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:216-252)
- 读旧存档时，触及法杖有两个别名。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:50-52) [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:120-122)

## 每种法杖

### WandOfAmok：狂乱

[WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#WandOfAmok,desc)

- 格子上是英雄：加眩晕，时长来自 `Vertigo.duration`，受元素之戒影响。是别的角色：加狂乱，时长是固定值加 `power()`。没有角色：只提示什么也没发生。[WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#onZap)
- 用的是 `Buff.affect` 带时长的重载，已有这个状态时时长累加。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#affect:79-83) 免疫狂乱的怪物挂不上状态，也没有提示。
- 紫色飞弹。[WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#fx) 不取随机数。

### WandOfAvalanche：雪崩

`hitChars` 是假，穿过角色，直到撞墙或挡视线的格子。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#WandOfAvalanche,desc,L45-L48) 土色飞弹。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#fx)

1. 放声音，算 `power()`。把 `Ballistica.distance` 改小，但后面没有代码读它，雪崩的射程因此没有上限。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:53-57)
2. 范围是 1 加强度除以 3 取整，以打到的格子为中心，在不是实心的格子上算步数。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:59-60)
3. 按编号从小到大遍历全图，直接读 `PathFinder.distance`。遍历途中它可能被重算，见[按范围起作用](path-finding.md#按范围起作用)。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:63-67)
4. 有步数的格子上有角色：先取一个随机数算伤害，离中心越近上限越高；还活着时再取一个随机数决定要不要麻痹，越近越容易；要麻痹时再取一个随机数作时长，用 `Buff.prolong`，不累加。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:69-78)
5. 然后踩一次这个格子：活着的怪物用 `mobPress`，英雄用 `press`，没有角色或角色已经死了用不带角色的 `press`。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:80-88) 不看角色会不会飞，所以会飞的怪物也触发陷阱；英雄飘浮在裂谷上被波及时会掉下去。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:624-627) 不带角色的 `press` 也不只触发陷阱：炼金锅当场炼成，井水作用于井里的物品，还会踩倒高草、开门、触发植物。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:689-720) [Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#transmute) [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affectCell)
6. 看得见的格子放碎石，是水时加涟漪，并更新震屏的强度。震屏写在循环里，每个格子都调用一次，只有最后一次起作用。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:90-101)
7. 遍历完以后，英雄死了就记录死因。英雄中途死了，循环照样跑完。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:104-107)

英雄站在范围内就会被砸到，不限于打到自己的格子。

### WandOfBlink：闪现

[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#WandOfBlink,desc)

- `fx` 放白色飞弹，同时把英雄的精灵藏起来；`onZap` 里再显示。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#fx,onZap:48-48)
- 落点：`distance` 大于强度加 4 时，取 `trace[强度 + 3]`；否则格子上有角色、而且 `distance` 大于 1 时，退一格到 `trace[distance - 2]`；其余就是打到的格子。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#onZap:40-46) 朝紧挨着的墙施放时留在原地，充能照样用掉，脚下的格子也会再踩一次。
- 定好落点以后依次是：显示精灵、`appear`、`Dungeon.observe`。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#onZap:48-50)
- 公开的静态方法 `appear` 让一个角色出现在某一格：中断移动动画，调用角色的 `move`，把精灵放过去，没有隐形时淡入，放光点和声音。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear) `move` 会踩格子，所以可能触发陷阱、掉进裂谷。
- `appear` 移动的是第一个参数，`onZap` 传的是 `Dungeon.hero`。别处的调用：
  - 怪物：[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon:183-183) [Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#blink:101-101) [SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:79-84)
  - 镜像：[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#L59) [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#L61)
  - 英雄或护甲的主人：[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero:69-71) [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:134-136) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#L101) [Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#L50-L52)
  - 传送卷轴、返回信标、盗贼护甲、位移刻印这四处，在 `appear` 之后又对落点显式调用一次 `press`，所以角色飘浮时也触发陷阱，不飘浮的英雄会踩两次。`WandOfBlink.onZap` 没有这第二次。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero:70-70) [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:135-135) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#L104) [Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#L51)
  - 进入场景时，复活和返回两种情况：[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:239-245)

### WandOfDisintegration：瓦解

`hitChars` 是假。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#WandOfDisintegration,desc,L38-L41)

- 射程由私有的 `distance()` 给出，用的是 `level()`，不是 `power()`，所以力量之戒不加射程，损坏的法杖射程也不变。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#distance)
- `fx` 从英雄画射线到射程内的最后一格，马上回调，不等动画。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#fx) 施放的声音在射线里，这里不另外放。[DeathRay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java#DeathRay:51-51)
- `onZap` 先把 `Ballistica.distance` 限制到射程，再从 `trace` 第 1 项起逐格处理：有角色就记进列表；关着的门和告示牌被摧毁，高草变成草；每格放粒子，粒子个数取一个随机数。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#onZap:50-80) 地形变了就重算视野。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#onZap:82-84)
- 弹道遇到第一个挡视线的格子就停，所以一次最多打掉一扇门或一片高草，而且是最后一格；射线不会穿过它。
- 沿途走完才算伤害：强度加上打中的个数作为等级，下限等于它，上限按它的平方除以 3 取整增长。列表里每个角色依次用 `NormalIntRange` 取一次伤害，再取一个随机数定粒子个数。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#onZap:86-93)
- 从第 1 项开始，所以伤不到自己。朝紧挨着的墙施放时什么也不发生。

### WandOfFirebolt：火焰

[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#WandOfFirebolt,desc) 火焰飞弹。[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#fx)

1. 沿途的格子，不含起点和最后一格，可燃的就放一点火。[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap:51-56)
2. 打到的格子不管可不可燃都放火。[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap:58-58) 朝紧挨着的墙施放时，火放在自己脚下。`Fire` 覆盖了 `seed`，已经有火的格子不会叠加。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#seed)
3. 格子上有角色：取一个随机数算伤害，上限按强度的平方增长；然后挂上燃烧并重设时长，放粒子。[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap:60-66) 角色已经被这一下打死，也会挂上燃烧，等燃烧自己行动时再去掉。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:106-108) 那一次行动在去掉以后没有返回，后面的在脚下放火、花时间照样执行。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:110-124)
4. 打到的是自己而且死了，记录死因。[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap:68-71)

火焰元素免疫这根法杖，伤害是 0；它也免疫燃烧，状态挂不上，不会因此回血。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#immunities) [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#attachTo:30-32)

### WandOfFlock：羊群

[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#WandOfFlock,desc) 羊毛飞弹。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#fx) `onZap` 自己不取随机数。

1. 羊的数量 `n` 是强度加 2。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:47-49)
2. 格子上有角色、而且 `distance` 大于 2 时，中心退一格。这里是大于 2，闪现法杖是大于 1。`distance` 正好是 2 时退一格就是英雄自己，所以中心留在那个角色身上。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:51-53)
3. 能走或要避开的格子可以放羊，去掉所有角色的位置，从中心向外算步数，上限是 `n`。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:55-62)
4. 当前步数 `dist` 从 0 开始；中心有角色时，中心不能放，从 1 开始。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:63-68)
5. 对每一只羊：按编号从小到大找第一个步数等于 `dist` 的格子，造一只羊放上去，踩一次格子，放粒子，把这一格改成整数最大值，再放下一只。找不到就把 `dist` 加 1 再找。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:72-93)

容易写错的是第 5 步的内层循环，它是先执行、后判断的 `do … while`，`dist` 在各只羊之间共用。`dist` 加到 `n` 时内层循环结束，这一只羊没有放，名额用掉；下一只仍会先找一遍步数等于 `n` 的格子，找得到就放。

羊的寿命是强度加 3，`mobPress` 可能让羊立刻掉进裂谷或触发陷阱。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap:70-70,onZap:78-86)

### WandOfFlock.Sheep：羊

`Sheep` 是公开的静态嵌套类，继承 `NPC`，只由羊群法杖造。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#Sheep) 不参战、经验为 0 这些来自 [NPC](mobs-and-npcs.md#npc默认不参战的角色)。

- 初始化块设名字和精灵的类。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#L111-L114)
- `act` 第一次执行时，花掉寿命加一个小的随机时间；第二次执行时血量设 0，调用 `destroy`，精灵播放死亡。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#act) [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#lifespan,initialized) 它不调用父类的 `act`，不更新视野；直接 `destroy` 而不是 `die`，所以没有掉落和死亡提示。
- 不受伤害。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#damage) 说明文字：[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#description)
- 互动时随机挑一句叫声，取一个随机数，不花英雄的时间。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#interact,QUOTES)
- `lifespan` 和 `initialized` 都不写进存档。读档后到了行动的时刻，它当作第一次执行，寿命是 0，只再多留那一小段随机时间才消失。

### WandOfLightning：闪电

[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#WandOfLightning,desc) 伤害全部在 `fx` 里算完，`onZap` 只检查英雄有没有死。[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#fx,onZap)

- 三个字段只在一次施放里有用：`affected` 是已经打过的角色，`points` 和 `nPoints` 是闪电经过的格子。[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#affected,points,nPoints)
- `fx`：第一个点是英雄的位置。格子上有角色时，清空 `affected`，取一个随机数算伤害，调用 `hit`；没有角色时，把这一格加进点里。最后把点交给闪电效果，播完回调。[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#fx:92-108)
- `hit` 是递归的：[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#hit)
  1. 伤害小于 1 就返回，不记点。
  2. 是英雄就震屏；记进 `affected`；造成伤害，站在水里又不会飞的翻倍。伤害来源是陷阱用的 `LightningTrap.LIGHTNING`，不是法杖。[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#hit:64-69) 抵抗闪电的怪物和元素之戒因此有效。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#LIGHTNING,Electricity)
  3. 放粒子，记下位置。
  4. 找周围八格里没打过的角色。有的话，先取一个随机数挑一个，再取一个随机数算下一个的伤害，范围是这次伤害的一半到这次伤害，不含上限，翻倍不带过去；然后递归。[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#hit:76-86)
- 英雄站在被打中的角色旁边，也会被传到。
- `points` 长度固定，没有检查越界。伤害每传一次至少少 1，等级很高、又有近二十个角色连成一片时才会越界，原版会抛错。
- 英雄在 `fx` 里就死了，死因要等闪电播完才记录。

### WandOfMagicMissile：魔弹

法师开局自带的法杖。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initMage:147-150) [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#WandOfMagicMissile,desc) 它不参加外观分配，图写死，初始充能比别的多，种类永远已知；`setKnown` 是空的，所以也不触发徽章检查。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#L52-L55,initialCharges,isKnown,setKnown) 随机生成的权重是 0。飞弹用基类的。

- `onZap`：有角色时取一个随机数算伤害，放粒子；打到自己而且死了，记录死因。没有角色时没有任何提示。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#onZap)
- 等级大于 0 时多一个动作：拆掉这根法杖，给另一根法杖升一级。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#actions,AC_DISENCHANT) 不管它原来几级，都只升一级。
- `execute` 收到这个动作：装备着就直接清空武器格，否则从背包取出，用 `disenchantEquipped` 记住是哪一种；设 `curUser`，打开背包选法杖。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#execute,disenchantEquipped,TXT_SELECT_WAND) 不设 `curItem`。
- `itemSelector` 是每个对象各有一个的监听者：[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#itemSelector)
  - 选了：声音、两种粒子、日志、升级、花时间，最后检查物品等级的徽章。日志在升级之前，用的是升级前的名字。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#onSelect:131-140) [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#TXT_DISENCHANTED,TIME_TO_DISENCHANT)
  - 没选：放回武器格或背包，不花时间。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#onSelect:142-149)
- 装备着拆掉时没有停止充能，`Charger` 还挂在英雄身上，给已经不存在的法杖充能，到读档为止。取消时放回武器格，充能没断过，所以不用再调用 `activate`。从背包取出的那种会停止充能，放回时重新开始。

### WandOfPoison：毒

[WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#WandOfPoison,desc) 毒飞弹。[WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#fx)

- 有角色就挂上中毒，把剩余时间设成“固定值加强度”乘以 `Poison.durationFactor`。`set` 是覆盖，不是累加，所以可能把更长的中毒改短。没有角色只提示。[WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#onZap) [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#set,durationFactor)
- 对自己也有效。不取随机数。死因由中毒自己记录。

### WandOfReach：触及

`hitChars` 是假。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#WandOfReach,desc,L47-L50) 力场飞弹。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#fx)

射程是 `distance` 和强度加 4 里较小的。从 `trace` 第 1 项起逐格处理，遇到角色或物品堆就结束：[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:55-97)

1. 有角色：加入一个 `Swap`，和英雄换位，延迟是 -1，让它最先行动。换位在动画之后才发生。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:64-68) [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish) 商人、首领也照样换。
2. 有物品堆：普通的堆取走最上面一件；箱子、伪装的箱子、坟墓、骨堆直接打开；出售的、上锁的、水晶的、隐藏的什么也不做。不论哪种都结束。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:70-86)
3. 都没有：用不带角色的 `press` 踩一次，触发陷阱和植物、踩倒高草、开门。这一格原来是开着的门，就关上；否则是水就放涟漪。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:88-94)
4. 记下地形变没变，变过就在最后重算视野。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:96-101) `before` 是在 `press` 之前读的。

`transport` 取走物品：调用 `doPickUp`；成功时提示，露珠不提示，已知的升级、附魔、力量、神力用醒目的颜色；失败就掉在英雄脚下。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#transport,TXT_YOU_NOW_HAVE) `doPickUp` 花一次捡起的时间，之后 `wandUsed` 再花一次施放的时间，两次都会结束回合。

### WandOfRegrowth：再生

[WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#WandOfRegrowth,desc) 叶子飞弹。[WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#fx) 不取随机数。

- 沿途的格子，不含起点和最后一格，是空地、余烬、带装饰的空地的变成草。[WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#onZap:42-56)
- 打到的格子是上面三种，或者草、高草时，放再生气体，量和强度成正比；否则提示什么也没发生，即使沿途已经长了草。[WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#onZap:58-71)

### WandOfSlowness：减速

[WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#WandOfSlowness,desc) 减速飞弹。[WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#fx)

有角色就加减速，时长是 `Slow.duration` 除以 3 再加强度，是小数除法，已有时累加。没有角色只提示。[WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap) [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#duration) 不取随机数。

### WandOfTeleportation：传送

[WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#WandOfTeleportation,desc) 冷光飞弹。[WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#fx)

- 打到自己：再设一次已知，调用传送卷轴的 `teleportHero`。[WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#onZap:41-44)
- 打到别的角色：调用 `randomRespawnCell`，得到 -1 就再试，最多调用 11 次；一直是 -1 就提示不能传送。首领层等总是返回 -1，见[随机取格子](levels-and-rooms.md#随机取格子)。[WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#onZap:48-59)
- 取到位置后直接写 `pos`，放好精灵，按看不看得见设显示。[WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#onZap:63-66) 不调用 `move`：不踩新的格子，离开的门不会关。占位的数组也没有更新，要等下一次选行动者时重建，这之前 `findChar` 查旧位置仍得到它。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:176-188)
- 没有角色只提示。[WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#onZap:70-74)

## 容易写错的地方

- 整数除法都要截断：弹道的 `dA / 2`，雪崩的范围，瓦解的伤害上限，闪电的两处除以 2，魔弹的粒子个数。减速的除以 3 和视野的斜率是小数除法。
- `Ballistica.distance` 是格子个数，不是步数；最后一格的下标是 `distance - 1`。
- 火焰和再生的沿途循环到 `distance - 1` 之前为止，不含最后一格；瓦解和触及包含最后一格。
- `trace` 会留着以前的内容，读越界在 TypeScript 里也不报错，读之前要确认下标小于 `distance`。
- `Random.Int( a, b )` 不含上限，`IntRange` 含上限，各处不能互换。
- 闪电里两个随机数写在同一次调用的参数里，先挑角色，再算伤害。
- 闪电把 `points` 和个数交给画面时，要传当时的副本，数组下次施放会重用。
- 羊群先遍历所有行动者去掉角色的格子，再算步数；步数数组边读边改。

## 原版行为的问题

先照原版移植，要改的话单独提交。

- 雪崩改小了 `Ballistica.distance` 却没有用它，看起来是想限制射程。[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:57-57)
- 雪崩触发闪电陷阱把英雄电死时，陷阱记录一次死因，雪崩最后又记录一次，没有安卡时排行榜会多出一条。这个陷阱的伤害总比当前血量小，只有英雄挨过雪崩以后正好剩 1 点血时才会被电死。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:47-49) [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:104-107) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit)
- 英雄飘浮时被自己的雪崩波及，脚下是裂谷就会掉下去。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:624-627)
- 眩晕时闪现到相邻的格子，`move` 会改走随机的一格，或者不动，精灵却放在原定的落点，画面和实际位置不一致。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:476-481) [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:64-65)
- 装备着的魔弹法杖拆掉以后，充能的效果还留在英雄身上。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#execute:88-91)
- 选另一根法杖的窗口开着时存档，魔弹法杖已经取出，会丢掉。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#execute:88-98)
- 羊的寿命不存档。[WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#lifespan,initialized)

## 网页版要处理的地方

写法照[游戏逻辑的代码怎么写](../../architecture/logic-core.md)。

**已经定下的接口：**

- `Ballistica` 的 `trace` 和 `distance` 是类的静态字段，`distance` 要能被外面改写，瓦解和雪崩两种法杖会改它。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#trace,distance)
- `ShadowCaster.castShadow` 收的 `fieldOfView` 是可写的 `boolean[]`，结果直接写进去。[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow)
- 魔弹法杖没有登记外观，用 `ItemStatusHandler` 新增的 `has(item)` 判断，不再靠捕获异常，见[各种戒指和外观分配调研](rings-list.md#网页版要处理的地方)。
- 雪崩和羊群每次都从 `PathFinder.distance` 现读，走不到的格子用 `PathFinder.UNREACHABLE` 表示，读到 `undefined` 要抛错。

**要等画面或玩家的：**

- 除瓦解以外的法杖都等飞弹或闪电播完才做 `onZap`；瓦解不等。
- 魔弹法杖拆解时等玩家选法杖，可以取消。
- 触及法杖的换位等动画播完，由 `Swap` 这个行动者完成。`Swap` 在 `effects` 包，却改位置、踩格子、重算视野，这些是规则。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish:67-93)

**会引回父类的 import：**

- `Wand` 的表列出 12 个子类，子类又继承 `Wand`。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#wands)
- `WandOfBlink.appear` 是静态的通用方法，怪物、陷阱、护甲刻印、卷轴、场景都因此 import `WandOfBlink`，连带引入 `Wand`、`Item`。它不依赖法杖的任何成员，网页版仍然留在 `WandOfBlink` 里；底层文件用 `classOf('WandOfBlink')` 取。
- `WandOfTeleportation` 用 `ScrollOfTeleportation` 的方法和文字，后者又用 `WandOfBlink`。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#TXT_NO_TELEPORT,teleportHero)
- `WandOfReach` 按类判断露珠和四种卷轴、药水；`WandOfMagicMissile` 用 `ScrollOfUpgrade` 的静态方法放粒子。[ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#upgrade)
- `Ballistica` 用 `Actor.findChar` 和 `Level` 的数组，`Actor`、`Level` 又经过别的类用到它；`ShadowCaster` 和 `Level` 互相引用。

**加载时就取别的类或值的静态字段：**

- 火焰元素、眼魔、矮人国王的免疫和抗性集合，加载时就取法杖的类。
- `Ballistica.trace`、`ShadowCaster` 的尺寸，加载时就读 `Level` 的常量。网页版从 `LevelGrid` 取。

**规则和画面混在一起的：**

- 闪电的伤害写在 `fx` 里；闪现在 `fx` 里藏起精灵。
- 瓦解的粒子个数在规则里取随机数，每格一次、每个角色一次。网页版在事件里写范围，由画面取，规则的随机数因此比原版少取这几次。
- 选法杖的条件写在背包窗口里。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:392-392)

**存档里的类名：** 13 种法杖和 `Sheep` 都会写进存档；触及法杖有两个旧名。

## 可以并行移植的小组

各组都要等 `Wand`、`Actor`、`Char`、`Level` 的接口定好。雪崩、闪现、瓦解、火焰、羊群、触及、再生直接读 `Ballistica` 的 `trace` 或 `distance`，所以弹道最先做；除此以外各组之间没有依赖。

| 组 | 文件 | 另外要先有的 |
| --- | --- | --- |
| 弹道和视野 | `Ballistica`、`ShadowCaster`，2 个 | 地图尺寸和标志数组、`Actor.findChar` |
| 只加状态 | `WandOfAmok`、`WandOfPoison`、`WandOfSlowness`，3 个 | 对应的四种状态 |
| 直接伤害 | `WandOfMagicMissile`、`WandOfFirebolt`、`WandOfLightning`、`WandOfDisintegration`，4 个 | 燃烧、火、闪电陷阱的伤害来源、`ScrollOfUpgrade.upgrade`、`Badges` |
| 按范围 | `WandOfAvalanche`、`WandOfFlock`（含 `Sheep`）、`WandOfRegrowth`，3 个 | `PathFinder`、`NPC`、再生气体 |
| 移动 | `WandOfBlink`、`WandOfTeleportation`、`WandOfReach`，3 个 | 传送卷轴、`Swap`、`Heap`、`Dewdrop`、升级和附魔卷轴、力量和神力药水 |

移动这一组有先后：先做 `WandOfBlink.appear`，它有十几处调用；再做传送卷轴，它调用 `appear`；最后做 `WandOfTeleportation`，它调用传送卷轴的方法。
