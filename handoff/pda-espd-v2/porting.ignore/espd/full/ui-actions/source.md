# 简单发芽：工具栏、快捷物品和行动提示

## 一次点击何时推进回合

[游戏场景](scenes/GameScene#L218-L256)先装血条和地图选格器，再装状态栏、底部工具栏和攻击、拾取、特殊行动、继续四个标签；[每帧](scenes/GameScene#L419-L466)在英雄和场景都存在时先更新子对象，再按行动者处理状态和英雄生死启动或通知行动者线程，最后按 `hero.ready` 启停地图选择。点图标不等于执行完动作：[英雄接收格号](actors/hero/Hero#handle)时只有 −1 直接返回假，其余正常分支只安排动作；调用方看见真才调 [next](actors/Actor#next)，只在当前行动者就是自己时清空当前指针。到[英雄行动](actors/hero/Hero#L473-L526)时，麻痹会清动作、耗时让出；否则先查可见怪，再按是否休息、有无心灵视野或察觉决定是否观察，无动作才可能进入[就绪](actors/hero/Hero#ready:584-593)：精灵闲置、清动作、恢复受伤中断、置就绪、更新攻击候选，最后才[恢复默认选格、取消准星、清查探标记](scenes/GameScene#ready)。

按钮的 `active`、`visible` 和可点击不是同一个条件。[组](~noosa/Group#L36-L51)按存活标记和活动状态更新，按可见性绘制；[触摸区](~noosa/TouchArea#L25-L75)检查[父链是否活动](~noosa/Gizmo#isActive)，命中按下或原触点释放时阻止继续分发，只有同一触点在内松开才点击。[触摸信号](~input/Touchscreen#event)按[后注册先收](~utils/Signal#add,dispatch)，所以先由后建的内层物品格处理，禁用后才可能轮到外层。[按钮](~noosa/ui/Button#createChildren,update,layout)每帧将自身可见性传到热区活动位，按下累计帧时长，达到长按阈值只尝试一次；返回真才重置热区、标成已处理并执行松手反馈，返回假仍可在抬手时短按。不要把刚改可见性的同一帧当作热区已经同步。

[标签](ui/Tag#layout,flash,update,flip)用背景片铺满按钮，闪光从白向原色衰减，仅可见时扣帧时间。[场景记录状态](scenes/GameScene#L447-L466)时攻击取 `active`，另三个取 `visible`，只有至少一个新出现才立即重排，消失可留空位；[排布](scenes/GameScene#layoutTags)无场景就返回，否则给日志让出一列，在工具栏上从下到上排攻击、拾取、继续，并按左右偏好翻背景，**没有给特殊行动定位**。[设置页](windows/WndSettings#L311-L317)切换标签方向也会触发重排。

## 等待、查探、背包与工具栏尺寸

[Toolbar](ui/Toolbar#Toolbar:36-36,btnWait,btnSearch,btnInventory,btnQuick,pickedUp,lastEnabled,examining,instance,Toolbar:56-62)登记当前实例，高度取背包键；[父组件构造](~noosa/ui/Component#L14-L16)已经调用子类创建孩子。创建时[等待和查探](ui/Toolbar#createChildren:67-93)在前，再[逆序装四个快捷键、背包和拾取动画](ui/Toolbar#createChildren:95-139)。[每帧](ui/Toolbar#update:235-251)先更新孩子，缓存的就绪值初始为真，仅变化时遍历 `Tool` 子类启停；英雄死亡则每帧另行开启背包，不是整栏复活。

- [等待键](ui/Toolbar#L67-L80)短按和长按都清查探标志，分别传假、真给[休息](actors/hero/Hero#rest)，先[转忙、花时间并让出](actors/hero/Hero#spendAndNext)，短按另显等待，末尾才写持续休息位。后续无动作且仍休息会[再花时间、让出而不就绪](actors/hero/Hero#L504-L519)；[看到新敌人](actors/hero/Hero#L1332-L1337)中断并清休息，[场景取消](scenes/GameScene#L771-L782)优先清动作和休息，否则才取消非默认选格。
- [查探键](ui/Toolbar#L82-L93)第一次安装[静态监听器和提示](ui/Toolbar#informer)，再置 `examining`；再次按直接回调空值再主动搜索，不等于直接换回默认监听器。[主动搜索](actors/hero/Hero#L1878-L1935)检查附近可见的非自身格，标记检查格，秘密格不抽随机数就揭示、改图并通知，未诅咒的预见可充能；主动动作显示提示并操作，诅咒预见花三倍时间，发现东西还会提示并中断，返回是否发现但按钮不用返回值。
- [地图选格](scenes/CellSelector#select,cancel)要求启用、有监听且不为 −1，成功先回调后恢复场景默认状态，失败交场景取消；取消监听会回传 `null` 再恢复。[显示窗口](scenes/GameScene#show:676-679)和[选物品](scenes/GameScene#L744-L768)还会先取消非默认监听，因此回调中开窗可再次收到空值。[查探回调](ui/Toolbar#L257-L277)先清标志，空值结束；负数、超过长度或既没到过又没测绘则显示未知，已知而当前不可见只开地形说明。
- [可见格](ui/Toolbar#L278-L319)按英雄本人（职业名用英语大写）或查得的怪物、物堆、植物顺序同步收对象和名称，其余名称转标题式；没有对象看地形，一个直接看，多个在选择窗口中按下标取这次捕获的对象。[分派](ui/Toolbar#L321-L343)分别开英雄、怪物、物品、植物窗口，只有待售且恰一件且价格为正才开交易窗并传假，未知对象提示不认识。
- [背包键](ui/Toolbar#L105-L136)附铺满的金币显示，短按用英雄背包、无监听、全部模式、空标题开窗，长按开图鉴并消费手势；另有[场景菜单入口](scenes/GameScene#L512-L517)走选物品而非直接构造。无监听时[背包物品](windows/WndBag#L434-L462)失效则关闭，有效短按看详情，有默认动作时长按可直接写第零槽并刷新。

[设置](windows/WndSettings#L214-L221,L254-L301)改槽数、模式、翻转都会调[静态重排](ui/Toolbar#updateLayout)，没实例不做；[偏好](ShatteredPixelDungeon#L277-L291,L301-L307)槽数默认三、读值限零到四，默认不翻，竖屏默认分置、横屏默认成组。[布局](ui/Toolbar#layout:144-182)仍计算所有四槽，编号小于槽数才显示并激活，隐藏槽向下挪，纵坐标转整数。仅四槽且宽小于 150 时压缩：小于 139 时未翻的零号或翻后的三号最窄且无左右边，其余仅右留边；中档两端分别用不同边距与图块，中间仍窄，翻转互换两端身份；常规四周按标准框留边。

[三种模式](ui/Toolbar#Mode,SPLIT,GROUP,CENTER)按[枚举名解析及定位](ui/Toolbar#layout:184-228)：分置时等待、查探从左排，背包靠右，零到三号依次向左；成组时从右向左为等待、查探、背包和零到三号；居中先用**包括隐藏槽**的总宽调整右端再落入成组分支。最后翻转用栏宽减各键原右缘，不反转槽号。未知模式按 Java 枚举查找失败处理，不能回退成默认。

[Tool](ui/Toolbar#Tool:346-346,base,BGCOLOR,Tool:352-356,frame,createChildren:366-371,layout:374-379)取工具图集，切帧同时改自身尺寸，底图跟左上角；[按下提亮、松手及启停](ui/Toolbar#onTouchDown,onTouchUp,enable:395-404)按活动状态恢复原色或染灰，启停仅在值改变时改底图。[QuickslotTool](ui/Toolbar#QuickslotTool:407-407,slot,borderLeft,borderRight,QuickslotTool:413-418,border,layout:427-430,enable:433-436)改边就重排子按钮，上下各留两单位，左右按边距扣；启停总转给子按钮，即使外框状态不变。故[布局直接写活动位](ui/Toolbar#L150-L152)和[就绪切换](ui/Toolbar#L238-L250)会相互覆盖，不能把槽数和就绪合并成一个永久布尔式。

[物品收集成功](items/Item#L91-L105)经[场景](scenes/GameScene#pickUp)把物品交给[工具栏](ui/Toolbar#pickup)，取当时背包键中心。[PickedUpItem](ui/Toolbar#PickedUpItem:439-439,DISTANCE,DURATION,dstX,dstY,left,PickedUpItem:448-454)是初始隐藏停用、原点居中的单个物品精灵；[重置](ui/Toolbar#reset)换图、启用显示、中心换左上角，从目标左上方各偏一格开始，重置剩余时间和透明度而不重置缩放；[帧更新](ui/Toolbar#update:471-485)先调父类，扣时间到零即停用隐藏，否则偏移随剩余比例线性缩小，缩放取比例平方根。连续拾取覆盖上次，不排队，也不靠动画结束推进回合。
