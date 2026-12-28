- [角色状态](G/actors/Char.java#restoreFromBundle:110-121)先恢复父类，逐个跳过空项，让其余状态自行附着，不是把列表赋给角色。一个[英雄](G/actors/hero/Hero.java#restoreFromBundle:249-263)调用父类恢复时会走到这一层；实现存档接口的是[行动者](G/actors/Actor.java#Actor)，不能只登记直接写了接口名的类。

## 按数字找对象时，顺序从哪里来

[SparseArray](U/SparseArray.java#SparseArray)继承安卓的整数键容器，同键重写替换，缺键默认返回空引用。它加的[键数组](U/SparseArray.java#keyArray)和[值列表](U/SparseArray.java#values)都先取长度、按下标从小到大访问，所以都是按数字键升序的新集合；值只复制引用。删掉原表某项不缩短旧列表，修改列表中物品堆的 `seen` 却会改到原对象。

- [掉落](G/levels/Level.java#drop:995-1008)在新堆落入深渊或坑时不把堆加入当前层，而由[地牢](G/Dungeon.java#dropToChasm)按下一深度查列表，缺失才建，随后追加物品。[保存](G/Dungeon.java#saveGame:959-961)枚举现有深度键，对每层按列表顺序写集合；[读回](G/Dungeon.java#loadGame:1178-1187)却只尝试第二层到实际最深层再下一层，且只放回非空列表，不过滤其中的空引用。进入[游戏场景](G/scenes/GameScene.java#L345-L363)时查当前深度，每件先随机找重生格，再依次判药瓶碎裂、种子种下、蜜罐打碎后掉落或普通掉落，处理完才删这个深度的键，随后英雄 `next`。不要在恢复集合时就抽随机格。
- [堆和植物](G/levels/Level.java#restoreFromBundle:424-435,storeInBundle:469-470)按格号存取，按值列表保存；[布置精灵](G/scenes/GameScene.java#L165-L175)则直接使用继承的 `size` 和 `valueAt`。[堆消失](G/items/Heap.java#destroy:741-742)用 `remove`，[拔掉植物](G/levels/Level.java#L1032-L1053)用 `delete`。另一次[视野更新](G/levels/Level.java#L1415-L1428)在有察觉时点亮堆附近九格，英雄检查可见堆后把它标成见过；这里不能深复制。气体倒是[按类取值](G/levels/Level.java#restoreFromBundle:445-449,storeInBundle:472-472)，没有这项数字顺序保证。
- [浮字](G/effects/FloatingText.java#show:85-87,show:89-93,push,kill)只有带键重载会压入对应列表，把重叠旧文字上移；消失只从列表移除自己，负一是跳过移除的标志，不是容器拒收负键。[章节窗](G/windows/WndStory.java#L120-L135)则在查到文字之后才开窗并记下章节。另有绕过子类的[行动者编号](G/actors/Actor.java#L86-L97,L256-L256,L280-L280,L294-L294)与[粒子工厂](G/effects/Speck.java#L441-L456)，直接用安卓父类，前者还需要整体清空，后者按类型复用工厂。

## 位图和帧不是同一种缓存

[BitmapCache](U/BitmapCache.java#BitmapCache,DEFAULT,layers,opts,context)把名称映到各层，层内可混用字符串文件名和整数资源号。游戏[启动](W/noosa/Game.java#onCreate:83-86)给位图缓存和纹理缓存放入同一个上下文；[文件解码选项](U/BitmapCache.java#L18-L22)关闭抖动。[单文件名](U/BitmapCache.java#get:26-28)和[单资源号](U/BitmapCache.java#get:56-58)都进默认层，和显式传默认层名共享结果。

[指定层读文件](U/BitmapCache.java#get:30-54)和[指定层读资源](U/BitmapCache.java#get:60-79)都先按需建层、再查是否有键，有则原样返回。文件路径打开资源流后用上述选项解码，这里未显式关流；输入输出异常返回空且不写键。资源号直接走系统资源解码，不传该组选项，也没有相同的异常捕获。两者若解码正常返回空，都会缓存该空值，不再尝试。[清单层](U/BitmapCache.java#clear:81-86)找不到就不动，找到先清内容后移除；[清全部](U/BitmapCache.java#clear:88-93)也是先逐层清再清总表。内部[层](U/BitmapCache.java#Layer,clear:98-104)先对每个值调用回收，再清映射，既不跳过空值也不去掉重复引用，空值会让清理中断。

实际[像素场景](G/scenes/PixelScene.java#create:91-122)以第一套字体是否为空决定是否整批初始化，传的是[字体图文件名](G/Assets.java#L153-L157)，不指定层或资源号。第一套取整张图高，后几套传字高；[字体创建](W/noosa/BitmapText.java#colorMarked:305-309,colorMarked:311-315,splitBy:254-269)把位图交给纹理缓存，再按标记色分字。没有空图替代；[纹理缓存](W/gltextures/TextureCache.java#L111-L134)自己也能直接解码路径和整数，传位图则直接返回。不能以为清掉位图层就清掉所有纹理。

[BitmapFilm](U/BitmapFilm.java#L9-L13)自己留一张位图和从任意键到像素矩形的表，不是上述字体分字器。[只传图](U/BitmapFilm.java#BitmapFilm:15-18)用空键登记全图；[再传宽](U/BitmapFilm.java#BitmapFilm:20-22)用全图高；[宽高齐全](U/BitmapFilm.java#BitmapFilm:24-34)按整数除法算列数与行数，只取完整格，从左到右、从上到下按零起连续编号，右下边界用下一格起点。零尺寸会除零，负尺寸不会生成正数行列的完整网格。[添加和查询](U/BitmapFilm.java#add,get)原样存取矩形引用，同键覆盖，缺键为空。本次在该类的索引依赖中未找到外部使用者，不把它接进字体渲染。

## 哪个监听者先收到消息

[Signal 和监听接口](U/Signal.java#Signal:6-6,listeners,canceled,stackMode,Listener,onSignal)用链表保存接收一个参数而无返回值的监听者。[默认构造](U/Signal.java#Signal:14-16)按加入顺序，[显式构造](U/Signal.java#Signal:18-20)传真则后加先收。[加入](U/Signal.java#add)先按包含关系去重，重复加入不改变位置；[移除、清空、替换与计数](U/Signal.java#remove,removeAll,replace,numListeners)分别删指定项、清表、清表后加入一个、返回当前长度，不存在时移除不影响尾项。

[分发](U/Signal.java#dispatch)与这些列表操作都在同一实例上同步。先复制数组，再清取消标志，每到一个旧成员还要看它是否仍在原表，仍在才调用；回调返回后检查[取消](U/Signal.java#cancel)设置的标志，真则立即结束。新增者不在本轮数组，被删又重新加入的旧成员可能按旧位置收到。取消本身不加锁，不是永久退订；递归分发会重置并共用同一个标志，回调抛错则直接中断，没有逐个捕获。

[一帧中](W/noosa/Game.java#update:294-307)先算经过时间，依次处理并清空触摸和按键队列，再更新场景和相机。三个用法不能合成一个全局事件队列：

1. [按键](W/input/Keys.java#event,processTouchEvents)后加先收，按下和松开都传事件。[场景](W/noosa/Scene.java#create,destroy)注册并在销毁时移除；后开的[窗口](G/ui/Window.java#L87-L87,L120-L141)按下时处理返回键或菜单键，随后无条件取消，连松开和未处理键也不会落到底下的场景。
2. [触摸](W/input/Touchscreen.java#event,processTouchEvents)也后加先收，移动更新指针后分发空引用，抬起移走指针并发出抬起后的对象。[触摸区](W/noosa/TouchArea.java#L22-L31,onSignal,destroy)命中而未启用也可能拦截；启用时命中按下或同一触摸抬起才取消传播，命中抬起先通知松开，再在身份一致时清记录并点击。空参数让持有触摸的区域拖动；在外面松开只通知并清掉已有记录。区域销毁移除自己，[场景销毁](G/scenes/PixelScene.java#destroy)清掉整张触摸监听表。
3. [日志](G/utils/GLog.java#update,i)用默认顺序，有参数先格式化，写系统日志后同步发文字。[日志控件](G/ui/GameLog.java#L24-L28,onSignal:44-75,destroy)直接替换全部订阅，销毁移除自己。它按前缀选色并剥掉标记，颜色一致且上一条未到行数限制时拼接文字并改历史，否则另建一条。

## 回调何时归还行动机会

[Callback](U/Callback.java#Callback,call)只约定无参、无返回值的调用，不保证延后执行，也没有统一的判空、只执行一次或结束回合规则。

- [法杖](G/items/wands/Wand.java#L382-L389,fx,wandUsed)可用时使英雄忙碌，把先施法再扣充能、检查鉴定或更新快捷栏、最后花时间的操作放进回调。默认魔法弹按帧减去经过时间，到期先停发再直接调用，不判空。[魔法弹](G/effects/MagicMissile.java#L170-L182) 与之相反，[雷电法杖](G/items/wands/WandOfLightning.java#fx:115-116)给闪电动画传空，自己立即调用；[闪电结束](G/effects/Lightning.java#L63-L73)判空，不再结算一次。另有[输血](G/items/wands/WandOfTransfusion.java#fx)、[解离](G/items/wands/WandOfDisintegration.java#fx)、[另一种解离](G/items/wands/WandOfDisintegration2.java#fx)和[棱光](G/items/wands/WandOfPrismaticLight.java#fx)也直接调用。[解离戒指](G/items/artifacts/RingOfDisintegration.java#discharge,fx)则先算命中格，同步回调里对命中格结算，再更新快捷栏，不走法杖扣充能流程。
- [投掷物精灵](G/sprites/MissileSprite.java#L64-L67,onComplete)到达后先停止自身，再调用非空回调。[丢物品](G/items/Item.java#cast:539-549)此时才从背包分离、处理落点，再用事先算好的延时结束行动。[角色精灵](G/sprites/CharSprite.java#onComplete:398-421,onComplete:424-444)则分情况：跳跃结束先按条件激起水花，再调用非空跳跃回调；普通移动清移动状态、移除移动动画、通知角色再唤醒等待者；帧动画有指定回调就先调用后置空，不再做默认攻击或操作完成处理。
- [幽灵鼠远攻](G/actors/mobs/SpectralRat.java#doAttack,zap,onZapComplete,call)只要任一端可见就让精灵发射并返回假；[精灵](G/sprites/SpectralRatSprite.java#L43-L48)传的匿名回调走 `onZapComplete`，先花时间并判命中、按条件抽虚弱和伤害，再 `next`，不是直接用鼠自身只调 `next` 的 `call`。两端不可见当场结算并返回真，邻格则交回父类。

[英雄花时并继续](G/actors/hero/Hero.java#spendAndNext)依次置忙、花时、`next`；[行动者](G/actors/Actor.java#next,processing,process:216-237)只有自己是当前对象才清掉它，调度暂停时线程会进入等待。[游戏场景](G/scenes/GameScene.java#L411-L415,L429-L440)更新时看没有当前对象且英雄活着，才启动或通知线程；不是每次 `call` 都直接递归执行下一回合。

## 网页版怎样拆

以下是移植建议，遵循[依赖方向](../../architecture/boundaries.md#目录骨架)和[外部能力](../../architecture/logic-core.md#随机数时钟和存档)，不预设和其他变体共用实现。

- `src/logic/outside.ts` 声明同步存档接口，启动入口通过 `connect` 接入内存中的文件服务；规则用 `files.newBundle()` 建容器。`src/logic/Bundlable.ts` 定义对象读写约定，逻辑启动时提供稳定编号、旧全名到编号的映射、可无参恢复的工厂与状态读写适配器。`src/platform/Bundle.ts` 实现容器和文本转换，只按注入的能力工作，不导入角色、物品或逻辑类型。把枚举、字符串、子容器、对象、集合以及各类数组的写入分名，按原静态类型选，不通过空值或首项猜测；类数组保留有编号但不能无参构造的类型，读对象才检查可构造性。不要用打包后的类名，更不能把档内任意字符串当代码加载。
- `src/platform/FileOperations.ts` 管理游戏私有文件与备份两个独立范围，提供分开写、按名读、删文件、递归复制，启动时先载入内存再开放同步接口。`src/logic/` 的存档调用者决定何时校正时间、写哪两份、怎样处理失败和重建地图；预览和实际恢复不能合并。`src/ui/` 的恢复窗负责确认、失败提示、成功后结束本次游戏，复制不触碰站点的其他数据。浏览器持久写入若晚于内存更新，须区分同步写入结果与随后持久化失败；具体持久化介质、如何接收安卓备份以及是否另行改进先删后复制的风险未定，不在本次改变语义。
- `src/shared/SparseArray.ts` 封装数字键表，分别提供按下标取、按键取、删除和浅复制，按数值排序。掉到下一层的物品由逻辑在相当于场景创建的时点调用，重生格从逻辑注入的随机源取；画面只读布置结果。`src/platform/BitmapCache.ts` 保存分层的解码结果和释放操作，资源加载能力由入口提供，平台不导入内容表；`src/render/BitmapFilm.ts` 保留像素帧，字体在画面一侧另按颜色切。异步解码须先准备完再进入依赖同步像素读取的建字体步骤。
- `src/shared/Signal.ts` 与 `src/shared/Callback.ts` 分别保留同步监听和模块内回调，不依赖游戏。平台收输入，界面和画面按监听顺序消费，日志从逻辑只发文字和必要的分类数据。跨越逻辑与画面的回调按[等待画面](../../architecture/logic-core.md#要等画面放完的地方)改成普通数据与完成编号：规则保留待结算对象、目标、延时和动作，画面按帧推进，完成时只交还编号，规则找回对应动作执行并按原条件继续。立即结算的雷电只发特效，不取等待编号；移动完成、跳跃和攻击不能互相代替。帧时长来自画面更新，存档和监听表本身不另取时钟或随机数。

### 验证拆分没有改掉结果

1. 构造 `[有效对象, 未登记类的对象, 有效对象]` 与 `[有效对象, 数字, 有效对象]` 两个集合，前者应得三个位置且中间为空，后者只得首项；分别放进怪物和植物列表，再对照[读层的不同结果](G/levels/Level.java#restoreFromBundle:431-443)。另在同一个已写键传空对象、空集合、空字符串，依次验证旧值保留、覆盖成空数组、覆盖成空串。[写入分支](U/Bundle.java#put:243-253,put:337-350,put:227-233)
2. 先放键十再放二，得到的键应是二、十而非插入顺序或文本顺序。取值列表后删二，旧列表仍有两项。给五乘三像素图按二乘二切片，应只得编号零和一；按整图构造则只有空键。[顺序](U/SparseArray.java#keyArray,values) [切片](U/BitmapFilm.java#BitmapFilm:15-18,BitmapFilm:24-34)
3. 让首个监听者移除第二个并新增第三个，本次后两者都不应调用；改成删后重加第二个，它本轮仍会收到。让首个监听者先取消再嵌套分发另一条不取消的消息，外层取消会被重置。[分发与取消](U/Signal.java#dispatch,cancel)
4. 对照[雷电](G/items/wands/WandOfLightning.java#fx)和[普通魔法弹](G/effects/MagicMissile.java#L173-L180)，在发射返回时和画面结束后各查一次充能与行动时间：前者第一次就变，后者只在到达后变，两者都只能结算一次。测试画面要能暂存完成编号，而不是一收到就回送。
