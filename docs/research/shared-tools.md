# 共享小工具调研

本单元覆盖 `PD-classes` 的 `com.watabou.utils` 下 `Point`、`PointF`、`Rect`、`Graph`、`Signal`、`Callback`，以及 `pixel-dungeon` 的 `com.watabou.pixeldungeon.utils.BArray`。这些类只依赖 Java 标准库、Android 的 `FloatMath` 或自身；其中 `Graph` 通过嵌套的 `Node` 接口与游戏里的 `Room` 等对象交互。下面按机制记录原版的行为与容易漏掉的语义。

## Point：整数坐标点

- `Point` 持有两个可变的公开 `int` 字段 `x`、`y`，提供无参、`(int, int)` 和从另一个 `Point` 复制三种构造方式，无参构造保留字段默认值。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point,x,y)
- 两个 `set` 重载都原地修改 `x`、`y` 并返回 `this`，所以可以连续调用。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#set) `clone` 则返回一个新的 `Point` 副本。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#clone)
- `scale(float)` 用浮点因子乘两个整数坐标，再按 Java 的窄化转换写回 `int`。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#scale) `offset` 的整数与 `Point` 两个重载同样原地修改并返回 `this`。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#offset)
- `equals` 用 `instanceof Point` 判断参数，比较两个字段是否都相等；非 `Point` 对象返回 `false`，因此 `Point` 的子类也可以与基类坐标相等。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#equals) 类里没有重写 `hashCode`。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#Point)

## PointF：浮点坐标点

- `PointF` 持有可变的公开 `float` 字段 `x`、`y`，并提供空构造、`(float, float)`、复制 `PointF` 以及从 `Point` 转换的构造。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PointF,x,y)
- 类中定义 `PI`、`PI2`、`G2R` 三个 `float` 常量，后两者由 `PI` 直接计算。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#PI,PI2,G2R)
- `clone` 返回新实例。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#clone) `scale(float)` 和 `invScale(float)` 把乘、除的结果直接赋回字段并返回 `this`，没有检查除数为零。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#scale,invScale)
- `set` 有三个重载：设置 `(x, y)`、复制另一个 `PointF`、把单个值同时赋给 `x` 和 `y`；它们都修改自身并返回 `this`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#set)
- `polar(a, l)` 用 `FloatMath.cos`、`FloatMath.sin` 计算，把 `x` 设为 `l * cos(a)`、`y` 设为 `l * sin(a)`，并返回 `this`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#polar) `offset` 的两个重载和 `negate` 都原地修改并返回 `this`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#offset,negate)
- `normalize` 先取 `length()` 再分别除以它，没有零长度保护。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#normalize) `floor` 实际上是用 `(int)` 强转截断到零方向，而不是向下取整，并返回新的 `Point`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#floor)
- `length`、`distance` 使用 `FloatMath.sqrt`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#length,distance) `sum`、`diff`、`inter` 是返回新 `PointF` 的静态运算，其中 `inter` 按参数 `d` 在两点间线性插值。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#sum,diff,inter) `angle` 用双精度 `Math.atan2` 计算后转成 `float`。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#angle)
- `toString` 直接拼接 `x`、字符串 `", "` 和 `y`，因此输出遵循 Java 的 `float` 文本格式。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#toString)

## Rect：半开区间的整数矩形

- `Rect` 持有可变的公开 `int` 字段 `left`、`top`、`right`、`bottom`，提供空构造、复制构造和四边构造；前两种都转调四边构造，空构造把四条边都设为 0。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#Rect,left,top,right,bottom) `width`、`height` 直接返回两条边界的差，`square` 返回这两个差的乘积。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#width,height,square)
- 两个 `set` 重载原地写入边界并返回 `this`；`set` 从另一个 `Rect` 复制时调用四参重载。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#set)
- `isEmpty` 把宽或高小于等于零都视为空。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#isEmpty) `setEmpty` 把四条边都设为零并返回 `this`。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#setEmpty)
- `intersect` 返回新的 `Rect`，分别取两组左右、上下边界的最大值和最小值，不把反向边界归一化，所以无交集时结果可能仍是“反向”的空矩形。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#intersect)
- `union(x, y)` 在当前矩形为空时直接调用 `set(x, y, x + 1, y + 1)`，会整体重置原来的边界；非空时，`x` 小于 `left` 就把 `left` 改成 `x`，否则 `x` 不小于 `right` 就把 `right` 改成 `x + 1`，`y` 对 `top`、`bottom` 同样处理，所以每个轴最多改一条边，右、下边界始终是不含在矩形内的那一条；最后返回 `this`。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#union:84-100) `union(Point)` 转调这个实现。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#union:102-104)
- `inside` 使用左闭右开、上闭下开的半开边界判断。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#inside) `shrink(d)` 返回四边各向内收缩的新矩形，不限制最小尺寸，可能得到空矩形；无参的 `shrink()` 调用 `shrink(1)`。[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#shrink)

## Graph：在 Node 图上做距离图与路径重建

