# 日志传送的墓穴、要塞和四座首领战场

这六处都由传送场景新建，不是沿深度逐层向下走。要区分三个编号：窗口里的房间号、传给 `portal` 的分支号和实际深度。[窗口](windows/WndOtiluke#L588-L620) [场景](scenes/InterlevelScene#L203-L251,portal)

## 从选目的地到返回

日志只在深度小于 26、没有宠物跟随且不是 `bossLevel()` 时列出传送；执行时又查首领层，命中就耗时并警告，否则打开选择窗口。按钮按已开放的房间显示，记录日志的返回深度和位置，把是否首次进入交给 `port`，非测试时清首次标志。[日志](items/teleporter/OtilukesJournal#L96-L130) [按钮](windows/WndOtiluke#L375-L414,L435-L533)

`port` 让英雄耗时，依次解除时间冻结、浮空和隐形，清除玫瑰幽灵，写模式、返回坐标、页号和首次标志，再切场景。以下分支不走 `journalPortal` 的旧层加载判断；`portal` 先处理宠物、校准行动时间、保存，再按分支调用工厂，最后把新层和它的入口格交给 `switchLevel`。[选择](windows/WndOtiluke#port) [分派](scenes/InterlevelScene#L203-L251,portal,journalPortal,checkPetPort)

- 17、18 分别经 PORT1、PORT2 走 1、2，到墓穴 31 和要塞 32。[工厂](Dungeon#newCatacombLevel,newFortressLevel)
- 14、15 经 PORTBONE、PORTCRAB 走 13、10，到骷髅王 37 和蟹王 38。[工厂](Dungeon#newSkeletonBossLevel,newCrabBossLevel)
- 20 经 PORT4 走 4，到感染层 35；21 经 PALANTIR 走 14，到 Zot 层 99。[工厂](Dungeon#newInfestLevel,newZotBossLevel)

六个工厂都先清空全局关卡和行动者，设置深度、按较大值更新 `realdeepestFloor`，用局部变量持有新对象并调用 `create`；感染层创建完成还会在 `deepestFloor > 24` 时把它直接写成 35，并非取最大值。[工厂](Dungeon#newCatacombLevel,newFortressLevel,newSkeletonBossLevel,newCrabBossLevel,newInfestLevel,newZotBossLevel)

类名有 Boss 也不代表通过深度判定：这六层都走非首领层的预备物品流程；31 先设黑暗、排入火把并把视距除三上取整，32 设水，99 排入矿石等并把视距从 6 降为 2。排入不等于落地，六个 `createItems` 都没有调用普通层的发放方法。[判定](Dungeon#bossLevel) [创建](levels/Level#L187-L229,L289-L320) [普通层](levels/RegularLevel#createItems) [Zot 初值](levels/ZotBossLevel#L20-L27)

每次尝试构图都重置怪物、堆、气体和植物容器；`build` 返回假才重来。成功后若下一层按深度是首领层（这里 35 的下一层是 36）就先清深渊；然后构建地形标志、清理墙、生成怪物、最后才放物品。`setSize` 先分配新地图、可见性和各标志数组，故构图中的落物与切层后的落物不同。[创建顺序](levels/Level#L322-L378) [深度](Dungeon#bossLevel) [落物](levels/Level#drop)

切层先给寻路器新尺寸，再公布全局层、初始化行动者并重建可见数组。刷怪器非空时取第二次调用返回的对象加入调度；这里仅要塞还登记长草行动者。英雄位置传 -1 才改用出口，未检查该格是否仍可走；有光照时取光照距离和层视距的较大值，再处理宠物刷出、清当前和上次动作、观察并尝试保存。[切换](Dungeon#switchLevel,growLevel,dropLevel) [长草](levels/Level#regrower,randomRegrowthCell)

日志在这六层中只给 31、32、35、37、38 列出返回，且要求返回深度为正、宠物不跟随。执行先耗时：31、32 分别查背包里的 `SanChikarahDeath`、`SanChikarahLife`；35、37、38 分别查 `shadowyogkilled`、`skeletonkingkilled`、`crabkingkilled`。缺条件就警告并返回，否则关闭对应房间，清冻结、隐形、幽灵和本层铁钥匙，更新快捷栏、处理宠物并切 RETURN，把日志返回深度重置为 -1；场景保存当前层后恢复原深度、读原层、按返回位置切入。99 没有这项菜单，不能从解锁推导它会自动回程。[日志](items/teleporter/OtilukesJournal#actions,L132-L136,L230-L249,L260-L280,L293-L333) [回程](scenes/InterlevelScene#returnTo)

## 墓穴与要塞怎样铺房间

两者都继承 `RegularLevel`，在实例初始化时各自设两种颜色。[墓穴](levels/CatacombLevel#L24-L29) [要塞](levels/FortressLevel#L27-L32) 父类先取布局器、生成房间并打乱；布局返回空时清掉房间的邻接和连接，浅复制列表再排，不重新抽房间。成功后设定本层目标步数再绘制，绘制失败才把假交回外层重试。[父类](levels/RegularLevel#build,setPar) 绘制器按布局确定尺寸并让各房间落笔；出入口房间写的是关卡的格号和地形。[绘制](levels/painters/RegularPainter#L49-L100) [入口](levels/rooms/standard/EntranceRoom#paint) [出口](levels/rooms/standard/ExitRoom#paint)

- 墓穴在父类构图前把感觉改回 NONE，不恢复已缩短的视距。按地图大小 1、2、3 或其他值分别以 20、25、30 或 5 为基数，加一次权重 4:2:1 的下标，除入口、出口外全建草墓房；用分支布局和下水道绘制器，水、草覆盖参数均为一成，平滑次数分别 4 和 3。父类成功后才逐格把暗门改普通门。[房间](levels/CatacombLevel#standardRooms,initRooms,builder,painter,build) [权重](~Random#L41-L60)
- 要塞保留水的感觉，用相同布局和水草参数，但改用城市绘制器。普通房基数依次为 8、12、15 或 5，逐间抽 `Float() < 0.3f` 选条纹房，否则花园；全部抽完才抽特殊房数，基数 6、8、10 或 5，两次计数各加同样的加权下标；特殊房全为枝叶房。入口、出口还写进父类的两个房间字段。[房间](levels/FortressLevel#standardRooms,specialRooms,initRooms,builder,painter) [初始感觉](levels/Level#L314-L315)

两层都要求十只初始怪物。父类把非入口标准房按尺寸价值重复加入候选，旧格式 STANDARD 另有兼容分支；洗牌后循环取房，格子可通行且没有同层怪物才减计数并标记 `originalgen`。若还有名额，四分之一机会在同房再试一只，第二只成功却不补这个标记。最后把怪物脚下高草改草并清挡视线标志。[数量](levels/CatacombLevel#nMobs) [数量](levels/FortressLevel#nMobs) [放置](levels/RegularLevel#createMobs) 墓穴抽蓝幽灵或矮人巫妖，要塞抽 Oni；类型实例化抛异常时工厂返回空，放置方没有判空。草墓、花园、条纹房都是标准房，枝叶房是特殊房。[选怪](actors/mobs/Bestiary#mob,L205-L213) [草墓](levels/rooms/standard/GrassyGraveRoom#GrassyGraveRoom) [花园](levels/rooms/standard/GardenRoom#GardenRoom) [条纹](levels/rooms/standard/StripedRoom#StripedRoom) [枝叶](levels/rooms/special/FoliageRoom#FoliageRoom)

墓穴没有给 `roomEntrance`、`roomExit` 赋值，入口房本身又是标准房，因此不能凭类型把它从候选中剔除。更严重的是 `Bones.get()` 在同深度、无挑战且有可用遗物时可返回非空；此时墓穴会对空的 `roomEntrance` 调 `random()`，在改祭台前失败。文件读取失败或深度不合等返回空时才跳过这段。换层线程捕获异常后，文件缺失或读写异常走错误窗口，其他异常在静止阶段作为致命错误抛出；等待时间整数部分为 10 还有超时分支。[字段与筛选](levels/RegularLevel#roomEntrance,roomExit,createMobs) [入口房](levels/rooms/standard/EntranceRoom#EntranceRoom,paint) [墓穴](levels/CatacombLevel#initRooms,createItems) [遗物](Bones#get) [换层异常](scenes/InterlevelScene#L257-L267,L308-L330)

要塞若有遗物，在入口房反复取非入口格并将返回的堆设为遗骸；无论有没有遗物，都再独立抽非入口格放米，不排除和遗物同格。两层随后按格号扫描，入口、出口改祭台，原出口放对应的任务物品，深渊改空地；直接改数组，不改格号也不在此重算标志，所以若还存在深渊，地形与 `pit` 可能暂时不符。[要塞](levels/FortressLevel#createItems) [墓穴](levels/CatacombLevel#createItems) [标志与落物](levels/Level#buildFlagMaps,drop,L344-L348)

两层继承普通层的随机重生选格，最多试三十次，拒绝空房、入口房、可见、有角色、不可走或出口格，失败返回 -1。父类刷怪器在这两个深度还需 `cleared` 且数量不足；普通击杀清层条件排除了这两个深度，不能因为初始数是十就定时补满。要塞的长草行动者抽到非草也可能结束抽样，此时只刷新地图、观察并耗时，不一定长草。[选格](levels/RegularLevel#randomRespawnCell) [补怪与长草](levels/Level#cleared,respawner,regrower,randomRegrowthCell) [清层](actors/mobs/Mob#L582-L583)
