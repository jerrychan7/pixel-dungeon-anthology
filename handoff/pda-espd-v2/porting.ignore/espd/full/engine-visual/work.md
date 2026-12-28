# 简单发芽：画面对象怎样更新、绘制和复用

同一个组既管理图像，也管理给图像改位置的动画。判断一个对象这一帧会不会动、会不会画、下一次能不能拿来复用，看的不是同一个开关。[Group.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#update,draw,getFirstAvailable) [CharSprite.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L125-L139)

## 一帧中谁先运行

宽或高为零时整帧跳过。否则游戏用单调时钟的毫秒差算步长（`now` 为零时步长为零），在更新时乘时间比例换成秒，依次处理触摸、按键、场景、相机，然后才绘制场景。[Game.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#L193-L208,L273-L277,L294-L308) 场景继承组，更新委托给组；游戏场景若英雄或当前场景为空直接返回，否则先更新成员，再考虑水面滚动，随后在行动者没在处理、英雄存活时启动或唤醒行动线程。之后还会检查标签的激活或可见标志，有新标签出现才重新布局，并按英雄是否就绪启停选格器。[Scene.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Scene.java#L7-L7,update) [GameScene.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L411-L466)

[Gizmo 的声明和构造](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#L4-L13,L15-L20)把 `exists`、`alive`、`active`、`visible` 都设为真，父组和相机初始为空。基类[更新和绘制](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#update,draw)都不做事。组的[更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#update)只调用非空、存在且本身 `active` 的成员；[绘制](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#draw)要求非空、存在且动态调用 `isVisible()` 为真。两次都不检查 `alive`。所以停用可保留静态图像，隐藏本身不阻止组调用成员更新；外层组被跳过时不会进入它的遍历。直接询问基类[是否激活、是否可见](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#isActive,isVisible)则分别把自身标志与父级查询相与，不查 `exists`，且图像重写了可见性。

被调用不保证动画继续。[矿脉](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/CavesLevel.java#L171-L188)和[水流](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/particles/FlowParticle.java#L76-L91)每次更新先把所在格的视野标志写入自身 `visible`；为假时不更新子项，也不扣下一次产生粒子的延时。

`freezeEmitters` 是[所有组共享、初始为假的字段](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#freezeEmitters)，并非组遍历的暂停条件。沙漏在调用父类附着前就设真，不根据返回值撤销；解除时先触发延后的踩踏、移除怪物精灵的麻痹表现，再清标志。[TimekeepersHourglass.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/TimekeepersHourglass.java#L282-L309) 游戏场景据此跳过水面位移，销毁时清标志；普通粒子发射器仍按自己的 `on` 和时间判断发射。[GameScene.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L393-L398,L424-L427) [Emitter.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/particles/Emitter.java#update)

清标志指正常销毁路径。[游戏场景销毁](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L370-L398)若行动线程存活，先中断它并等待至多十五秒，等待本身被中断则报告异常；随后若仍在处理就抛错，不会走到清标志和销毁子项。

## 留下空位还是把后面的对象前移

[Group 的声明和构造](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#L6-L12,L16-L19)用有序列表存成员，另存 `length`，从空列表和零开始。它计入空位，不等于存活数。下列操作与遍历一样在组实例上同步；[查位置](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#indexOf)按列表找第一次出现的位置，找不到是 −1。

- [add](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#add) 遇到父组已是自己的对象原样返回，不移动、不复活。否则从旧组真正移除，先填第一个空位，没有才追加并增加长度；成功写父组、返回原对象。[addToBack](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#addToBack) 对已有子项调用 `sendToBack` 后返回传入对象；外来对象先离开旧组，只查第零项，那里为空就填入，否则插到最前并增加长度。空列表直接读第零项会越界，不能当作有一个空位。
- [erase](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#erase) 把找到的位置写为 `null`；[remove](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#remove) 删除该项、长度减一。两者都清对象的父组、返回该对象，未找到返回空。对象自己[调用 remove](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#remove)只在有父组时委托删除，不返回对象。[replace](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#replace) 找不到旧项返回空，否则原位换成新项、写新父组、清旧父组、返回新项；不先从别组摘下新项。新旧相同会留下父指针为空的成员。
- [bringToFront 和 sendToBack](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#bringToFront,sendToBack) 都要求已在组中，否则返回空；成功则移到末尾或开头并返回该项，不改变长度。按索引升序画，所以末尾后画。受伤效果先从精灵父组取得对象，再移到末尾、重设位置和寿命、写角度；按角色调用先查父组，按格子调用直接用英雄精灵父组。[Wound.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Wound.java#L22-L31,L50-L68) 光芒则取目标中心放到目标父组最前面，正时长耗尽后杀死并擦除。[Flare.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Flare.java#L92-L115)

[滚动面板](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#L22-L33,L45-L49)看起来一构造就往开头插内容，但[父类构造器](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#L13-L16)已经调用覆写的 `createChildren` 添加了触控器；内容先画，另设相机。改成构造后再统一建子项，会先在空列表上出错。

[更新和绘制循环](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#update,draw)每次重读长度和当前位置。回调中追加的成员可在本轮被访问，填入已经过的位置则不能；当前项擦除不跳过下一项，真正移除会使原下一项前移而被跳过。同步并不阻止同一线程的回调重入。例如[鉴定效果](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#L26-L32)先更新子项，存活数为零时就在外组遍历中调用 `killAndErase`。

[日志](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/GameLog.java#L84-L116)直接读列表统计末项以外的行数，超限时从头真正移除再销毁，同步删除首条记录；布局逆序逐项设置最大宽度再读高度，不判空，不能改成擦除留空。

## 什么会被再次使用

[杀死和复活](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#kill,revive)只把 `alive` 和 `exists` 一起关或开，不重置显隐、激活、相机、速度或颜色。[组被杀死](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#kill)先杀掉仍存在的非空成员，再杀自己，保留列表；继承的复活不会复活子项。[killAndErase](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#killAndErase)先动态调用 `kill`，再用当时的父组擦除自己；擦掉的项不再可供该组复用。

[查找可用对象](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#getFirstAvailable)只取首个非空且 `exists` 为假的成员，指定类时要求运行时类完全相同，传空才接受任意类。[recycle](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#recycle)命中直接返回，不复活。未命中且类为空返回空；否则用无参构造创建并 `add`，这一段抛出的 `Exception` 打印堆栈后返回空，不包住前面的查找。调用者未必容错：[物品堆和丢弃物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L520-L539)在同组请求不同的精灵类，直接复活、关联、再添加（同父组不重复），植物则直接调 `reset`；构造失败并不会自动换一种精灵。

子类能改变这些调用的结果。[物品精灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/ItemSprite.java#L78-L87)在基类复活后清速度、加速度、掉落计时和旧物品堆引用。[丢弃物精灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/DiscardedItemSprite.java#L6-L31)继承这种复活，但淡出到零时调用 `remove()` 而非 `kill()`，因此不留在组里供复用，还可能跳过原下一项。[植物精灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/PlantSprite.java#L14-L14,L42-L55,L62-L91)的 `kill()` 只进入枯萎状态并重设倒计时，要后续更新满 0.2 秒才调用父类杀死；此前活着的仍计活，不能复用。按植物重设时先复活，再更新图像、透明度、位置和生长状态。因此[组杀死成员](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#kill)是逐一调用覆写方法，不保证返回时所有成员都已不存在。

[存活数](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#countLiving)要求存在且活着，[死亡数](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#countDead)只要求不活着，两者都跳过空位。`exists=false, alive=true` 两边都不算却可复用。[随机取项](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#random)空组返回空且不抽数，否则用 `Math.random()` 乘长度截断取下标，可能抽到空位或死对象，不重抽。

[发射器](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/particles/Emitter.java#start,update,emit)启动时用随机初始时间，开着时累计帧时长，严格超过间隔才发射；数量达到正上限时关掉，本次不检查自动死亡。关闭且允许自动死亡时先查存活数，零则杀组，然后才调用组更新。因此最后一粒在这次子项更新中死亡，通常要下一次更新才杀组。指定目标时发射范围取目标原始宽高而非缩放后宽高。[火粒子工厂](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/particles/FlameParticle.java#L10-L14,L22-L48)复用后立即重设位置、寿命、大小和速度并复活，沿用构造时的加速度与颜色；[粒子更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/particles/PixelParticle.java#L32-L47)先运动再扣寿命，到期只杀不擦，缩小和透明度计算还会继续执行。

[清空组](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#clear)只清子项父指针和列表、归零长度，列表还能用；[日志](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/GameLog.java#L44-L49)发现长度与条目数不符时这样重建。基类[销毁](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#destroy)只清自己的父指针，不替父组删除成员；[组销毁](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#destroy)遍历所有非空成员逐个销毁，清空列表再把列表本身置空、长度归零，没有调用基类销毁，也不能再次清列表。窗口因此[先从父组擦除再销毁，注销相机和按键](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L112-L125)，子触控区[销毁时注销触摸监听](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#destroy)，单纯隐藏或清组不等价。

## 运动和绘制分别使用哪些坐标

[Visual 声明与构造](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L8-L18,L29-L36,L38-L53)接收位置和原始尺寸，缩放初始为一，变换原点、速度、加速度、角度和角速度从零开始；另有模型矩阵和上次绘制的各项数值。[更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#update,updateMotion)先沿横轴加速度乘帧时长更新速度，再拿新速度乘帧时长改位置，纵轴同样处理，最后累加角速度乘帧时长；各步对应的加速度、速度或角速度为零则跳过。

- [读位置](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L101-L103)返回新浮点点；写入[浮点点](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L105-L109)或[整数点](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L111-L115)只复制分量并返回传入对象。[读中心](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L117-L119)新建点，[按中心定位](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L121-L125)返回原参数，两者都只用原始宽高的一半。[宽高方法](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L127-L129,L131-L133)才将原始尺寸乘对应缩放。
- [Resizable](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Resizable.java#Resizable,size,width,height)约定一次写两个尺寸、分别读回。[纯色块](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ColorBlock.java#L6-L27)从构造到改尺寸都写缩放，读尺寸也直接返回缩放分量。[血条](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/HealthBar.java#L23-L51)给背景设整宽；生命条按可用相机的缩放把宽换成像素宽，用生命比例乘像素宽向上取整，再按比例换回。护盾色块虽创建却没有添加，调整它尺寸的语句也被注释掉。
- [绘制前](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#draw)逐项比较位置、原宽高、角度、缩放和原点分量；有变化才先抄数值再调用可覆写的矩阵更新，不按点对象身份比较。初始缓存为零，正常初始缩放会触发第一次计算。[默认矩阵](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#updateMatrix)从单位矩阵依次附加位置平移、原点平移、旋转、缩放、反向原点平移，跳过无变化的附加变换；[底层运算](/pd.ignore/espd/app/src/main/java/com/watabou/glwrap/Matrix.java#rotate,scale,translate)把度转成弧度，对局部顶点相当于先减原点，再缩放、旋转、加回原点和位置。[位图文字](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/BitmapText.java#L44-L50)改为平移、缩放、旋转，[渲染文字](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/RenderedText.java#L184-L188)调用父实现后再按基线修正。

[地表草叶](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/SurfaceScene.java#L312-L353)的私有 `double angle` 是弧度，遮蔽而不改写[父类的度数角](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L32-L33,updateMatrix)。它用弧度计算缩放和位置，父类算完矩阵后才除以弧度换算系数做横向错切。网页上应另名 `swayRadians`，共用字段会多旋转一次。

## 相机决定画不画，但不可见也能接收触摸

[取相机](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#camera)优先返回已有字段，否则向父组查询并写回，无父组返回空。空结果下次还会查，非空结果换父组也不自动失效。[场景](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Scene.java#camera)直接返回主相机，[游戏场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L225-L252)给工具栏等直接写界面相机。[光芒绘制](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Flare.java#L119-L144)直接读字段，前面的可见性查询会影响它取得的值。

[Visual.isVisible](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#isVisible)先取相机，即使自身隐藏也可能缓存。无相机或自身隐藏返回假，不调用父级可见性。每轴起点超过视口远边则拒绝，否则要求起点或起点加尺寸方法的结果至少达到近边；贴边也可见，不按旋转和原点修正。点击状态栏头像时若英雄图像不可见，先聚焦它，再打开英雄窗口。[StatusPane.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/StatusPane.java#L59-L68)

[屏幕命中](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#overlapsScreenPoint)无相机返回假；否则[减去相机屏幕偏移、除以缩放、加滚动量](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#screenToCamera)，不加[绘制矩阵里的抖动](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#L207-L211)。[点命中](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#overlapsPoint)直接用原始尺寸乘缩放，左上含、右下不含，不查可见性，不把负缩放倒过来算。

[触控区](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L18-L75)可指向另一图像或隐藏自己并以自己为目标。先把非空触摸的当前坐标转整数做命中测试，再查触控区自身和祖先是否激活。停用时只在命中且要求拦截时取消传播；启用且命中时，按下或是所记录的同一次触摸才取消传播，按下只在尚未记录时保存，抬起先通知松手、同一触摸再清记录并点击。未命中时空信号可触发拖动，已记录且非空松手则通知松手并清记录，不点击。[窗口遮挡区](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L46-L58,L143-L145)在窗口仍有父组、点击落在边框之外时走返回键处理，默认关闭窗口。

[地牢地图的两种命中方法](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/DungeonTilemap.java#L26-L37,L73-L76)都恒为真，不能先按普通矩形过滤。[选格器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#L19-L50)以地图为目标，点击时若正在拖动只清拖动标志，否则才把屏幕点转为格子。启用、有监听者且格子不是 −1 时通知选择并恢复默认选择；越界得到 −1 或其他条件不满足则[先尝试清掉英雄当前行动和休息，否则取消非默认选择](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L744-L752,L771-L789)，取消选择会[给监听者传空并恢复默认选择](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#L131-L137)。

[第二指按下仍调按下回调，抬起回调返回后才比较身份](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L46-L62)。[选格器双指缩放](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#L58-L97)时若先抬起主指，松手回调会把记录换成另一指并标记拖动，刚抬起的手指就不会触发点击；提前比较会误判。

## 可见性怎样影响行动等待

[怪物移动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L260-L269)要求精灵可见且起终格至少一格在视野内才播放移动，否则[直接定位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L102-L104)，两支都返回真。[移动动画](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L125-L146)转向、播放跑动、把位置动画加入精灵父组后置移动标志；可见且从水面出发又不飞行时还产生涟漪。[位置动画](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/tweeners/PosTweener.java#L14-L25)保存起点副本并按进度写位置。[动画更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/tweeners/Tweener.java#update,stop,onComplete)正常到期先写终值再通知监听者并杀死自己；中断调用 `stop(false)` 只写负时间，等下一次更新才通知并杀死，不补终值。

[行动线程](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L184-L211)选到有精灵的角色时，在精灵锁内若仍移动就等待；中断则清当前行动者、停止继续，否则才执行行动。[移动完成回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L398-L420)在同一把锁内清移动标志、杀死并擦除位置动画、清引用、通知角色再唤醒等待线程。只把整组 `kill` 掉不会执行这条完成路径。[Group.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#kill)

判定要用调用当时的状态。[怪物在 `getCloser` 返回真后](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L926-L930)才调 `moveSprite`，只有[非英雄移动执行到位置赋值](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L521-L529)才按该格写精灵可见标志；[宠物蜂换位](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/pets/bee.java#L93-L101)却先调 `moveSprite` 再移角色。直接调用精灵移动的[英雄迈步](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1418-L1426)和[螃蟹王跳跃](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/CrabKing.java#L113-L141)都不经过该判定。[螃蟹王精灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CrabKingSprite.java#L41-L54,L79-L90)直接落位、播放跑动并置移动标志，不建位置补间；跑动完成时清标志、转空闲并唤醒，不调角色的移动完成方法。

`getCloser` 返回真不保证换了格。让眩晕的普通怪物随机改道到有人占据的格子，[角色移动提前返回，没写位置和可见标志](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L506-L529)，但[怪物移动仍会在不飞行时触发踩格，`getCloser` 在调用移动后返回真，外层照常耗时并请求移动精灵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L390-L395,L416-L423,L926-L930)。若踩格没有改变位置，精灵可见且原格在视野内，[起终格相同也会播放移动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L260-L269)，[建立原地补间并置移动标志](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L125-L135)。[完成前再选中仍要等](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L184-L206)，不能按起终格相同省略等待。

[眩晕改道](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L504-L515,L536-L537)先中断，受阻就返回，成功则立即发起另一段移动；角色基类的移动完成方法为空。[闪现](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfBlink.java#L63-L68)也先中断，再移动并放置。[基类放置不改移动标志，只有仍匹配当前补间的回调才清标志并唤醒](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L102-L104,L408-L418)。

## 颜色怎样到画面上

[四个乘数和四个加数](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L20-L27)分别对应红、绿、蓝和不透明度。[图像绘制](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Image.java#L130-L164)在缺纹理或顶点未标记更新且无缓冲时提前返回；否则经父类准备矩阵，必要时上传顶点，再绑定纹理，传相机、矩阵和两组颜色后画四边形。[默认着色器](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/NoosaScript.java#lighting,L183-L186)逐通道算纹理采样值乘乘数再加加数。效果也能绕过方法直接改字段，如[角色闪白](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L237-L237)和[窗口阴影](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L66-L68)。

- [resetColor](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#resetColor)将四个乘数置一、加数清零；[写 alpha](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L151-L154)设置不透明度乘数、清对应加数，[读 alpha](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L156-L158)返回二者之和，不取纹理。以下调色只改红绿蓝。
- [invert](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#invert)取一减采样值。[lightness](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#lightness)在参数 `v` 小于一半时乘 `2v`、加零，否则乘 `2−2v`、加 `2v−1`；[brightness](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#brightness)只换乘数，不清加数。[快捷栏](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/QuickSlotButton.java#L93-L101)按下时用前者提亮，松手重置全部通道。
- [tint 的分量形式](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L179-L184)乘 `1−强度`，加目标分量乘强度；[整数形式](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L186-L191)取低三字节各自除以 255 后同算。[color 的分量形式](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L193-L198)乘零、加指定分量，[整数形式](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L200-L202)也逐字节掩码。[hardlight 的分量形式](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L204-L209)反过来清加数、乘指定分量，[整数形式](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L211-L213)红色有特殊之处：有符号右移 16 位后直接除以 255，没有掩码。以上方法没有把结果限制在零到一。

[冰冻](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/IceBlock.java#L24-L37)把 `(0.83, 1.17, 1.33)` 传给分量着色，强度逐渐升到 0.6，融化时重置；[英雄死亡时的头像](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/StatusPane.java#L152-L159)用整数黑色和一半强度。[工具栏按下](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#L381-L402)亮度为 1.4，松开按激活状态重置或着色。提前截到一会同时改变冰冻和按下效果。[透明度动画](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/tweeners/AlphaTweener.java#L13-L24)以乘数加加数为起点，插值写回时清加数。[水面](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L137-L151)与[迷雾](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/FogOfWar.java#L198-L201)选择[另一着色器](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/NoosaScriptNoLighting.java#L13-L16,L39-L45)，忽略乘加，只取纹理值。

## 网页版放在哪里、怎么拆

这是移植建议，不要求游戏逻辑持有画面对象。

- `src/render/espd/Gizmo.ts` 保留对象标志、可空父组和相机引用、生命周期及可覆写查询。把相机字段与查询分别叫 `camera` 和 `resolveCamera()`。`src/render/espd/Group.ts` 继承它，持有有序的可空成员数组；基类只需父组的类型和增删接口。区分对象的 `removeSelf(): void` 和组的 `remove(child): Gizmo | null`。用精确构造器和无参工厂实现 `recycle`，查找与构造分开，失败报告后返回空；不要在取得时统一复活。画面随机取项用独立的表现随机源，不消耗规则随机数。
- `src/render/espd/Visual.ts` 继承基类，接收这一帧共享的秒数，维护可变向量、矩阵和颜色参数。把原始 `width/height` 与虚方法 `scaledWidth()/scaledHeight()` 分开；取点、按点定位和按中心定位分别命名，写点返回原参数。颜色按分量或整数拆入口，不把颜色整数当成透明度。`src/render/espd/Resizable.ts` 只声明写尺寸和两个读尺寸接口，由色块实现；血条等网页界面在 `src/ui/` 按同样的像素取整和输入规则布局，不让画面反向导入界面。
- 平台提供帧时刻和输入，界面入口协调先输入、再更新场景和相机、最后绘制。画面在同一线程按索引执行回调，不在遍历中途异步让出。按[回合调研](turns.md#怎样判定怪物移动和中止)，界面把窗口尺寸、缩放和镜头操作作为普通输入交给 `src/logic/`；逻辑按相同更新时点维护镜头、精灵矩形和可见标志，在 `moveSprite` 调用点决定直接放置还是移动，不引用画面对象。冻结、解除、放置和移动都用普通数据通知，含所需角色引用和格子。放置不新增等待，也不清旧等待；实际移动才由 `src/logic/waits.ts` 用 `waitForMove` 登记编号。
- 画面在对应的补间或跑动完成后排队交还编号。在 `process()` 中发出的等本次返回，其他地方发出的等下次 `process()` 返回，再经 `GameInput.finish` 交还一次，不能在通知中重入。中断但没有新移动时等下一次补间更新；有替代时旧编号不得解除新等待。选中仍在移动者才暂停，匹配完成后从已选对象继续，不重新选人。换场景清旧等待，不执行旧回调。不能把等待所有动画都结束当作每帧更新的前提。

## 容易写错的地方

先测[镜头外的普通怪物与螃蟹王](turns.md#怎样判定怪物移动和中止)：起终格之一在视野内但精灵完全在镜头外，普通怪物没有旧移动时直接定位，同轮再选到它可以行动；螃蟹王跳跃后再选到仍要等跑动结束。再测眩晕改道成功后先交还旧编号，新移动不能提前结束。

1. 让组里第一项在更新时移除自己，第二项本轮应被跳过；改为擦除自己则第二项会更新。再删除一个不存在的对象，末项必须还在。用 `splice(-1, 1)` 或遍历数组副本会改变结果。[Group.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#update,remove,erase)
2. 把一个对象从旧组移到真正的空组，调用 `addToBack` 应先脱离旧组再报越界；若新组第零项是擦除留下的空位则成功且长度不变。网页数组的 `undefined` 不能替代这两种状态。[Group.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#addToBack)
3. 令火粒子初速为零，帧时长四分之一秒，纵向加速度 −80；一帧后纵速 −20、纵坐标减 5，而不是原地或减 2.5。重用后再次验证，不要因复活把构造时的加速度清掉。[FlameParticle.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/particles/FlameParticle.java#L22-L46) [Visual.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#updateMotion)
4. 设图像右边恰贴相机左边：可见性应为真，点在图像右边却不命中。原地改写缩放分量应刷新矩阵；先从父组取得相机再换组，仍须按缓存相机测试。对负小数触摸坐标向零截断而非向下取整。[Visual.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#isVisible,overlapsPoint,draw) [Gizmo.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#camera) [TouchArea.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L37-L37)
5. 以 `0xFFFFFFFF` 分别调用整数 `color` 和 `hardlight`，前者红加数为一，后者红乘数为 `−1/255`。改用无符号右移或共用逐通道掩码都会错。再在 `lightness(0.7)` 后调用 `brightness(0)`，红绿蓝加数仍约为 0.4。[Visual.java](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L200-L202,L211-L213,lightness,brightness)