- `Graph` 的三个方法都是静态方法，类型参数 `T` 都限定为实现 `Node` 的类型。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph) `Node` 是嵌套在 `Graph` 里的公开接口：`distance()` 读距离、`distance(int)` 写距离，`price()` 读价格、`price(int)` 写价格，`edges()` 返回 `Collection<? extends Node>`。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Node,distance,price,edges) `setPrice` 遍历 `List` 并对每个节点写入同一个价格。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#setPrice)
- `buildDistanceMap` 先把传入 `nodes` 中每个节点的距离重置为整数最大值，再建立一个先进先出队列，把 `focus` 的距离置零并放入队列；从 `focus` 出发，即使 `focus` 不在 `nodes` 集合里也会被遍历。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#buildDistanceMap:33-43)
- 弹出节点后，距离取该节点当前值，边长取该节点自己的 `price()`（不是边节点的价格）；只有边的当前距离严格大于当前距离加价格时才更新并重新入队。由于没有已访问集合，节点可能多次入队，而且遍历可以到达并修改不在 `nodes` 里的节点。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#buildDistanceMap:44-56)
- `buildPath` 的 `nodes` 参数在实现中没有被使用；它从 `from` 开始，用引用比较 `room != to` 判断是否到达终点。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#buildPath:59-65)
- 每一步以当前节点的距离作为初始最小距离，按 `edges()` 的遍历顺序寻找距离严格更小的边节点，遇到更小值才替换，因此距离相同的节点保留先遍历到的那个。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#buildPath:67-79)
- 找不到更小距离的邻居时 `buildPath` 直接返回 `null`，丢弃已经收集的局部路径；找到时把选中的边节点加入路径并把当前节点移过去，返回值不包含 `from`、包含 `to`，若 `from == to` 则返回空列表。边节点被强制转换成泛型 `T`，源码没有检查它的实际类型。[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#buildPath:81-89)

## Signal：可取消的监听器分发

- `Signal<T>` 维护一个私有的监听器链表 `listeners`、一个私有的取消标记 `canceled` 和一个私有的栈模式标记 `stackMode`；无参构造等价于传入 `false`，构造参数决定使用普通顺序还是栈顺序。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Signal,listeners,canceled,stackMode)
- `add` 先用 `contains` 检查监听器是否已在链表中（按 `equals` 比较），重复添加会被忽略；新监听器在栈模式下加到链表头，否则加到链表尾。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#add) `remove` 调用链表的 `remove` 只移除一个相等监听器，`removeAll` 清空，`replace` 先清空再添加，`numListeners` 返回当前数量。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#remove,removeAll,replace,numListeners)
- `Listener<T>` 是嵌套在 `Signal` 里的公开接口，只有 `onSignal(T)` 一个方法。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#Listener,onSignal)
- `dispatch` 先把当前监听器复制成快照，再把取消标记重置为 `false`，然后按快照顺序处理监听器；每个监听器在调用前还会再次检查是否仍在原链表中，因此分发期间被移除的监听器会被跳过。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#dispatch:67-76)
- 每次调用监听器后检查取消标记，一旦为真立即返回，剩余监听器本轮不再收到通知但仍留在链表中；分发期间新增的监听器不在快照中，本轮不会收到通知。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#dispatch:77-82) `cancel` 只是把标记置真；因为分发开始时会重置，分发前调用 `cancel` 对下一次分发无效，分发结束后标记也不会自动恢复。[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#cancel) [Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java#dispatch:70-70)

## Callback：无参数回调接口

- `Callback` 是公开接口，只有一个无参数、无返回值的 `call` 方法，不包含其他状态或约定。[Callback.java](/pd.ignore/original/PD-classes/com/watabou/utils/Callback.java#Callback,call)

## BArray：布尔结果数组运算

- `BArray` 是只装静态方法的类，没有字段。[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#BArray) `and`、`or`、`not` 按第一个参数数组 `a` 的长度逐项计算，`result` 为 `null` 时新分配同长度布尔数组，否则直接写入传入数组；三者都返回 `result` 本身，且只写 `0` 到 `a.length - 1`。[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#and,or,not)
- `is` 和 `isNot` 把整数数组逐项与单个值比较后写入布尔数组。[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#is,isNot) `isOneOf` 和 `isNotOneOf` 对每项依次扫描可变参数 `v`，匹配后立即 `break`。可变参数为空时，`isOneOf` 全部为假、`isNotOneOf` 全部为真；若传入的 `result` 比 `a` 长，末尾未被覆盖的元素保持不变。[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#isOneOf,isNotOneOf)
- 源码没有对数组做额外的越界或空值检查：第二个输入数组更短或参数数组本身为空时，会按 Java 的数组访问与解引用语义报错；传入 `result` 更短时也会在写入越界时失败。[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java#BArray)

## 数值语义备注

- 原版中 `Point`、`Rect` 等使用 Java `int` 运算，`Point.scale` 和 `PointF.floor` 通过显式/隐式强转截断到整数；Java 的整数加乘溢出按补码回绕。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#scale) [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#floor)
- 这两处窄化转换遇到超出 `int` 范围的浮点值时取 `Integer.MAX_VALUE` 或 `Integer.MIN_VALUE`，遇到 `NaN` 时得 0。[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java#scale:55-56) [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#floor:117-117)
- 原版 `PointF` 的坐标和多数几何计算基于 Java `float`（单精度），`angle` 先用双精度 `atan2` 再转回 `float`；Android 的 `FloatMath` 是单精度数学方法。[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#L20-L21) [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#polar) [PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#angle,toString)
