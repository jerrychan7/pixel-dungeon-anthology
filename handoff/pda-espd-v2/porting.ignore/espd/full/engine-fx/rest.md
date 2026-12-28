
### 谁会暂停发射

[铁匠](S/sprites/BlacksmithSprite.java#L35-L62)自己新建组并关掉自动结束，空闲动画完成且可见才重复爆发，音量用浮点数除以与英雄的距离，不在此处限制上界。[首领血条](S/ui/BossHealthBar.java#L47-L52)先启动持续发射，禁用自动结束并立刻关掉；[血条更新](S/ui/BossHealthBar.java#L67-L84)先更新子对象，再按流血标志直接切换 `on`，不重新随机计时，首领死亡或离开则停用并隐藏血条。[选角按下](S/scenes/StartScene.java#L359-L369)相反，每次先复活再重新开始。

[城市烟雾](S/levels/CityLevel.java#L147-L177)、[监狱火把](S/levels/PrisonLevel.java#L137-L159)和[下水道水滴](S/levels/SewerLevel.java#L151-L188)都用零高度线段持续发射，自己把可见性设为格子可见性并仅在可见时调用父更新，连已有孩子也暂停。火把另加光晕，水滴还在父更新后单独计时，向下一行加涟漪并随机重置延迟。烟雾和水滴的静态 `factory` 与发射器的实例字段要分开。[父类保存工厂](N/particles/Emitter.java#L66-L70)

## 补间结束后谁继续行动

[帧开始](N/Game.java#L197-L208)按单调毫秒差取步长，恢复时[清零基准](N/Game.java#onResume)，首帧步长为零。[换景和更新](N/Game.java#L280-L307)重置帧时间与时间倍率；正常更新用步长乘倍率换成秒，在场景之后更新相机。[游戏场景](S/scenes/GameScene.java#L419-L441)缺英雄或场景就返回，否则先更新子对象，再看是否应启动或唤醒行动线程。这里 `freezeEmitters` 的判断围住水面偏移，并不包住父更新。[组遍历](N/Group.java#update)与[发射器](N/particles/Emitter.java#update)也没有以此标志统一跳过更新。

[Tweener](N/tweeners/Tweener.java#L7-L14)本身是组中可更新的对象，[构造](N/tweeners/Tweener.java#Tweener:16-23)记目标、总秒数，已用秒数从零开始。[stop](N/tweeners/Tweener.java#stop)只写时间：要求完成设为总时长，否则设为负一。真正处理在[下次更新](N/tweeners/Tweener.java#update)：

- 入口已用时间为负就直接通知完成、杀死自身、返回，不写终值。否则先累加帧秒数，未到时传比例给[子类改值](N/tweeners/Tweener.java#updateValues)，到达或超过时传一，才通知并杀死。非负帧长下，零时长初次更新就完成，不需要除以零。
- [默认完成方法](N/tweeners/Tweener.java#onComplete:46-50)把补间对象自身传给可选的[监听器](N/tweeners/Tweener.java#Listener,onComplete:55-55)，不检查目标是否存在。覆盖后若不调用父方法则不转发；监听器若抛出异常，随后那次 `kill` 不会执行。[杀死](N/Gizmo.java#kill)只清存活、存在标志；[杀死并擦除](N/Gizmo.java#killAndErase)还让父组[留空位而不是压缩列表](N/Group.java#erase,remove)。

### 值是复制还是共用

[点插值](U/PointF.java#inter)逐轴计算起点加差值乘进度，返回新点。以下各类都把目标交给父类，但更新用各自保存的字段。

- [PosTweener](N/tweeners/PosTweener.java#L7-L12)在[构造](N/tweeners/PosTweener.java#PosTweener:14-20)时取[位置副本](N/Visual.java#L101-L109)，终点保留引用；[写回](N/tweeners/PosTweener.java#updateValues)把插值点的坐标写到对象上。
- [ScaleTweener](N/tweeners/ScaleTweener.java#L7-L12)的[起点](N/tweeners/ScaleTweener.java#ScaleTweener:14-20)直接引用原缩放，终点引用参数，[每步替换缩放对象](N/tweeners/ScaleTweener.java#updateValues)。[怪物坠落](S/sprites/MobSprite.java#L38-L55)缩到零还同步减透明度，完成时擦除精灵和补间。
- [CameraScrollTweener](N/tweeners/CameraScrollTweener.java#L7-L12)同样[保存原滚动向量和终点引用](N/tweeners/CameraScrollTweener.java#CameraScrollTweener:14-20)，[替换相机滚动向量](N/tweeners/CameraScrollTweener.java#updateValues)。[Delayer](N/tweeners/Delayer.java#L4-L4)传空目标，[无参](N/tweeners/Delayer.java#Delayer:6-8)时长为零，[有参](N/tweeners/Delayer.java#Delayer:10-12)照传秒数，[进度方法](N/tweeners/Delayer.java#updateValues)为空，只靠父类完成机制。这两类未查到业务实例化。
- [AlphaTweener](N/tweeners/AlphaTweener.java#L6-L11)在[构造](N/tweeners/AlphaTweener.java#AlphaTweener:13-19)时保存当前透明度和终值减起值的差，[更新](N/tweeners/AlphaTweener.java#updateValues)用起值加差乘进度。[透明度读写](N/Visual.java#L151-L158)读乘项加偏移，写时清偏移。[隐形](S/items/potions/PotionOfInvisibility.java#melt)没父组直接赋值，有父组才渐变；[怪物死亡动画结束](S/sprites/MobSprite.java#L22-L35)淡到零再擦除两者；[状态图标退出](S/ui/BuffIndicator.java#L126-L147)在淡出同时放大，完成方法只擦除图标。

### 不能把中断当成丢弃回调

[角色移动](S/sprites/CharSprite.java#L125-L145)把位置补间加到父组，登记自身监听并标记移动；中断只请求不补终值的停止。[完成分派](S/sprites/CharSprite.java#L397-L420)按对象身份区分：当前移动在同步块里清移动标记、杀死并擦除补间、清引用、调角色的[移动完成方法](S/actors/Char.java#onMotionComplete)（基类为空），最后唤醒等待者。不是当前引用就不走此分支。[行动线程](S/actors/Actor.java#L182-L211)选中带精灵的角色后若仍移动就等待，恢复后检查中断，已中断则清当前对象且不行动，否则才调用行动方法；这不是在监听器里无条件开始下一回合。

[跳跃](S/sprites/CharSprite.java#L182-L188)按距离定高度和时长，[自定义插值](S/sprites/CharSprite.java#L446-L469)在线性位置上加竖直抛物线偏移。[跳跃完成](S/sprites/CharSprite.java#L399-L406)在可见、落水格且非飞行时加涟漪，再调非空跳跃回调，不走普通移动的唤醒流程。

[投射精灵](S/sprites/MissileSprite.java#L22-L66)允许物品为空，改传图号零和空发光信息；复活后保存回调，按格子世界坐标的距离除速度设置位置补间时长。[完成](S/sprites/MissileSprite.java#onComplete)先杀投射精灵再调用非空回调。[物品投掷](S/items/Item.java#L541-L549)在这里从背包分离物品、处理落格、再消耗之前算好的时间并交还行动权。因此不能按音效长度结算，也不能在创建补间时扣物品。

## 网页版怎样拆

以下是移植建议，不预定其他变体共用实现。

- `src/platform/audio/` 分 `Music.ts`、`Sample.ts`，各保留一个实例。音乐接收可空资源名、循环标志，提供播放、音量、停、静音、启停查询与生命周期方法；音效接受资源名序列加载、按键卸载，按参数个数展开播放参数并返回数字。由 `src/ui/` 读取偏好、传入内容表资源名、转交暂停恢复和销毁；平台不反向读取场景或内容表。逻辑只通过自己声明的声音通知传键和参数，不拿池编号决定命中。浏览器首次播放受限、异步错误如何对应安卓错误仍需平台验证，不能用自动重试改变曲目选择。
- `src/render/particles/` 中 `Emitter.ts` 连同工厂，`BitmaskEmitter.ts` 依赖图像帧和平台解码后的像素，`PixelParticle.ts` 连同缩小子类。定位按坐标、点、矩形、跟随对象分入口；启动、开关、复活分开。混合状态只通过绘制接口切换，底层实现放 `src/render/webgl2/`。逻辑只发格号、对象标识、效果种类、数量等通知，画面解析位置和工厂。界面自有图标和血条由 `src/ui/` 管，不让画面导入界面。
- `src/render/tweeners/` 中 `Tweener.ts` 放基类与监听协议，位置、透明度、缩放、相机滚动、延迟各自同名文件依赖基类，不让基类依赖子类。平台提供帧时钟和随机源，界面驱动场景，画面在开始发射、取点和粒子重置的原位置取随机数；规则调用处已求值的随机参数仍从逻辑注入的随机接口取得，不因静音跳过。暂停不追补后台时间；重建场景不把旧的发射计时、补间或播放器句柄当作存档字段。
- `src/logic/` 自行声明移动、跳跃、投掷等请求及完成接口，界面桥接到画面。移动按角色和本次请求记录等待，匹配完成后清等待再恢复原调度位置；投掷保留落格与耗时在逻辑回调里。无画面测试也要按顺序交付完成，区分停止但通知和场景中断；不把普通粒子消失或音效加载当作行动完成。

## 怎样查出移植差异

1. [炸弹](S/items/bombs/Bomb.java#L205-L212)在可见判断之前用双参传音量二，即使不可见也应向池传两个二和正常速率，不在包装层截到一。[幽灵构造](S/actors/mobs/npcs/Ghost.java#L82-L86)重提已预载的键，模拟前一项已登记但未完成，确认不会重复提交该键，失败回调仍推进队列。[音效包装](N/audio/Sample.java#play:101-103,loadNext)
2. 让[发射时间](N/particles/Emitter.java#update)恰等于间隔，下一帧才多出一点，检查序号从零开始且只在第二帧发射；按 Java 单精度构造临界值。零间隔又无限量时，一旦累计为正循环无法退出；[溅射](S/effects/Splash.java#L17-L37)挡住非正数量，[输血魔杖](S/items/wands/WandOfTransfusion.java#L61-L67)却直接用一加等级整除二，奇数等级要向零截断。用有界步数模拟异常输入，不把防护悄悄加进正常行为。[位图采样](N/particles/BitmaskEmitter.java#emit)也要用只含纯红的帧做有界验证：蓝色全零会一直重试。
3. 给[缩放](N/tweeners/ScaleTweener.java#updateValues)从一到零连续传一半、四分之三，第二次应得四分之一；若原地改起点就成八分之一。再让[飞弹](S/effects/MagicMissile.java#L170-L182)飞行时间长于发射间隔，验证开始喷发没覆盖到达时间，两个同名计时字段在 TypeScript 必须改成不同名字。
4. 移动到一半调用[中断](S/sprites/CharSprite.java#interruptMotion)，调用当下不通知，下一次更新不跳到终点但应释放等待。另测[同格投射](S/sprites/MissileSprite.java#L38-L65)，验证零时长在更新时仍[写终值再通知](N/tweeners/Tweener.java#update)，物品只结算一次。
