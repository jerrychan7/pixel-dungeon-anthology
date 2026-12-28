# 简单发芽的环境特效、粒子与推移动画

**位置什么时候生效，要看是谁写的。** 冲击波先登记推移动画，立即改角色格子、压地板，再判断是否撞击；画面到达终点时才放行等待这个动画的调度器。水波、光晕和粒子则只由画面逐帧推进，不等它们消失才行动。[冲击波](G/items/wands/WandOfBlastWave.java#L91-L101) [推移](G/effects/Pushing.java#act,update) [场景更新](G/scenes/GameScene.java#L419-L441) [粒子更新](E/noosa/particles/Emitter.java#update)

## 推移为何要参加回合

- [Pushing](G/effects/Pushing.java#L11-L21) 是行动者，构造时从角色取出**当时的精灵**，记下起止格，不保存角色供以后重查。[构造](G/effects/Pushing.java#L23-L27) 调用方用 `addDelayed(..., -1)` 把它放到当前时间以前；不是让它等一秒。虽然初始化写入最小整数优先级，选取时实际比较时间，同刻优先英雄、再其他角色，普通行动者之间不读这个字段。[入队](G/actors/Actor.java#L246-L262) [选人](G/actors/Actor.java#L168-L180)
- 推已有角色时，反弹先检查通行或可避让且无人，改格后怪物用 `mobPress`，其余用 `press`；冲击波原地不推，压地后按当前格判断碰撞伤害和麻痹；念力对指定推箱羊进入两种羊陷阱跳过动画但仍赋新格。宝箱怪也先排动画再改被挤者位置。[反弹](G/items/armor/glyphs/Bounce.java#L33-L45) [冲击波](G/items/wands/WandOfBlastWave.java#L91-L101) [念力](G/items/wands/WandOfTelekinesis.java#L68-L75) [宝箱怪](G/actors/mobs/Mimic.java#L119-L127)
- 新生角色则可以已经在终点：分裂先按分裂延时添加克隆，蜂罐先放蜂、加到场景，再让蜂边推边从透明恢复，换层带宠物也先加宠物再从英雄格推过去并清除随行标志。两种添加怪物的入口都在注册后创建精灵，不能把推移动画当成创建或移动角色的命令。[分裂](G/actors/mobs/DemonGoo.java#L126-L131) [蜂罐](G/items/consumables/Honeypot.java#L97-L106) [随行](G/levels/Level.java#L654-L659) [添加怪物](G/scenes/GameScene.java#L609-L619)
- [行动](G/effects/Pushing.java#L29-L45)只在精灵非空且 `effect` 为空时 `new Effect()`，没有把新对象写回该字段。先移除自己，再遍历剩余行动者的集合副本；还有 `cooldown() == 0` 的推移就返回真，让调度循环继续挑选，不直接调用下一次推移。否则返回假。移除会清理集合、编号和执行移除钩子，**不清当前行动者**。[冷却时间](G/actors/Actor.java#cooldown) [移除与副本](G/actors/Actor.java#remove,all) [循环及英雄死亡截断](G/actors/Actor.java#L202-L238)
- [内部动画](G/effects/Pushing.java#L47-L53)用精灵宽高和当前层宽度把两格换成底部对齐的坐标。以两倍位移除以时长作初速，以负初速除以时长作加速度；自身的计时从零开始，有精灵父组才加入。[坐标](G/sprites/CharSprite.java#worldToCamera) [初始化](G/effects/Pushing.java#L55-L68) 每帧先按加速度改速度再改位置，累计未满 0.15 秒复制当前位置；达到或超过时直接把精灵放到终点，删除动画，再次移除外部行动者，调用后者的 `next()`。[运动](E/noosa/Visual.java#updateMotion) [结束](G/effects/Pushing.java#L70-L88)
- `next()` 只在身份等于 `current` 时清空它；因此同时推两人，不是首个动画结束就能继续，也没有计数等全体完成。场景先更新子对象，英雄活着且当前无人行动才启动或唤醒调度线程；线程也有中断清空路径。若最后一个推移捕获到空精灵，或动画没有父组可加入，正常路径没有完成通知，可能一直等待。不能以为 `remove` 或返回假自动恢复。[身份检查](G/actors/Actor.java#next,processing) [等待](G/actors/Actor.java#L216-L239) [唤醒](G/scenes/GameScene.java#L411-L441) [空值分支](G/effects/Pushing.java#act,L64-L68)

## 发射范围和发射时间是两件事

[CellEmitter](G/effects/CellEmitter.java#L9-L9) 先按当前层宽取余、整除，再乘格边长，取场景中复活的普通发射器，设位置并返回它，调用方才决定发什么。[坐标](G/DungeonTilemap.java#tileToWorld) [发射器入口](G/scenes/GameScene.java#emitter)

- [get](G/effects/CellEmitter.java#get) 取整格矩形，适于间隔降雪或踩草时一次放叶子。守望者改变叶子数量；可见性判断在发射之后，不统一剪掉视野外的调用。[冻结](G/actors/blobs/Freezing.java#L41-L41) [高草](G/levels/features/HighGrass.java#L68-L78)
- [center](G/effects/CellEmitter.java#center) 取格心一点，既可沿射线逐格随机决定数量，也可让警报陷阱分次尖叫；[bottom](G/effects/CellEmitter.java#bottom) 取下边整条水平线，高为零，例如大地灌注从敌人脚下发射。[解离](G/items/wands/WandOfDisintegration.java#L66-L69) [警报](G/levels/traps/AlarmTrap.java#L28-L28) [大地灌注](G/actors/buffs/EarthImbue.java#L15-L15)
- 定位到点或矩形会清掉跟随目标，普通发射每次仍分别抽取横、纵偏移，宽高为零也调用随机函数。角色的 `emitter()` 传的是精灵本身，每次用最新位置和宽高；`centerEmitter()`、`bottomEmitter()` 则固定调用时的点或线。场景为空时 `GameScene.emitter()` 返回空，格子入口和正数飞溅都会直接访问它，不是静默成功。[角色入口](G/sprites/CharSprite.java#L200-L217) [定位与采样](E/noosa/particles/Emitter.java#L37-L56,L100-L114) [随机乘法](E/utils/Random.java#L17-L19) [空场景](G/scenes/GameScene.java#L639-L647) [飞溅入口](G/effects/Splash.java#L17-L30)

[发射器](E/noosa/particles/Emitter.java#L58-L98)的 `burst` 把间隔设为零，`pour` 把总数设为零，均转到 `start`。后者保存工厂和混合模式，清计数，抽取小于正间隔的随机初始时间（实际为随机值乘间隔后转单精度），打开开关，**此时还没有生成粒子**。[随机实现](E/utils/Random.java#L13-L23) 更新时累加帧时长，只在严格大于间隔时循环扣间隔并按从零递增的序号发射；正数总量达到后关开关，否则持续。关闭后在后续更新中，允许自动回收且无存活子对象才 `kill`。发射循环之后才更新子对象，新粒子当帧就会运动；更新看存在和活动标志，绘制才看可见性。[更新与绘制](E/noosa/Group.java#L35-L53) [加色后恢复普通混合](E/noosa/particles/Emitter.java#draw)

### 气体不是在整个包围框里随机取一个点

场景创建时清空已有每团气体的发射器引用，再按需加入气体组；运行中添加则先登记行动者，有场景才尝试加画面，引用非空时不重复创建。[场景重建](G/scenes/GameScene.java#L194-L200) [动态添加](G/scenes/GameScene.java#L590-L595,addBlobSprite) [BlobEmitter](G/effects/BlobEmitter.java#L10-L12) 的[构造](G/effects/BlobEmitter.java#L14-L20)保存气体后反调 `use(this)`，基类记录引用，子类选择工厂和节奏。炼金用气泡、火用火焰，都传正间隔和零总量；毒雾和混乱气体用 `pour`，后者显式请求加色，蜘蛛网还可不用通用粒子。[基类](G/actors/blobs/Blob.java#use) [炼金](G/actors/blobs/Alchemy.java#use) [火](G/actors/blobs/Fire.java#use) [毒雾](G/actors/blobs/ToxicGas.java#use) [混乱](G/actors/blobs/ConfusionGas.java#use) [蛛网](G/actors/blobs/Web.java#use)

[每次 emit](G/effects/BlobEmitter.java#emit) 先看总量，非正就返回，外层计数已递增但发射器没被关掉。范围空才让气体扫描当前数组，把所有非零格并入范围；然后取当下的 `cur`，先列后行，右边和下边不含，按当前层宽算格号。只有浓度为正且可见的格子才各抽两个随机数，在格内生成一个粒子，同一轮所有格共用一个序号。气体行动会换掉 `cur` 和 `off`，所以不能在构造时缓存数组，也不能把补范围的写入放在一个永不回传的副本里。[气体演化及补范围](G/actors/blobs/Blob.java#act,setupArea) [外层计数](E/noosa/particles/Emitter.java#L83-L94)

## 飞溅为何可能串色

[Splash](G/effects/Splash.java#L11-L11) 的[格号重载](G/effects/Splash.java#L13-L15)先换成格心；[点重载](G/effects/Splash.java#L17-L30)默认向上、张角半圈，[方向重载](G/effects/Splash.java#L32-L46)接受弧度方向和整个张角。后两者数量非正直接返回，不取发射器。药水传格号，碎冰传精灵中心；流血先扣血，可见才按整数比例取至多十滴向上窄喷；攻击血花则按来向、伤害与生命上限之比的平方根取至多九滴。[格心](G/DungeonTilemap.java#tileCenterToWorld) [药水](G/items/potions/Potion.java#L282-L282) [碎冰](G/effects/IceBlock.java#melt) [流血](G/actors/buffs/Bleeding.java#L53-L58) [血花](G/sprites/CharSprite.java#L218-L230)

每次把点写进各自发射器，却把颜色、方向和张角写到同一个[静态工厂](G/effects/Splash.java#L48-L54)。发射器只保存工厂引用，所以下次更新前若先碎冰后溅血，前者的位置和数量不变，发射时却可能也读到血色和新方向。[工厂保存和读取](E/noosa/particles/Emitter.java#start,emit) [工厂回调](G/effects/Splash.java#L56-L65)复用逐渐缩小的像素粒子，依次随机寿命、方向（中心两侧各半张角）、速率，设向下加速度；更新先移动、扣时，到期杀死，尺寸按剩余寿命比例缩小。[像素粒子](E/noosa/particles/PixelParticle.java#L20-L46)

## 同一张小图怎样产生不同粒子

[Speck 的类型和状态](G/effects/Speck.java#L16-L57)把效果类型与图帧编号分开。每个实例使用同一资源，第一次才建按小方格切分的图集，原点为半格（含半像素）。[构造](G/effects/Speck.java#L59-L68) [单参数工厂](G/effects/Speck.java#L434-L436)默认不开加色；[双参数工厂](G/effects/Speck.java#L438-L460)的静态缓存只以类型为键，首次创建的匿名对象捕获类型和混合开关，以后同类型即使传了另一开关也返回原对象。它的 `lightMode()` 供启动时读取，`emit` 从所属发射器复用 `Speck` 再 `reset`。也可不经过工厂：徽章新建并指定图像相机，护符画面从自己的组复用，均直接传序号零和 `DISCOVER`。[徽章](G/effects/BadgeBanner.java#L241-L250) [护符](G/scenes/AmuletScene.java#L109-L114)

[重置](G/effects/Speck.java#L70-L109)先复活并记类型。发现用光，唤起、精通、工具包、锻造用星，骨响用骨；喷流、各种气体、尘土乃至有自己低编号的腐化都用蒸汽，其余按类型取图。位置减原点后恢复颜色、单位缩放、零速度、零加速度、零角度和角速度。各分支确定寿命后复制给剩余时间；[逐帧更新](G/effects/Speck.java#L313-L330)先走基类运动，再扣时，非正只杀死以便复用，否则以下用 `p` 表示已过比例、`q` 表示 `min(p, 1-p)`，`am` 为透明度乘数。[基类运动](E/noosa/Visual.java#updateMotion) [复用条件](E/noosa/Group.java#L178-L188)

- **星形。** `STAR` 随机全周飞出，`FORGE` 在上半圈、速度较小且寿命较短，两者受重力、随机自转，随时间缩小，透明度在前五分之一升至峰值再下降。`EVOKE` 上半圈定速、向下加速，更新却与竖直上升的 `HEALING` 相同，后半段才淡出。[初速](G/effects/Speck.java#L113-L140) [变化](G/effects/Speck.java#L332-L347)
- **按序号排布。** `KIT` 用发射序号算方向和初角，向初速反向加速并旋转；`MASTERY` 随机选左右和水平初速，旋向随左右而变，也反向加速。两者 `am = 1-p²`。工具包按间隔发，精通书一次发，不能用复用池下标代替序号。[初始化](G/effects/Speck.java#L142-L157) [透明度](G/effects/Speck.java#L338-L341) [工具包](G/items/consumables/ArmorKit.java#L72-L73) [精通书](G/items/consumables/TomeOfMastery.java#L121-L121)
- **提示。** `LIGHT` 和 `DISCOVER` 随机初角、匀速转，前者大小和透明度同升同降，后者寿命较短、初始透明，随后透明度为 `1-p`、缩放为 `2q`。`QUESTION` 原地、`UP` 上升，大小分别随三倍、两倍根号 `q` 变化；`SCREAM` 扩张至接近七倍，透明度取根号 `2q`。[初始差异](G/effects/Speck.java#L159-L183) [缩放](G/effects/Speck.java#L349-L369)
- **碎片。** `BONE` 全周弹射，`RATTLE` 上抛回落，都旋转且只在末十分之一淡出。`WOOL` 自转上升并缩小；`ROCK` 随机角度、转速和大小，下落、前段淡入。特别是岩石分支减去下落距离的是形参 `y`，成员 `this.y` 在前面已经写好，画面并没有因此上移。[位置写入](G/effects/Speck.java#L101-L102) [运动](G/effects/Speck.java#L185-L215) [变化](G/effects/Speck.java#L371-L386)
- **符号与气泡。** `NOTE` 用随机角速度决定偏离向上的方向，`HEART` 随机水平速度并上升，两者按 `1-p²` 淡出，心还缩小；`CHANGE` 以随机初角和速度漂移，透明度随根号 `2q`，纵向由半大变全大，横向再乘剩余时间的余弦函数，可翻面。`BUBBLE` 随机大小和寿命、上漂，前五分之一淡入后保持。[生成](G/effects/Speck.java#L217-L239) [音符](G/effects/Speck.java#L380-L382) [其余变化](G/effects/Speck.java#L388-L401)
- **蒸汽与烟雾。** `STEAM` 随机速度向上，悬浮用的 `JET` 初速向下、加速度向上，后者按 `2q` 变透明度、按 `1.5p` 放大。[喷流来源](G/sprites/CharSprite.java#L250-L253) [生成](G/effects/Speck.java#L241-L254) [变化](G/effects/Speck.java#L420-L423) `TOXIC`、`VENOM`、`CORRUPT` 正转，`PARALYSIS`、`STENCH` 反转，各自着色、随机初角和寿命；`CONFUSION` 还随机颜色并按位保留蓝色位、随机转速，`DUST` 染黄全周散开。[生成](G/effects/Speck.java#L256-L303) 蒸汽、尘土和这些气体都放大到 `1+p`，通常透明度取根号 `q/2`；但 `VENOM` 先从紫向绿插值，**继续执行** `STENCH` 分支，两者取根号 `q`。[不同透明度](G/effects/Speck.java#L403-L418)
- **金币。** 物品精灵在格心一次抛出多枚；随机向上斜抛，寿命由竖直初速与重力算往返时间，横向按剩余时间的余弦翻转，亮度随横向缩放绝对值变化，最后十分之一淡出。[调用](G/sprites/ItemSprite.java#L113-L113) [初值](G/effects/Speck.java#L305-L313) [变化](G/effects/Speck.java#L425-L429)

## 冰、火光和水波怎样跟随角色

冰冻状态增删和重新显示已有状态都可操作精灵；举火把给英雄加光照，英雄增删光照时通知精灵，重建角色画面时也会按已有光照补上。[角色](G/actors/Char.java#L431-L436,L457-L462,L487-L495) [火把](G/items/consumables/Torch.java#L47-L51) [英雄](G/actors/hero/Hero.java#L1625-L1639)

- **冰块。** [IceBlock](G/effects/IceBlock.java#L10-L14)不是覆盖图片，而是保存目标和从零开始的进度。[构造](G/effects/IceBlock.java#L16-L21) [freeze](G/effects/IceBlock.java#freeze) 有父组才加入，但总返回新对象；角色保存它并暂停动画，暂停期间若有监听者仍会通知动画完成。每帧冰块把两倍帧时长加到进度，用偏蓝色给目标着色，半秒后强度封顶，仍继续写色。[加状态和更新](G/sprites/CharSprite.java#L260-L266,L315-L338) [染色](G/effects/IceBlock.java#update)
- **融化。** 移除冰冻时有对象就调用 [melt](G/effects/IceBlock.java#melt)、清引用，再解除暂停，不另外检查是否麻痹。先重置目标颜色并杀死、从组中擦除冰块，之后检查的是冰块自己的 `visible`；它初始为真，由角色更新时同步，杀死不会清掉。为真才在目标中心溅出五点冰屑并播放破碎声，隐藏也要解除染色。[移除与同步](G/sprites/CharSprite.java#L291-L305,L333-L335) [对象标志](E/noosa/Gizmo.java#L15-L20,kill,killAndErase)
- **光晕。** [Halo](G/effects/Halo.java#L13-L20) 按类作纹理缓存键，未命中才在直径大小的位图上先画不透明小白圆，再叠半透明整圆；每个实例都绑定缓存。[默认构造](G/effects/Halo.java#L22-L38) [带参数构造](G/effects/Halo.java#L40-L47)再乘色、设亮度和半径。[半径](G/effects/Halo.java#radius)只改字段与缩放；[point](G/effects/Halo.java#point)按缩放后的宽高减去半幅，按默认缩放舍入对齐并返回自身。[宽高](E/noosa/Visual.java#L127-L133) [像素对齐](G/scenes/PixelScene.java#L249-L260) 监狱火炬把它固定在格心，父发射器仅在格子可见时更新；工匠和制杖师的护盾继承它，随角色可见性与中心，死亡时触发扩大、透明度乘加项一起衰减的加色护盾，不复用火把的阶段算法。[监狱](G/levels/PrisonLevel.java#L137-L159) [工匠](G/sprites/TinkererSprite.java#L40-L102) [制杖师](G/sprites/WandmakerSprite.java#L40-L102)
- **随身火光。** [TorchHalo](G/effects/TorchHalo.java#L11-L15) 以暖色、固定半径和亮度初始化，透明度乘数先清零，精灵把它加入场景特效组。[构造](G/effects/TorchHalo.java#L17-L21) [挂接](G/sprites/CharSprite.java#L264-L266) [特效组](G/scenes/GameScene.java#effect) [更新](G/effects/TorchHalo.java#update)按秒从零升至一，缩放和亮度同升，稳定后仍按目标原始宽高跟随中心，不像冰块那样同步可见标志。[移除状态](G/sprites/CharSprite.java#L301-L305)不清引用，而是调用 [putOut](G/effects/TorchHalo.java#putOut) 直接置阶段为负一。随后阶段向零走，半径系数为二加阶段，亮度系数为负阶段，到零擦除；即使尚在淡入也从这个固定值开始熄灭。[绘制](G/effects/TorchHalo.java#draw)用源透明度加色，之后恢复普通混合。
- **水波。** 走路在起点，跳跃完成在当前格且先于跳跃回调，均要求可见、水格、非飞行；念力经过水也能触发。[角色](G/sprites/CharSprite.java#L135-L139,L398-L406) [念力](G/items/wands/WandOfTelekinesis.java#L116-L119) [场景](G/scenes/GameScene.java#ripple)从专属组复用并返回 [Ripple](G/effects/Ripple.java#L9-L13)；下水道正是利用返回值，在下一行产生水波后立即把纵坐标上移半格。[下水道](G/levels/SewerLevel.java#L181-L186) [构造](G/effects/Ripple.java#L15-L17)取水波图，[重置](G/effects/Ripple.java#reset)复活、按当前层宽定位到格左上，原点在图心，缩放清零，计时恢复半秒，不显式重写透明度。[更新](G/effects/Ripple.java#update)扣时后用剩余比例作透明度、其补数作缩放，到期只 `kill`，保留在组中。

## 光芒和窗口阴影如何定位

[Flare](G/effects/Flare.java#L20-L32) 保存总时长、剩余时长、加色开关、渐变纹理、顶点与索引缓冲和光线数。[构造](G/effects/Flare.java#L34-L83)从不透明白到透明白取渐变，中心一个公共顶点，每条光线在圆周取相差半个角间距的两点，和中心组成三角形，另一半留空；中心和外缘分别取纹理横向四分之一和四分之三，初始角和角速度均非零。[color](G/effects/Flare.java#L85-L90) 设乘色和混合开关；[show](G/effects/Flare.java#L92-L99)只在调用时取一次中心，插入目标父组背后，写入两个时长，两者都返回自身。没有父组时此处没有退路。[绘制](G/effects/Flare.java#draw)默认临时加色并恢复，关闭则沿用当前混合；[drawRays](G/effects/Flare.java#drawRays)绑定纹理，传矩阵、乘加颜色和相机，按每条三个索引画出。

[更新](G/effects/Flare.java#update)总先旋转，仅正时长才扣时，前四分之一按进度乘四放大并变亮，之后按剩余比例乘 `1.333` 缩小变暗，到期擦除。解咒直接用默认值，恐惧用红色加色，国王召唤黑光明确关闭加色；英雄祝福十字架复活同时在格内发光粒子。[解咒](G/items/scrolls/ScrollOfRemoveCurse.java#L31-L31) [恐惧](G/items/scrolls/ScrollOfTerror.java#L27-L27) [召唤](G/actors/mobs/King.java#L200-L205) [复活](G/actors/hero/Hero.java#L1675-L1689) 关于和护符画面传零并直接改返回对象角速度，因此一直转；排行榜最新记录甚至不用 `show`，另设角速度，调继承的单参数 `color`（替换颜色而非乘色），自己加到底层，布局时移到盾牌中心。[关于](G/scenes/AboutScene.java#L63-L63,L105-L105) [护符](G/scenes/AmuletScene.java#L92-L92) [排行](G/scenes/RankingsScene.java#L159-L164,L248-L250) [颜色区别](E/noosa/Visual.java#L193-L213)

[ShadowBox](G/effects/ShadowBox.java#L8-L10) 是按一像素边切分的九宫格，构造时仅在纹理编号为负一时把两种过滤改为线性，整图按 `SIZE` 放大。[构造](G/effects/ShadowBox.java#L12-L19) [boxRect](G/effects/ShadowBox.java#boxRect)向左上各移一份边距、宽高各增两份，再由 [size](G/effects/ShadowBox.java#size) 除以同一比例交给父类，避免重复放大。[父类尺寸](E/noosa/NinePatch.java#L169-L176) 窗口将透明度乘数设为一半，按界面相机是否可见选择相机；初建、改尺寸、偏移、分页窗重排都把窗口相机位置除以缩放后配外框宽高重新算阴影，不按内容区裁剪。[窗口](G/ui/Window.java#L65-L86,L90-L110) [分页](G/windows/WndTabbed.java#L66-L73)

## 网页版放在哪里、怎么拆

以下是移植建议。遵循[架构边界](../../architecture/boundaries.md)和[逻辑约定](../../architecture/logic-core.md)，不让规则持有画面对象。界面启动时实现逻辑定义的通知接口，画面读取当前关卡与精灵，平台提供帧时长、随机源和声音。普通通知不返回结果给规则，只有推移需要携带完成回调。

- `src/logic/actors/Pushing.ts` 保留行动者身份、时间、起止格、移除和继续判断；从底层行动者代码引用具体类时用登记表，不反向导入子类。构造时通过界面为该次推移登记目标精灵快照，逻辑只持有不透明编号。行动时发 `push(id, from, to, done)`，由 `src/render/effects/PushingEffect.ts` 查已登记目标、用当下父组启动，`done` 捕获原行动者执行第二次移除及身份检查。不能在通知时同步完成，也不能从角色编号重新找已经替换的精灵。[依据](G/effects/Pushing.java#L23-L45,L55-L88)
- `src/render/effects/CellEmitter.ts` 提供三个返回发射器的入口；逻辑传格号、范围、效果、间隔、数量，界面转成工厂和启动方式。`BlobEmitter.ts` 单独保留扫描；逻辑的气体提供读取当前数组、总量和按需补范围的方法，场景按气体对象登记画面并在重建时清掉关联，具体 `use` 的发射配置移到画面，勿把发射器写回逻辑。[依据](G/effects/BlobEmitter.java#emit) [场景](G/scenes/GameScene.java#addBlobSprite)
- 同目录 `Speck.ts` 合并实例、图集切片和按类型的工厂缓存，接受 `reset(index,x,y,type)` 及两种工厂调用；`Splash.ts` 单独保存共享工厂，提供按格、按点、指定方向三种无返回值的调用。通用发射器和组负责时序及按具体类复用，不能给每个特效单独设定时器。随机源按原顺序在启动和实际发射时取样，不在发通知时一次预抽；规则里已抽好的数量直接传入。[依据](E/noosa/particles/Emitter.java#start,update,emit) [按类复用及构造异常](E/noosa/Group.java#recycle,L178-L188)
- `IceBlock.ts`、`Halo.ts`、`TorchHalo.ts` 分开，精灵负责保存实例、暂停和同步可见性；冰块负责染色与融化音效，光晕基类不导入火光或护盾子类。`Ripple.ts` 暴露可改坐标的实例给场景；若水源逻辑留在规则里，传格号和偏移而非返回图片给规则。[依据](G/sprites/CharSprite.java#L260-L266,L294-L305) [水源](G/levels/SewerLevel.java#L181-L186)
- `Flare.ts` 管几何、颜色、寿命及可修改的角速度，画面只调绘图接口，缓冲上传和混合切换放 `src/render/webgl2/`。非地牢页面由 `src/ui/` 管布局、时长与层次，复用光芒参数和计算，不从画面反向引用页面。`ShadowBox` 仅服务窗口，放 `src/ui/windows/ShadowBox.ts` 配样式，用九宫切片和外扩边距随窗口重排。贴图资源由 `src/content/` 提供，不把活动缓存放进内容数据。[依据](G/scenes/RankingsScene.java#L159-L164,L248-L250) [窗口](G/ui/Window.java#L65-L86)

## 怎样验证容易改变的行为

1. 同时排两次推移，让先启动的先结束；确认它的回调不能释放另一个 `current`。再让末次无父组，观察仍在等待而不是掩盖问题。若要补救，应另行决定，不在移植时自动跳过。[动画结束](G/effects/Pushing.java#L66-L87) [身份检查](G/actors/Actor.java#next)
2. 换成宽七的关卡，格八应落在第二行第二列；用浮点除法会让水波与格心下偏。气体范围内放两格可见正值、一格隐藏正值、一格负值，同轮只发两粒且序号相同；交换气体缓冲后再测，不能沿用旧数组。[格心](G/DungeonTilemap.java#tileCenterToWorld) [水波](G/effects/Ripple.java#reset) [气体](G/effects/BlobEmitter.java#emit)
3. 生命上限一百、流血一级时整数除法给零颗，不能把小数传给 `burst`；伤害为零时攻击血花也应提前返回。一般发射器没有这层保护，间隔零且数量非正时一旦时间为正循环不会退出。输血法杖传 `1 + level / 2`，要向零截断；负二会算到零，这是条件性风险，不假定正常游戏一定能走到该等级。验证用有步数上限的模拟，不在画面线程直接运行无限循环。[流血](G/actors/buffs/Bleeding.java#L53-L58) [血花](G/sprites/CharSprite.java#L224-L230) [法杖](G/items/wands/WandOfTransfusion.java#L59-L67) [飞溅保护](G/effects/Splash.java#L35-L38) [循环](E/noosa/particles/Emitter.java#update)
4. 同类型先请求普通再请求加色，验证两次工厂同一且仍为普通；先用毒雾再复用为岩石，检查清色、坐标未上移；毒液半程应同时变色和放大，避免在贯穿分支中误加退出。用同帧两种飞溅再核对工厂读值时刻。[缓存](G/effects/Speck.java#L441-L459) [岩石](G/effects/Speck.java#L208-L215) [毒液](G/effects/Speck.java#L413-L418) [飞溅](G/effects/Splash.java#L44-L65)
5. 冰块隐藏时融化，不应发声；刚点亮就熄灭，检查负阶段起点。光芒传零仍旋转，传正值跨过终点要擦除；同一窗口缩放、偏移后阴影四边仍各多一份边距。[融冰](G/effects/IceBlock.java#melt) [熄灭](G/effects/TorchHalo.java#putOut,update) [光芒](G/effects/Flare.java#update) [阴影](G/effects/ShadowBox.java#size,boxRect)
