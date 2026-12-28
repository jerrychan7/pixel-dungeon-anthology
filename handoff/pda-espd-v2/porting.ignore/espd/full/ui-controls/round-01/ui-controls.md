# 简单发芽的按钮、设置滑块和滚动列表

**松手不一定是点击。** 普通按钮按下就有反馈，是否执行操作还取决于松手位置和长按结果；滑块在松手回调里提交值，列表却只在点击回调里取消拖动态。[按钮](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#L19-L63) · [滑块](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#L104-L117) · [列表](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#L83-L96)

## 谁收到手指事件

[Component](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#L13-L42) 构造时就调用子类的 `createChildren`，随后 `setPos`、`setSize`、`setRect` 都先改坐标或尺寸，再调用虚方法 `layout`，返回自身。[Button](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#L19-L44,L78-L84) 在创建时加入矩形触区，布局时使其覆盖整个组件。

- [Touchscreen](/pd.ignore/espd/app/src/main/java/com/watabou/input/Touchscreen.java#L39-L63) 用指针编号保存触摸对象，移动时更新位置并分发空值，抬手时取出同一个对象转为松手；[TouchArea](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L18-L76,destroy) 在构造时登记、销毁时注销，命中按当前屏幕整数坐标经[目标相机换算，无相机不命中](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L224-L231)，活动性还受[祖先](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#isActive)制约。非活动时只在命中且要求阻挡时取消传播；活动时命中的按下或命中已捕获的同一次触摸会取消传播。[分发分支](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L37-L53)
- 触区只在没有捕获时记住按下对象，但命中按下仍回调；空通知拖动捕获对象，区内抬手先回调松手，只有对象相同才清捕获并点击。区外抬手有捕获则松手、清捕获，不点击；这些松手回调本身没有要求指针相同。[TouchArea](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L48-L74)
- [Button](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#L19-L75) 按下标记按住、清计时和已处理标记；更新时让触区活动性跟随可见性，并以 `Game.elapsed` 累加到长按阈值，先停计时再问 `onLongClick`。默认返回假，仍可在松手时点击；返回真则清触区捕获，标已处理并主动恢复外观，之后不再执行短按动作。[触区 reset](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#reset)

## 标题页的五个图标

[标题页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/TitleScene.java#L173-L193) 左上放设置和语言，右上放退出；帮助和捐赠都创建并定位，但仅中文时加入场景。未加入时没有从场景继承的相机，不能仅凭构造了触区就让按钮可点。[相机回溯](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#camera) · [命中判断](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#overlapsScreenPoint)

这五类都先让父类创建触区再加入自己的 `image`，构造器按图片原始宽高确定尺寸，布局先同步触区再把图放在左上角；按下提亮图片并请求播放点击声，松手重置颜色。差异在图、恢复颜色后的处理和点击去向：

- [PrefsButton 的设置图与事件](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/PrefsButton.java#L10-L12,PrefsButton:14-19,createChildren,layout,onTouchDown,onTouchUp,onClick) 向父容器添加[设置窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSettings.java#L46-L82)，同时建两页，只让所选页活动、可见，重开按上次页号选择。
- [LanguageButton 的语言图与事件](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/LanguageButton.java#L11-L13,LanguageButton:15-20,createChildren,layout,onTouchDown,onTouchUp,onClick) 打开语言窗；[创建后和松手复色后](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/LanguageButton.java#updateIcon) 按当前翻译状态给不完整者染半透明红色、未审者染半透明橙色，其余不加色。[选择语言](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndLangs.java#L44-L64) 才会设置消息、存语言代码、清文字缓存、请求重建标题页。[持久化](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ShatteredPixelDungeon.java#L234-L236)
- [HelpButton 的信息图与事件](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/HelpButton.java#L10-L12,HelpButton:14-19,createChildren,layout,onTouchDown,onTouchUp,onClick) 添加[帮助目录](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/help/HelpIndex.java#L19-L50)；[DonateButton 的捐赠图与事件](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/DonateButton.java#L11-L13,DonateButton:15-20,createChildren,layout,onTouchDown,onTouchUp,onClick) 添加带固定中文说明的消息窗，不直接发起付款。
- [ExitButton 的退出图与事件](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ExitButton.java#L12-L14,ExitButton:16-21,createChildren,layout,onTouchDown,onTouchUp,onClick) 点击时查当前场景：标题页请求结束应用，其他页请求无淡入返回标题，见[关于两处](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/AboutScene.java#L144-L146,L232-L234)、[开局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/StartScene.java#L157-L159)、[排行](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/RankingsScene.java#L122-L124)、[徽章](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/BadgesScene.java#L120-L122)、[更新说明](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/ChangesScene.java#L35-L37)。[无淡入切换](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ShatteredPixelDungeon.java#switchNoFade) 先置标记，[引擎](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#L244-L247,L260-L274) 只登记目标和重置请求，处理请求才实例化切场景，实例化或访问异常打印后仍走更新；[淡入入口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#L266-L274) 消耗并清掉标记。

## 红按钮的尺寸、图标和回调

[NewRedButton](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/NewRedButton.java#L13-L17,createChildren,NewRedButton:19-21,NewRedButton:23-29) 的单标签构造转交带字号构造，默认字号 9；先在父类构造期间加触区和可拉伸按钮背景 `bg`，返回后才创建、赋值并添加 `text`。[布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/NewRedButton.java#layout) 让背景铺满，按文字宽与基线居中并按[默认缩放对齐](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#L249-L260)；有图时纵向居中，横坐标为组件 x **再加**已定位的文字 x，减图宽和间距，不是简单地贴在文字左侧。

[按下、松手与可用性](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/NewRedButton.java#onTouchDown,onTouchUp,enable) 分别是提亮背景并请求点击声、重置背景、设置 `active` 并只改变文字透明度。[改字与着色](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/NewRedButton.java#text:75-78,textColor) 分别会重排、只改文字颜色；[换图](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/NewRedButton.java#icon:84-93) 先移除旧图，传空只清引用，有新图才加入并重排。[要求的宽高](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/NewRedButton.java#reqWidth,reqHeight) 分别为文字宽加 2、基线加 4，均不算图标；[死亡菜单](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndGame.java#L48-L62) 给重开按钮加职业图，点击才清日志、置空英雄、恢复挑战设置并请求下行过场。

### 哪些行为必须留给调用方

- [开局页的 GameButton](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/StartScene.java#L243-L282) 继承红按钮，在创建阶段另加副标题，构造时传空值；[文字测量](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/RenderedText.java#L86-L91,L109-L114) 把空值和空串归为空串、宽高归零并隐藏文字，不是隐藏按钮。[按职业更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/StartScene.java#L198-L221) 有存档时显示两按钮并按挑战标志突出副标题，无存档隐藏读取、清新游戏副标题，最后设矩形才按一行或两行排版。
- 空串也确实用于[工匠的三个按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer.java#L36-L72)与[另一名工匠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer3.java#L35-L53)：前者前两种选择及后者升级都关窗、销毁对应角色并让精灵死亡，前者第三个另开说明。不能以无字为由取消触区。[交易](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTradeItem.java#L119-L128) 则传格式化价格，钱不够才禁买；[重铸](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBlacksmith.java#L70-L99) 先禁用再随校验切换。
- [选项窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndOptions.java#L36-L49) 捕获每项索引，先隐藏再回调；[磨刀石](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/consumables/Weightstone.java#L139-L176) 隐藏后把轻重选择交给物品，取消只隐藏。相反，[物品窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndItem.java#L56-L78) 先执行动作，再关本窗和非空来源窗，卸装还重开背包；按最小宽度和要求宽度排到放不下再换行，默认动作着色用 Java 引用比较，判断卸装却按字符串内容。
- 标签并不决定目的地。[房间名按钮](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndOtiluke.java#L515-L533) 以房间标志决定是否加入，点击记返回位置、传送，非测试时才清对应标志；[数字按钮末项](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndOtiluke2.java#L404-L418) 按最深层决定是否加入，点击即使保存抛出输入输出异常仍设深度并请求上行过场。
- 两个英雄页签的图鉴短按都关闭当前窗并展示图鉴，长按都返回真；[属性页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L189-L206) 仅在水中且没穿甲时调用职业测试，条件不成立照样吞短按；[等级页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L283-L307) 无此限制，还写日志、改生命上限和当前生命、加力量并尝试收取日志和两张页面。不能按相同标签合并处理程序。

### 复选框何时写设置

[CheckBox](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/CheckBox.java#L6-L8,CheckBox:10-14,layout) 继承红按钮，初始为假并安装未勾选图；父布局后按界面相机重新对齐，文字左边距取高度与基线差的一半，图居右，右边距取高度与原图高差的一半。[读值](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/CheckBox.java#checked:32-34) 无副作用，[赋值](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/CheckBox.java#checked:36-41) 仅在变化时改布尔值并复制对应图到原对象，不重新布局；[点击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/CheckBox.java#onClick) 先调父方法再取反，所以覆盖方法调用父方法后读到的是新值。

- [常规页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSettings.java#L117-L178) 初始化和写回音乐、音效、经典字体都取反；音效切换后又请求播放一次，字体切换请求回标题；沉浸模式直接用勾选值，按系统版本启用。[音频设置](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ShatteredPixelDungeon.java#L183-L186,L200-L203) 先启停播放服务再存偏好。
- [自动收集](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSettings.java#L229-L242)、[工具栏和标志翻转](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSettings.java#L295-L325)、[简易设置各页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndEasySettings.java#L84-L142,L152-L225,L233-L261) 都正向读写，翻转后分别请求[工具栏重排](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#updateLayout)或[标志重排](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L474-L478)，没有对应实例或场景则跳过。
- [挑战窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndChallenges.java#L37-L53,onBackPressed) 按掩码初始化，直接写 `active`，不会像 `enable(false)` 那样淡化文字；只在可编辑且按返回时遍历勾选项按位或后写回，再交父窗关闭。

### 另一个带图标的按钮

[SpellButton](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SpellButton.java#L13-L21,SpellButton:23-27,createChildren) 也直接继承 Button，但创建子项时就加入背景和文字，构造器随后填标签。[布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SpellButton.java#layout) 先同步触区和背景，文字的剩余宽高先转整数，再做整数折半；五个非空图各用同一个文字位置独立计算左侧位置，没有逐个累加，也没有像红按钮那样对齐，等宽等高会重叠。[换图](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SpellButton.java#icon) 只操作第一张，移除后仅非空时加入重排；[按压与启用](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SpellButton.java#onTouchDown,onTouchUp,enable) 仍为背景提亮加声音、复色、活动性加文字透明度，[改字重排、着色和测量](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SpellButton.java#text:90-93,textColor,reqWidth,reqHeight) 中宽和基线都加 4。ESPD 的 CodeGraph 对该类未列出实例化方，不据此假定有施法行为；[继承的点击默认空](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#L71-L75)。

## 提示条为什么不用普通按钮

[SimpleButton](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SimpleButton.java#L9-L11,SimpleButton:13-19,createChildren,layout) 直接继承 Component，创建自己的图并用该图作触区目标，再复制传入图并取原宽高；布局只移动图。按下和松开分别设置亮度，不经按钮计时或播放点击声；[触区点击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SimpleButton.java#L37-L40) 转交[默认空方法](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/SimpleButton.java#onClick:50-51)。

[Toast](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toast.java#L18-L25,L35-L41,L55-L60,onClose) 用关闭图的尺寸安排右边按钮和左边文字，把点击转给 `onClose`。[游戏场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L554-L572,L771-L783) 替换提示时先移除旧提示，非空才创建；关闭回调不是直接删提示，而是优先清当前行动和休息，否则[只取消非默认的格子选择](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L744-L752)。[取消选择](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/CellSelector.java#cancel) 向监听者传空，再[恢复默认监听、取消快捷选择并退出查看](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L785-L803)，默认提示为空，[重新选择监听者](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L738-L742) 因而清理旧提示。

## 滑块什么时候提交整数

[OptionSlider](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#L15-L32,createChildren) 是抽象组件，先创建半透明背景、标题、两端文字、轨道、滑块和触区；[构造器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#OptionSlider:35-56) 写入三段文字和上下限，为含两端的每个整数创建一根刻度线，最后加滑块。下限大于上限时下限改成上限并停用，等于时不会自动停用；初选字段默认是零，不自动取下限。[取值和设值](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#getSelectedValue,setSelectedValue) 读写整数，设值只定位，不限幅也不触发[抽象回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#onChange)。

[布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#layout) 顶部居中对齐标题，轨道在下方，两端标签都按左标签基线定位，背景和触区铺满组件。令轨道宽为组件宽减 5，刻度间距 d 为轨道宽除以上下限差；刻度从 x 加 2 开始，滑块左边则取 `trunc(x + d × (选值 − 下限))`，纵坐标在轨道上方。[按下和拖动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#L85-L102) 将当前屏幕整数坐标换到触区相机，用[先查下界再查上界](/pd.ignore/espd/app/src/main/java/com/watabou/utils/GameMath.java#L17-L25)把左边限制在组件 x 到 x 加轨道宽之间，按下还标记并提亮；拖动仅在按住时移动，不改选值。

[松手](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#L104-L117) 只检查按住标记，重新限位、复色，用 `下限 + round(滑块左边 / d)` 确定值，吸附到相应刻度后即使值没变也通知，最后清按住标记。这里没有减组件 x，也不依赖点击，所以移出再松仍能提交。[触区外松手](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L66-L74)

[设置窗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSettings.java#L90-L115,L193-L205,L214-L227,L327-L340) 四个滑块都先用当前值初始化，再以 x 为零设矩形：

- 缩放下限来自设备密度，上限取允许的最大默认缩放；无选择空间就设零矩形且不加入。显示时初值取默认缩放，回调比较的是已存缩放，只有不同才写入、清日志、尝试保存，捕获异常后仍请求标题页。[缩放回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSettings.java#L90-L115)
- 亮度允许负值，写偏好并在有游戏场景时刷新雾；地图大小从一开始，仅写偏好，不当场重建地图。[亮度与地图](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ShatteredPixelDungeon.java#L209-L224) · [雾](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L681-L684)
- 快捷栏允许零格，先写[格数](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ShatteredPixelDungeon.java#L277-L283)再请求[布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Toolbar.java#updateLayout)，与[切换工具栏排列模式](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSettings.java#L253-L293)共用刷新入口。

## 滚动后怎样判断点击了哪一行

[ScrollPane](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#L12-L20,createChildren,ScrollPane:22-33,content:67-69) 先加控制器，再把传入的内容组件放到背后，初始尺寸取内容尺寸，给内容另配默认缩放的相机并登记；返回的是同一内容对象。[布局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#layout) 将内容归位到原点，控制器覆盖视口，通过外层相机把组件原点投到屏幕作为内容相机位置，视口宽高转整数。[销毁](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#destroy) 先调父类再注销相机；[程序滚动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#scrollTo) 直接写两个偏移，不限位，声明的四个最小最大字段也不参与[拖动计算](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#onDrag)。

- [TouchController](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#L74-L76,TouchController:78-81,L98-L99,onDrag) 初始不拖动。屏幕上距起点严格超过默认缩放乘 8 时，只设拖动态并记录当前位置；之后才把上次位置减当前位置、除以内容相机缩放后加进偏移，两个轴分别先限到内容尺寸减视口尺寸，再把负值归零，最后更新上次位置。内容小于视口时也因此归零。
- [控制器点击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#onClick:83-96) 若正在拖动，只清标记；否则用[内容相机](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Camera.java#L178-L185) 将松手整数坐标减视口屏幕原点、除缩放、加滚动偏移，交给[面板默认空回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#onClick:71-72)。[图鉴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndCatalogus.java#L57-L69,L103-L130,L176-L182) 覆盖此方法，顺序试到第一条已鉴定且包含该点的记录即显示物品信息并停止；换类别清记录和内容、归零滚动，先排已知再排未知，最后更新内容尺寸。[行的包含判断](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Component.java#inside) 左上含、右下不含。
- [日志](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndJournal.java#L43-L61) 先排序和排完记录，再包入面板，空列表内容高为零；[更新说明](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/ChangesScene.java#L52-L69) 则先包空组件，再放多行文字、定视口并归零，两处都不重写点击。

## 网页版放在哪里、怎样验证

以下是移植建议，不是新增规则：

- 在 `src/ui/espd/controls/` 用 `TouchArea.ts` 保存捕获对象、坐标转换和注销函数，`Button.ts` 接收界面帧间隔并暴露短按和返回布尔值的长按回调；`TitleButtons.ts` 合放五种图标按钮，注入当前场景、加窗、请求切换和平台退出接口。用网页元素和样式画界面，图标切片和固定文案从只读内容数据取，音效、设备参数、偏好读写与退出交平台服务。浏览器不能关闭普通标签页时如何呈现退出请求待定，不能偷换成再跳一次标题页。
- `NewRedButton.ts` 提供标签、可选字号、换图、启用、测量和布局；`CheckBox.ts` 在其上分开 `isChecked(): boolean`、`setChecked(value): void` 与点击翻转，`SpellButton.ts` 保留独立整数布局，`SimpleButton.ts` 只包图片触区。用显式创建步骤，避免 TypeScript 派生类字段初始化覆盖父构造期间创建的图和文字；用[开局副标题空值](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/StartScene.java#L215-L221)及[工匠空串](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndTinkerer.java#L36-L63)验证无字也能点。物品动作应保留默认动作的身份标记，拿内容相等但不同来源的字符串测试[着色与卸装的区别](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndItem.java#L62-L78)。
- `OptionSlider.ts` 区分静默设值和提交，`ScrollPane.ts` 持有可变内容、裁剪范围、偏移、阈值和内容坐标回调，不直接套浏览器原生滚动惯性。用宽 105、范围 0 至 4、x 为 25 的滑块点最左端，原式得到 1 而非 0；上下限相同时浮点除零可产生无穷，乘零变非数，转 Java 整数应为零，不能把非数留给样式。[位置与提交](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/OptionSlider.java#L111-L115,L128-L145) 对滚动面板，越阈后在外侧松手不会进入点击分支，下一次区内轻点会被残留拖动态吞掉，再点才选中；不要在每次松手都清拖动态。[区外分支](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TouchArea.java#L66-L74) · [清拖动态的位置](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/ScrollPane.java#L83-L96)
- 场景和窗口负责组装回调，`src/logic/` 通过公开操作处理英雄、物品、取消行动和保存请求，不反向依赖控件或画面；逻辑要求选择时由界面实现其接口，把选项索引或取消值传回。用[英雄页签长按](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L189-L203,L283-L304)验证没有意外短按，再以[关闭提示](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L771-L789)验证有行动时不会同时取消选格。设置页按原顺序调平台服务、请求画面更新和切场景，模拟[缩放保存失败](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndSettings.java#L97-L106)，仍应收到切换请求。
