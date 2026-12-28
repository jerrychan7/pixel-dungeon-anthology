# 简单发芽：头顶提示、格子标记和横幅

**画在哪儿，取决于提示记住了什么。** [法术图标](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#update)每帧找角色精灵；[飘字](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#reset,push)只在出现时取坐标，格号用于排开旧字；[伤口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Wound.java#reset)直接按当时的关卡宽度落在格子里。不能把三者都做成角色的子节点。

## 谁推进画面，哪些对象可以再用

[游戏](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#L190-L208,L294-L307)由帧间毫秒差和时间倍率得到本帧秒数 `Game.elapsed`，更新场景后更新镜头，再绘制；[暂停和恢复](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Game.java#onPause,onResume)停、启视图，恢复清零 `now`，第一帧不补算后台时间。[场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L180-L211)先挂怪物组，再依次挂法术、飘字和表情组；[组更新](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#update)按成员顺序看 `exists && active`，不是按可见性决定要不要更新。

[普通终止和复活](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#kill,revive)只改 `alive`、`exists`，不清角度、缩放和颜色；[连同移除](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#killAndErase)才在终止后让父组擦掉对象。[复用](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#getFirstAvailable,recycle)取首个已不存在且运行时类型相同的成员，没有才构造并加入，构造等过程抛异常会打印并返回空；[置前](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#bringToFront)把已有成员移到末尾。调用者不能把失败当作已经成功绘制，例如[法术](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#show)直接调用返回值的 `revive`，而[飘字](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#L85-L93)直接调 `reset`，甚至[没有当前场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L635-L637,L649-L652)时后者的取对象方法也会返回空，前者则在取组时就需要场景。

## 哪些提示跟着角色走

### 表情由角色精灵控制，隐藏时停止伸缩

[怪物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/MobSprite.java#L16-L20)每帧用角色非空且处于睡眠状态更新 `sleeping`，[英雄](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/HeroSprite.java#L92-L96)用休息标志；[父类](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L339-L346)据此显示或隐藏睡眠图标，再向仍活着的表情同步可见性。[怪物获得睡眠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L282-L285)还会立即显示并推迟行动；[警觉](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L816-L818)请求另一种图标，[行动时](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L161-L164)保存并清除警觉标志、隐藏警觉图标。

[两种表情共用一个引用](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L66-L66,L349-L386)：同类不重建，异类先终止并移出旧图，再创建新图并同步可见性；即便已有睡眠图，显示睡眠仍调用 `idle()`。隐藏只移除对应类型并清空引用，所以隐藏睡眠不影响警觉；[死亡和终止](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L191-L198,L388-L395)也会移除现有表情，但这里没有把引用置空。

[基类](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/EmoIcon.java#L11-L18,L20-L25)存精灵引用，在子类切图前就把自身交给[场景表情组](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L621-L623)。[睡眠](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/EmoIcon.java#L49-L49,L51-L62)复制睡眠图，围绕中心缓慢伸缩；[警觉](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/EmoIcon.java#L65-L65,L67-L78)复制警觉图，围绕靠下的点变化更快、上限更大。两者覆盖基类的大小上限和速率，初始都向上增长，分别用[一次随机取值](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#L13-L15)在一倍与各自上限之间选初始缩放。[更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/EmoIcon.java#update)先走父类，仅在图标可见时按帧时长乘速率增减两轴缩放，钳到上限或一倍并反向，不把越过端点的时间带到下一段；按主人未缩放的右边和顶边定位，横向减半个图宽，纵向减一个图高。

### 法术按角色替换，隐藏时的新请求不撤掉旧图

[四种帧和计时状态](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#L13-L38)由[构造器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#L40-L46)首次使用法术图集时按固定边长切好。传入的角色和帧号都来自调用者，不能按物品名称猜：

- [食物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Food.java#L97-L97)、[两种果实分支](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Blandfruit.java#L101-L101,L156-L156)和[丰饶之角](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/HornOfPlenty.java#L115-L115)给英雄显示食物；[吞食附魔](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/weapon/enchantments/Nomnom.java#L23-L33,L40-L59)的普通武器分支给攻击者，满足饥饿后显示，不要求本次实际回血，另两种武器重载直接返回假。
- [地图卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfMagicMapping.java#L32-L41,L72-L86)即使深度超过 50 且没有魔法视野、未能绘图，仍给使用者显示地图、播放读卷声、解除隐身、标为已知并耗时；正常分支在更新雾后显示。[预知护符](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/TalismanOfForesight.java#L57-L69,L79-L104,L123-L131)先检查装备、满充能及深层等级限制，浅层等级大于 10 或深层通过限制后才在各自绘图分支显示；[再生卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfRegrowth.java#L69-L69)也传地图帧。
- [充能卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfRecharging.java#L24-L38)只有充能计数为正才给使用者显示充能，零次仍有日志且耗时；[随机法杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/RandomWand.java#L213-L213)传英雄，[魔弹法杖](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfMagicMissile.java#L106-L106)传攻击者。[专精之书](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/consumables/TomeOfMastery.java#L120-L120)给使用者显示专精。

[显示](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#show)先读精灵可见性，不可见直接返回；否则按角色对象在静态映射中找旧图、终止它，从[场景法术组](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#spellSprite)取图，复活、[重设](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#reset)帧和中心原点、淡入阶段、时长和已过时间，最后绑定角色、登记。重设不预置缩放或透明度；[取帧](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/TextureFilm.java#get)未命中不会自动回退，[应用帧](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Image.java#L54-L62)要读矩形宽高，因此非法帧会在旧图已终止、新绑定尚未完成时失败。

[每帧](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#update)以当前精灵中心横坐标减半图宽、顶边减图高定位，不再检查目标可见性。先按旧进度淡入并等比放大，停留段什么也不改，淡出只改透明度；然后累加帧时长，**严格超过**才切一段并清零进度。淡出结束[终止并按目标删映射](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#kill)，不是从组移除。不要把销毁场景等同于逐个终止：[游戏场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L393-L399)清场景引用后调用父类销毁，[组](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#destroy)对子项调 `destroy`，[图片](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Image.java#destroy)和[底层对象](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Gizmo.java#destroy)释放缓冲、断开父组，不调用上述删映射逻辑；中途切场景有残留旧目标引用的风险。

## 飘字为什么挤开旧字而不跟着移动

[精灵显示状态](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L106-L117)只在可见时处理，有参数才格式化，以顶部中点为锚。有角色就以当前格号走[带键入口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#L89-L93)，取场景对象重设再压入列表；无角色走[不带键入口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#L85-L87)，重设即止。[字段和构造器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#L14-L25,L27-L30)记录剩余寿命、默认无键、上次镜头倍率及静态的各格列表，纵向速度使字在一个寿命内上升一格。

[重设](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#reset)先复活，仅当主镜头倍率改变时才按原倍率[选择字体](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#L138-L198)，用基础字号乘**截断后的倍率**设置字号，缩放则用未截断倍率的倒数。接着[写字并测量](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/RenderedText.java#L86-L91,L107-L134)，空串或空值宽高为零、不可见，非空恢复可见，测量包含描边；[着色](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#L204-L213)不重置透明度。横坐标减半个显示宽度后按[默认倍率对齐](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/PixelScene.java#L249-L251)，纵坐标直接减显示高度，最后重置寿命。

[压入](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#push)锁住共用列表，记键并按需建表，从最近一条旧字向前查。只有上方旧字底边严格越过下方字顶边才把它上移到贴边，再以它为下方字继续；遇到空隙或刚好相接就停止，最后追加新字。同一格即使换了角色也会相互影响；同一角色移到新格则另起一列。[更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#update)先由[父类移动](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#update,updateMotion)，再扣时间，前半程全亮，后半程透明度为剩余比例的两倍，到零就[终止](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#kill)。终止在键非 `-1` 时同步移除自身、恢复无键标志，不删空列表；[销毁](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#destroy)也先终止再让父类释放资源。带键入口若误传 `-1`，压入仍会建表，退出却跳过移除，不能把它当作调用无键重载。

## 搜索和命中留下什么标记

[主动搜索](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1843-L1853,L1859-L1908)按关卡宽高裁剪邻域，排除自己和不可见格，在判断秘密之前就把每格的蓝块加到精灵父组背后；被动搜索没有蓝块，受诅咒预知影响会把发现阈值设为负数，而主动搜索绕过随机判定。发现才会通知旧地块、改地形并更新地图；[随后](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1910-L1935)未诅咒的预知可充能，主动搜索显示状态、操作并花时间，受诅咒耗时三倍，发现东西才提示、响铃并中断，返回是否发现。

[蓝块](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/CheckedCell.java#L9-L11,L13-L22)用纯色纹理和半像素原点，[格子左上角](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/DungeonTilemap.java#tileToWorld)加半格作为位置，初始透明度变量同时当倒计时用。[更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/CheckedCell.java#update)不走父类运动，先减秒数，仍为正才设透明度和格边长乘余量的缩放，否则终止并移出。

[怪物受到未察觉的英雄攻击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L466-L489)时，刺客优先乘伤害系数，否则披风潜行按等级调整伤害，这两支都给怪物画伤口；其余画惊叹号。之后仍检查是否转向更近的敌人并返回伤害。[夹击陷阱](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/traps/GrippingTrap.java#trigger)有人时先施加流血、延长残废，再按角色画伤口；没人时按格号画伤口，不施加状态。

- 传角色：[伤口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Wound.java#L46-L48,L50-L57)与[惊叹号](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Surprise.java#L45-L47,L49-L56)省略角度均补零。要求精灵存在，但父组为空就不做；从该组分别取对应类型、置前、按角色当时位置重设，再写角度，不看可见性。
- 传格号：[伤口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Wound.java#L59-L61,L63-L69)和[惊叹号](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Surprise.java#L58-L60,L62-L68)也可省角度，**两者实际都从英雄精灵父组取伤口**，再置前、重设、写角度，没有父组判空。这不是上述怪物传角色时的效果。
- [伤口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Wound.java#L11-L15,L17-L20)和[惊叹号](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Surprise.java#L11-L16,L18-L21)各自保存剩余时间，取对应图片、原点居中；[各自](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Wound.java#reset)[重设](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Surprise.java#reset)都复活、按当前层宽取余和整除换列行、按图片实际尺寸居中并恢复完整时长。先走父类再减时，到零只终止，未到零都用剩余比例 `p` 作透明度；[伤口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Wound.java#update)只改横向为 `1+p`，[惊叹号](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Surprise.java#update)只改纵向为 `1+p/2`。

## 鉴定问号不决定鉴定成功与否

[卷轴选中物品](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfIdentify.java#L22-L30)先在使用者精灵中心上方一格挂问号，再鉴定并记日志。[觉察之水作用于物品](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/blobs/WaterOfAwareness.java#L60-L73)遇到已鉴定物品直接返回空；否则先鉴定，再向发射器父组加入以井格中心为基准的问号，移除日志里的井并返回物品。[英雄饮用](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/blobs/WaterOfAwareness.java#L25-L58)则先放声音和井上问号，检查随身物品、揭示全层秘密并只对可见格播发现动画，再施加觉察、刷新视野、中断、提示、移除日志条目并返回真。

[问号组和点阵](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#L13-L16)把偏移量成对解释，[构造](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#L18-L24)每点连续加两颗独立的[内部粒子](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#L41-L44)，不是徽章使用的同名类。[每颗](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#L46-L67)先按固定颜色和点间距确定目标，再独立抽一个[随机角度](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#L17-L19)，从圆周出发，初速为目标减起点，加速度为初速的负四分之一，剩余和总寿命同时初始化。这里不是插值到终点后吸附：[运动](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Visual.java#updateMotion)先改速度再改位置，[粒子](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/particles/PixelParticle.java#update)扣时到零终止，[子类](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#L69-L76)仍把剩余比例到中点的距离换成先升后降的三角形函数，平方后同时作透明度和尺寸系数。

[组更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#L26-L32)先推进子项，[仍存在且活着的数目](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/Group.java#countLiving)为零就终止并移出整个问号。[绘制](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#draw)把目标混合因子切到一，按源透明度相加，画完恢复为一减源透明度，不能让后面的飘字也变亮。

## 图集、场景横幅和徽章是三件事

[特效图集的八类图](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Effects.java#L7-L18)每次[取图](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Effects.java#get)返回新的可变图片，按左右上下边界裁切，不是统一尺寸的连续帧。[涟漪](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Ripple.java#L16-L16)和[冲击波](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/wands/WandOfBlastWave.java#L133-L133)都取水纹，[闪电](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Lightning.java#L118-L124)两段各取一次，伤口与惊叹号见前述构造器。链条另有小矩形；[三种光束](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Beam.java#L22-L23,L42-L54)传不同类型和持续时间，其中光线与治疗射线裁切范围完全相同，死亡射线另取一块。

[横幅图集的六类图](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BannerSprites.java#L7-L11)也[每次新建](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BannerSprites.java#get)，清层图和前一块之间有留白。[选人场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/StartScene.java#L83-L86)居中放标题；[标题场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/TitleScene.java#L52-L86)先放主图再叠符号，匿名图片每帧累加秒数取正弦负值截零，到一个半圆周率重置时间，绘制时临时改为加法混合。

[首领倒下与清层](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L714-L732)只在英雄存活时显示短时白色过渡，首领另响音效；[游戏结束](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L705-L712)用黑色过渡并播死亡声。[场景](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L575-L580)按界面相机对齐，横向居中、纵向取剩余高度三分之一。[普通横幅](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Banner.java#L32-L45,L47-L85)的两参入口把停留时间设为最大有限单精度数，因而结束提示实际上常驻；三参入口指定停留时间，淡入时着色并提高透明度，停留后淡出，最后移除。

[徽章登记](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Badges.java#displayBadge)跳过空值，对新徽章加入全局集合并标记待保存，不调用动画。[徽章横幅](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#L10-L29)另有共享图集和当前实例，实例保存帧号、阶段与剩余时间；在所查索引中未找到外部调用 [show](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#show) 或 [image](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#image) 的入口。前者先终止并移除旧实例，再返回新实例，不替调用者挂组；后者只切一张普通图片，不换当前实例。[构造器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#L31-L49)和取静图都可首次创建图集，动画以中心为原点，从透明、两倍默认缩放开始。

[徽章更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#update)先扣时间，非负仍属本段：淡入收缩并变亮，停留不变，淡出按剩余比例变透明。到负数才切一段、丢掉多出的时间，进入停留时强制默认缩放和全亮并闪光；淡出结束移除，[终止](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#kill)只有自己仍为当前实例才清引用。[闪光](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#highlight)按帧号选局部点，未列出的编号如 19 保持初始零偏移；逐轴乘缩放，减原点乘缩放增量，加图片位置，给同父组的发现粒子指定同一相机。这里要求图片已挂组；[发现粒子](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Speck.java#L70-L77,L165-L170,L353-L356)用亮光帧、随机初始角和固定旋转速度，缩放先大后小。

## 网页版放在哪里、怎么拆

以下是移植方案，不是新增规则。

- `src/logic/` 的搜索、命中、物品和状态代码保留判定、先后顺序、返回值和耗时。由逻辑声明单向通知，界面启动时接入画面：搜索给格号；命中分 `hitCharacter(kind, actor, pos, angle)` 和 `hitCell(kind, pos, angle)`；法术给角色与帧类型；状态字给角色、文本和颜色；鉴定区分精灵上方和井格；警觉通知精灵，睡眠由画面读取公开状态。通知均返回 `void`，同步取当时位置、精灵可见性和父组，不让规则导入画面类或等消失回调；例如地图卷轴即使没绘成也必须走显示和耗时两个步骤。精灵没有绑定角色时仍可在画面内传坐标直接显示无键飘字。
- `src/content/` 存 `Effects`、`BannerSprites` 的只读矩形和类型、法术帧序、表情裁片、问号点阵、徽章闪光点；`src/render/effects/Effects.ts` 把裁片变成独立图片。`CheckedCell.ts` 单独管理后置蓝块；`HitMarks.ts` 合放 `Wound`、`Surprise`，共用落点计算但保留不同类型、轴向和按格重载的实际取图。`Identification.ts` 保留组及内部粒子，混合通过绘图接口切换，底层调用只放 `src/render/webgl2/`。
- 同一画面目录下 `EmoIcon.ts` 保留两种子类，`SpellSprite.ts` 用以角色对象为键的映射，`FloatingText.ts` 用整数到有序列表的映射；不要共用一种清理方式。场景提供分组、按类复用、镜头倍率和文字测量，角色精灵负责表情互斥与飘字入口。串行执行列表变更，不能在压入一半时异步等字体。静态引用与场景组分开记，切场景时按各自销毁路径处理，不把旧组成员迁入新组，也不擅自改变删映射时机。
- `src/ui/` 的 `BannerSprites.ts` 按切图数据生成标题、选人和界面横幅，界面接收游戏结束、首领、清层通知后定位和播放；`BadgeBanner.ts` 单独保留静图、替换、计时和闪光接口，不把它接到徽章登记。由界面向画面请求同一相机下的发现光效，画面不反向导入界面。声音由界面交 `src/platform/` 播放，存储仍由徽章等规则通过对外接口请求，动画不写存档。
- 平台提供帧时钟和随机源，恢复首帧传零；画面按原调用次序在表情新建、每个问号粒子创建和徽章高亮时取样，不因隐藏而跳过创建时的取样，也不在每帧重抽。原[随机函数](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#L13-L23)都调用同一 `Math.random`，不能在移植时擅自分流或合并抽样。

## 怎样验证容易写错的地方

1. 令层宽 7、格号 9，行号应为 1 而不是 `9/7`，用 `Math.trunc` 保留[整数除法](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Wound.java#reset)，图高的一半则仍可有小数。再分别按格和按角色要求惊叹号，应看到伤口与惊叹号；格号 0 也不能用真假判断成无目标。[两个入口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Surprise.java#L49-L68)
2. 同一角色先显示食物，隐身至精灵不可见时再请求地图，旧图应继续计时；若第一帧就超过淡入时间，旧进度为零，[停留段](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/SpellSprite.java#update)不会补满缩放。对照[徽章](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#update)的精确边界，剩余时间恰为零还不闪光，再走正时长才触发；对照 Java 单精度取值测试，不能用循环消耗长帧或放宽比较。
3. 主镜头倍率 1.5 时[飘字字号](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#reset)应为 9 而非 13 或 13.5；同格连续三条不同高度的字，核对逐条上推和中途贴边停止，再销毁中间一条检查[列表](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/FloatingText.java#push,kill,destroy)按对象移除，不误删最后一项。未决：浏览器字体和安卓[描边测量](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/RenderedText.java#L118-L134)能否逐像素相同，须用同字样和倍率对照宽高及实际堆叠。
4. 给[徽章闪光](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/BadgeBanner.java#highlight)传 19，原点两轴都是 8，缩放三倍，应在图片位置各减 16 而非图片中心；画完[鉴定问号](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/effects/Identification.java#draw)紧接着画半透明图，核对目标混合因子已恢复，避免下一张图被叠亮。
