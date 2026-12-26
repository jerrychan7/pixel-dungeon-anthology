# 随机数、数学运算、稀疏数组与时钟调研

本文覆盖引擎 `com.watabou.utils` 下的 `Random`、`ColorMath`、`GameMath`、`SparseArray`、`SystemTime`。前两节讲随机数，后面各类各一节，最后写网页版放在哪里、怎么拆。

## Random：取一个随机数

- `Random` 只有静态方法，没有字段，也不能设种子；所有随机数都来自 `Math.random()`，它返回大于等于 0、小于 1 的双精度数。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Random)
- `Float` 有三个重载：`(min, max)` 返回 `min` 加上随机数乘以两者之差，`(max)` 返回随机数乘以 `max`，无参返回随机数本身；三者都先用双精度算，再转成单精度。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Float:25-27) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Float:29-31) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Float:33-35)
- 转成单精度时可能向上舍入，所以原版的 `Float(max)` 有极小的概率正好等于 `max`。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Float:29-31)
- `Int(max)` 返回 0 到 `max - 1`；`max` 小于等于 0 时直接返回 0，不取随机数。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:37-39)
- `Int(min, max)` 不含 `max`，`IntRange(min, max)` 含 `max`。两者都不检查 `max` 是否小于 `min`：随机数乘以负的差以后，转成整数是向零截断，不是向下取整。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:41-43) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#IntRange:45-47)
- `NormalIntRange(min, max)` 两端都含，取两个随机数相加再除以 2，所以中间的值比两端更常出现。它每次取两个随机数。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#NormalIntRange)

## Random：从一组东西里挑

- `chances(float[])` 按权重挑下标：先求总和，用 `Float(sum)` 取一个值，再从头累加，返回第一个使“取到的值严格小于累加和”成立的下标。权重为 0 的项不会被选中。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#chances:53-72)
- 每次没有命中时都要先读下一项的权重，最后一项没命中时就会读越界。因此权重全为 0，或者取到的值因为舍入等于总和时，方法抛数组越界，走不到末尾的 `return 0`；空数组在读第一项时就抛错。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#chances:57-71)
- `chances(HashMap)` 用同样的办法按权重挑键，同样在全为 0 时越界抛错、在映射为空时抛错，走不到末尾的 `return null`。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#chances:74-98) 遍历顺序是 `HashMap` 的顺序；唯一的调用处用枚举常量当键。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:202-204) 遍历顺序只影响同一个随机数对应哪个键，不影响每个键被选中的概率。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#chances:79-95)
- `index(Collection)` 返回一个随机下标，集合为空时返回 0，不报错；拿这个下标去取元素才会报错。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#index)
- `oneOf(T...)` 和 `element(T[])` 从数组里取一个，数组为空时抛越界。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#oneOf) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#element:109-111) `element(T[], max)` 只在前 `max` 个里取，不检查 `max` 是否超过数组长度。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#element:113-115)
- `element(Collection)` 和数组版不同：集合为空时返回 `null`，而且不取随机数。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#element:117-123)
- `shuffle(T[])` 原地打乱：从头到倒数第二项，每项和自己或后面的随机一项交换。每一项都取一个随机数，换到自己时也取。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#shuffle:125-134)
- `shuffle(U[], V[])` 用同一组下标同时打乱两个数组，次数和范围只看第一个数组的长度；第二个更短时，会在换到越界的那一步抛错，此时前面的交换已经生效。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#shuffle:136-149)

## ColorMath：颜色插值

- `ColorMath` 只有静态方法。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#ColorMath) `interpolate(A, B, p)` 在 `p` 小于等于 0 时原样返回 `A`，大于等于 1 时原样返回 `B`；`p` 越大越接近 `B`。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#interpolate:22-28)
- 中间的情况把颜色拆成红、绿、蓝三个分量，各自线性插值后截断成整数，再拼回去。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#interpolate:38-44) 红色分量取的是右移 16 位后的全部高位，没有像绿、蓝那样只留 8 位，所以颜色里带透明度时，透明度会混进红色分量一起算。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#interpolate:30-36) 粒子传进来的是不带透明度的颜色。[PoisonParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/PoisonParticle.java#update)
- `interpolate(p, colors...)` 在多个颜色之间插值，两端的处理和上面一样。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#interpolate:47-52) 中间的情况用颜色个数乘 `p` 算出在哪一段，却用 `p` 乘以“颜色个数减一”、再取乘积的小数部分，当作段内的比例，两处用的个数不一致。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#interpolate:53-54) 因此 `p` 落在最后的“颜色个数分之一”里时，会读到最后一个颜色之后，抛越界。原版游戏代码没有调用这个重载。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#interpolate:47-55)
- `random(a, b)` 用一个 `Random.Float()` 当比例，在两个颜色之间插值。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#random) 调用它的都是粒子一类的画面代码，包括写在关卡类里的水滴粒子。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#WaterParticle)

## GameMath：速度与限制范围

