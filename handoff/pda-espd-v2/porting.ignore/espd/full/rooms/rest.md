
## 铺好地形以后，哪里还能改

[可改地形的点](Room#canModifyTerrain,terrainModifiablePoints)和[可放陷阱的点](Room#canPlaceTrap,trapPlaceablePoints)分别从含边界的整房按先列后行枚举，逐点调用可覆盖的判定，默认都要求[严格在四界之内](Room#inside)。[烧毁房](rooms/standard/BurnedRoom#canModifyTerrain,canPlaceTrap)两种都再排除烧毁区域；[坑房](rooms/special/PitRoom#canPlaceTrap)拒绝所有陷阱候选；[连接房](c/ConnectionRoom#canPlaceTrap)还要求当前深度大于一。

[画师](painters/RegularPainter#paint:86-100)依次按配置铺水、铺草、放陷阱，再装饰。[水](painters/RegularPainter#paintWater)与[草](painters/RegularPainter#paintGrass)有房时从地形候选里按斑块挑普通空地，没有房才扫全图；水先占掉的格子不再长草，草依周围斑块和随机值分高低。[陷阱计数初始为零](painters/RegularPainter#nTraps)，即使进入[画师放陷阱](painters/RegularPainter#paintTraps)，候选空地数量也只是按整除五限制个数，实际随机全图位置并访问 `Dungeon.level`。更重要的是，[常规关卡放物品末尾](RegularLevel#createItems:318-335)另调[关卡自己的放陷阱方法](RegularLevel#placeTraps)，从全图抽普通空地或水，不合适就重试，最后重建标志。所以不能据连接房的判定保证首层通道绝无陷阱。

[洞窟装饰](painters/CavesPainter#decorate:24-33,decorate:63-67,decorate:97-123)处理宽高都超过四的空房或洞房时，通往标准房或任意连接房的门可能被改为装饰地面；不连通的相邻空房还可能共边裂开。[矿井](MineLevel#painter,createItems,decorate)除使用洞窟画师外，在放物品时又装饰一次：宽高都超过三的标准房看邻接门时认标准房或 `TunnelRoom`，因而桥算、栈道不算；下一层不是首领层时还会在符合共边长度的未连通标准房之间填路障。两处都不能把邻居列表换成门表。[关卡生成顺序](Level#create:336-348)中，下一层是首领层或当前深度为 65 时还会先把 `CHASM` 变为空地，再建标志、清墙、造怪、放物品。

## 选格和读档为什么还需要房间

[随机点](Room#random:104-106,random:108-111)默认距边一格，显式边距 `m` 则分别从左右、上下向内 `m` 的闭区间抽坐标，不查占用或通行，也不校验区间；[中心](Room#center)先把两端之和整除二，只有对应轴差值余二为一时才随机加零或一，先横后纵。[区间和整数随机](u/Random#IntRange,Int:25-27)

- [入口](rooms/standard/EntranceRoom#paint:26-30)、[出口](rooms/standard/ExitRoom#paint:26-30)、[铁匠](rooms/standard/BlacksmithRoom#paint:43-56)和[两种](rooms/special/RatKingRoom#paint:53-54)[鼠王](rooms/special/RatKingRoom2#paint:60-61)传二；[首领入口](rooms/standard/SewerBossEntranceRoom#paint:50-53)传三并避开怪物，[水族房](rooms/standard/AquariumRoom#paint:35-40)也传三且要求水中无怪。传默认值时，[坑房](rooms/special/PitRoom#paint:40-47)为遗骸避开井，[商店](rooms/special/ShopRoom#placeItems:112-124)在另选商品位置时也自己检查。中心点除铺隧道，还用于[放店主](rooms/standard/ImpShopRoom#placeShopkeeper)。
- [常规关卡造怪](RegularLevel#createMobs)按房间价值重复放入非入口标准房，兼容旧 `STANDARD`，洗牌轮询房间，再从房内抽点，能走且无怪才放，可能同房再试一只。[按类型选房](RegularLevel#randomRoom)会直接打乱房间列表，旧标准房只在请求标准房时另行兼容。[重生](RegularLevel#randomRespawnCell)最多尝试三十次，排除入口房，要求不可见、无人、可走且非出口格，失败返回 −1；[普通掉落](RegularLevel#randomDropCell)同样从非入口标准房找可走格，但没有这个次数限制。[随机目的地](RegularLevel#randomDestination)可抽到连接房，只检查找到的格子能否走。
- [按位置找房](RegularLevel#room)返回首个严格包含该格的房间，否则返回空引用。活着的英雄[跌落](features/Chasm#L127-L139)时，按这个结果是否为 `WeakFloorRoom` 实例设置标志，门所在边界不算，旧类型字符串也不替代这里的实例判断。[换层](root/scenes/InterlevelScene#L377-L377)据此选坑格或随机重生格；[坑格](RegularLevel#pitCell)在第一间坑房或旧 `PIT` 房内随机选点，没有才[回退到随机重生](Level#pitCell)。

[常规关卡保存和恢复房间列表](RegularLevel#storeInBundle,restoreFromBundle)都先处理父类部分。每间[房间](Room#legacyType,storeInBundle,restoreFromBundle)只在本层存四界和非 `"NULL"` 的旧类型，缺 `type` 时不赋值，默认是字符串 `"NULL"`；不存图距离、代价、邻居、连接和门。读完列表才依次调[默认空的加载回调](Room#onLevelLoad)，每调完一间就判断是否弱地板实例或旧 `WEAK_FLOOR`，一旦命中便标记并停止，后面的房间得不到回调。[小恶魔商店](rooms/standard/ImpShopRoom#storeInBundle,restoreFromBundle,onLevelLoad,entrance)另存是否生成；收到回调且任务完成、尚未生成时，先置标志，再放商品和店主。此时[商品摆放需要入口](rooms/special/ShopRoom#placeItems:93-93)，门表空就用左边界、上边界加二的临时门，并不恢复图。

## 网页版的文件和接口方案

以下是移植建议，不把跨变体复用当作前提。所有 `paint` 都改逻辑地图；不从逻辑调用渲染和界面，不安排时钟、动画等待或玩家选择。生成和读档回调同步完成，平台通过逻辑定义的接口提供随机数、异常报告和存档读写；房间只读写传入的存档容器，关卡负责列表、回调和最终地图，显示层读取结果。

- `src/logic/levels/rooms/Room.ts` 保留 `Room`、`Door` 和有明确声明次序的门类型；分别继承逻辑矩形和点。把 `set` 的改接房间版本与矩形设边界分名，`setSize()` 与受保护的范围版分名，`canConnectPoint`、`canConnectDirection`、`canConnectRoom` 保留各自虚调用。布局器传房间、可用格数或角度，取尺寸或连接成功与否，并可直接清空两张表；图工具经距离、代价读写和 `edges()` 访问同一个邻居数组。画师按 `Map<Room, Door | null>` 的插入顺序读写，特殊房能取首门，`paint(level)`、两类候选点列表及 `onLevelLoad(level)` 均接原房间对象，不把门改成单边数据副本。[布局重试](RegularLevel#build:55-61) [分配门位](painters/RegularPainter#placeDoors) [特殊房入口](rooms/special/SpecialRoom#entrance)
- `src/logic/levels/rooms/connection/ConnectionRoom.ts` 继承房间，负责尺寸、容量、陷阱限制和 `createRoom(): ConnectionRoom | null`。由逻辑外层组装代码按原顺序登记各无参构造器，房间工厂运行时才读深度和权重，不让父类导入子类；存档识别使用登记的稳定编号，不能用压缩后的类名。捕获范围只包选类、构造，缺权重或越界须显式报错进入同一上报分支。[工厂](c/ConnectionRoom#createRoom)
- 同目录的 `TunnelRoom.ts`、`PerimeterRoom.ts`、`MazeConnectionRoom.ts` 各继承连接房，分别保留中心走线、按实例缓存内角的沿边走线和迷宫数组转换。`BridgeRoom.ts` 继承隧道，`WalkwayRoom.ts` 继承沿边房；两者相同的填深渊步骤可抽成同目录函数，按登记表 `classOf` 做两类实例判断，不让两子类互相导入。保留继承供[矿井装饰](MineLevel#decorate:101-115)区分。迷宫生成和铺格函数由逻辑 `levels/features/`、`levels/painters/` 提供，关卡类型仅 `import type`，传入实例提供地图、宽度、通道地形和坐标换算，不用全局当前层替代正在生成的层。[铺格](painters/Painter#L22-L50) [迷宫输入](features/Maze#generate:12-32)
- 随机接口区分含上限、排除上限、两次抽值取平均、按权重选下标、列表抽取和原地洗牌。包括[直接洗牌](RegularLevel#randomRoom)也走传入的随机实例；留意上游[列表洗牌和区间抽取](u/Random#shuffle:117-119,IntRange,NormalIntRange)用的来源不同，验证时按调用次序给定抽值，不能假定单一种子能复现上游所有来源。

## 容易写错的地方

1. 用边界为 0 到 4 和 4 到 8、纵向都为 0 到 4 的两房测试：交集宽差零，候选为 `(4,1)` 至 `(4,3)`。第一次连接后双方都应已有键而值仍为空，第二次返回假；不要用取值真假代替 `has`。让右房右侧配额用完但左侧空闲、总额尚余，从左房发起仍应被拒绝，因为问的是两边的右侧。[连接与方向](Room#connect,canConnect:181-190,remConnections)
2. 固定宽高三的隧道仍要先消耗四个尺寸随机值；中心不抽值，随后正方形才抽方向。边距三、纵向从零到五时，`IntRange(3,2)` 的乘数是零，仍取随机值并返回三，不得交换端点或抛错。[尺寸和中心](Room#setSize:78-92,center) [抽值](u/Random#IntRange,NormalIntRange) [方向](c/TunnelRoom#paint:13-18) [首领入口高度](rooms/standard/SewerBossEntranceRoom#minHeight,paint:50-52)
3. 两门内移后落到同一点，沿边距离为 −1，填一格而非空矩形；按坐标相等删除第一个匹配项，不能把整组同坐标点去重。对边绕行等距时固定选左或上，中点用整数除法，不能给数组小数下标。[沿边连接](c/PerimeterRoom#paint,distanceBetweenPoints,fillBetweenPoints:115-137) [点相等](u/Point#equals)
4. 给相邻空房和隧道的共享普通门，在深度六依次喂 `Int(6)` 为零、非零；在装饰之前应看到普通门而非暗门，两次抽值都已消费。另以坑房为邻，检查 `ONEWAY` 不被 `TUNNEL` 覆盖也不写新地形。不要按枚举字符串字典序比较或给门去重。[门升级](Room#set:333-337) [两次处理](painters/RegularPainter#paint:82-84,paintDoors)
5. 存档里把未生成的小恶魔商店分别排在旧弱地板房前后，任务设为完成。前者应走临时门放商品和店主，后者回调不会执行；把弱地板扫描独立到回调循环之后就会多开一家店。[恢复顺序](RegularLevel#restoreFromBundle:395-405) [商店](rooms/standard/ImpShopRoom#entrance,onLevelLoad)
