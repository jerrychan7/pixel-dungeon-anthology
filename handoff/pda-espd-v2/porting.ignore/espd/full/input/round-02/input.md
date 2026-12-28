# 简单发芽：触摸、按键和按钮如何响应

点背包和按菜单键即使发生在同一帧，结果也与把两种输入按时间混排不同：先处理触摸，点击可能打开背包；新窗口立即订阅按键，随后就能收到菜单按下，把没有选择监听者的背包关掉。[帧内顺序](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#update) [背包按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#L105-L116) [窗口注册与分发](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L87-L87,onSignal) [背包响应](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBag.java#onMenuPressed)

## 谁保存输入，何时派发

- `Game` 将触摸事件复制到列表，返回真；音量增减键的按下和抬起都返回假，不入队，其余键把事件本身存入另一列表，返回真。[接收端](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#motionEvents,keysEvents,onTouch,onKeyDown,onKeyUp) [音量键](/pd.ignore/espd/app/src/main/java/com/watabou/input/Keys.java#VOLUME_UP,VOLUME_DOWN) 两种写入都锁触摸列表，读按键锁的却是按键列表，不能据此假定跨线程追加总能赶上这一帧。[写入与读取](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#L169-L171,L184-L186,update)
- 宽或高为零时不推进；恢复时清零上次时刻，首次有效帧的步长为零，此后用单调时钟之差。暂停交给场景和视图，暂停、恢复这两处不清空输入。[Game](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onDrawFrame,onPause,onResume) 请求切场景时先尝试实例化，成功后重置相机、销毁旧场景、创建新场景并重置时间倍率；实例化和访问异常仅打印，仍往下执行更新。[切换](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#step:259-273,switchScene:280-292)
- `update` 先把本帧毫秒步长乘倍率换成秒写入 `Game.elapsed`，依次处理并清空触摸、按键，再更新场景和相机。因此切场景时刚写的零可能马上被覆盖，待处理输入也可能由新场景接收。[更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#update,switchScene:280-292) 两个名为 `processTouchEvents` 的方法各自记住初始长度、从头向后处理，不负责清列表。[触摸](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents) [按键](/pd.ignore/espd/app/src/main/java/com/watabou/input/Keys.java#processTouchEvents)
- 两类输入各有一个静态信号，均采用后注册者优先，重复注册不移动位置。[按键](/pd.ignore/espd/app/src/main/java/com/watabou/input/Keys.java#Keys,event) [触摸](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#Touchscreen,event) [注册](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Signal.java#add) 每次派发复制监听者列表、清取消标志，每到一人再检查是否仍在原列表；回调后发现取消即停止。所以新注册者等下一次派发，已移除者可跳过；取消标志属于信号本身，并非递归调用各一份。[Signal](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Signal.java#dispatch,cancel,remove,removeAll)

### 返回和菜单不一定传给场景

`Keys` 只对按下和抬起分别新建 `Key`，写入原键码 `code` 和真假 `pressed`；不合并重复按下，其他动作不派发。[转换](/pd.ignore/espd/app/src/main/java/com/watabou/input/Keys.java#processTouchEvents,Key:37-37,code,pressed,Key:42-45) 场景创建时注册，销毁时注销；仅当游戏实例存在且键按下，才分别把 `BACK` 和 `MENU` 转给返回、菜单回调，默认前者结束活动、后者不做事。[键码](/pd.ignore/espd/app/src/main/java/com/watabou/input/Keys.java#BACK,MENU) [场景](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Scene.java#create,destroy,onBackPressed,onMenuPressed)

- 游戏场景返回先清当前行动与休息，否则尝试取消非默认选格，再不行才加游戏窗口。取消选格会传空选择并恢复默认监听者、取消快捷瞄准、退出查看模式。[返回与恢复](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#onBackPressed,cancel,cancelCellSelector,ready) [取消回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#cancel) 菜单仅在英雄准备好时取消特殊选格，以无监听、全部物品模式、无标题请求背包；只有模式与上次相同、上次容器非空且仍在英雄主背包中才复用，否则打开主背包。工具栏短按则直接传主背包。[复用条件](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBag.java#L132-L145) [短按](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#L105-L116) 过层场景自己忽略返回。[菜单](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#onMenuPressed,selectItem) [过层](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/InterlevelScene.java#onBackPressed:567-570)
- 后开的窗口收到按下才调用对应方法，但连抬起和无关键也取消传播。默认菜单为空，返回则从父组移除并销毁，清相机和按键监听；窗口的全屏触区点击时若仍有父组且落在边框外，也走返回。[窗口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L46-L58,L87-L87,onSignal,onBackPressed,onMenuPressed,hide,destroy) 背包有选择监听者时菜单不关，返回先传 `null` 再按默认关闭；复活窗口的返回为空，挑战窗口则在允许编辑时先组合并保存勾选掩码。[背包](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBag.java#onMenuPressed,onBackPressed) [复活](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndResurrect.java#onBackPressed) [挑战](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndChallenges.java#onBackPressed)

## 触点什么时候改变

`pointers` 按指针编号而不是本次事件中的数组位置存 `Touch`。每个新触点的 `start` 与 `current` 是同坐标的两个点，`down` 为真；构造中的 `x,y` 是局部量，并不更新同名静态字段，不能用那两个默认零值判断落点。[状态](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#pointers,x,y,touched,Touch:71-71,start,current,down,Touch:77-86)

1. 屏蔽动作码中的索引位。首指按下把 `touched` 置真并取索引零，其余按下取动作索引；都先按编号写表（同号覆盖）再派发对象。[按下](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents:30-44)
2. 移动按事件内各索引查编号，只原地改已有触点的 `current`。全部完成后只发一次 `null`，即便全是陌生编号也发；这不是取消。[移动](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents:46-54,update)
3. 非最后一指抬起用动作索引，最后抬起先清 `touched` 再取索引零。都先移除，调用 `up` 把原对象的 `down` 置假并返回自身，才发出去。**不读取抬起的新坐标。** 未找到编号会对空引用调用方法，派发、该事件回收和本批后续处理都无法正常完成。[抬起与回收](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents:56-68,up) [调用方](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#update)
4. 未匹配动作（包括系统取消）只走正常末尾的回收，不清触点或合成抬起。销毁像素场景清的是触摸监听者，也不是这张表；`touched` 不能由表大小代替。[动作分支](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents) [场景销毁](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#destroy)

### 谁能收到同一根手指的抬起

`TouchArea` 构造即订阅，既可绑定外部图像，也可用自身不可见矩形；销毁注销，`reset` 只忘掉保存的触点。[触区](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L18-L32,reset,destroy) 对非空事件，把当前位置向零截成整数，再调用目标自身的屏幕命中方法。只有按普通图形的默认实现，才经目标相机转坐标，无相机不命中；默认矩形按缩放后的宽高，含左上、不含右下。[命中](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal:35-42) [换算](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#overlapsScreenPoint,overlapsPoint) 是否活动递归检查父组；不活动时仅在命中并设了 `blockWhenInactive` 才拦截，默认不拦。[活动](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#isActive) [拦截](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#blockWhenInactive,onSignal:39-42)

- 活动且命中时，按下或与保存对象相同就取消后续传播。按下只在空位时记住该指，但每次都回调按下。抬起先回调松开，**回调之后**仍与保存对象相同才清空并回调点击；别的手指在区内抬起也会回调松开，但通常继续传播。[命中分支](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal:44-64)
- 不命中时，空事件让持有触点的区域以自己保存的对象回调拖动；区外抬起只要区域持有触点就先松开再清除，不要求同一指，不点击。移出本身不等于抬起。[未命中分支](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal:66-75) 滑杆另有自己的按下标志，按下和拖动时限制滑块横坐标，松开时还会按横坐标与刻度间距取整、对齐、通知变更再清标志。[滑杆](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#L85-L118)
- 地图选格器借第二指记录初始间距和缩放；若原指已抬起则换指重试，已有第二指再来异指则重置。拖动先取消相机跟随，双指按新旧间距比限制缩放，单指超过阈值才开始拖，后续按缩放换算位移。[开始与移动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#onTouchDown,onDrag,reset) 双指之一松开时取整缩放并保存相对默认值，设为拖动，必要时换成另一指；因此触区在松开回调后比较身份很重要。拖动后的点击只清拖动标志，普通点击才转格；启用、有监听且格号不是 −1 才通知并恢复默认，否则尝试取消。默认监听只在英雄接受操作时调用 `next`。[结束与选格](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#onTouchUp,onClick,select) [场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L466-L466,cancel,ready,defaultCellListener,L791-L797)

### 地图外和提示消失后，谁还在收输入

地图选格器把地牢地图作为触区目标，而地图的两个命中方法都直接返回真。只要选格触区活动且没有被前面的监听者拦下，即使按在地图外也会记住首指并取消传播；同指松开、没有拖动时才做选格换算。[创建](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L154-L155,L222-L222) [选格器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#L19-L37) [地图覆写](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/DungeonTilemap.java#overlapsPoint,overlapsScreenPoint) [触区](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal)

`screenToTile` 经相机换算、减地图原点、除格宽，再调名为 `floor` 的方法，实际向零截断。相对地图坐标 (−1, 0) 因而仍是第零格；(−16, 0) 才越界返回 −1，触发场景取消而不是简单丢弃点击。[换算](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/DungeonTilemap.java#SIZE,screenToTile) [截断](/pd.ignore/espd/app/src/main/java/com/watabou/utils/PointF.java#floor) [失败分支](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#select) [取消](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#cancel)

选格恢复默认监听者后，空提示让场景对旧提示调用 `killAndErase`，并非销毁。提示的关闭按钮仍有图像触区，点击会调用场景取消；提示的 `kill` 只在父类处理之外销毁文字。[场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L554-L572,selectCell,ready,L799-L802) [提示](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toast.java#createChildren,layout,kill) [关闭按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SimpleButton.java#createChildren) 组递归清存活和存在标志，移除只断开提示与父组的关系，活动标志、提示相机和子树仍在。触区监听不查存在标志，因而在像素场景清除监听前，旧关闭位置若未被遮挡，仍可能拦截按下与松开，再触发取消。[组](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#kill,erase) [状态与相机](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#kill,killAndErase,isActive,camera) [监听](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal,destroy) [清除](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#destroy)

## 布局怎样决定点击范围

`Component` 是组，构造时就调用可覆写的 `createChildren`，基类这个方法与 `layout` 都为空，不自动布局。受保护的浮点字段 `x,y,width,height` 默认零。[构造及字段](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#Component:6-6,x,y,width:10-10,height:11-11,Component:13-16,createChildren,layout) `setPos` 只写位置，`setSize` 只写大小，`setRect` 一次写四项；都无条件同步布局一次，再返回自己。`fill(c)` 取对方当前四个字段交给自身 `setRect`，没有返回值，也不持续绑定。[改变矩形](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#setPos,setSize,setRect,fill)

- 左、上取原点，右、下加尺寸，中心加一半浮点尺寸，宽高读取布局后的字段。[测量](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#left,top,right,bottom,centerX,centerY,width:76-78,height:80-82) 工具栏据相邻边摆按钮，再按设置镜像；金币和快捷格分别填满各自按钮，拾取动画用背包按钮中心。[工具栏](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#L130-L133,L187-L195,L218-L223,L254-L254) [快捷格](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/QuickSlotButton.java#layout)
- 零尺寸不是跳过布局的信号。游戏给状态栏传零高，布局自己改高；英雄页给标题传零高后立即读高度摆按钮，标题又按健康条或图文重算高度。[状态栏调用](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L226-L226) [改高](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/StatusPane.java#layout:114-118) [标题调用](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L186-L206) [标题布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/IconTitle.java#layout) 不应把直接写字段也变成自动触发布局的属性。[健康条](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/HealthBar.java#createChildren,layout)
- `inside` 对传入的同坐标系浮点位置直接作左上闭、右下开判断，不检查可见性、相机和活动状态；尺寸非正时没有内部点。[判定](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#inside) 目录的滚动面板把内容放回原点并设置内容相机，拖动限制滚动范围；非拖动点击先把截整的屏幕点换成内容坐标，再逐行寻找已鉴定且包含该点的条目，打开物品详情即停。[滚动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#layout,onDrag,L84-L95) [查行](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndCatalogus.java#L57-L69,L176-L183)

## 长按成功后，为什么还可能再收到松开

`Button` 继承组件，创建并加入零大小的 `hotArea`，布局把自己的四个字段复制过去；按下、松开、点击钩子默认空，长按默认返回假。[按钮](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#Button,hotArea,createChildren,layout,onTouchDown:65-66,onTouchUp:68-69,onClick:71-72,onLongClick) 红按钮先调用父类创建触区再建背景，构造体随后加文字，布局先同步触区再摆背景和文字；按下调亮并播放声音，松开复色。并非所有按钮都走这套流程，`SimpleButton` 直接继承组件，绑定图像触区转发点击。[红按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/NewRedButton.java#L23-L37,layout,onTouchDown,onTouchUp) [图像按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SimpleButton.java#L9-L19,createChildren,layout)

1. 触区按下置 `pressed`，清 `pressTime`、清 `processed`，再调用按钮按下钩子；即使是第二指，也会重置计时。松开先清按下再通知；触区发来点击时只在尚未处理时转交。[状态和匿名回调](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#pressed,pressTime,processed,createChildren)
2. 组只更新存在且活动的子项。按钮先更新子项，才把自己的 `visible` 写给触区的 `active`，不是立即随隐藏改变；仍按着就累加本帧秒数，达到或超过可改的静态阈值 `longClick`（默认一秒）时先清按下，再试长按一次。这里没有另查可见性或是否移出。[组](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#update) [计时](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#longClick,update) [禁用红按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/NewRedButton.java#enable)
3. 长按返回假不再计时，但仍可能在同指区内抬起时点击。返回真则先重置触区、标记已处理、直接调用松开钩子；若区域随后仍活动且真实抬起在区内，会再调用松开，但已没有该触点可供点击，也不会因该指的旧身份而拦截。[计时与转发](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#update,createChildren) [触点身份](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#reset,onSignal:44-64)

### 长按返回值由谁决定

- 等待按钮短按与长按都退出查看并调用休息；短按传假，有等待提示，长按传真并吞掉点击。英雄先花时间推进，再按参数设置持续休息。背包按钮短按打开全部物品，长按改开目录。[工具栏](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#L67-L80,L105-L116) [休息](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#rest)
- 背包格只在没有选择监听者且物品有默认动作时关闭、设到第一个快捷位、刷新并返回真；否则返回假。短按遇到已不在包内且未装备的物品只关闭不回传，否则选择回传或开详情；长按并不做此归属检查。[背包格](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBag.java#L434-L462) 快捷按钮内的物品格长按委托外层，露珠瓶开专窗，其他进入快捷选择，均返回真；内层短按瞄准时按自动瞄准结果或目标位置选格，否则可先进入瞄准再执行物品，外层短按则选物。[快捷按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/QuickSlotButton.java#L67-L91,L190-L199,enable,enableSlot)
- 英雄窗口两个页签都有目录按钮，按选中状态切换活动性。属性页只在英雄站水中且未穿甲时调用 `playtest`，条件不成立也返回真；等级统计页无此前提，还发提示、改生命上限和当前生命、加力量并尝试收集日志与两页，都不再走短按开目录。[建页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L108-L138) [属性页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L189-L204) [等级统计页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L283-L305)

### 两个快捷触区重叠时

外层先创建触区，再建内层物品格并让它填满自己，后注册的内层优先。外层启用时按槽内对象非空且数量大于零决定内层是否活动；外层禁用时内层也禁用。验证同一点短按：正数量物品由内层拦截，空槽或零数量占位不拦截，仍活动的外层才能收到并请求选物。[两层按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/QuickSlotButton.java#L65-L91,L168-L169,layout,L190-L199,item,enable,enableSlot) [数量](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/QuickSlot.java#isNonePlaceholder) [物品格](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ItemSlot.java#L18-L18,createChildren,enable) [优先级](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Signal.java#add,dispatch) [拦截](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal,blockWhenInactive)

选择回调传空不改槽，否则先按对象身份清该物品的旧槽，再写指定槽并刷新；长按露珠瓶传给窗口的是新建的瓶和当前槽号，不是槽中原实例。[实参和回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/QuickSlotButton.java#L194-L211) [写槽](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/QuickSlot.java#setSlot,clearItem,contains,getSlot,clearSlot)

### 同一批输入不总是按英雄当前状态判断

工具栏先更新子项，再在缓存值与英雄 `ready` 不同时更新工具活动性；英雄死亡时另启用背包。游戏场景正常更新时先更新子项，随后可能启动或唤醒行动线程，到末段才将英雄准备状态复制给选格器。菜单处理则当场读取英雄状态。[工具栏](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#update:235-251,L395-L403) [场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L419-L440,L466-L466,onMenuPressed)

验证时从英雄已准备、工具和选格器已启用、默认监听开始，在同批输入先短按等待再点普通空地，最后按菜单。等待先置忙、花时间并交还调度；此时尚未更新场景，选格器仍可接受点击，默认监听调用的 `handle` 不再检查准备状态，写入移动行动并返回真。随后的 `next` 只在当前行动者是自己时清空它，不当场执行行动；菜单看到未准备，不打开背包。[输入顺序](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#update) [等待](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#L67-L77) [英雄](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#rest,spendAndNext,busy,handle,next) [选格](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#select) [回调和菜单](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L791-L797,onMenuPressed) [调度](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#next)

### 同名复选框不能合并

引擎 `CheckBox` 继承按钮，`checked` 字段默认假，零参方法读取，传布尔值仅在变化时先写再调 `updateState`；点击先反转，再调 `onChange`，两个钩子默认都为空。程序赋值本身不发变更通知。[引擎复选框](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/CheckBox.java#CheckBox,checked:6-6,checked:8-10,checked:12-17,updateState,onClick,onChange) 挑战窗口实际导入游戏包版本，它继承红按钮，自行切换图标，并不调用上述 `onChange`；不能用这个窗口证明引擎钩子被调用。[挑战窗口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndChallenges.java#L8-L8,L42-L43,onBackPressed) [游戏复选框](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/CheckBox.java#L6-L14,L32-L47)

## 网页版怎样拆和验证

以下是移植方案，不是已实现的接口。

- 平台服务 `src/platform/input/Keys.ts` 和 `Touchscreen.ts` 各对应一份同名源文件，分别保留嵌套事件类型；提供两种批处理入口和可取消的同步信号。浏览器适配器收集键码与动作，以及按编号区分的屏幕坐标快照，不保存稍后会变的原始对象；单指移动要保留其他指的当前位置，不能将同一批多指更新拆成多次空通知。[两种事件](/pd.ignore/espd/app/src/main/java/com/watabou/input/Keys.java#processTouchEvents) [触点更新](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents) 信号和点运算只依赖无上层引用的 `src/shared/`。平台提供帧步长，界面入口按原顺序驱动输入、场景和相机，不把长按改成系统定时器。[帧循环](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onDrawFrame,update)
- 画布选格和相机换算归 `src/render/`；界面在 `src/ui/` 组织场景和窗口，订阅同一平台信号，按原创建次序登记，销毁注销。触区的身份判断可抽为 `src/shared/` 的纯函数，由两端分别传入活动状态、命中结果和回调；必须在松开回调后重新读当前触点。[换指](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#onTouchUp) 画面不能导入界面：精灵头顶的血条也用了组件布局，改由画面持有，矩形计算放 `src/shared/`；窗口健康条则留在界面。[精灵血条](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/BlueDragonSprite.java#L65-L71) [布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/HealthBar.java#layout)
- `src/ui/components/Component.ts`、`Button.ts`、`CheckBox.ts` 分别承接三个引擎类，用网页元素显示，但点击、长按和切换只由上述分发驱动，不让浏览器再补一次。位置和尺寸接口返回组件自身，填充无返回；宽高字段与读取方法分名，勾选用 `isChecked()`、`setChecked(value)` 分开。子类字段声明不能在父构造回调后覆盖已经创建的触区或图像，验证图像按钮构造中能立即复制图像。[初始化](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#Component:13-16) [图像按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SimpleButton.java#L13-L26) 游戏复选框留在游戏界面目录，不能让两者共享点击实现。[不同点击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/CheckBox.java#onClick)
- 逻辑只接收选格、休息、使用物品等操作，不接触平台输入或页面；例如界面传 `fullRest`，花费时间由英雄决定。此处帧计时不是逻辑时钟，按压状态不作为存档，输入转换不请求随机数；设置保存交给相应调用者。[休息](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#rest) [缩放保存](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#onTouchUp)

界面入口还要分别维护工具活动性、选格器上次启用值和即时英雄状态。按触区创建顺序而非网页层级决定优先级；页面元素移除不等于销毁，旧提示触区要保留活动状态和相机直到注销。画面层对地图使用恒真命中，不能先裁掉图外坐标；向入口回传格号或取消请求，不导入窗口。界面负责窗口、提示和可为空的选择回答，调用逻辑公开的选格、休息、改槽及英雄属性变更命令；不能在选格入口另加即时准备检查、同步执行行动或让界面直接改英雄。可用上文的图外点击、旧提示、快捷格数量和同帧等待再选格四例核对。[地图](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/DungeonTilemap.java#overlapsScreenPoint,screenToTile) [提示与准备状态](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L554-L572,L466-L466,onMenuPressed) [改槽](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/QuickSlotButton.java#onSelect) [属性变更](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L290-L304)

验证时至少重放以下序列：

1. 先入队菜单按下，再在同帧点背包；确认按键给新窗口而非旧场景，窗口注销后这一键也不会传下去。[分发](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Signal.java#dispatch) [取消](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#onSignal)
2. 两指编号不连续，移动时交换索引，检查两个原对象都已更新才通知一次；只在抬起事件给区外位置应仍按旧位置命中。向空表送抬起要显式报错，不能让映射缺项的 `undefined` 静默跳过。另送取消再按新编号，检查旧项未清。[触摸](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents,up)
3. 触区左边在零，横坐标 −0.5 截整为零，不可向下取整；同样的浮点值直接传组件 `inside` 却在外。两个相邻目录行的公共边仅归下一行。[触区](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#onSignal:37-37) [组件](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#inside)
4. 连续十帧各 100 毫秒、倍率一，按 Java 单精度逐步舍入帧秒数和累计值，避免双精度累加十个 0.1 仍小于一而推迟长按。若第十帧输入阶段已经抬起，则先走普通点击，不补长按；另测长按返回假后继续按着不重试，返回真后真实松开不重复执行操作。[时间](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#update) [阈值和松开](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#update,createChildren)

尚待确定的是浏览器哪些物理键映射为返回和菜单，以及系统取消是否另做恢复策略；如需改变取消后保留触点的行为，应与原样移植分开。[上游键码](/pd.ignore/espd/app/src/main/java/com/watabou/input/Keys.java#BACK,MENU) [上游动作范围](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#processTouchEvents)
