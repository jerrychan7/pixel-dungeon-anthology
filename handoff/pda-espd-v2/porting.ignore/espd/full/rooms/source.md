# 简单发芽的房间、共用的门和连接房间

**两间房贴在一起不等于开了门，开了门也不等于地图上是门。** 房间分开记相邻的房间、已经决定连通的房间和待选的门位；画师在两边共用的门上收集要求，最后才写地图，装饰阶段还可能改掉这一格。[相邻与连通](Room#neigbours,connected,connect) [定门位和写地图](painters/RegularPainter#placeDoors,paintDoors) [洞窟改门](painters/CavesPainter#decorate:63-66)

## 从入口排到支路

[常规关卡](RegularLevel#initRooms,build,builder)准备入口、出口、按大小扣预算的标准房、可选商店和特殊房，洗牌一次；每次清空原房间的两种关系，把列表浅复制给布局器。布局返回空引用就重试；得到列表才设定预计用时并请画师生成地形。画师返回假是外层重建，连怪物、物品堆等也重新准备；并非只重选门位。[关卡生成](Level#create:322-348)

[分类](builders/RegularBuilder#setupRooms)先认入口、再单列总上限为一的商店，其余按总上限大于一或等于一分组；`exit` 被清空却没在这里专门赋值，所以不能凭布局器里有 `exit` 分支就把出口固定插在半程。[默认环形布局](builders/LoopBuilder#build:51-104)把入口定在原点，抽主路房间数，每段再按权重抽连接房数量；摆不下就返回空引用，末尾还没连回入口就朝入口继续补房。商店另试方向，余房走支路。[后半段](builders/LoopBuilder#build:106-135)

- [直线布局](builders/LineBuilder#build)也在主路按抽出的数量插房，但主路不检查放置返回角度，失败仍向下推进；[纯支路布局](builders/BranchesBuilder#build)从入口直接分支，例如[矿井](MineLevel#builder)。三者最后都两两[补记相邻关系](builders/Builder#findNeighbours)，按各房邻居顺序对尚未连通者抽取额外连接机会，第一次没连上，反向遍历时还有可能再试。[环形](builders/LoopBuilder#build:124-132) [直线](builders/LineBuilder#build:64-72) [支路](builders/BranchesBuilder#build:36-44)
- [分支](builders/RegularBuilder#createBranches)随机选起点和连接房数；每间连接房及最终目标各自从 10 开始计数，先试后减，失败且剩余数非负才继续，因此最多试 **11** 次。失败时只对本支已加入的连接房调用[双向清理](Room#clearConnections)，从总表撤掉，目标序号不前进；没加入的失败对象不在这份清理表里。成功才按概率把中间房和可多连的目标加入后续起点，标准房还会按尺寸重复加入。[加权](builders/RegularBuilder#weightRooms,createBranches:152-165)

### 房间有多大

[Room](Room#Room:16-16) 是矩形，也是可存档的图节点。[无参](Room#Room:24-26)时四界为零，[传矩形](Room#Room:28-30)只复制四界；与[普通矩形](u/Rect#L13-L34,resize,intersect)不同，房间的[宽、高](Room#width,height)包含右边和下边，所以新建零界房是一个格子，交集却仍按普通矩形算差值。

[基类尺寸上下限](Room#minWidth,maxWidth,minHeight,maxHeight)都是 −1，供子类覆盖，不表示无限大；[标准房](rooms/standard/StandardRoom#minWidth,maxWidth,minHeight,maxHeight)取尺寸类别，[连接房](c/ConnectionRoom#ConnectionRoom,minWidth,maxWidth,minHeight,maxHeight)两个方向都能从 3 到 10。[无参设尺寸](Room#setSize:56-58)取虚方法给出的范围，[强制定宽高](Room#forceSize)让各自上下限相等；[四参数版本](Room#setSize:78-92)先拒绝越界和倒置，再按宽、高次序各用两次随机值的平均数抽闭区间整数，减一交给矩形 `resize`，连固定尺寸也会消耗随机值。[随机区间](u/Random#NormalIntRange)

[放置新房](builders/Builder#placeRoom:138-183)按角度找前房边上非角的起点，用[排除碰撞后的矩形](builders/Builder#findFreeSpace)宽高各加一作为上限。[限宽高](Room#setSizeWithLimit)低于最低要求才直接失败；否则先按完整范围抽，再裁小超限部分，不检查无参设尺寸的返回值，不能改成缩小范围再抽。[摆好再平移](builders/Builder#placeRoom:187-230)，让两房共边并落在可用空间里，以新房为接收者调用 `next.connect(prev)`，成功返回两房中心间的方向，失败返回 −1。这里用的是[浮点中心](builders/Builder#angleBetweenRooms)，不消耗房间随机中心所需的随机数。

### 哪些共边可以开门

1. [添加邻居](Room#addNeigbour)已经有记录就返回真，否则交集须为宽差零、高差至少二或转置情形，即至少共用三个格子，双方才互加。[连通](Room#connect)先查或补邻居，再查键不存在且允许连接，双方各放一个值为 `null` 的键；重复连接返回假，后续限制没通过也不回滚刚加的邻居。
2. [按点判断](Room#canConnect:158-161)只要求横坐标碰左右界和纵坐标碰上下界二者恰有一真，排除角但不另验另一轴的范围；[按房判断](Room#canConnect:169-191)先在[交集含端点的点列](u/Rect#getPoints)找一个双方都接受的点，再按左、上、右、下辨别共边。下水道首领入口还[排除上边中央三格和距上边一格的整行](rooms/standard/SewerBossEntranceRoom#canConnect)；两种鼠王房作为调用方时都只接受空房再交父类判断，[第一种](rooms/special/RatKingRoom#canConnect)和[第二种](rooms/special/RatKingRoom2#canConnect)的限制不是自动双向应用，因为对方只被问点和方向。
3. [方向常量](Room#ALL,LEFT,TOP,RIGHT,BOTTOM)中 `ALL` 指总数。[已用数量](Room#curConnections)总计按键数，分边重新看每个键所指房的交集，门还没选也计数；[剩余数量](Room#remConnections)先看总数是否已满，满则一律零，否则返回该方向上限减已用数，并不截到总剩余数。[按方向判断](Room#canConnect:164-166)要求结果大于零。特别是[房间判断末段](Room#canConnect:181-190)问两房的是**同一方向**，不是相对方向。
4. [基类连接上下限](Room#minConnections,maxConnections)都返回 −1；[连接房](c/ConnectionRoom#minConnections,maxConnections)声明总数最少二、最多十六，单边最少零、最多四，但上面的 `connect` 不检查下限。[特殊房](rooms/special/SpecialRoom#maxConnections,entrance)默认最多一条，取插入顺序第一个门作入口，不会在空表里自动造门。

[用另一间房设置当前房](Room#set:32-46)不是构造复制：先复制边界，再追加对方邻居、把邻居的反向记录移到自己，按键依次改接反向连接并复用门对象或空值；既不清空原房的表，也不预先清空自己的表。[清理连接](Room#clearConnections)才是分别删除反向记录并清空本地两表。

[图节点](Room#distance:21-21,price:22-22,distance:266-269,distance:271-274,price:276-279,price:281-284,edges)的距离初始零，代价初始一，读写方法直接访问各自字段，边返回邻居列表本身而非门表。[图工具](u/Graph#setPrice,buildDistanceMap,buildPath)可统一改价，把距离重置后从焦点零开始，用当前节点的代价向邻居松弛；找路沿严格更小的最小距离走，同值保留先遇到者，走不下去返回空引用。因此这种路不保证有门，不能拿来代替[布局器的实际连通检查](builders/LoopBuilder#build:95-104)。

## 谁选择连接房，谁把门写进地图

[连接房工厂](c/ConnectionRoom#rooms,chances,createRoom)按地下城当前深度索引权重行，用抽中的下标取类并无参构造；[登记顺序和各深度共用的行](c/ConnectionRoom#L39-L72)必须配套，顺序是隧道、桥、沿边通道、栈道、迷宫。迷宫虽已登记，给出的权重行中最后一项都为零；有的深度只出隧道，有的深度没有行，不能就近套别层的权重。[数组抽取](u/Random#chances:41-59)按累积和严格大于抽值选首项，没命中返回 −1。缺行、越界、负下标或构造抛出 `Exception` 时工厂[记录堆栈](root/ShatteredPixelDungeon#reportException)并返回空引用；[主路](builders/LineBuilder#build:41-47)、[合环](builders/LoopBuilder#build:95-103)、[支路](builders/RegularBuilder#createBranches:105-115)没有据此改抽，空房传给[放置逻辑](builders/Builder#placeRoom:181-183)在取最大尺寸时就可能抛错，这和布局返回空列表引用后重试不同。

[常规画师](painters/RegularPainter#paint)先平移全体，让最左和最上边各留一格，右下也留边，再[分配地图](Level#setSize:351-366)，深渊主题从深渊开始，其他从墙开始。房间列表本身为空引用时不重定尺寸，地图长度为零才返回假，否则改用空列表。对每一房，先[分配门位](painters/RegularPainter#placeDoors)再调用该房 `paint`，并非先选完整层所有门；[基类](Room#paint)什么也不画。门位未定时从交集按横坐标在外、纵坐标在内枚举，保留两边都许可的点，随机选一个，给双方现有键写入**同一扇门**。[点列](u/Rect#getPoints) [空集合返回空引用](u/Random#element:109-115)，若候选意外为空，[复制点](u/Point#Point:17-20)会解引用失败，不是跳过这扇门。

[门继承点](Room#Door:317-317)，可[从点复制](Room#Door:325-327)或[直接给坐标](Room#Door:329-331)。[类型及初始值](Room#Type,EMPTY,TUNNEL,REGULAR,UNLOCKED,HIDDEN,BARRICADE,LOCKED,ONEWAY,type)从 `EMPTY` 开始，[设置类型](Room#set:333-337)只接受声明次序更靠后的要求。比如[空房](rooms/standard/EmptyRoom#paint)和[隧道](c/TunnelRoom#paint:101-103)共享的门无论谁先画都是 `REGULAR`；[铁匠房](rooms/standard/BlacksmithRoom#paint:43-43)的 `UNLOCKED` 还能压过它，[鼠王](rooms/special/RatKingRoom#paint:37-37)、[仓库](rooms/special/StorageRoom#paint:37-37)、[军械库](rooms/special/ArmoryRoom#paint:51-51)分别要求暗门、路障和锁门。

所有房间画完才按房逐条[处理门](painters/RegularPainter#paintDoors)，先试[打通空房](painters/RegularPainter#joinRooms)：双方都要是空房，共边至少四格、不占满两房在该轴的较大尺寸，垂直共边时宽之和不超过十，水平时对应检查高之和；成功把共边去两端铺成空地，跳过门。否则 `EMPTY` 写空地，`TUNNEL` 写关卡通道地形；`REGULAR` 在第一层及以下深度值写普通门，之后按深度抽暗门，深度小于六用 `Int(12-depth)`、否则用 `Int(6)`，取到零才暗藏。`UNLOCKED` 固定普通门，`HIDDEN` 固定暗门，路障和锁门各写对应地形。两边各处理一次，不去重，普通门可能重抽而以后写为准。[坑房](rooms/special/PitRoom#paint:20-24)先填墙再把入口升至最高的 `ONEWAY`，上述分支没有这一项，因此此步保留那格已有地形，不会生成一种可通行的单向门。[遍历顺序](painters/RegularPainter#paint:77-84)

## 五种通道怎样铺地

[关卡决定通道地板](Level#tunnelTile)：深渊主题用特殊空地，其他用普通空地。[画师的设格、填矩形和画线](painters/Painter#L22-L78)直接按关卡宽度写地图；填矩形传的是格数，画线含首尾。以下都在生成地图，不是画面动画。

- **隧道。** [隧道房](c/TunnelRoom#TunnelRoom,paint)先取随机中心，宽大于高就横走，相等才再抛一次硬币。横走时主线区间初值从右内边到左内边，左、右门各固定对应端点，在门内一列从门所在行向中心行铺，不含中心行；上下门用门列扩展区间，从门内一格向中心行铺。最后只在中心行铺区间两端之间，含端点。竖走交换两轴和对应边。所有门最后请求 `TUNNEL`。
- **沿边通道。** [沿边房](c/PerimeterRoom#PerimeterRoom,paint)按门表顺序复制坐标，依上、下、左、否则右的判断向内挪一格，先移出首点作为已接集合。无门时取首项失败，只有一门时不铺线但仍设门。反复按已接点、待接点两层顺序挑严格最短的一对，等长不换，铺完移入已接集合，最后也请求 `TUNNEL`。[间隔](c/PerimeterRoom#spaceBetween)是绝对差减一；[估距](c/PerimeterRoom#distanceBetweenPoints)同排或同列取两轴间隔较大者，否则横向取绕左或右的两段和中较小者，纵向同理，再减一。不是两点直线距离。
- [实际铺线](c/PerimeterRoom#fillBetweenPoints)同排或同列直接填含端点的矩形，即使两点来自相对的门也一样；否则首次计算并缓存[四个内角](c/PerimeterRoom#corners)，从左上顺时针找第一个与两点各自同列或同行的角，分两段画。都不合用时，起点在上、下内边就找较近的左、右内边，平手选左；否则选上、下内边，平手选上。在选中边按房高或宽整除二定中转点，再递归连接两段。
- **桥和栈道。** [桥](c/BridgeRoom#BridgeRoom,paint)继承隧道，[栈道](c/WalkwayRoom#WalkwayRoom,paint)继承沿边房。两者都仅在短边大于三时先把内部填成深渊，然后无条件执行各自父类铺路。最后遍历的是邻居，不要求已连通；对桥或栈道邻居，沿交集长轴去掉两端，以普通矩形宽高各加一的格数填深渊。即使短边只有三也做这一步，门格由稍后的门处理决定。[写门时点](painters/RegularPainter#paint:77-84)
- **迷宫。** [迷宫连接房](c/MazeConnectionRoom#MazeConnectionRoom,paint)调父类空实现，内缩一格填空地，调用[房间版迷宫](features/Maze#generate:12-32)后再填一次空地。迷宫按 `[x][y]` 建数组，边缘置满，按门相对坐标留缺口；[增长墙体](features/Maze#generate:42-73,decideDirection,checkValidMove)从满格试方向，检查前两步及两侧，成功重置失败计数并可能沿原方向继续，连续失败到上限才退出。以[实际常量](features/Maze#EMPTY,FILLED)为准：`true` 是墙，与连接房注释相反。遍历含边界的整个数组，满格加房间左上偏移写墙，再请求隧道门。
