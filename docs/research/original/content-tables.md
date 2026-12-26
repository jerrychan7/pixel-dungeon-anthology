# 资源文件名、挑战模式、结局文本、物品切图编号调研

本文覆盖根包的 `Assets`、`Challenges`、`ResultDescriptions` 和 `sprites` 包的 `ItemSpriteSheet`。四个类都只有公开的静态常量，没有方法，也没有被继承。

## Assets：资源文件名

- 每个常量是一个图片或声音的文件名，不带目录。[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#Assets) 按声明的先后分成几段：背景、徽章和界面的图，[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#L22-L37) 角色、特效、怪物、物品和植物的图，[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#L39-L92) 地形、水面、状态图标和字体的图，[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#L94-L114) 三首音乐，[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#L116-L118) 音效。[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#L120-L166)
- 常量名和文件名不总是对得上，例如女猎手、店主、铁匠、恶魔和字体的常量，移植时要照抄文件名，不能从常量名推。[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#HUNTRESS,KEEPER,TROLL,IMP,TUNE,HAPPY)
- 文件都直接放在原版的 [assets](/pd.ignore/original/pixel-dungeon/assets/) 目录下，没有子目录。表里的每个文件都存在，目录里的每个文件也都在表里，没有重复的文件名。每个常量在游戏代码里都有引用。
- 游戏和引擎的代码里，除这张表以外没有别处直接写图片或声音的文件名。

### 谁在用

- 图片名当作贴图缓存的键：缓存里没有时，按这个名字从资源目录打开文件解码。[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#get) [TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#getBitmap) 字体例外，用的是另一个图片缓存。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:106-131)
- 音效名当作音效表的键，要先加载再播放；没有加载过的名字，播放时什么也不发生，返回 -1。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#loadNext) [Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#play:122-126) 启动时一次加载全部音效。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#onCreate:142-189) 首领层和幽灵又各自加载一次，已经加载过的会跳过。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:140-142) [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost:67-71)
- 音乐名直接交给播放器；和正在播放的同名时不重新开始，这里按内容比较文件名。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#play)
- 没有代码拼接、截取文件名，也没有按文件名判断分支。规则代码只在两处把文件名当返回值：每种关卡返回地形和水面的图，[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#tilesTex,waterTex) 每个职业返回角色的图。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#spritesheet) 其余规则代码只用音效名来播放，只有幽灵的构造函数还会加载一次音效。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost:67-71)

## Challenges：挑战模式

- 每种挑战是一个整数，只有一个二进制位是 1，几种挑战用按位或合成一个整数。[Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java#Challenges,NO_FOOD,NO_ARMOR,NO_HEALING,NO_HERBALISM,SWARM_INTELLIGENCE,DARKNESS,NO_SCROLLS)
- `NAMES` 是显示的名字，`MASKS` 是掩码，两个数组靠下标对应。[Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java#NAMES,MASKS) 挑战窗口按 `NAMES` 的长度循环，用同一个下标取两边：打开时用按位与决定每一项是否勾选；参数 `editable` 为真时，关闭窗口会把勾选的项按位或起来写进设置。[WndChallenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChallenges.java#WndChallenges:57-72) [WndChallenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChallenges.java#onBackPressed)
- 只有从开始页打开的挑战窗口可以改。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onClick:508-520) 从游戏菜单和排行详情打开的只能看，关闭时不写设置。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#L66) [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#L180)

### 合成的整数怎么流转

- 设置里存着玩家选的值，没有时是 0。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#challenges:338-340) [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#challenges:342-344) 开始新游戏时复制到 `Dungeon.challenges`，[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:101-101) 之后随存档写入和读出。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:368-368) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:460-460) 死后从游戏菜单重新开始时，把这一局的值写回设置。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:73-85)
- 存档和设置里存的是这个整数本身，所以掩码的值不能改。
- 规则代码只通过 `isChallenged` 查询，它判断按位与是否不为 0。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#isChallenged) 每处都只传一种挑战。
- 另有几处只看有没有开任何挑战，不分是哪种。有的判断不等于 0：读档页的标记、[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:438-438) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#preview:576-576) 通关时的徽章。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#win:594-596) 有的判断大于 0：开始页的图标，[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#createChildren:494-494) 游戏菜单和排行详情里的按钮。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:61-69) [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#StatsTab:176-184) 值不会是负数，所以两种写法结果相同。

### 每种挑战改变什么

- 不许吃东西、不许穿护甲、不许治疗、不许用草药、不许用卷轴这五种，都在物品落到关卡里时起作用：对应的物品换成和它价格相等的金币。草药只换种子袋，卷轴还换卷轴筒，但升级卷轴不换。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:541-559)
- 不许穿护甲还让幽灵的奖励护甲固定为降过级的布甲。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#spawn:282-292) 不许用草药还让踩高草时不掉种子和露珠。[HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample:44-61)
- 群体智慧：一只睡着的怪物发现敌人醒来时，召唤本层其余怪物。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:440-446)
- 黑暗：关卡的视野距离变小。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#viewDistance) 这是字段的初始值，洞穴和恶魔大厅的关卡在自己的初始化块里又给它赋了值，黑暗在那里不起作用。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#L40) [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#L46) [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#L40) [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#L43)

## ResultDescriptions：结局文本

- 每个常量是一局结束时的一句话，死亡原因的都带占位符，通关的一句没有。[ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#ResultDescriptions) 分五组：怪物、[ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#MOB,BOSS) 自己的物品、[ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#WAND,GLYPH,BOMB) 陷阱、[ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#TRAP) 状态和环境、[ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#BURNING,HUNGER,POISON,GAS,BLEEDING,OOZE,FALL) 通关。[ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#WIN)
- 占位符只有 `%s` 和 `%d`，`%d` 总是层数。带 `%s` 的先填名字，再填层数。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:177-182)
- `MOB` 自己不带冠词，调用处用 `Utils.indefinite` 给名字加上；`BOSS` 的文本里已经有 `the`，调用处直接传名字。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:177-182) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#L341)
- `WAND` 传的是法杖的 `name` 字段，不是会带上未鉴定外观的 `name()` 方法。[WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap:69-69)
- `GLYPH` 只有粘滞刻印用，传的是写死的文本；普通攻击里按刻印名字填的那一处被注释掉了。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#act:129-129) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:170-175)
- `WIN` 不经过格式化，直接传给 `Dungeon.win`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#L741) [AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#L70) 其余的格式化后传给 `Dungeon.fail`。
- 两个方法把文本记进 `Dungeon.resultDescription`，[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail,win,resultDescription) 排行榜再抄进记录，[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:54-54) 随排行榜文件写入和读出，[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#restoreFromBundle:180-180) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#storeInBundle:193-193) 显示时原样输出。[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#L181) 存的是填好的英文句子，不是编号；没有代码按这段文本判断分支。

## ItemSpriteSheet：物品切图编号

- 每个常量是物品图里一个小图的编号。[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#ItemSpriteSheet) 按用途分段：占位图、钥匙和武器，[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#L23-L53) 护甲、法杖和戒指，[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#L56-L93) 药水、卷轴和种子，[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#L96-L132) 任务物品、地上的容器、食物和袋子，[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#L135-L163) 没有用到的，[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#L166-L167) 其余物品。[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#L170-L182)
- 图被切成边长相同的方格，先从左到右、再从上到下编号，从 0 开始。[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#ItemSprite:65-73) [TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#TextureFilm:51-71) 表里的编号从 0 起连续，没有空缺，正好用满整张图。
- 有两个编号各有两个名字。擦除卷轴和 `SPARK_UPGRADE` 同号，幻影鱼和 `SPARK_ENCHANT` 同号。[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#SCROLL_WIPE_OUT,SPARK_UPGRADE) [ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#PHANTOM,SPARK_ENCHANT) 两个 `SPARK_` 常量在注释里标着没有用到，也确实没有引用。
- `STYLUS` 也没有引用，但没有标出来；旧存档里的刻笔会读成附魔卷轴。[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#STYLUS) [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:106-108)

### 谁在用

- 物品类在初始化块里把编号赋给 `image` 字段，画图的地方通过 `image()` 读。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#image:420-422) 字段默认是 0，也就是骨头的编号。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#image:78-78) 袋子的基类直接写了数字 11，和 `CHEST` 相同，四种袋子都另外赋了自己的编号。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#L37)
- 地上的一堆物品按类型返回容器的编号，普通的一堆返回最上面物品的编号。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#image) 背包窗口用占位图表示空的装备栏。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#placeItems:164-167) 新建 `ItemSprite` 时不给编号，就用 `SMTH`。[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#ItemSprite:57-59)
- 药水、卷轴、法杖、戒指各有一个编号数组，开局时随机分给各个种类。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#images) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#images) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#images) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#images) 外观的名字和编号用同一个下标取，靠数组的排列对应，不靠编号的大小。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#ItemStatusHandler:47-58) 魔法飞弹法杖不参加分配，固定用 `WAND_MAGIC_MISSILE`。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#L54) 分配的结果写进存档，存的是编号本身，读回来直接用，所以编号不能改。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#save) [ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#restore:93-107)
- 编号参与运算的只有 `ItemSprite.pick`：用整除和取余换算成行和列，再取图上一个点的颜色，药水溅开的颜色由此而来。[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#pick) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#splash)
- 投掷物飞行时怎么转，由编号决定，条件里直接写着数字。飞镖、燃烧镖、毒镖和标枪不转，尖端朝着飞行方向；手里剑和回旋镖转得快；其余的转得慢，战斧也在其中。[MissileSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MissileSprite.java#reset:59-68) [ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#DART,INCENDIARY_DART,CURARE_DART,JAVELIN,SHURIKEN,BOOMERANG,TOMAHAWK)
- 图鉴里还没有鉴定的物品也直接写了数字 127，和 `SMTH` 相同。[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem:164-164)
- `Bag` 的 11、`MissileSprite` 的六个数字和 `WndCatalogus` 的 127 都没有写常量名，按常量名搜索找不到这几处。
- 除了投掷物这一处，没有代码按编号做判断；没有代码比较编号的大小，也没有按编号的范围判断物品属于哪一类。

植物也有叫 `image` 的字段，里面是植物图的编号，和这张表无关。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#image)

## 网页版放在哪里、怎么拆

- 四个类都归[内容数据](../../architecture/boundaries.md#内容数据)，放 `src/content/`，和 Java 文件一对一，不拆分。它们不 import 任何东西，也不需要外面提供什么。
- 写成只有静态只读属性的类，常量名和原版相同，调用处的写法不变。`NAMES` 和 `MASKS` 用只读数组类型；按下标读它们时，类型里带 `undefined`，调用处要处理。
- `Assets` 只记文件名，不记目录，和原版一样。从文件名得到网址是加载资源的代码的事。资源文件放 `src/content/assets/`，保持原文件名，不分子目录。
- `ItemSpriteSheet` 里三个没有引用的常量照样移植，这样能和原版逐项对照。

## 容易写错的地方

- 文件名不能从常量名推，写错一个字母也不会有类型错误。[Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java#Assets)
- `NAMES` 和 `MASKS` 的顺序必须一致，否则界面上勾的和实际生效的不是同一种挑战。[Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java#NAMES,MASKS)
- 掩码和切图编号会进存档，投掷物怎么转也由切图编号决定，所以不能重新编号，两个重复的编号也照搬。[Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java#MASKS) [ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#SCROLL_WIPE_OUT,PHANTOM)
- 移植 `MissileSprite`、`WndCatalogus` 和 `Bag` 时，把直接写的数字换成 `ItemSpriteSheet` 里对应的常量。[MissileSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MissileSprite.java#reset:59-68) [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem:164-164) [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#L37)
- 编号 117 和 118 各有两个名字，从这两个编号反查名字得不到唯一的结果。[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#SPARK_UPGRADE,SPARK_ENCHANT)
- 移植 `ItemSprite.pick` 时，行号的除法要截断。[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#pick:207-207)
- 移植 `ItemStatusHandler` 时，读存档是按值从剩余编号里删掉一个，不是按下标删。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#restore:101-103)
