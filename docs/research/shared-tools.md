# 共享小工具调研

本单元覆盖 `PD-classes` 的 `com.watabou.utils` 下 `Point`、`PointF`、`Rect`、`Graph`、`Signal`、`Callback`，以及 `pixel-dungeon` 的 `com.watabou.pixeldungeon.utils.BArray`。这些类只依赖 Java 标准库、Android 的 `FloatMath` 或自身；其中 `Graph` 通过嵌套的 `Node` 接口与游戏里的 `Room` 等对象交互。下面按机制记录原版的行为与容易漏掉的语义。

## Point：整数坐标点

- `Point` 持有两个可变的公开 `int` 字段 `x`、`y`，提供无参、`(int, int)` 和从另一个 `Point` 复制三种构造方式，无参构造保留字段默认值。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point:25-36)
- 两个 `set` 重载都原地修改 `x`、`y` 并返回 `this`，所以可以连续调用；`clone` 则返回一个新的 `Point` 副本。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point:38-52)
- `scale(float)` 用浮点因子乘两个整数坐标，再按 Java 的窄化转换写回 `int`；`offset` 的整数与 `Point` 两个重载同样原地修改并返回 `this`。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point:54-70)
- `equals` 用 `instanceof Point` 判断参数，比较两个字段是否都相等；非 `Point` 对象返回 `false`，因此 `Point` 的子类也可以与基类坐标相等。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point:72-80)

## PointF：浮点坐标点

- `PointF` 持有可变的公开 `float` 字段 `x`、`y`，并提供空构造、`(float, float)`、复制 `PointF` 以及从 `Point` 转换的构造。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:33-49)
- 类中定义 `PI`、`PI2`、`G2R` 三个 `float` 常量，后两者由 `PI` 直接计算。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:26-28)
- `clone` 返回新实例；`scale(float)` 和 `invScale(float)` 把乘、除的结果直接赋回字段并返回 `this`，没有检查除数为零。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:51-65)
- `set` 有三个重载：设置 `(x, y)`、复制另一个 `PointF`、把单个值同时赋给 `x` 和 `y`；它们都修改自身并返回 `this`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:67-83)
- `polar(a, l)` 用 `FloatMath.cos`、`FloatMath.sin` 计算并写回坐标；`offset` 的两个重载和 `negate` 都原地修改并返回 `this`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:85-107)
- `normalize` 先取 `length()` 再分别除以它，没有零长度保护；`floor` 实际上是用 `(int)` 强转截断到零方向，而不是向下取整，并返回新的 `Point`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:109-118)
- `length`、`distance` 使用 `FloatMath.sqrt`；`sum`、`diff`、`inter` 是返回新 `PointF` 的静态运算，其中 `inter` 按参数 `d` 在两点间线性插值；`angle` 用双精度 `Math.atan2` 计算后转成 `float`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:120-144)
- `toString` 直接拼接 `x`、字符串 `", "` 和 `y`，因此输出遵循 Java 的 `float` 文本格式。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:146-149)

## Rect：半开区间的整数矩形

- `Rect` 持有可变的公开 `int` 字段 `left`、`top`、`right`、`bottom`，提供空构造、复制构造和四边构造；`width`、`height`、`square` 都由边界直接相减得到。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect:27-52)
- 两个 `set` 重载原地写入边界并返回 `this`；`set` 从另一个 `Rect` 复制时调用四参重载。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect:54-64)
- `isEmpty` 把宽或高小于等于零都视为空；`setEmpty` 把四条边都设为零并返回 `this`。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect:66-73)
- `intersect` 返回新的 `Rect`，分别取两组左右、上下边界的最大值和最小值，不把反向边界归一化，所以无交集时结果可能仍是“反向”的空矩形。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect:75-82)
- `union(x, y)` 在当前矩形为空时直接调用 `set(x, y, x + 1, y + 1)`，会整体重置原来的边界；非空时根据点是否在左/上边界外或右/下边界外扩展单条边，并始终保持右、下边界加一的半开形式，最后返回 `this`。`union(Point)` 转调这个实现。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect:84-104)
- `inside` 使用左闭右开、上闭下开的半开边界判断；`shrink(d)` 返回四边各向内收缩的新矩形，单参 `shrink()` 等同于向内收缩一，不限制最小尺寸，可能得到空矩形。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect:106-116)

## Graph：在 Node 图上做距离图与路径重建

