# 简单发芽的音乐、音效、粒子和补间动画

这里的补间动画是按经过的时间在起点和终点之间改值。音乐由播放器准备好以后启动，短音效由音效池装载；粒子和补间则靠场景逐帧更新。声音没响和动画没完成不是一回事：投掷物品要等飞行结束才能从背包取下并结算。[音乐准备](N/audio/Music.java#onPrepared) [音效装载](N/audio/Sample.java#loadNext) [场景更新](N/Game.java#update) [投掷回调](S/items/Item.java#L541-L549)

## 声音开关、暂停和销毁

启动时先按偏好分别启用音乐和音效，再批量预载音效，即使关闭音效也加载。改设置先改播放器或音效池的开关，再写各自偏好。[启动](S/ShatteredPixelDungeon.java#L51-L71) [设置](S/ShatteredPixelDungeon.java#L183-L206) 暂停先让场景暂停、视图暂停并重置脚本，再按音乐、音效的顺序暂停；恢复先清计时基准并恢复视图，再按同样顺序恢复声音；销毁时音乐静音、音效重置。[应用生命周期](N/Game.java#onPause,onResume,onDestroy)

### 为什么重新打开音乐有时从头播

[Music 枚举及唯一实例](N/audio/Music.java#L12-L21)分开保存播放器、上次曲名和循环要求、默认开启的开关。[进入游戏](S/scenes/GameScene.java#L124-L125)请求循环并把双声道音量设为满；[过场淡出](S/scenes/InterlevelScene.java#L295-L304)只有继续游戏或下到第一层时才跟着进度改音量。[volume](N/audio/Music.java#volume)只改当前播放器，不保存给下一首。

- [play](N/audio/Music.java#play)仅当[确实在播放](N/audio/Music.java#isPlaying)且曲名内容相等时直接返回，连循环参数也不更新。其他情况先[停止、释放并清空播放器](N/audio/Music.java#stop)，再记新参数；关闭或曲名为空引用就返回，空字符串不在此列。否则打开资源，按描述符、起始偏移和长度设数据源，设音乐流、两个监听器和循环，异步准备。
- [准备完成](N/audio/Music.java#onPrepared)启动的是回调参数，不再查开关；[错误回调](N/audio/Music.java#onError)反而释放当前字段指向的播放器（若有），清空后返回已处理。同步路径[捕获输入输出异常](N/audio/Music.java#L38-L55)直接释放字段；若打开文件就失败，播放器还没创建，释放本身会抛空指针异常，不能概括为所有错误都静默。
- [pause 和 resume](N/audio/Music.java#pause,resume)仅检查播放器是否存在，暂停不释放，恢复直接启动。[mute](N/audio/Music.java#mute)先忘记曲名再停，不是改开关。[enable 和 isEnabled](N/audio/Music.java#enable,isEnabled)写入和读回开关；关闭仅在正在播放时停，打开而未播放则用记住的参数重新请求。故暂停后重新启用可重建播放器；准备中关闭也不必然阻止迟到的准备回调。[判定条件](N/audio/Music.java#L107-L114)

### 短音效何时可用

[Sample 枚举实例](N/audio/Sample.java#L15-L27)有最多八路的音乐流音效池、资源键到样本编号的映射和默认开启的开关。[reset](N/audio/Sample.java#reset)释放并重建池、装上[空完成回调](N/audio/Sample.java#onLoadComplete:121-123)、清映射，不清[待装载队列](N/audio/Sample.java#loadingQueue)也不改开关。[暂停与恢复](N/audio/Sample.java#pause,resume)对存在的池调用自动暂停、恢复；[开关读写](N/audio/Sample.java#enable,isEnabled)只改或读布尔值，不停已经在响的声音。

[load](N/audio/Sample.java#load)把可变参数按顺序追加，每次都主动取下一项，传空数组也会尝试推进已有队列。换层线程遇深度为五的倍数还会[再装首领音效](S/scenes/InterlevelScene.java#L253-L257)，它在[初始批次](S/ShatteredPixelDungeon.java#L64-L66)中已有；不能假设多次调用必然串行，队列和映射在这里没有加锁。[装载过程](N/audio/Sample.java#loadNext)如下：

1. 取出队首；队空或取到空引用就停，已在映射中则递归取下一项。否则覆盖池监听器，匿名回调不看状态和编号，完成就继续取。[取项与监听](N/audio/Sample.java#L60-L70)
2. 打开资源，以优先级一提交加载，把返回值立即写入映射才关闭描述符，不等完成也不检查返回值。输入输出异常继续下一项；捕获空指针异常则停止这次推进，不清余项，关闭失败也不会回滚已经写入的键。[提交与异常](N/audio/Sample.java#L72-L84)
3. [unload](N/audio/Sample.java#unload)只对已登记的键卸载并移除，不看卸载结果，也不删等待项。[单参](N/audio/Sample.java#play:97-99)左右音量和速率都取一，[双参](N/audio/Sample.java#play:101-103)两耳用同一音量、正常速率；[四参](N/audio/Sample.java#play:105-111)仅在开启且有键时原样返回池的播放结果，优先级与循环次数都为零，否则返回负一。键已登记不等于已解码，池返回零不能改作负一。[下楼](S/scenes/GameScene.java#L261-L263)直接用资源名，[可见战斗命中](S/actors/Char.java#L141-L144)先随机取速率再调用，[投掷](S/items/Item.java#L520-L523)降低双耳音量并加速；这些路径都不等返回值再推进规则。

## 发射一次不等于画出一个粒子

[场景](S/scenes/GameScene.java#emitter)从组里取同类发射器并复活，场景不存在则返回空；[格子定位](S/effects/CellEmitter.java#get,center,bottom)直接调用其方法，没有空值兜底。[组复用](N/Group.java#getFirstAvailable,recycle)先找不存在且运行时类完全相同的对象，否则新建并添加，创建异常打印后返回空。[复活](N/Gizmo.java#revive)只改存活和存在标志，不会重置可见性、位置或子对象。

[Emitter 是一个组](N/particles/Emitter.java#L14-L35)，自己记录矩形、可选跟随对象、工厂、混合方式、间隔、数量、开关、计数、时间和是否自动结束。位置有两种含义：

- [坐标](N/particles/Emitter.java#pos:37-39)或[点](N/particles/Emitter.java#pos:41-43)都转成零面积[矩形](N/particles/Emitter.java#pos:45-52)，清掉跟随对象；[传可视对象](N/particles/Emitter.java#pos:54-56)只换引用。角色的[本体、中心和底边](S/sprites/CharSprite.java#emitter,centerEmitter,bottomEmitter)分别跟随移动、记当时的中心点、记当时的水平线。
- [默认发射](N/particles/Emitter.java#emit:100-114)每次在存下的矩形或目标当时的原始宽高内先抽横坐标再抽纵坐标，不乘缩放。零宽高也调用[随机函数](U/Random.java#Float:17-19)。[工厂](N/particles/Emitter.java#Factory,emit:129-129,lightMode:131-133)收到组本身、从零开始的序号和坐标，自行创建或复用粒子，默认不发光。[火焰工厂](S/effects/particles/FlameParticle.java#L11-L20)改为发光；[绘制](N/particles/Emitter.java#draw)时全组用源透明度和目标系数一相加，正常画完恢复源透明度与一减源透明度，不是恢复任意先前状态。

[burst](N/particles/Emitter.java#burst)传零间隔，[pour](N/particles/Emitter.java#pour)传零数量；[start](N/particles/Emitter.java#start)保存工厂并立即读取发光标志，再写间隔和数量、清计数、在一个间隔内随机取初始时间并打开，不清旧粒子，也不自行复活组。[雪崩魔杖](S/items/wands/WandOfAvalanche.java#L68-L70)直接给正间隔和有限次数；[燃烧](S/sprites/CharSprite.java#L243-L249)持续喷发，即使不可见也启动，仅声音受此处可见性限制。[每帧同步可见性](S/sprites/CharSprite.java#L327-L338)与[移除状态时关闭发射并清引用](S/sprites/CharSprite.java#L274-L311)不同。

[更新](N/particles/Emitter.java#update)进入时若开着，加帧秒数，只在累计值**严格大于**间隔时减一次间隔并传出自增前的计数；一帧可连续补发，只有数量为正且已达到才关闭并跳出。故零间隔的有限爆发不是在调用处发生，累计仍为零时也不发。若进来就关着、允许自动结束（默认允许）且[没有同时存在又存活的孩子](N/Group.java#countLiving)，才[连同成员一起杀死但保留组结构](N/Group.java#kill)。最后仍走父组更新，所以新粒子当帧就耗时，最后一颗在这里死亡要等下一次检查才收组。[组更新与绘制](N/Group.java#update,draw)分别看存在且活动、存在且可见，更新按实时长度递增访问，不按可见性暂停。

### 三种不同的取点办法

- [气体发射器](S/effects/BlobEmitter.java#BlobEmitter,emit)构造时让气体配置自己；体积不正直接返回，区域为空先建立区域，否则按列再按行扫描。只有当前浓度为正且可见的格才在格内随机取点，同一轮所有格共用一个序号；没有合格格也已在[父类](N/particles/Emitter.java#L85-L91)消耗一次计数。
- [魔法飞弹](S/effects/MagicMissile.java#L20-L48)直接写矩形和自己的飞行剩余时间，[扩大范围](S/effects/MagicMissile.java#size)时把起点左上移半边长。[更新](S/effects/MagicMissile.java#update:170-182)先走父类发射，再在仍开启时移动和扣飞行时间，到点关掉并直接调用回调，不等尾迹消失。这里子类私有 `time` 遮住了[父类发射计时](N/particles/Emitter.java#time)，不是同一个值。
- [BitmaskEmitter](N/particles/BitmaskEmitter.java#L10-L16)在[构造](N/particles/BitmaskEmitter.java#BitmaskEmitter:18-26)时记目标图、纹理和位图尺寸。[发射](N/particles/BitmaskEmitter.java#emit)读取当前帧，用归一化帧宽高抽局部坐标并乘整图尺寸，加帧左上偏移后向零截断取像素，低八位非零才接受。传给工厂的是目标位置加局部浮点坐标乘各轴缩放，不加纹理偏移。它要求目标仍是图像，换帧不重取纹理；按安卓像素整数布局检查的是蓝色而非透明度。未查到该子类的实例化，不能因此把筛选改成透明度判断。

### 粒子复用后哪些值还在

[PixelParticle](N/particles/PixelParticle.java#L7-L12)保存基准大小、总寿命和剩余寿命，[构造](N/particles/PixelParticle.java#PixelParticle:14-18)把原点设在半像素处。[reset](N/particles/PixelParticle.java#reset)复活、定位、着色、同时记大小并[写缩放](N/PseudoPixel.java#size)，最后同步两个寿命值，不清速度和加速度。[更新](N/particles/PixelParticle.java#update:32-39)先让[可视对象更新运动](N/Visual.java#update)，再扣帧时间，余量不正就杀死。[Shrinking](N/particles/PixelParticle.java#Shrinking)在[父更新之后](N/particles/PixelParticle.java#update:42-46)仍按基准大小乘剩余寿命再除总寿命写缩放，越过终点可为负，零寿命也没有除零保护。

[溅射](S/effects/Splash.java#L13-L45)在数量不正时直接返回，否则改同一个工厂的颜色、方向、角度范围后预约爆发；[实际生成](S/effects/Splash.java#L48-L65)时才按这些值复用缩小粒子、随机给寿命和速度。连续两次请求若都还没更新，先请求的也可能读到后写的颜色。[火焰](S/effects/particles/FlameParticle.java#L22-L48)则在构造时设颜色、寿命和加速度，另一个两参重置只复活、定位、恢复余量和基准大小、归零速度，不能一律调用五参重置。
