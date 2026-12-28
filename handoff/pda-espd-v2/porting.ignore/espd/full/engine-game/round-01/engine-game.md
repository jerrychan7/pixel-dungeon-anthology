# 简单发芽的帧循环、场景、相机和触摸

**点下按钮时请求切场景，不等于立刻换掉场景。** 引擎在有效帧开始时兑现请求，然后才分发积压的触摸和按键、更新场景和相机、绘制。于是前一帧末尾排队的输入可能送到新场景；反过来，本帧分发输入时提出的切换不会打断本帧。[Game.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onDrawFrame,step:259-274,update,draw)

## 从启动到一帧结束

[Game](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#L33-L35,Game:77-80,sceneClass,requestedReset) 既是安卓活动，又接收渲染和触摸回调。构造只记下场景类，初始已有重建请求；[ShatteredPixelDungeon](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ShatteredPixelDungeon.java#ShatteredPixelDungeon:26-34,onCreate) 传入标题场景，在父类初始化后另管方向、沉浸显示、声音开关、预载和字体。

[创建活动](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onCreate,dispWidth,dispHeight,density,version,versionCode,view,holder) 时，`instance` 和位图、纹理缓存的上下文都指向活动。显示指标给出密度和显示器像素尺寸，和随后收到的绘图区宽高是两组数。版本名和版本号分别查，找不到包分别退到 `???` 和 0；前者显示在[标题页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/TitleScene.java#L158-L168)，后者写进[存档](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L922-L922,L1058-L1058)。音量键控制音乐流；创建支持 OpenGL ES 2 的绘图视图，不请求深度缓冲，安装渲染器、触摸监听并设为内容；`holder` 只声明，不据此判断视图是否就绪。[读取存档文件](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L1195-L1195,L1228-L1228) 和[打开外链](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/AboutScene.java#L88-L94) 也借用活动，不能把 `instance` 当作单纯的场景指针。

[绘图表面创建](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onSurfaceCreated) 时启用源透明度和一减源透明度的混合，重载纹理和已渲染文字，刷新顶点缓冲；[尺寸变化](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onSurfaceChanged,width,height) 只设视口和静态宽高，不直接重建场景或相机。[沉浸模式](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ShatteredPixelDungeon.java#immerse,onSurfaceChanged,updateImmersiveMode) 在界面线程更新标志，子类在收到尺寸回调、父类完成后才据此请求重建并清标志；更新系统界面时的异常会报告。

1. [每帧入口](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onDrawFrame,now,step:63-63) 发现任一维为零就返回，连输入也不排空。否则先用[墙上时间](/pd.ignore/espd/app/src/main/java/com/watabou/utils/SystemTime.java#tick) 更新毫秒时间戳，再用包含休眠的单调毫秒时钟取差；`now` 为零时差为零。二者不是同一时钟。
2. [step 方法](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#step:259-274) 处理待切换场景后必经正常更新路径；[更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#update,timeScale,elapsed) 先算 `elapsed = timeScale × 毫秒差 × 0.001`，不限制最大值。先处理并清掉触摸，再处理并清掉按键；不是按两个队列的时间戳混排。最后更新场景，再更新相机。时差为零也会执行这些步骤，例如[按钮按住计时](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#update) 不增长，但输入仍能触发点击。
3. [回到帧入口](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onDrawFrame:204-208,draw) 清两套着色程序的相机缓存、关裁剪、清颜色缓冲，然后交给场景画；[无光照程序](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/NoosaScriptNoLighting.java#NoosaScriptNoLighting) 继承[相机缓存处理](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/NoosaScript.java#resetCamera,camera)。同一相机对象下一帧的矩阵也可能变，不能只靠对象相同就跨帧跳过上传。

## 请求和实际切换

[取当前场景](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#scene:52-52,scene:255-257) 返回活动持有的实例而不是待创建的类，首次创建前可以为空；活动本身为空时没有保护。[开始页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/StartScene.java#L169-L170) 比较实例身份后才请求重建自己；[故事窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndStory.java#L132-L132) 直接往当前场景加子项。

- [单参数切换](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#switchScene:244-247,resetScene) 覆盖目标类并置位，`resetScene()` 重新请求已记录的类，哪怕它还没显示。连续请求不排队，最后写入的类胜出。[双参数版本](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#switchScene:249-253,onChange,SceneChangeCallback,beforeCreate,afterCreate) 还保存回调；单参数版本不清它，[实际切换](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#switchScene:280-292) 没有调用这两个钩子。不要凭方法名补调。
- [开始处理](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#requestedScene,step:259-274) 先清标志，再无参实例化，成功后暂存对象。仅捕获实例化和访问异常，打印堆栈后仍更新；若创建对象失败，已有场景可继续，首次失败则更新路径没有空保护，也没有自动重试。[无参切换](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#switchScene:280-292) 先重置全部相机，再销毁旧场景、安装新实例并调用 `create`，最后把已用秒数归零、时间倍率置一。因此 `create` 可见此前的时间状态，当帧 `update` 又以本帧已算好的毫秒差重算秒数；切换不等于恢复活动。销毁或创建中的运行时错误不在上述两类异常内，流程也没有回滚。
- [不淡入的请求](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ShatteredPixelDungeon.java#switchNoFade) 先写共享标志再走单参数版本；[无参淡入](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#fadeIn:268-274) 才消费它，否则加黑色过渡。[标题页按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/TitleScene.java#L109-L126) 用它打开介绍、开始或排名。[开始新局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/StartScene.java#startNewGame) 清英雄、指定下楼，依设置直接去换层页或先看序章，由[序章窗口关闭](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/IntroScene.java#L16-L22) 再请求换层。并非所有目标都是换层页，例如[护符结局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/AmuletScene.java#L46-L53) 先胜利结算、删档，再按是否无文字选标题或排名。
- [上下楼](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L979-L979,L1006-L1006,L1051-L1051)、[坠落](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/features/Chasm.java#L128-L137)、[复活](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndResurrect.java#L56-L56) 等先在调用处决定要做什么，再请求场景，上楼还可能去地表。[换层页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/InterlevelScene.java#L253-L270,update,onBackPressed:568-570) 让工作线程与淡入并行：淡入结束且任务成功完成就淡出，否则静候；静候中任务成功也转淡出。淡出用帧秒数推进，结束才请求游戏页。静候中找不到文件和其他读写错误分别弹窗，关闭错误窗回开始页，其他异常转运行时错误；无错误时等待秒数转整数恰为 10 才抛超时，并非大于等于 10。场景自身的返回键不退出。

## 场景的输入、回合与暂停

[Scene](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Scene.java#Scene,keyListener,create,destroy,update,camera) 是组，创建时登记按键监听；仅当活动存在且按下时分派返回和菜单。销毁先移除监听再销毁组，更新委托组，取相机返回当时的主相机。[组](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#destroy,update,draw) 更新存在且活跃的子项，画存在且可见的子项，销毁递归处理子项；[像素场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#destroy) 在父类销毁之后还清空触摸监听，这与清空指针表不同。

[触摸入口](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#motionEvents,onTouch) 在锁内复制事件并返回真；[按键按下和抬起](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#keysEvents,onKeyDown,onKeyUp) 对音量增减返回假，其余保存原事件并返回真。注意写按键队列锁的仍是触摸队列，而[消费按键](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#update) 锁的是按键队列，不能声称两端有同一把锁保护。[按键处理](/pd.ignore/espd/app/src/main/java/com/watabou/input/Keys.java#event,processTouchEvents) 区分按下和抬起；它和[触摸](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#event) 都把新监听放前面，[信号分发](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Signal.java#add,dispatch,cancel) 去重，遍历快照，每次确认仍注册，回调取消后才停止，新增监听一般要等下一次分发。

[默认返回](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Scene.java#onBackPressed,onMenuPressed) 结束活动，菜单无动作。[窗口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#onSignal,onBackPressed,hide,destroy) 后注册先接收，按下时处理，连抬起和无关键也取消传播；默认返回会从父组摘除并销毁，注销按键、移除相机。[游戏页返回](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#onBackPressed,onMenuPressed,cancel,cancelCellSelector) 先取消当前行动或休息，否则尝试取消非默认选格，仍未处理才开游戏菜单；菜单键要英雄已就绪才打开背包。

[游戏页更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L411-L441,L466-L466) 缺英雄或场景直接返回；否则先更新组，未冻结时移动水面。英雄活着且[当前没有行动者](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#processing) 时，线程不活就启动（单核降优先级），已活就通知，后面按英雄就绪状态启用选格。不是渲染线程每帧同步调用一次行动。[行动循环](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#process:182-239) 可以等移动中的精灵，也可以连续行动；停止连续行动时通知游戏页后在线程自身上等，收到中断会处理清空当前行动者的请求，而不是直接退出整个循环。

- [暂停活动](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onPause) 先让非空场景暂停，再停视图、重置绘图脚本、暂停音乐和音效。[场景基类](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Scene.java#pause,resume) 两个钩子为空；[游戏页暂停](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#pause) 同步执行保存全部、保存徽章，若前者抛出读写异常则后者跳过，异常被吞掉。[保存全部](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#saveAll) 在英雄存活时校正行动时间、存游戏和楼层、更新进度；否则若复活窗尚在，关窗并执行真正死亡。
- [恢复活动](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onResume) 只清上次计时、恢复视图和两种声音，不调 `scene.resume()`，也不直接清输入。[销毁活动](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onDestroy,destroyGame) 先销毁非空场景、清场景和活动指针，再静音音乐、重置音效。[游戏页销毁](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#destroy) 若行动线程还活着就中断并最多等待一次 15 秒，等待被中断会报告；复查仍在处理则抛错，不继续清理。正常才解除发射器冻结、清游戏页静态指针、存徽章并交父类销毁。

## 从相机到画面

[相机](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#L11-L18,reset:45-47,reset:49-61,add,remove,destroy) 是 `Gizmo`，所有实例并非自动参加更新。无参重置先造一倍全屏相机；带参数重置重算 `2/绘图区宽` 和 `2/绘图区高`，逐个销毁旧列表成员（这里只断开跟随目标），清表，然后把传来的相机加入并设为主相机，返回它。添加允许重复；移除只删首个匹配，不销毁或改主指针，即使不在表里也返回原参数。[批量更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#updateAll) 固定开始时的长度，按下标只更新 `exists && active` 的对象，不查可见性，也没有复制列表。

[像素场景创建](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#create:50-89) 先走父类，再清游戏页静态指针，按横竖屏取最小尺寸，分别由绘图区和显示器求倍率上限。偏好倍率低于密度两倍向上取整或超过绘图区上限时，从密度的 2.5 倍向上取整开始递减。注意循环是“宽不够，或者高不够且倍率大于一”，不是两个条件都受下限保护。随后再次重置，主相机换成像素相机，另加默认倍率的全屏界面相机；[游戏页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#create:129-130,L222-L231,L365-L365) 只把主相机改为默认值加保存的偏移并限制到允许范围，地图和工具栏因此能分别缩放。

### 同一块区域有三种尺寸

[构造器](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#Camera:94-109,L20-L35) 存屏幕左上角 `x,y`、逻辑宽高和倍率，另存乘倍率后向零截断的整像素宽高，滚动量从零开始，矩阵初始化为四阶单位阵。[全屏工厂](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#createFullscreen) 将屏幕宽高除倍率向上取整得逻辑尺寸，再将剩余像素先转整数再整除二，允许负偏移，标记全屏但不自行登记。[像素相机构造](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#PixelCamera:330-336) 也这样居中，却未把全屏标志设真。

- [改变大小](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#resize) 接收新的逻辑宽高，重算整数像素尺寸；[直接缩放](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#zoom:122-129) 反而保持整数像素尺寸，用新倍率反推并截断逻辑尺寸，再对准给定焦点。[单参数缩放](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#zoom:116-120) 先以旧滚动量加旧宽高的整数一半作焦点。[同名宽高方法](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#screenWidth:190-192,screenHeight:194-196) 返回当前逻辑尺寸乘倍率的浮点结果，不保证等于保存的整数。[窗口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L77-L87,resize,offset) 按外框新尺寸重算并用方法值居中，还能通过纵向偏移连同阴影一起移动。
- [中心和对焦](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#center,focusOn:166-168,focusOn:170-172,focusOn:174-176) 中的中心只是逻辑宽高各整除二，不含滚动量；对焦把滚动量写为焦点减该中心。传点取坐标，传图像取[图像中心](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#center:117-119)，不在这里设置持续跟随。[命中检测](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#hitTest) 检查保存的整数像素矩形，含左上、不含右下。[屏幕转相机](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#screenToCamera) 先减视口原点再除倍率、加滚动量，返回浮点点；[反向](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#cameraToScreen) 减滚动量、乘倍率、加原点后才整体转整数。二者都不计震动、像素对齐，也不自动做命中检测。
- [地表场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/SurfaceScene.java#L68-L73,L123-L128,L168-L168) 用反向转换定位天空视口，注册独立相机，点天空让宠物跳，结束移除相机。[滚动面板](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#L22-L43,layout,L84-L130) 先为内容注册小相机，布局时用外层相机转换左上角并重设大小；直接滚动写 `scroll`，拖动时由前后位置差除倍率并限制到内容范围，未拖动点击才经内容相机换回局部坐标，销毁时移除。

### 跟随、震动和裁剪

[相机更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#update,L37-L43,shake) 先调父类，有目标就重新对焦；震动请求把两轴幅度和剩余、总时长一起覆盖。每帧先扣 `elapsed`，仍大于零才按横、纵顺序分别在正负幅度间取[随机浮点值](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#Float:13-15)，再乘剩余时间比例，否则两轴清零，最后写矩阵。[受击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L153-L160) 针对英雄按伤害算幅度，超过阈值限制后在扣血前震动；[坠落](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/features/Chasm.java#L149-L149) 直接给定幅度和时长。连续请求不是相加，恰好到期不取随机数。

[危险提示](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/DangerIndicator.java#onClick) 在有敌人且英雄没有当前行动时清目标再对焦敌人；[头像](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/StatusPane.java#L59-L67) 只在英雄精灵不可见时对焦，没清目标；不论是否对焦都会打开英雄窗；[英雄放置或移动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/HeroSprite.java#place,move) 会把自己重新设为目标。因此拖动解除跟随后，不保证下一步仍停在原处。

[矩阵](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#updateMatrix) 的横向比例是倍率乘 `invW2`，纵向比例是负倍率乘 `invH2`；平移从左上角 `(-1,+1)` 出发，加上视口的屏幕位移（纵向取负），再减去滚动和震动之和乘各自的有符号比例。[像素相机](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#align:253-255,updateMatrix) 先把各轴之和乘倍率四舍五入再除倍率。[着色程序](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/NoosaScript.java#camera) 收到空相机时用主相机；相机变且矩阵非空才上传，并按全屏标志决定关闭裁剪或使用整数像素宽高裁剪，裁剪底边是绘图区高减相机像素高再减 `y`。

## 从手指到选格

[触摸处理](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents,Touch:77-86,update,up) 按指针编号保存对象，按下创建起点和当前位置，首指按下和最后抬起还切换整体触摸标志。移动时更新已知各指后只分发一次 `null`；抬起取出并移除原对象、把 `down` 改为假再分发，不从抬起事件刷新坐标。未知移动忽略该指，未知抬起却可能空引用；取消动作没有清理分支。正常处理后回收事件。

[触摸区](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L8-L16,TouchArea:18-23,TouchArea:25-32) 继承图像并在构造时注册监听。传外部目标时自身矩形全零，命中看目标，例如[图片按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SimpleButton.java#L26-L41) 按下提亮、抬起恢复、点击转交按钮，[故事窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndStory.java#L99-L104) 点外框隐藏。传坐标和尺寸则自身就是目标，虽不可见仍能响应。[窗口遮挡区](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L46-L58) 用界面相机覆盖全屏，窗口仍挂着且点在外框外才触发返回。

[分发入口](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal:34-42) 先判断非空触摸是否命中目标，屏幕坐标向零截断。通常[图像](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#overlapsScreenPoint,overlapsPoint) 经目标相机转坐标，无相机为假，再按含缩放的半开矩形判定；[相机可从父组取并缓存，活跃性沿父链检查](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#camera,isActive)。不活跃时直接返回，只有命中且 `blockWhenInactive` 为真才阻断后续监听，默认假；不会自动清掉已有手指。

| 活跃时收到什么 | 传播与回调 |
|---|---|
| [命中按下](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal:44-53,onTouchDown) | 取消后续传播，未持有手指才记录，但第二指仍调按下钩子。 |
| [命中抬起](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal:55-63,onTouchUp,onClick) | 进分支时只有同一对象才阻断。先调抬起钩子，之后重新比较，仍相同才清引用并点击；不是按编号或坐标相等。 |
| [空信号或未命中](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal:66-75,onDrag) | 空信号且已有手指就传所持对象给拖动钩子，不阻断。未命中的抬起只要持有手指就调抬起再清引用，不要求同一指，也不点击或阻断；未命中按下不处理。 |

[四个钩子默认空实现](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onTouchDown,onTouchUp,onClick,onDrag,reset,destroy)，重置仅清所持引用，销毁注销并调父类。[普通按钮](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#createChildren,layout,update,onLongClick) 起初给零矩形，布局才填坐标和宽高，每次更新以可见性写入触摸区活跃状态。达到长按门槛先清按住状态，长按回调返回真才重置触摸区、标为已处理并手动触发抬起；返回假仍可能在松开时点击。[滑块](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#L85-L119) 按下、拖动都换算并限制位置，抬起才舍入为选项、回调并清按住状态，不能只实现点击。

[选格器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#L19-L49,L57-L96,L102-L150) 用地图作目标。拖动信号先解除主相机跟随，单指距离严格超过门槛才记起拖位置，此后反向移动滚动量，结束时吞掉一次点击。第二指按下若原指已抬起则改用新指重新处理，否则记初始间距和倍率，捏合按距离比在上下限内缩放；再来不同指可触发重置。捏合结束或重置时倍率舍入并保存相对默认值的偏移，结束时若抬起的是主指则改持另一指，这正是基类抬起回调后还要再比较身份的原因。

[地图的点命中恒真](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/DungeonTilemap.java#overlapsPoint,screenToTile)，真正的范围判断在点击时：转相机坐标、减地图原点、除格宽、[向零截断](/pd.ignore/espd/app/src/main/java/com/watabou/utils/PointF.java#floor)，再按当前关卡宽高判界，越界返回 `-1`。选格器只有启用、有监听、编号不为 `-1` 才通知选择再恢复默认状态，否则走取消；[默认监听](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L771-L798) 在英雄处理返回真时才调用 `next`，恢复默认选择还会取消快捷栏选择并退出查看模式。[取消自定义选择](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#cancel) 传给监听的是 `null`，不是 `-1`。

## 网页版放在哪里、怎么拆

以下是移植建议，按[包的依赖方向](/docs/architecture/boundaries.md#目录骨架)和[外部能力的提供方式](/docs/architecture/logic-core.md#随机数时钟和存档)拆分，不预定其他变体的复用方式。

- `src/platform/Game.ts` 保留活动中与平台有关的部分：显示指标、绘图区尺寸、时钟、暂停恢复、分队列输入。提供 `resize(width,height)`、`pause()`、`resume()` 和按帧回调；由入口注入处理函数，不反向导入场景或相机。帧回调提供墙上时间、单调毫秒差，触摸与按键分别到消费点再取。平台另提供音频、文件与外链能力，游戏逻辑只通过自己声明的同步文件、时钟和随机数接口访问平台。版本号作为初始化数据给逻辑，不能从画布取。
- `src/ui/SceneHost.ts` 负责 `Game` 的请求、当前场景、帧顺序和退出；以登记的场景标识选无参工厂，不按压缩后的类名反射。`request(id)` 只覆盖请求，`resetScene()` 复用目标，`current()` 返回当前实例或空。区分工厂不可构造、不可访问和场景内部异常；保留原先不执行的回调槽。入口组装标题、换层等界面和 `src/render/GameScene.ts`，按上文顺序调用 `create/pause/destroy/update/draw`。`src/render/Scene.ts` 放 `Scene` 的组行为、相机和按键钩子，默认退出和弹窗由入口提供处理，不从画面导入界面。游戏页让逻辑通过公开的处理状态、继续行动、移动完成和中断确认接口推进，保留暂停保存、销毁等确认的先后，不在浏览器主线程阻塞等待。界面和逻辑之间只传带编号的普通数据，不传场景对象或监听函数。
- `src/render/Camera.ts` 放 `Camera`、相机列表和矩阵，像素对齐由 `src/render/PixelCamera.ts` 覆写；提供 `reset(camera?)`、`add/remove` 返回实例，`updateAll()` 读本帧秒数和画面独立随机源。将倍率字段与方法、整数像素尺寸与浮点方法改成不同名字，区分 `zoomAt`、`zoomAroundCenter`、`focusPoint`、`focusVisual`。渲染层维护图像目标，规则请求震动时输出幅度和秒数，不读精灵或矩阵。窗口和滚动面板从界面调用画面提供的变换及裁剪能力，销毁时成对注销。
- `src/render/TouchArea.ts` 放两种构造入口、命中和四个回调，`src/platform/input/` 维护指针表和按注册次序分发的信号；界面和画面共用同一分发次序，不能让网页原生点击另走一次。将页面坐标先按画布显示矩形换算成绘图区像素再入队，保留浮点值直到命中转换；每次按下新建对象，后续更新同一对象。选格器在画面，窗口和按钮在界面；逻辑收到的是格号或取消命令，而非触摸对象。

## 容易写错的地方

1. [切换与恢复](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onResume,onDrawFrame,step:259-274,switchScene:280-292,update)：构造相隔 40 毫秒、旧倍率为二的正常两帧，第二帧切场景，新场景第一次更新应约为 0.04 秒，不是 0 或 0.08；先恢复再画则应为零。再让触摸请求切换、同帧按键打开窗，按键仍由旧场景的监听处理，下一帧才销毁旧窗。
2. [缩放](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#zoom:116-120,zoom:122-129,hitTest,screenWidth:190-192) 从逻辑宽五、倍率二、原点和滚动量零改到倍率三：整数像素宽仍为十，逻辑宽三，方法返回九，横向滚动量为一，屏幕横坐标九仍在视口里。别把整数除法改成小数，或把缓存像素宽换成方法值。[移除](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#remove) 不在列表的窗口相机时也不要用 `splice(-1,1)` 删掉最后一个有效相机；切场景先重置再销毁窗口正会遇到此情况。
3. [按下和抬起](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal) 在同一区域先按甲再按乙，乙在区外抬起，即使甲仍按着也会清掉普通触摸区的引用；甲随后区内抬起不应点击。另测按下后只在抬起事件改变位置，[抬起不刷新坐标](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents)；不能直接使用浏览器抬起坐标重算命中。
4. [选格换算](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/DungeonTilemap.java#screenToTile) 得到横向负半格、纵向零时，[名为 floor 的方法](/pd.ignore/espd/app/src/main/java/com/watabou/utils/PointF.java#floor) 实际截到零，会选中首格而非越界。另测[最小宽度未达标](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#L71-L79) 且默认倍率已降到一的窄屏，继续递减会导致整数除零，不能让网页静默得到无穷大。是否限制最小画布、如何把系统返回和结束活动映射为网页导航，仍需在接入平台时决定，不把修正当成原行为。
