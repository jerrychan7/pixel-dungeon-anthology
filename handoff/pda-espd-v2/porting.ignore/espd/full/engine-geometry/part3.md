
## 动画的位移和时间

[浮点坐标和角度常量](@UPointF#L6-L14)提供两个公开分量、近似圆周率、整圈和每度对应的弧度。可以[零初始化](@UPointF#L16-L17)、[传两数](@UPointF#L19-L22)、[复制浮点](@UPointF#L24-L27)或[复制整数点](@UPointF#L29-L32)，[克隆](@UPointF#clone)也另建对象。按[两数](@UPointF#set:50-54)、[另一点](@UPointF#set:56-60)或[同一标量](@UPointF#set:62-66)设置、按[分量](@UPointF#offset:74-78)或[整点](@UPointF#offset:80-84)平移、[乘除比例、反号](@UPointF#scale,invScale,negate)都改自身并返回它。[极坐标](@UPointF#polar)用弧度的余弦和正弦乘长度覆盖分量，例如[血滴速度](@Geffects/particles/BloodParticle#L57-L57)抽一整圈的方向和一个长度，[火球火星](@Geffects/Fireball#L137-L141)则用一个数同步改两轴缩放。

[长、归一化](@UPointF#length,normalize)按欧氏长度计算，零向量不特判，除后两轴都是 `NaN`（非数值）。[和、差、线性插值](@UPointF#sum,diff,inter)都给新对象，插值不截进度；[距离和角度](@UPointF#distance,angle)分别用两轴差的平方和开方、终点减起点的纵横差作 `atan2` 的参数。[floor](@UPointF#floor)其实向零截成新整数点，负半格得到零，不是负一；[转文字](@UPointF#toString)用逗号加空格分隔。[相等](@UPointF#equals)先认同一对象，再比较类型和两轴精确相等，所以自身含非数值也能相等；[指南针](@Gui/Compass#L35-L47)可见且卷动坐标改变才复制它并重算角度。

[魔法飞弹](@Geffects/MagicMissile#L30-L48)从格中心求终点减起点，把差向量的副本归一再缩放为速度，原差的长度除速度才是持续时间。若复用同一个差向量，远近两次飞行就可能同时结束。[逐帧更新](@Geffects/MagicMissile#L170-L182)只在开启时移动并扣时间，非正就先关闭再回调；同格的时长为零也不是在重置时立即回调。[角色跳动](@Gsprites/CharSprite#L465-L471)插值后再偏移，[溅血](@Gsprites/CharSprite#L224-L230)用方向角；[镜头补间](@Ntweeners/CameraScrollTweener#L22-L25)直接替换卷动坐标，而[手势](@Gscenes/CellSelector#L107-L126)双指时按间距比缩放，单指超过阈值只记起点，之后才把上次减本次的差除缩放、累加到镜头并更新上次位置。这里不能统一改成复制或统一改成原地运算。

[GameMath](@UGameMath#GameMath)的[限幅](@UGameMath#gate)先查低于下限，再查高于上限，最后原值。下限高于上限时顺序影响结果，值为 `NaN` 则两个比较都失败；[偏好设置](@GPreferences#L62-L76)读到越界整数还会将截成整数的结果写回，类型错才报告并写默认值。[速度](@UGameMath#speed)仅加速度非零才加上加速度乘 `Game.elapsed`，不是把速度乘经过的秒数。

[SystemTime](@USystemTime#SystemTime,now,tick)把系统当前毫秒写到 `now`，首次更新前为零。[有效尺寸帧](@NGame#L190-L208)先刷新它，再从另一只单调钟取帧差，推进后绘制；宽或高为零直接跳过。[暂停和恢复](@NGame#L117-L140)停、启视图，恢复清的是游戏帧差用的 `now`，故恢复首帧步长零，不是让系统时间倒回零。[换场景和更新](@NGame#L280-L295)创建后重置经过时间和倍率，再由倍率乘毫秒步长转秒。[排行榜](@GRankings#L36-L87)提交时用缓存的系统毫秒格式化详情文件名，同帧可能重名；保存游戏抛出输入输出异常则记空名，仍插入、排序、裁剪、累计并保存榜单，淘汰记录的文件名非空才删文件。不能用动画秒数命名或在读取时再采一次钟。

## 随机结果为什么不能只看取值范围

[Random](@URandom#Random)的大多数操作从 `Math.random()` 取双精度样本，只有[列表重排](@URandom#rand,shuffle:117-119)显式传自己的随机对象。以下用 `u` 表示一次大于等于零且小于一的抽取。

- [无参浮点](@URandom#Float:21-23)直接转单精度，[单参](@URandom#Float:17-19)先乘上限，[双参](@URandom#Float:13-15)用下限加 `u` 乘上下限差；结果转单精度，可能舍入到末端。[掉落](@Gactors/mobs/Mob#L625-L635)第一项没中才再抽一次比较另一项；[粒子](@Geffects/Speck#L122-L136)会传负上限求方向，[暗影粒子](@Geffects/particles/ShadowParticle#L61-L65)纵向甚至从负三十二向负四十八取值，都不交换端点。
- [单上限整数](@URandom#Int:25-27)只在上限为正时抽取，截断 `u × 上限`，否则不耗随机数直接给零。[幽灵出现判断](@Gactors/mobs/npcs/Ghost#L290-L298)把五减深度当上限，若传零通过等零判断，之后反复找非负落点；[炼金分支](@Gitems/Heap#L651-L655)先要求加成正，再用整除的商作上限，等零返回经验药水。[双参整数](@URandom#Int:29-31)没有这个保护，先截断 `u × (上限−下限)` 再加下限，正常区间不含上限；[国王回复](@Gactors/mobs/King#L215-L217)传一下限和损失生命作上限，满血代入也会抽样并加一。
- [含两端整数](@URandom#IntRange)把差加一；[NormalIntRange](@URandom#NormalIntRange)换成两次独立样本的平均再乘这个跨度并截断，不是高斯抽样。[房间随机点](@Glevels/rooms/Room#L104-L121)两轴用含端点的区间，中心则先整除，只有边差余一的轴才额外抽偏移；[强制定宽高](@Glevels/rooms/Room#L60-L62)即使两端相同，[定大小](@Glevels/rooms/Room#L78-L90)通过校验后两个轴仍合计耗四次抽样。优化为直接返回端点会改变下一间房。

### 权重、抽空和异常是三种结果

[数组权重](@URandom#chances:41-60)先读首项再累加，空数组立刻越界。按总量抽浮点值，找累计量严格大于它的第一项，失败给 `-1`；全零也抽一次，负权不剔除。[映射权重](@URandom#chances:62-90)按键集合快照逐项取权重，空或总和非正不抽就给 `null`；正总量从首项开始比较，未中就加下一项。若抽值舍入到总量且一直未中，末次会访问数组末尾之后，不能把末尾的 `return null` 当兜底。

[物品生成](@Gitems/Generator#L375-L409)先抽类别键，再进入按类别生成的异常处理，把该类别概率减半；普通类别用数组抽类再实例化，异常返回 `null`，不撤销已减的权重。抽类别本身若越界发生在外层实参求值，不在这段捕获中；若映射返回空键，进入后取不到对应数值才在内层失败。[神器](@Gitems/Generator#L478-L502)显式把数组结果 `-1` 变成 `null`，成功则实例化、清这项权重、记名再随机化，异常也返回 `null`；[上层](@Gitems/Generator#L395-L400)发现没有神器改抽戒指，而不是拿负一取数组最后一项。

[可变参数择一](@URandom#oneOf)、[整数组](@URandom#element:101-103)及[指定前缀](@URandom#element:105-107)按截断下标直接访问，不检查长度；空数组会抛错，非空数组传零前缀也抽一次取首项，过大或负前缀可能越界。[军械库](@Glevels/rooms/special/ArmoryRoom#L55-L60)传多个类别，[羊叫声](@Gitems/wands/WandOfFlock#L147-L153)传台词数组。[集合](@URandom#element:109-115)空时不抽、返回 `null`，非空则取转数组快照后按大小抽取，`null` 引用不是空集合。[快捷栏](@GQuickSlot#randomNonePlaceholder)先剔除空槽和占位，若无物品，[遗骨选择](@GBones#L86-L92)并不按不合格物品重试，而会[改给金币](@GBones#L115-L122)。

[抽集合下标](@URandom#index)只按大小乘随机数，空也抽并得零；[镜像卷轴](@Gitems/scrolls/ScrollOfMirrorImage#L48-L69)和[召唤陷阱](@Glevels/traps/SummoningTrap#L43-L68)都先按八邻顺序收无人且可走或 `avoid` 的格，循环在还有候选时才抽。前者每次复制、添加、传送再删除该下标；后者先把选中的格从候选移入另一列表，再逐个造怪，过程中不能在原列表上按元素值删除。

[数组重排](@URandom#shuffle:121-130)正向走到倒数第二项，抽当前至末尾的下标，不同才交换；[双数组](@URandom#shuffle:132-145)按第一组长度和同一对下标，先换第一组再换第二组，第二组过短时可能第一组已改才抛错。列表则交给标准库就地洗牌，如[普通房间构建前](@Glevels/RegularLevel#L46-L59)与[特殊房间初始化](@Glevels/rooms/special/SpecialRoom#L52-L61)。另有绕过工具的入口：[英雄散落背包](@Gactors/hero/Hero#L1740-L1760)直接调用标准库打乱格子，再按格抽物品并从副本删除；[找房间](@Glevels/RegularLevel#L337-L347)直接打乱原列表，取第一个符合类型或旧版标记的房间，无匹配返回 `null`；[画面分组](@NGroup#L217-L225)则直接用 `Math.random()` 选成员。只替换工具类无法控制这几处的顺序。
