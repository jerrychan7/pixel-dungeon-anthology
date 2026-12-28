[投掷监听](items/Item#L554-L560)取消不投，非空才转给当前物品；[杖的结算](items/wands/Wand#wandUsed)扣充能并让使用者耗时让出，不能把按钮松手当作结算时点。

## 敌人数、攻击目标和出口方向

[状态栏](ui/StatusPane#L76-L77,L106-L107,L124-L125,L137-L137)把危险标签放在右侧，把以本层出口格构造的指南针原点放在头像中心。[DangerIndicator](ui/DangerIndicator#DangerIndicator:11-11,COLOR,number,icon,enemyIndex,lastNumber,DangerIndicator:22-28)初始隐藏，红色也供攻击标签使用，计数缓存从 −1 开始，轮换下标从零开始。[创建与排版](ui/DangerIndicator#createChildren,layout,placeNumber)把骷髅靠右、数字依测量宽度置于其左，按基线对齐。[每帧](ui/DangerIndicator#update)英雄活着且可见敌人数改变才改缓存，以是否正数决定显示，显示时重测、定位并闪光；死亡仅隐藏不改缓存，若复活时人数未变也不会靠这一帧恢复，最后才更新父标签。

[点击危险标签](ui/DangerIndicator#onClick)只在人数大于零时取当前下标再自增，[英雄按当前人数取余](actors/hero/Hero#L1340-L1346)，列表变化不用重置；若正是[血条所记对象](ui/HealthIndicator#target:35-41,target:43-45)则传空关闭，否则设为那只怪。英雄无当前动作才解除相机跟随、[聚焦怪物精灵中心](~noosa/Camera#L166-L176)，即便刚关血条也会聚焦。这里不调用[快捷目标入口](ui/QuickSlotButton#target)，也不改[攻击目标](ui/AttackIndicator#target)。

[攻击标签](ui/AttackIndicator#AttackIndicator:14-14,instance,lastTarget,candidates,sprite,AttackIndicator:28-37,createChildren)沿用父类孩子，登记实例并清旧目标，关掉背景和点击。[英雄就绪](actors/hero/Hero#L584-L593)才经[更新入口](ui/AttackIndicator#updateState,checkEnemies)重建候选：遍历全部可见敌人，有武器用距离不超过武器触及范围，空手用相邻。不提前过滤魅惑；旧目标仍在就保留，背景原来隐藏才重新激活闪光。旧目标不在且列表空则清目标，否则激活、按[集合随机取一项](~utils/Random#L109-L115,L25-L27)（仅一个也取随机数）、换图并闪光；最后依目标是否存在显隐，按背景是否显示启用。

[换图](ui/AttackIndicator#updateImage)先杀掉移除旧缩像，再按目标精灵类无参创建，设闲置并暂停，加入后居中偏右一个单位并对齐，捕获异常不处理，所以构造失败仍可有目标但没图；[后续布局](ui/AttackIndicator#layout)直接居中，不加偏移。[显隐](ui/AttackIndicator#visible)只改背景和缩像，不改按钮自身；[启用](ui/AttackIndicator#enabled,ENABLED,DISABLED,enable)只改点击许可和缩像透明度。[逐帧](ui/AttackIndicator#delay,update)先走父类，背景显示则把静态延迟重置到 0.75 秒并激活，活英雄按就绪启用，死亡隐藏并禁用；背景隐藏就禁用，延迟为正才扣帧时间，到期才停用，故隐藏后短时仍占位。延迟不在构造时清零。

[点击](ui/AttackIndicator#onClick)看的是缓存许可，提交目标**此刻位置**，并非直接扣血。[英雄按格重判](actors/hero/Hero#L1436-L1503)先处理异地炼金，再处理视野内怪物（非玩家角色和宠物分别交互，否则攻击），才是物堆、门、楼梯、特殊采集和移动。[执行攻击](actors/hero/Hero#actAttack)再验距离、存活和魅惑；合格先花攻击延迟，启动动画并返回假，不合格但仍在视野且能靠近则返回真，否则就绪。[攻击动画完成](actors/hero/Hero#onAttackComplete)在真正攻击前调用[目标记录](ui/AttackIndicator#target)，把角色强转为怪物、重建缩像、设置血条；随后攻击、清动作、解除隐形，经[父类](actors/Char#onAttackComplete)让出。不能让非怪物悄悄通过转换，也不能把这个回调当作快捷键目标更新。

[Compass](ui/Compass#Compass:10-10,RAD_2_G,RADIUS,cell,cellCenter,lastScroll,Compass:20-29)复制指南针图，横向以半宽、纵向以固定半径为原点，缓存目标格世界中心和初始零滚动量，初始隐藏。[更新](ui/Compass#update)隐藏时才查到过或测绘过，显示后不因两者变假自动隐藏；只在主相机滚动量与上次[按分量比较](~utils/PointF#equals)不等时复制新值，用[相机中心](~noosa/Camera#L26-L27,L158-L160)加滚动量求世界中心。角度为 `atan2(目标横坐标减中心横坐标, 中心纵坐标减目标纵坐标)` 换成度，正上为零；滚动量一直为零时首次显现也不重算。

## 脚下的物品与被中断的行动

[LootIndicator](ui/LootIndicator#LootIndicator:8-8,slot,lastItem,lastQuantity,LootIndicator:15-21,createChildren,layout)是初始隐藏的蓝色标签，内嵌偏移并缩小的物品格，只留左上参数。[更新](ui/LootIndicator#update)仅在就绪时重读英雄脚下物堆，普通箱与宝箱怪用同一箱图，锁箱、水晶箱、硬墓、墓、骷髅和遗骸分别映射到[图标物品](ui/ItemSlot#L43-L84)，其余看[堆顶](items/Heap#peek)。比较物品身份与数量，任一个变才重画并闪光；有堆则显示，无堆只清物品缓存并隐藏。忙时保留旧画面，但每帧仍按可见且就绪启停内格，最后更新父类。空普通堆若 `peek()` 返回空，取数量时会失败，并不等同于无堆。

[内格点击](ui/LootIndicator#L27-L35)交英雄当前格而非缓存物品，真才让出。[自身格不受附近敌人阻止捡物的限制](actors/hero/Hero#L1460-L1476)：普通堆捡取，单件正价待售品走购买，其他待售也捡取，其余开容器。

- [捡取](actors/hero/Hero#actPickUp)先[移走头件，空则销毁，否则刷新余堆](items/Heap#pickUp)，再调用物品拾取。成功按种类和已知性决定跳过提示、强调或普通提示并清动作；[基础物品](items/Item#doPickUp)收进包后显示动画、播放声音，自动收集也让出但花零时间。失败重新掉在脚下并就绪，堆已消失也就绪。[购买](actors/hero/Hero#actBuy)到位先就绪，仍为单件待售才开交易窗，此处传真。
- [开容器](actors/hero/Hero#actOpenChest)到位重查类型，锁箱、水晶箱查本层金钥匙与零层金骷髅钥匙，均无则警告、就绪并返回。硬墓警告并就绪却没提前返回，仍会走音效、耗时和操作动画；因就绪清了动作，[完成回调](actors/hero/Hero#L1821-L1840)不再按原动作开墓。正常完成优先消耗普通金钥匙，否则用金骷髅钥匙，再取堆并打开，清动作经[父类](actors/Char#onOperateComplete)让出。[堆的打开](items/Heap#open)可能生成宝箱怪并销毁原堆，生成失败则转普通箱再落成普通堆；墓招幽灵，骨骸遇诅咒物尝试招红幽灵，失败伤英雄，非宝箱怪余堆转普通堆并更新精灵。

[继续标签](ui/ResumeIndicator#ResumeIndicator:7-7,icon,ResumeIndicator:11-18,createChildren,layout)初始隐藏，图标按界面相机居中偏右对齐。[更新和点击](ui/ResumeIndicator#update,onClick)死亡隐藏，活着随 `lastAction` 非空切换，刚出现闪光，点击直接恢复，不另验就绪。[中断](actors/hero/Hero#interrupt)只在活着且移动未到终点或正上下楼时保存原动作引用，总清当前动作，别的中断不一定清旧记录；[改走新路](actors/hero/Hero#L1496-L1500)清旧记录，[换层](Dungeon#L778-L780)两者都清。[恢复](actors/hero/Hero#resume)把记录交回当前动作，清记录、关闭受伤中断并让出，到[再就绪](actors/hero/Hero#L584-L593)才重新开启受伤中断。

[特殊行动标签](ui/ActionIndicator#ActionIndicator:7-7,icon,action,instance,ActionIndicator:14-21,destroy)初始隐藏，销毁先走父类再清实例和动作。[动作接口](ui/ActionIndicator#Action,getIcon,doAction)提供图与无参执行；[设置、清除及更新图标](ui/ActionIndicator#setAction,clearAction,updateIcon,layout)中设置立刻要求换图，没实例则只留动作，有实例移除旧图，有动作再取新图，居中对齐且不重复加入；单独清除只清动作。[帧更新和点击](ui/ActionIndicator#update,onClick)先更新父类、按就绪改变已有图透明度，再按动作显隐，刚显示还要重取图并闪光，故设置到首次显示可取图两次；只有动作存在且就绪才执行。此版能核实的是[场景建立和记录可见性](scenes/GameScene#L243-L245,L447-L463)，在本版调用索引中未找到向其注册动作的外部调用，不据接口假定已有具体技能。