- `GameMath` 只有两个静态方法。[GameMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/GameMath.java#GameMath) `speed(speed, acc)` 返回速度加上加速度乘以本帧经过的秒数 `Game.elapsed`；加速度为 0 时原样返回。[GameMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/GameMath.java#speed) 只有 `Visual.updateMotion` 调用它，那里已经把同一个 `Game.elapsed` 读进了局部变量。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#updateMotion)
- `Game.elapsed` 每帧更新一次，等于时间倍率乘以这一帧的毫秒数再换成秒。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#update)
- `gate(min, value, max)` 把值限制在两端之间，参数顺序是下限、值、上限。[GameMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/GameMath.java#gate) 它先比下限再比上限，所以下限大于上限时，小于下限的值得到下限。[GameMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/GameMath.java#gate:34-40)

## SparseArray：按整数键升序排列的映射

- 引擎的 `SparseArray` 继承安卓的 `android.util.SparseArray`，自己只加了两个方法：`keyArray` 按顺序返回全部键，`values` 按同样的顺序返回全部值。[SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#SparseArray) [SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#keyArray) [SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#values)
- 安卓的那个类按键的大小升序保存，和放进去的先后无关；取不存在的键得到 `null`，对已有的键再放一次会替换旧值。源码见 [android.util.SparseArray](https://github.com/aosp-mirror/platform_frameworks_base/blob/master/core/java/android/util/SparseArray.java)。
- `keyArray` 和 `values` 返回的是新数组、新列表，之后改动映射不影响它们。[SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#keyArray:25-32) [SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#values:34-41) 有的调用处一边遍历 `values()` 一边删除映射里的项，例如小恶魔商店关门时销毁货物，所以必须返回副本；删除发生在销毁方法里。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#destroy:355-362)[ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#L50-L62)
- `Actor` 和 `Speck` 不经过引擎的这个子类，直接用安卓的 `SparseArray`，其中 `Actor` 用 `clear` 清空全部角色。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#clear) 网页版只有一个 `SparseArray`，它们也用这一个。
- 游戏代码一共用到继承来的 `get`、`put`、`remove`、`delete`、`clear`、`size`、`valueAt`；其中 `size` 和 `valueAt` 用来按下标遍历地上的物品和植物。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:149-160)

## SystemTime：每帧更新一次的时钟

- `SystemTime` 有一个公开静态字段 `now`，`tick` 把它设成当前的毫秒时间戳。[SystemTime.java](/pd.ignore/original/PD-classes/com/watabou/utils/SystemTime.java#SystemTime,now,tick)
- 只有 `Game.onDrawFrame` 调用 `tick`，每帧开头一次（画面宽高为 0 时直接返回，不更新），所以同一帧里读到的 `now` 都一样。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onDrawFrame:193-204)
- 除了引擎自己，只有排行榜读它，用来给这一局的存档文件起名。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:60-60)

## 网页版放在哪里、怎么拆

五个类各自对应一个 TypeScript 文件，不拆开也不合并。放置依据是[架构骨架](../../architecture/boundaries.md#五个部分各管什么)。

| 类 | 目录 | 要改的依赖 |
|---|---|---|
| `Random` | `src/platform/` | 取随机数的函数由外面传入，默认用 `Math.random` |
| `SystemTime` | `src/platform/` | 用 `Date.now()` |
| `ColorMath` | `src/shared/` | `random` 不能 import `Random`，改成由调用方传入取随机数的函数 |
| `GameMath` | `src/shared/` | `speed` 不能 import `Game`，改成由调用方传入本帧经过的秒数 |
| `SparseArray` | `src/shared/` | 没有安卓的父类，继承来的方法里游戏用到的那几个自己实现 |

- 逻辑不能 import `Random` 和 `SystemTime`。第一个用到它们的逻辑单元声明随机数接口和时钟接口，启动时把实现交给逻辑。平台服务的类不 import 这些接口，只要方法对得上，TypeScript 就认为它实现了接口。
- 有两个重载要改名，因为 TypeScript 只看参数分不出是哪一个：
  - `Random.element(Collection)` 改叫 `elementOfCollection`。Java 的数组和列表在 TypeScript 里都是数组，而两者为空时一个抛错、一个返回 `null`。移植调用处时，要按原版传的是数组还是集合来选，例如从背包里随机取一件物品时，背包可能是空的。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#randomUnequipped)
  - `ColorMath.interpolate(p, colors...)` 改叫 `interpolateColors`。Java 靠单精度和整数区分两个重载，在 TypeScript 里都是 `number`。
- 逻辑和画面各用一个随机数实例。原版共用 `Math.random()`；网页版要用固定种子测试逻辑，如果画面也从同一个实例取数，粒子的多少就会改变逻辑取到的数。原版没有种子，分开以后各项概率不变。

- 逻辑里有两处随机不经过 `Random`，移植时也要改成用传入的随机数实例，否则固定种子以后结果仍然会变：划分房间直接用 `Math.random()`，改用 `Float()`；死亡时散落物品用 `Collections.shuffle`，改用 `shuffle`。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#L364-L364) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#L1203-L1203)

## 容易写错的地方

- `chances` 的两个重载没有命中时要抛错，不能返回 0 或 `null`。JavaScript 读越界得到 `undefined`，不会自己报错。权重里有 `NaN` 时原版同样一直不命中，最后抛错。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#chances:64-71) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#chances:90-97)
- `oneOf`、`element` 的数组版和 `shuffle` 的双数组版，越界时要抛错；`element` 的集合版为空时返回 `null`。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#oneOf,element,shuffle)
- 转成整数要用 `Math.trunc`，不能用 `Math.floor`：两个整数参数颠倒时，负数的结果不同。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:41-43) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#IntRange:45-47) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#NormalIntRange:49-51)
- 传给 `Int`、`IntRange`、`NormalIntRange` 的除法结果要先截断。原版是整数除法；网页版的这三个方法收到小数会抛错。
- 取随机数的次数要和原版一样：`NormalIntRange` 取两个，`Int(max)` 在 `max` 小于等于 0 时不取，`shuffle` 换到自己时也取。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#NormalIntRange:49-51) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:37-39) [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#shuffle:125-134)
- 稀疏数组不能直接用 `Map` 的遍历顺序，`Map` 按放入的先后排，原版按键升序。[SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#keyArray,values)
- 多个颜色的 `interpolate` 照原版移植，包括会越界抛错的那一段。[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java#interpolate:53-54)