- `Graph.Node` 定义成对的距离读写、价格读写方法，以及返回 `Collection<? extends Node>` 的 `edges`；`setPrice` 遍历集合并对每个节点写入同一个价格。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph:27-31) [Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Node:92-102)
- `buildDistanceMap` 先把传入 `nodes` 中每个节点的距离重置为整数最大值，再建立一个先进先出队列，把 `focus` 的距离置零并放入队列；从 `focus` 出发，即使 `focus` 不在 `nodes` 集合里也会被遍历。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph:33-41)
- 弹出节点后，距离取该节点当前值，边长取该节点自己的 `price()`（不是边节点的价格）；只有边的当前距离严格大于当前距离加价格时才更新并重新入队。由于没有已访问集合，节点可能多次入队，而且遍历可以到达并修改不在 `nodes` 里的节点。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph:42-56)
- `buildPath` 的 `nodes` 参数在实现中没有被使用；它从 `from` 开始，用引用比较 `room != to` 判断是否到达终点。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph:59-65)
- 每一步以当前节点的距离作为初始最小距离，按 `edges()` 的遍历顺序寻找距离严格更小的边节点，遇到更小值才替换，因此距离相同的节点保留先遍历到的那个。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph:66-76)
- 找不到更小距离的邻居时 `buildPath` 直接返回 `null`，丢弃已经收集的局部路径；找到时把选中的边节点加入路径并把当前节点移过去，返回值不包含 `from`、包含 `to`，若 `from == to` 则返回空列表。边节点被强制转换成泛型 `T`，源码没有检查它的实际类型。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph:77-90)

## Signal：可取消的监听器分发

- `Signal` 维护一个监听器链表、一个取消标记和一个栈模式标记；无参构造等价于传入 `false`，构造参数决定使用普通顺序还是栈顺序。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Signal:30-36)
- `add` 先检查监听器是否已在链表中，重复添加会被忽略；新监听器在栈模式下加到链表头，否则加到链表尾。`remove` 调用链表的 `remove` 只移除一个相等监听器，`removeAll` 清空，`replace` 先清空再添加，`numListeners` 返回当前数量。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Signal:38-63)
- `Listener` 是带一个 `onSignal(T)` 方法的嵌套接口。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Listener:89-91)
- `dispatch` 先把当前监听器复制成快照，再把取消标记重置为 `false`，然后按快照顺序处理监听器；每个监听器在调用前还会再次检查是否仍在原链表中，因此分发期间被移除的监听器会被跳过。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Signal:65-73)
- 每次调用监听器后检查取消标记，一旦为真立即返回，剩余监听器本轮不再收到通知但仍留在链表中；分发期间新增的监听器不在快照中，本轮不会收到通知。`cancel` 只是把标记置真，分发开始时会重置，因此分发前调用 `cancel` 对下一次分发无效，分发结束后标记也不会自动恢复。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Signal:74-87)

## Callback：无参数回调接口

- `Callback` 只有一个无参数、无返回值的 `call` 方法，不包含其他状态或约定。[Callback.java](/pd.ignore/original/PD-classes/com/watabou/utils/Callback.java#Callback:20-24)

## BArray：布尔结果数组运算

- `and`、`or`、`not` 根据第一个长度参数数组的长度逐项计算，`result` 为 `null` 时新分配同长度布尔数组，否则直接写入传入数组；三者都返回 `result` 本身，且只写 `0` 到 `a.length - 1`。[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#BArray:22-65)
- `is` 和 `isNot` 把整数数组逐项与单个值比较后写入布尔数组；`isOneOf` 和 `isNotOneOf` 对每项依次扫描可变参数，匹配后立即 `break`。可变参数为空时，`isOneOf` 全部为假、`isNotOneOf` 全部为真；若传入的 `result` 比 `a` 长，末尾未被覆盖的元素保持不变。[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#BArray:67-139)
- 源码没有对数组做额外的越界或空值检查：第二个输入数组更短或参数数组本身为空时，会按 Java 的数组访问与解引用语义报错；传入 `result` 更短时也会在写入越界时失败。[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#BArray:22-139)

## 数值语义备注

- 原版中 `Point`、`Rect` 等使用 Java `int` 运算，`Point.scale` 和 `PointF.floor` 通过显式/隐式强转截断到整数；Java 的整数加乘溢出按补码回绕。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point:54-58) [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:116-118)
- 原版 `PointF` 的坐标和多数几何计算基于 Java `float`，而 `angle` 先使用双精度 `atan2`；Android 的 `FloatMath` 是单精度数学方法。移植到 JavaScript 的 `number`（双精度）后，中间舍入和字符串格式可能与原版有最后一位差异，需作为待定项确认。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#L20-L21) [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:85-89) [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF:142-149)
