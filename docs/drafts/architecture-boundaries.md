状态：草稿，暂缓。等文档规范和核对工具做完后再审。本文里的划分和接口都是提议，不是已定的事。

# 原版像素地牢分成哪几部分、哪部分可以调用哪部分

## 这份文档要定什么

这份文档提议把原版《像素地牢》的 Java 代码分成几个部分，并规定哪一部分可以调用哪一部分。「逻辑」「游戏画面」「界面」是项目主人点名的；「平台服务」「内容数据」是本文额外提议的，还没有得到同意。本文只谈原版代码怎么划分、新代码要有哪些接口让规则部分能跟画面和界面打交道，不谈新项目的目录结构。

怎么读本文：

- 凡是关于原版代码的陈述，后面都跟着一个引用，形如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 164–209 行，含 process()`。路径是两个仓库钉住的提交里的路径。游戏仓库的源码在 `src/com/watabou/pixeldungeon/` 下；引擎仓库（PD-classes）的源码直接在仓库根的 `com/watabou/` 下，没有 `src` 这一层。
- 同一个要点里，紧跟在一个完整引用后面的「第 N 行」，说的是同一个文件里的行；换了文件一定重新写完整的引用。
- 原版的几个词在本文里的意思：「精灵」指画布上代表一个角色或物品、会动的那个图；「场景」指引擎里一整屏的内容（标题页是一页，地牢也是一页）；「包」指 Java 源码的目录；「内部类」指写在一个类里面的另一个类；「镜头」指引擎里决定画布上哪一块被画出来、画多大的那个对象；「发射器」指引擎里不断往画面上撒小粒子的对象；「纹理」指已经处理好、可以直接画的图片。
- 没有读代码核实、只凭名字或惯例得出的说法，句尾标了「推测」。
- 文末的附录里逐个文件列出的行号，是脚本用正则找出来的，没有逐行读过，会标明是哪一种。

## 各部分的定义

下面每一部分写三样东西：管什么、不管什么、拿一句话判断一段代码属不属于它。前三部分是项目主人定的名字和范围，后两部分是提议。

### 逻辑

- 管：地图怎么生成；轮到谁行动、按什么顺序行动；移动、攻击、伤害怎么结算；物品和技能有什么效果；怪物怎么挑目标；增益和减益怎么加怎么减；视野怎么算；一局游戏里要记住哪些状态。
- 不管：怎么画；放什么特效；放什么声音；窗口怎么弹出来；文字显示在哪里；文件实际存在哪里。
- 判断标准：把画面、声音、窗口全部拿掉，这段代码仍然必须存在，而且算出来的结果一点不变，它就属于逻辑。
- 原版里的例子：行动顺序的循环 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 164–209 行，含 process()`；视野的计算 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 788–795 行，含 updateFieldOfView()`；攻击结算 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 132 行，含 attack()`。

### 游戏画面

「游戏画面」专指画布里的地牢。

- 管：地形、水面、雾怎么画；角色、物品、植物长什么样、怎么动；粒子特效；镜头怎么移动和缩放；把画布上的点击换算成地牢里的格子。
- 不管：规则怎么算；画布以外的按钮、窗口、文字；文件怎么存。
- 判断标准：把它拿掉，画布里的地牢就画不出来或者不会动，但游戏的结果一点不变，它就属于游戏画面。
- 原版里的例子：搭建地牢场景 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 118 行，含 create()`；角色精灵（画布上代表一个角色、会走会动的那个小人）`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/CharSprite.java 第 45 行`；在某个格子上放粒子 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/effects/CellEmitter.java 第 27–34 行，含 get()`；把点击换算成格子 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/CellSelector.java 第 42–54 行，含 onClick()`。

### 界面

「界面」专指画布之外的页面和交互。

- 管：标题页、选职业页、过场页；设置、背包、确认对话框这些窗口；工具栏、状态栏、文字日志的显示；页面之间怎么切换。
- 不管：画布里画什么；规则怎么算。
- 判断标准：它管的东西在画布外面，用 HTML 和 CSS 就能做出来，它就属于界面。
- 原版里的例子：工具栏 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/Toolbar.java 第 76 行`；确认对话框 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndOptions.java`；标题页 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/TitleScene.java`；显示文字日志的控件 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/GameLog.java 第 65–78 行`。

### 平台服务（提议）

「平台服务」指把游戏外面的能力包起来的代码：存档文件的读写、声音、时钟、随机数、输入事件、图片加载。这一部分是提议，项目主人还没有同意。

- 管：把文件写进存储、从存储读出来；播放和暂停声音；读当前时间；产生随机数；接收触摸和按键；把图片解码成可以画的纹理。
- 不管：游戏规则；任何显示出来的东西的样式和位置。
- 判断标准：换一个运行环境就得重写的代码，属于平台服务。原版跑在安卓上，换成浏览器要重写的，就是这一类。
- 原版里的例子：存档用的键值容器 `对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 37 行`；随机数 `对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Random.java 第 25–26 行，含 Float()`；声音 `对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/audio/Sample.java 第 113 行`；触摸事件 `对应 pd.ignore/original/PD-classes 的 com/watabou/input/Touchscreen.java 第 30 行`；设置项的读写 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Preferences.java 第 43–48 行，含 get()`。

### 内容数据（提议）

「内容数据」指可以写成表、不必写成代码的东西。这一部分也是提议。

- 管：图集的切图表（哪张小图在图集的哪个位置）；界面和道具的文本；每种深度出什么怪物的表；各类物品的生成概率表；物品和怪物的数值。
- 不管：任何计算和流程。
- 判断标准：只改它，改变的是「游戏里有什么」，不改变「游戏怎么算」，它就是内容数据。
- 原版里的例子：资源路径表 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Assets.java 第 20 行`；图集切图表 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java`；按深度出怪的表 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java 第 62 行，含 mobClass()`；各类物品的概率表 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Generator.java 第 79–177 行`；药水的名字和图标表 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 55–84 行`。

### 不算任何一部分的小工具

有些类既不是规则，也不画东西，也不碰设备：表示坐标的 `Point`、`PointF`、`Rect`，做数学运算的 `GameMath`、`ColorMath`，存数据的 `SparseArray`、`BArray`，格式化字符串的 `Utils`，回调接口 `Callback`，事件订阅 `Signal`。提议：它们不算一部分，谁都可以用。要不要给它们单独一个名字，列在「待项目主人拍板的问题」里。

## 哪部分可以调用哪部分

先说两个词。

- 「出口」：逻辑部分自己声明的一组接口。接口里只说「发生了什么」或者「要问玩家什么」，不说怎么画、怎么响、窗口长什么样。别的部分来实现这些接口。原版里规则代码是直接伸手去改精灵、放特效、弹窗口的；提议改成规则代码只调出口。
- 「把各部分连起来的代码」：页面启动时创建各个部分、把逻辑的出口接到画面和界面的实现上的那段代码。原版里最接近它的是应用入口 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 125–126 行，含 onCreate()`。

下表每一格都是提议。

| 调用方 ↓ 被调用方 → | 逻辑 | 游戏画面 | 界面 | 平台服务 | 内容数据 |
| --- | --- | --- | --- | --- | --- |
| 逻辑 | 可以 | 不可以，只能调自己声明的出口 | 不可以，只能调自己声明的出口 | 不直接调，走出口 | 可以读 |
| 游戏画面 | 可以，只调公开的查询和动作入口 | 可以 | 不可以 | 可以 | 可以读 |
| 界面 | 可以，只调公开的查询和动作入口 | 可以 | 可以 | 可以 | 可以读 |
| 平台服务 | 不可以 | 不可以 | 不可以 | 可以 | 不可以 |
| 内容数据 | 不可以 | 不可以 | 不可以 | 不可以 | 可以 |

每条规则的原因：

- 逻辑调逻辑：规则本来就是一个整体，怪物算伤害要查角色的属性，道具要用要查背包。
- 逻辑不可以直接调游戏画面：规则一伸手去改精灵，就要在没有画面的场合（比如自动跑一局做测试）想办法把它挡掉。原版里规则循环为了等精灵走完而停下来 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 192–197 行，含 process()`，就是规则被画面拖住的样子。
- 逻辑不可以直接调界面：弹哪个窗口、窗口长什么样，是页面的事；规则只需要知道「玩家选了哪一个」。
- 逻辑不直接调平台服务：存档、随机数、时钟的接口由逻辑声明，实现可以换成真的文件、内存里的假文件或者固定种子的随机数，这样规则可以脱离设备跑。这一条有两个备选做法，见「待项目主人拍板的问题」。下面划分表的「例外文件」一列没有按这一格找：原版的规则代码直接用随机数和存档容器的地方很多（例如生成护甲 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Generator.java 第 245–246 行，含 randomArmor()`、把统计数据写进存档 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 398 行`），按这一格找，这些文件全会被列出来，别的越界反而看不清。所以核对时这一格按「可以」算，规则代码直接用平台服务的地方改在「规则代码直接去调画面、声音、界面、存档的各种方式」和「平台服务和内容数据在原版里的位置」里写。
- 逻辑可以读内容数据：规则要查表（这个深度出什么怪、这个药水叫什么），但表里不该有代码。
- 游戏画面可以调逻辑：画地牢要读地图、角色的位置和血量；玩家点了画布，要把这一下变成一条给规则的命令。
- 游戏画面不可以调界面：工具栏、状态栏是页面上的 HTML，画布场景不该去创建它们。
- 游戏画面可以调平台服务：画图片、放音效、读缩放设置都要设备能力。
- 界面可以调所有部分：页面负责把画布摆上去、把窗口弹出来、把按钮点下去变成给规则的命令，也负责把各部分连起来。
- 平台服务不可以调别的部分：它只提供能力，不知道游戏是什么。原版引擎做到了一半：引擎代码里没有 import 游戏代码的类（脚本核对过引擎的每一个源文件）；但引擎里有按「类的名字」去找游戏类的地方，见下面「平台服务不该认识游戏」那一段。
- 内容数据不可以调任何部分：数据不执行。原版里的表是写成 Java 静态初始化的，所以看起来在「调用」类，见下面的例子。

### 被禁止的调用在原版里的样子，和改写以后的示意

下面每段的代码都是示意，用来说明方向，不是最终代码。

**逻辑直接改精灵。** 原版：攻击命中以后，规则代码直接让对方的精灵喷血、闪白。

`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 164–165 行，含 attack()`

```java
enemy.sprite.bloodBurstA( sprite.center(), effectiveDamage );
enemy.sprite.flash();
```

改写示意：

```text
// 逻辑里只说「打中了，打了多少」
出口.角色受击( 攻击者, 受击者, 伤害值 );
// 画面自己的代码听到这件事，再决定喷血、闪白
```

**规则代码直接弹窗口问玩家。** 原版：喝药水之前，药水的规则代码自己弹出一个确认窗口，并且把「玩家选了以后做什么」写在窗口的回调里。

`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 131–132 行，含 execute()`

```java
GameScene.show( new WndOptions( TXT_HARMFUL, TXT_R_U_SURE_DRINK, TXT_YES, TXT_NO ) {
    // 示意：原版在这个回调里接着写喝下去以后做什么
} );
```

改写示意：

```text
出口.让玩家选一个( "喝下去会有危险，要喝吗？", [ "是", "否" ], 答案 => {
    如果 ( 答案 == 0 ) { 喝下去( hero ); }
} );
```

规则在等答案的时候怎么停下来、答案回来以后怎么接着算，是接口要定的事，见「待项目主人拍板的问题」。

**规则代码直接换页。** 原版：玩家走下楼梯，英雄的规则代码直接设置过场页的模式并切换页面。

`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 716–717 行`（在 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 705 行，含 actDescend()` 里）

```java
InterlevelScene.mode = InterlevelScene.Mode.DESCEND;
Game.switchScene( InterlevelScene.class );
```

改写示意：

```text
出口.换层( 向下 );
// 页面决定要不要放过场动画，过完以后调用逻辑的「进入下一层」
```

**画布场景创建界面控件。** 原版：画地牢的场景在创建时顺手创建了状态栏、工具栏、攻击按钮、日志和忙碌提示，并且把它们挂在一个专门的界面镜头下。

`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 210–236 行，含 create()`

```java
StatusPane sb = new StatusPane();
toolbar = new Toolbar();
AttackIndicator attack = new AttackIndicator();
log = new GameLog();
busy = new BusyIndicator();
```

改写示意：

```text
// 页面（界面）创建画布和它周围的 HTML 控件
<canvas id="地牢"></canvas>
<工具栏></工具栏>
<状态栏></状态栏>
// 画布场景只管画布里面的东西
```

**规则代码直接伸进应用对象读写文件。** 原版：徽章的保存代码直接拿着安卓的应用对象打开文件。

`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 240–241 行，含 saveGlobal()`

```java
OutputStream output = Game.instance.openFileOutput( BADGES_FILE, Game.MODE_PRIVATE );
Bundle.write( bundle, output );
```

改写示意：

```text
// 逻辑只把自己的状态交给存档出口
出口.存档.写( "徽章", 徽章列表 );
// 平台服务决定写到哪里、用什么格式
```

**内容数据引用规则类。** 原版：按深度出怪的表里存的是怪物的类，取的时候用反射创建实例。

`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java 第 27–35 行，含 mob()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java 第 69–175 行，含 mobClass()`

```java
Class<? extends Mob> cl = (Class<? extends Mob>)mobClass( depth );
return cl.newInstance();
```

改写示意：

```text
// 内容数据里只写编号
出怪表[ 第5层 ] = [ { 编号: "老鼠", 权重: 5 }, { 编号: "盲鼠", 权重: 1 } ]
// 逻辑里有一张「编号 -> 怎么造出这个怪物」的表
```

同类的地方：物品的生成表 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Generator.java 第 245–246 行，含 randomArmor()`。

**平台服务不该认识游戏。** 原版引擎的源文件里没有 import 游戏代码的类，所以举不出「引擎直接写游戏类名」的例子。最接近的是按名字找游戏类的地方。

第一处：引擎的存档容器读到一段数据时，按数据里写的名字找到类，用反射造出实例，再让这个实例自己把数据读进去。名字是游戏的应用入口事先登记进容器的（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 41–120 行`，一串 `Bundle.addAlias(...)`；登记的入口在 `对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 344–346 行，含 addAlias()`）。

`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 97–110 行`（私有方法 `get()`）

```java
String clName = getString( CLASS_NAME );
if (aliases.containsKey( clName )) {
    clName = aliases.get( clName );
}

Class<?> cl = Class.forName( clName );
if (cl != null) {
    Bundlable object = (Bundlable)cl.newInstance();
    object.restoreFromBundle( this );
    return object;
```

改写示意：

```text
// 平台服务只把文件读成一张纯数据的表，不认识任何类
表 = 存档.读( 名字 )
// 逻辑自己按表里的编号找出造对象的办法
对象 = 编号表[ 表.种类 ].从数据还原( 表 )
```

第二处：引擎的应用类带着「换页」这个只有页面才需要的能力（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 247–250 行，含 switchScene()`），按游戏代码交来的页面类用反射创建页面（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 256–261 行，含 step()`）；它还被游戏代码当成全局对象到处取用（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 50 行`）。

改写示意：

```text
// 平台服务只留能力
文件.写( 名字, 内容 )
时钟.现在()
随机数.取整数( 上限 )
// 换页交给界面；需要的对象在创建时传进去，不放在全局变量里
```

## 原版代码的每个包归到哪部分

下面三张表覆盖游戏代码和引擎代码的全部文件。所有判断都是提议。

「例外文件」一列是脚本找出来的：把每个文件归到它所在包的部分，再看它 import 了哪些类、这些类归到哪一部分；只要 import 了按上面的规则不该用的部分，就列在这里。这些文件要么在右边写了它为什么仍然留在原来的部分，要么在下一节里写了怎么拆。没有列出的文件，要么只 import 了规则允许的部分，要么不 import 任何别的部分的类。

### 游戏代码根目录下的散文件

| 文件 | 归到哪部分 | 一句话依据 | 例外文件 |
| --- | --- | --- | --- |
| Assets.java | 内容数据（提议） | 整个文件是一张资源文件名的表，每个常量是一个图片或声音的文件名，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Assets.java 第 22–28 行`。 | 无 |
| Badges.java | 逻辑 | 判断一枚徽章有没有达成是规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 250 行，含 validateMonstersSlain()`。 | 这个文件自己：保存和显示徽章的代码不属于逻辑，见下一节 |
| Bones.java | 逻辑 | 上一个角色死后留下的物品由 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Bones.java 第 41 行，含 leave()` 和 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Bones.java 第 81 行，含 get()` 决定。 | 这个文件自己：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Bones.java 第 73–74 行` 和 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Bones.java 第 85–86 行` 直接读写文件，见下一节 |
| Challenges.java | 内容数据（提议） | 类的主体是挑战模式的编号常量，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Challenges.java 第 22–27 行`。 | 无 |
| Chrome.java | 界面 | 按窗口类型取窗口边框的图：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Chrome.java 第 36 行，含 get()`。 | 无 |
| Dungeon.java | 逻辑 | 它是一局游戏的总状态（第几层、当前地图、主角），例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 99 行，含 init()`。 | 这个文件自己：存档读写、读界面状态、换场景都在里面，见下一节 |
| DungeonTilemap.java | 游戏画面 | 把地形画成格子，并把屏幕上的点换算成格子：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/DungeonTilemap.java 第 43 行，含 screenToTile()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/DungeonTilemap.java 第 74 行，含 tileToWorld()`。 | 无 |
| FogOfWar.java | 游戏画面 | 按可见和已探索的格子画雾：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/FogOfWar.java 第 75 行，含 updateVisibility()`。 | 无 |
| GamesInProgress.java | 逻辑 | 记录每个职业进行到第几层：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/GamesInProgress.java 第 29 行，含 check()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/GamesInProgress.java 第 54 行，含 set()`。 | 无 |
| Journal.java | 逻辑 | 记录玩家探索到过的地形：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Journal.java 第 101 行，含 add()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Journal.java 第 113 行，含 remove()`。 | 无 |
| PixelDungeon.java | 平台服务（提议） | 它管设置项和声音的开关，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 293 行，含 music()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 302 行，含 soundFx()`。 | 这个文件自己：它同时是应用入口，负责换页和加载声音，见下一节 |
| Preferences.java | 平台服务（提议） | 设置项从安卓的设置存储里读：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Preferences.java 第 43–48 行，含 get()`。 | 无 |
| Rankings.java | 逻辑 | 分数和排名怎么算是规则：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 99 行，含 score()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 48 行，含 submit()`。 | 这个文件自己：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 116–117 行` 和 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 132–133 行` 直接读写文件，见下一节 |
| ResultDescriptions.java | 内容数据（提议） | 死亡原因的文本模板，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ResultDescriptions.java 第 23–28 行`。 | 无 |
| Statistics.java | 逻辑 | 一局游戏里的统计数字，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Statistics.java 第 24–33 行`，由 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Statistics.java 第 40 行，含 reset()` 清零。 | 无 |

### 游戏代码的各个包

| 包 | 归到哪部分 | 一句话依据 | 例外文件 |
| --- | --- | --- | --- |
| actors | 逻辑 | 行动顺序的循环 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 164–209 行，含 process()`。 | Char（用了游戏画面的类 Camera、CellEmitter、CharSprite、PoisonParticle） |
| actors.blobs | 逻辑 | 会随时间变化的一团东西（火、毒气）。每个子类带一个只管外观的发射器：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Blob.java 第 41 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Blob.java 第 132–133 行，含 use()`。 | 包里所有文件：Alchemy、Blob、ConfusionGas、Fire、Foliage、Freezing、ParalyticGas、Regrowth、SacrificialFire、ToxicGas、WaterOfAwareness、WaterOfHealth、WaterOfTransmutation、Web、WellWater（见下一节的附录） |
| actors.buffs | 逻辑 | 增减益挂在角色身上，由规则循环推进。`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/buffs/Buff.java 第 50–51 行，含 icon()` 返回的是状态栏上的图标编号。 | Amok、Barkskin、Bleeding、Blindness、Buff、Burning、Charm、Combo、Cripple、Frost、Fury、GasesImmunity、Hunger、Invisibility、Levitation、Light、MindVision、Ooze、Paralysis、Poison、Rage、Roots、Shadows、Slow、SnipersMark、Terror、Vertigo、Weakness（见下一节的附录） |
| actors.hero | 逻辑 | 主角的行动和休息：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 465–470 行，含 ready()`。 | 除 Belongings、HeroAction、HeroSubClass 以外的文件：Hero（用了游戏画面的类 Camera、CharSprite、CheckedCell、Flare、GameScene、HeroSprite、Speck、界面的类 AttackIndicator、BuffIndicator、InterlevelScene、SurfaceScene、WndMessage、WndResurrect、WndTradeItem）；HeroClass（用了界面的类 QuickSlot） |
| actors.mobs | 逻辑 | 怪物是角色的一种。每个怪物类用一个字段登记自己的精灵：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 62 行`。 | Bestiary.java 里的出怪表属于内容数据（提议），见下一节；除 Bestiary 以外的文件：Acidic、Albino、Bandit、Bat、Brute、Crab、CursePersonification、DM300、Elemental、Eye、FetidRat、Gnoll、Golem、Goo、King、Mimic、Mob、Monk、Piranha、Rat、Scorpio、Senior、Shaman、Shielded、Skeleton、Spinner、Statue、Succubus、Swarm、Tengu、Thief、Warlock、Wraith、Yog（见下一节的附录） |
| actors.mobs.npcs | 逻辑 | 不改地图的固定角色，例如商店老板卖出东西：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java 第 84 行，含 sell()`。 | 除 NPC 以外的文件：Bee、Blacksmith、Ghost、Imp、ImpShopkeeper、MirrorImage、RatKing、Shopkeeper、Wandmaker（见下一节的附录） |
| effects | 游戏画面 | 只在某个格子上放一段时间就消失的特效，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/effects/CellEmitter.java 第 27–34 行，含 get()`。 | EmoIcon（用了界面的类 Icons）；Fireball（用了界面的类 Component）；FloatingText（用了界面的类 PixelScene） |
| effects.particles | 游戏画面 | 各种粒子，都继承引擎的粒子类，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/effects/particles/FlameParticle.java 第 24 行`。 | 无 |
| items | 逻辑 | 道具的使用规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Item.java 第 300 行，含 use()`。 | Generator.java 里的表属于内容数据（提议）；ItemStatusHandler.java 是规则（线索不成立），见下一节；除 Ankh、Generator、ItemStatusHandler 以外的文件：Amulet、ArmorKit、Bomb、DewVial、Dewdrop、EquipableItem、Gold、Heap、Honeypot、Item、KindOfWeapon、LloydsBeacon、TomeOfMastery、Torch、Weightstone（见下一节的附录） |
| items.armor | 逻辑 | 护甲穿脱和升级的规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/armor/Armor.java 第 150 行，含 upgrade()`。 | Armor、HuntressArmor、MageArmor、RogueArmor、WarriorArmor（见下一节的附录） |
| items.armor.glyphs | 逻辑 | 护甲上的附魔在被打中时触发的效果：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java 第 43 行，含 proc()`。 | 包里所有文件：Affection、AntiEntropy、AutoRepair、Bounce、Displacement、Entanglement、Metabolism、Multiplicity、Potential、Stench、Viscosity（见下一节的附录） |
| items.bags | 逻辑 | 各种容器里能放什么；打开容器的动作在这里发起：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/bags/Bag.java 第 55 行，含 execute()`。 | Bag（用了游戏画面的类 GameScene、界面的类 WndBag） |
| items.food | 逻辑 | 吃下去以后怎么样：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/food/Food.java 第 58 行，含 execute()`。 | Food（用了游戏画面的类 Speck、SpellSprite）；FrozenCarpaccio（用了游戏画面的类 Speck） |
| items.keys | 逻辑 | 钥匙也是道具：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/keys/Key.java 第 34 行，含 Key()`。 | 无 |
| items.potions | 逻辑 | 喝药水和扔药水的规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 123 行，含 execute()`。 | Potion、PotionOfHealing、PotionOfInvisibility、PotionOfLiquidFlame、PotionOfMight、PotionOfParalyticGas、PotionOfPurity、PotionOfStrength、PotionOfToxicGas（见下一节的附录） |
| items.quest | 逻辑 | 任务道具的用法，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/quest/Pickaxe.java 第 83 行，含 execute()`。 | Pickaxe（用了游戏画面的类 CellEmitter、GameScene、ItemSprite、Speck、界面的类 BuffIndicator） |
| items.rings | 逻辑 | 戒指戴上以后的效果，从 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/rings/Ring.java 第 123 行，含 doEquip()` 开始。 | Ring（用了界面的类 WndOptions） |
| items.scrolls | 逻辑 | 读卷轴的规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java 第 47 行`（让玩家挑一件物品来用）。 | 除 ScrollOfTeleportation 以外的文件：InventoryScroll、Scroll、ScrollOfChallenge、ScrollOfEnchantment、ScrollOfIdentify、ScrollOfLullaby、ScrollOfMagicMapping、ScrollOfMirrorImage、ScrollOfPsionicBlast、ScrollOfRecharging、ScrollOfRemoveCurse、ScrollOfTerror、ScrollOfUpgrade、ScrollOfWipeOut（见下一节的附录） |
| items.wands | 逻辑 | 每根魔棒打中格子以后的效果由子类写：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/Wand.java 第 178 行，含 onZap()`。 | 包里所有文件：Wand、WandOfAmok、WandOfAvalanche、WandOfBlink、WandOfDisintegration、WandOfFirebolt、WandOfFlock、WandOfLightning、WandOfMagicMissile、WandOfPoison、WandOfReach、WandOfRegrowth、WandOfSlowness、WandOfTeleportation（见下一节的附录） |
| items.weapon | 逻辑 | 武器的公共规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/weapon/Weapon.java 第 221 行，含 glowing()`。 | 包里所有文件：Weapon（用了游戏画面的类 ItemSprite） |
| items.weapon.enchantments | 逻辑 | 武器附魔在打中敌人时触发的效果，例如死亡附魔有一定几率直接杀死对方并放出一圈黑影：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/weapon/enchantments/Death.java 第 42–45 行`。 | 除 Instability 以外的文件：Death、Fire、Horror、Leech、Luck、Paralysis、Poison、Shock、Slow、Tempering（见下一节的附录） |
| items.weapon.melee | 逻辑 | 近战武器各自的规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java 第 103–118 行`（在挑一件武器来重铸的窗口回调里放声音、改武器、记徽章）。 | ShortSword（用了游戏画面的类 GameScene、界面的类 WndBag） |
| items.weapon.missiles | 逻辑 | 投掷武器扔出去以后的规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java 第 102 行，含 cast()`。 | Boomerang（用了游戏画面的类 MissileSprite）；IncendiaryDart（用了游戏画面的类 GameScene）；MissileWeapon（用了游戏画面的类 GameScene、界面的类 WndOptions） |
| levels | 逻辑 | 地图的生成、地形和视野，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 788 行，含 updateFieldOfView()`。 | Room.java 没有被脚本标出，但它按类名调用画房间的代码，见下一节；CavesBossLevel、CavesLevel、CityBossLevel、CityLevel、HallsBossLevel、HallsLevel、LastLevel、LastShopLevel、Level、PrisonBossLevel、PrisonLevel、SewerBossLevel、SewerLevel（见下一节的附录） |
| levels.features | 逻辑 | 地图上会触发规则的地形，例如掉进裂缝 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/features/Chasm.java 第 65 行，含 heroFall()`。 | 包里所有文件：AlchemyPot、Chasm、Door、HighGrass、Sign（见下一节的附录） |
| levels.painters | 逻辑 | 往地图上铺格子的工具，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/painters/Painter.java 第 29 行，含 set()`。 | 无 |
| levels.traps | 逻辑 | 踩到陷阱时触发的规则，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/traps/FireTrap.java 第 33 行`（在原地种下一团火）。 | 包里所有文件：AlarmTrap、FireTrap、GrippingTrap、LightningTrap、ParalyticTrap、PoisonTrap、SummoningTrap、ToxicTrap（见下一节的附录） |
| mechanics | 逻辑 | 直线上能不能打中 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/mechanics/Ballistica.java 第 28 行，含 cast()`，以及视野怎么算 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java 第 50 行，含 castShadow()`。 | 无 |
| plants | 逻辑 | 踩到植物时触发的效果：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/plants/Plant.java 第 52 行，含 activate()`。 | 除 Icecap 以外的文件：Dreamweed、Earthroot、Fadeleaf、Firebloom、Plant、Rotberry、Sorrowmoss、Sungrass（见下一节的附录） |
| scenes | 界面 | 每个场景是一页，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/TitleScene.java 第 39 行`；页面的公共基类是 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/PixelScene.java 第 39 行`。 | GameScene.java 和 CellSelector.java 归游戏画面（见下一节）；InterlevelScene.java 里写着换层的规则，见下一节；GameScene（用了界面的类 AttackIndicator、Banner、BusyIndicator、GameLog、HealthIndicator、QuickSlot、StatusPane、Toast、Toolbar、Window、WndBag、WndGame、WndStory） |
| sprites | 游戏画面 | 角色和物品的外观，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/CharSprite.java 第 45 行`。 | ItemSpriteSheet.java 归内容数据（提议），见下一节；（脚本没有标出任何文件） |
| ui | 界面 | 画布旁边的控件，例如工具栏 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/Toolbar.java 第 76 行`。 | 脚本没有标出任何文件，因为界面按规则可以用所有部分；QuickSlot.java、AttackIndicator.java、GameLog.java 里混着规则、存档和设置，见下一节；（脚本没有标出任何文件） |
| utils | 见右边 | 这几个文件各归各的：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/GLog.java 第 24 行` 归平台服务（提议），`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/BArray.java 第 20 行` 和 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/Utils.java 第 22 行` 是通用的小工具。 | 脚本没有标出任何文件（GLog.java 只 import 了安卓的日志类）；GLog.java 里混着规则、平台和界面，见下一节 |
| windows | 界面 | 各种窗口，例如确认对话框 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndOptions.java 第 25 行`。 | 脚本没有标出任何文件，因为界面按规则可以用所有部分；WndGame.java、WndResurrect.java、WndBag.java 里混着规则，见下一节；（脚本没有标出任何文件） |

### 引擎的各个包

| 包 | 归到哪部分 | 一句话依据 | 例外文件 |
| --- | --- | --- | --- |
| com.watabou.glscripts | 游戏画面 | 着色器脚本的基类 `对应 pd.ignore/original/PD-classes 的 com/watabou/glscripts/Script.java 第 25 行`。 | 无 |
| com.watabou.gltextures | 游戏画面 | 纹理和图集，例如 `对应 pd.ignore/original/PD-classes 的 com/watabou/gltextures/TextureCache.java 第 92 行，含 get()`。 | 无 |
| com.watabou.glwrap | 游戏画面 | 直接包住 OpenGL 的类，例如 `对应 pd.ignore/original/PD-classes 的 com/watabou/glwrap/Program.java 第 22 行`。 | 无 |
| com.watabou.input | 平台服务（提议） | 触摸和按键事件：`对应 pd.ignore/original/PD-classes 的 com/watabou/input/Touchscreen.java 第 30 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/input/Keys.java 第 33 行`。 | 无 |
| com.watabou.noosa | 游戏画面 | 能画出来的东西和场景的基类，例如 `对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Visual.java 第 25 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Scene.java 第 23 行`。 | Game.java：归平台服务（提议），但它还 import 了着色器脚本和纹理缓存的类，见下一节 |
| com.watabou.noosa.audio | 平台服务（提议） | 音乐和音效：`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/audio/Music.java 第 39 行，含 play()`、`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/audio/Sample.java 第 113 行，含 play()`。 | 无 |
| com.watabou.noosa.particles | 游戏画面 | 粒子发射器 `对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/particles/Emitter.java 第 30 行`。 | 无 |
| com.watabou.noosa.tweeners | 游戏画面 | 让东西随时间移动、变色、缩放的补间动画 `对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/tweeners/Tweener.java 第 23 行`。 | 无 |
| com.watabou.noosa.ui | 界面 | 按钮等控件的基类 `对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/ui/Component.java 第 22 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/ui/Button.java 第 24 行`。 | 无 |
| com.watabou.utils | 见右边 | 这个包里的类各归各的。平台服务（提议）：`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 37 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundlable.java 第 20–24 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Random.java 第 25–26 行，含 Float()`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/SystemTime.java 第 24–25 行，含 tick()`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/BitmapCache.java 第 41 行，含 get()`（按资源名解码图片）；游戏画面：`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/BitmapFilm.java 第 25 行`；逻辑：`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/PathFinder.java 第 23 行`；界面：`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Highlighter.java 第 6 行`；通用的小工具：`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Point.java 第 20 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/PointF.java 第 24 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Rect.java 第 20 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/GameMath.java 第 22 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/ColorMath.java 第 20 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/SparseArray.java 第 23 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Graph.java 第 25 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Callback.java 第 20–22 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Signal.java 第 22 行`。 | 见左边 |

引擎代码里被脚本标出的只有 Game.java，原因写在表里。引擎代码里没有 import 游戏代码的类，这一点也是脚本核对出来的。

## 混在一起的文件怎么拆

这一节的文件来自两处：上一节「例外文件」一列里脚本标出的文件，以及读代码时发现的文件（它们 import 的类都合规，但里面有一段代码做的是别的部分的事）。线索里点名的文件都核实过了，其中一条线索不成立。所有拆法都是提议。

共同点：从附录的分类看，规则包里越界的行大都在做同一件事——规则算完以后顺手把结果演出来（动精灵、放特效、放声音、写字、弹窗、记徽章、存盘）。提议统一改成：规则只通过「出口」报告发生了什么，画面和界面各自去演。出口有哪几类，见下一节。下面写的是每个文件里哪几行属于哪部分。

### scenes/GameScene.java：画布场景里混着界面、规则和存档

线索属实：它既画地牢，又创建工具栏和状态栏，还替规则代码往关卡里加怪物和物品。按部分分开：

- 属于游戏画面：创建水面、地形、雾、主角精灵和各个图层（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 125–208 行，含 create()`，其中第 208 行创建点格子的监听器）；把物品、植物、怪物、雾团加进画面的那几个方法（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 388–412 行，含 addHeapSprite()、addMobSprite()`）；给规则用的画图入口（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 491–535 行，含 effect()、updateMap()`）；按视野更新雾和精灵可见性（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 546–554 行，含 afterObserve()`）。
- 属于界面：状态栏、工具栏、攻击按钮、文字日志、忙碌提示（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 210–236 行，含 create()`）；底部提示条（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 419 行，含 prompt()`）；弹窗口和挑物品（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 541–544 行，含 show()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 596–605 行，含 selectItem()`）。这些在新项目里是画布旁边的 HTML 元素，由页面创建，不再由画布场景创建。
- 属于规则，提议搬回逻辑：把怪物放进当前关卡并排进行动顺序（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 473–485 行，含 add()`，其中第 474–476 行、第 481–483 行是规则，第 477 行、第 484 行是画面）；把雾团排进行动顺序（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 454–459 行，含 add()`）；进关以后按「从哪里来」做的几件事：复活后出现在入口、传送回来、从裂缝摔下来落地、下到新的一层时讲章节故事并记徽章（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 238–272 行，含 create()`）；扔进裂缝的物品落到这一层（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 274–287 行，含 create()`，其中第 279–283 行调用的是规则方法，第 278 行、第 280 行按物品的类型分支）；进关时的几句提示（第 291–316 行）。搬走以后，画布场景只负责这些事发生以后把画面亮起来（第 318–320 行）。
- 属于存档和徽章：离开场景和暂停时保存（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 324–340 行，含 destroy()、pause()`，其中第 327 行、第 335–336 行是存盘）。
- 属于平台服务：进关时放背景音乐（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 119–120 行`）、下楼梯的音效（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 296 行`），以及读写设置——记下上次玩的职业、读出缩放（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 122 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 125 行`）。这几处都在 `create()` 里。

还有一个不是「混在一起」而是「谁推谁」的问题：规则循环是画布场景每一帧调一步的（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 343–359 行，含 update()`，第 352 行），场景还顺手按主角是否轮到行动来开关点格子的监听器（第 358 行）。提议：由「把各部分连起来的代码」来驱动规则，画布场景只读结果。这一条列在「待项目主人拍板的问题」里。

### scenes/CellSelector.java：点格子选目标，一半是画布，一半是页面

线索属实。它把屏幕上的点换算成格子，属于游戏画面；它又直接改镜头缩放并把缩放写进设置，并且它被规则代码当成「问玩家选哪个格子」的入口。

- 属于游戏画面：继承引擎的触摸区域并把屏幕坐标换算成格子（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/CellSelector.java 第 27–54 行，含 onClick()`）；双指缩放和拖动画面（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/CellSelector.java 第 74–143 行，含 onTouchDown()、onDrag()`）。
- 属于平台服务：把缩放写进设置（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/CellSelector.java 第 102–103 行，含 onTouchUp()`）。
- 属于「出口」：选中以后回调、取消以后回调（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/CellSelector.java 第 56–67 行，含 select()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/CellSelector.java 第 145–151 行，含 cancel()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/CellSelector.java 第 153–156 行` 里的接口 `Listener`）。这两个方法里都顺手去动场景（第 60 行、第 64 行、第 150 行调 `GameScene.ready()` 和 `GameScene.cancel()`）。

提议拆成三块：坐标换算和手势留在游戏画面；缩放的保存交给平台服务；「请玩家选一个格子」变成逻辑的一个出口，由页面在画布上显示提示文字（原版在 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 582–586 行，含 selectCell()` 里取提示文字），玩家点了以后把格子交给逻辑。

### items/ItemStatusHandler.java：线索不成立，它是规则

线索说它在 items 包里却管物品图标的动画。读了代码，不是这样：它管的是未鉴定物品的名字和图标怎么随机配对、哪些已经鉴定、以及这些怎么存盘。构造函数里用随机数把剩下的名字和图标两两配对（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/ItemStatusHandler.java 第 36–59 行`，第 51 行），后面是查某个物品的图标和名字、标记鉴定、存盘和读盘（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/ItemStatusHandler.java 第 76–83 行，含 save()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/ItemStatusHandler.java 第 85–121 行，含 restore()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/ItemStatusHandler.java 第 123–147 行，含 image()、label()、isKnown()、know()`）。

提议：整份归逻辑，不用拆；它存盘用的 `Bundle` 属于平台服务，和别的规则类一样走存档的出口。物品图标一闪一闪的光效不在这里，在 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/ItemSprite.java 第 212 行` 起的内部类 `Glowing` 里。它唯一和内容数据有关的地方是：构造函数收进来的「全部名字」和「全部图标编号」两张表是数据，原版写在各个道具类里，例如药水的 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 44–84 行`。

### utils/GLog.java：一行代码同时写系统日志和发消息

线索属实，但它的位置比想的更偏：它自己不显示任何东西，只是一个转发站。

- 属于平台服务：往安卓的系统日志里写一行（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/GLog.java 第 35–43 行，含 i()`，第 41 行）。
- 属于「出口」：把同一条文字发出去，谁订阅谁显示（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/GLog.java 第 42 行`，在 `i()` 里；订阅者是画布旁边的文字日志 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/GameLog.java 第 44 行`，它按前缀着色 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/GameLog.java 第 65–78 行`，离开时取消订阅 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/GameLog.java 第 141 行`）。
- 颜色常量是给显示用的（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/GLog.java 第 28–31 行`）。

提议：把「规则要告诉玩家一句话」定为逻辑的一个出口，文字的样式和颜色由界面决定；写系统日志那部分归平台服务的日志。要不要把它算成平台服务的一部分，列在「待项目主人拍板的问题」里。

### Badges.java：规则、存档、界面三样都有

线索属实。

- 属于逻辑：判断徽章有没有达成的方法和「有没有解锁」的查询（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 250 行，含 validateMonstersSlain()` 起，直到 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 851 行，含 validateChampion()`；`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 881–883 行，含 isUnlocked()`）；徽章的枚举本身（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 53 行`）提议算内容数据。
- 属于存档：和一局游戏一起存的那部分（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 183–211 行，含 restore()、store()、loadLocal()、saveLocal()`）；不跟局走的徽章存成一个单独的文件（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 215–241 行，含 loadGlobal()、saveGlobal()`，第 218–219 行读文件，第 240–241 行写文件）。
- 属于界面和出口：达成一枚徽章以后，先写字，再让徽章的图弹出来（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 855–879 行，含 displayBadge()`，第 864 行、第 873–877 行）。
- 另有规则内部的互相依赖，不涉及别的部分：徽章去读排行榜的总数（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 829–840 行，含 validateGamesPlayed()`），排行榜提交时又来回调徽章（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 94 行`，在 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 48 行，含 submit()` 里）。

提议拆成三块：「什么情况算达成」留在逻辑，只改一个状态；存盘走存档的出口；「弹出徽章」是一个出口，由界面去显示。每枚徽章的说明文字和它在图集里的编号，现在写在枚举的构造参数里（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 54–66 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 151–159 行`），显示时由界面拿编号去取图（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 877 行`）。提议：这两样是数据，归内容数据；「哪些徽章达成了」是规则状态，留在逻辑。

### actors/Char.java 和 actors/mobs/Mob.java：规则类身上挂着精灵

规则类里直接有一个精灵字段，这是规则代码能直接改画面的根源。

- `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 76 行` 声明了公开的精灵字段；怪物类另外用一个字段登记精灵的类，创建怪物时用反射造一个精灵（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 62 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 122–128 行，含 sprite()`）。
- 攻击结算里夹着表现：命中写字，出声，震镜头，让对方喷血、闪白（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 132 行，含 attack()` 里的第 139 行、第 154 行、第 160 行、第 164–165 行）；死亡时让精灵倒下（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 293–295 行，含 die()`）。
- 增减益的加减直接给精灵加状态标记和状态文字（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 351 行，含 add()` 里的第 359–414 行；`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 419 行，含 remove()` 里的第 425–433 行）。
- 怪物走路时先看精灵在不在画面上，再让精灵走过去（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 187–191 行`）。

提议：规则类里不留精灵字段。「哪种角色配哪种外观」写成一张表归游戏画面（或内容数据，见待拍板的问题）；规则通过出口报告「甲打了乙」「乙获得了灼烧」「乙死了」；画面按出口的消息去找对应的精灵来演。原版的精灵类是按角色类一对一写的（例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/CharSprite.java 第 95 行，含 link()`），提议保留这种一对一，只是把「谁找谁」的方向反过来。

反方向也要注意：精灵会回头调规则。走完一步、打完一下、做完一个动作时，精灵通知角色（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/CharSprite.java 第 136–152 行，含 move()` 的第 151 行；`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/CharSprite.java 第 415 行，含 onComplete()` 的第 425 行、第 430 行），规则循环因此要停下来等精灵走完（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 192–197 行，含 process()`）。提议：规则的每一步是一个立即完成的命令，画面自己安排动画的先后，不反过来卡住规则。

### actors/blobs/Blob.java 和 actors/buffs/Buff.java：规则类带着外观的钩子

- 一团火、一团毒气的规则类里有一个公开的发射器字段，子类创建时给自己挑粒子（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Blob.java 第 41 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Blob.java 第 132–133 行，含 use()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Fire.java 第 104–106 行`）。火蔓延的时候还直接让画面刷新格子（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Fire.java 第 58–60 行`）。
- 增减益的基类要回答「我在状态栏上显示哪个图标」，每个子类各答一次（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/buffs/Buff.java 第 50–51 行，含 icon()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/buffs/Burning.java 第 132–133 行`）；灼烧把自己点着的那团火加进场景（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/buffs/Burning.java 第 111 行`）。

提议：粒子、图标编号从规则类里拿出来，放到一张「哪种雾团配哪种粒子」「哪种增减益配哪个图标」的表里；火蔓延只改地形数据，画面看到地形变了再刷新。

### items/Heap.java 和 plants/Plant.java：地上的东西带着图标

- 地上的一堆物品的规则类里有一个物品图标的字段（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Heap.java 第 76 行`），并按堆的类型决定用哪张图（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Heap.java 第 80–98 行，含 image()`）；打开、捡起、烧掉、蒸发、转化时都直接动图标和粒子（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Heap.java 第 107 行，含 open()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Heap.java 第 151 行，含 pickUp()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Heap.java 第 342–348 行，含 burnFX()、evaporateFX()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Heap.java 第 355 行，含 destroy()`）。
- 植物的规则类里有图标编号和植物精灵两个字段（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/plants/Plant.java 第 47 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/plants/Plant.java 第 50 行`）；枯萎时先把植物从地图上拔掉，再让精灵消失、落几片叶子、把种子掉在地上（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/plants/Plant.java 第 61–77 行，含 wither()`）。

提议：规则类只留「这一格有什么」，图标编号归内容数据的一张表，精灵归游戏画面；「枯萎了」是一个出口。

### levels/Level.java 和各个关卡类：规则里夹着画面，关卡还自己带装饰物

- 关卡的基类让子类报出地形贴图和水面贴图的文件名（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 333 行，含 tilesTex()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 337 行，含 waterTex()`），并提供一个往场景里加东西的方法，基类自己在里面加了风吹的粒子和水流的粒子（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 349–357 行，含 addVisuals()`）。
- 刷新怪物的规则里直接把怪物加进场景（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 364–383 行，含 respawner()`，第 374 行）；掉落、种下植物、踩到格子时都直接动画面、放声音、写字（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 539 行，含 drop()` 里的第 576–579 行；`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 600 行，含 plant()` 里的第 609 行；`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 622 行，含 press()` 里的第 634 行、第 709 行、第 714 行）。
- 地形名字和说明的查找表也是这个类的方法（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 887 行，含 tileName()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 976 行，含 tileDesc()`）。
- 每种关卡类里还有内部类做的装饰物。洞穴关卡的矿脉是一个画面组（引擎的 `对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Group.java 第 22 行`，把几样能画的东西放在一起当成一样东西），它用地形图的坐标换算来摆位置，并用随机数撒亮点（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/CavesLevel.java 第 231–263 行`，第 256–259 行）；最后几层的河流是一个画面组，画的时候直接调 OpenGL 改混合方式（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/HallsLevel.java 第 152–191 行`，第 186–189 行）。各关卡类的 `addVisuals` 把它们挂到场景上（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/PrisonLevel.java 第 152–164 行`）。

提议：贴图文件名和地形名字、说明归内容数据；`addVisuals` 和各关卡类里的装饰物内部类搬到游戏画面，由画面按「这是第几种关卡」去挑；`drop`、`plant`、`press`、`respawner` 里加场景的几行改成规则改数据、出口发消息。

`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Room.java` 脚本没有标出，但它把「哪种房间配哪个画房间的类」写成枚举，并用反射按方法名去调（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Room.java 第 52–69 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Room.java 第 71–87 行，含 paint()`，出错时直接找应用入口报告，第 85 行）。提议：这张对应表是内容数据，但画房间的代码是规则；「按名字找代码」在 TypeScript 里换成普通的查表，报告错误走出口。

### actors/Actor.java：规则循环里看精灵，计时里写统计

- 行动顺序的循环在轮到某个角色时，先看它的精灵是不是还在走，没走完就停下这一轮（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 164–209 行，含 process()`，第 192–197 行）。
- 每走一步把流逝的时间加进统计数字（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 117–133 行，含 fixTime()`，第 120 行）。

提议：去掉等精灵的那段（见 Char 一节的说明）；统计计时是规则，可以留。

### 道具类里问玩家的那几处

道具是「问玩家要东西」最集中的地方，原版的做法是规则代码自己弹窗、自己在窗口的回调里接着写规则。

- 喝药水前弹确认框（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 131–132 行，含 execute()`）；扔药水前也弹（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 154 行，含 doThrow()`，第 165–166 行）。
- 用魔棒时让玩家在画布上点一个格子（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/Wand.java 第 164 行，含 execute()`，第 169 行）；魔棒的飞行光效由规则类直接往精灵的父节点里加（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/Wand.java 第 344–345 行，含 fx()`）；选目标的监听器写在魔棒类里（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/Wand.java 第 410 行` 起）。
- 卷轴让玩家挑一件物品（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java 第 47 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java 第 71 行` 起的监听器）；打开背包（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/bags/Bag.java 第 55 行，含 execute()`，第 58 行）；商店老板卖东西（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java 第 84–93 行，含 sell()`）。
- 道具的基类自己也有：升级或刻印的特效直接加到主角精灵所在的位置（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Item.java 第 300–327 行，含 use()`，第 312–323 行）；道具变化以后去刷新工具栏，并且直接读工具栏里存的是什么（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Item.java 第 489–499 行，含 updateQuickslot()`）。

提议：「请玩家选一个格子」「请玩家选一件物品」「请玩家选是或否」是逻辑的三个出口；原版回调里的规则（例如真的喝下去）留在逻辑里等答案。工具栏里存了什么，是界面自己记的状态，逻辑不该去读；如果规则确实要知道「快捷栏里有没有这件东西」，由界面通过出口告诉逻辑。

### Dungeon.java：一局游戏的总状态，自己读写文件、读界面、看时钟

- 存盘时自己打开文件，并把版本号、统计、日志、快捷栏、各种道具的鉴定表、徽章一起写进去（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 363–420 行，含 saveGame()`，第 367 行、第 398–409 行、第 412–413 行）；存当前这一层、读这一层、读整局、删档也一样自己开文件（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 422–429 行，含 saveLevel()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 544 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 551–562 行，含 deleteGame()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 565–572 行，含 gameBundle()`）。
- 开新局时读设置里的挑战模式（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 99–101 行，含 init()`）、清空快捷栏（第 134–135 行）、清徽章（第 140 行）、按选职业页上记的职业来初始化主角（第 142 行）。
- 换层时直接读系统时间决定是不是夜晚（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 254–256 行，含 switchLevel()`）。
- 读档时顺带恢复快捷栏和徽章（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 506–519 行`，在 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 456 行，含 loadGame()` 里）；`saveAll()` 自己去看复活窗口还开不开，开着就关掉并让主角真的死掉（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 431–446 行，含 saveAll()`，第 440–443 行）。
- 更新视野时直接让场景刷新（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 602–614 行，含 observe()`，第 613 行）；输赢时记徽章、交排行榜（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 583–600 行，含 fail()、win()`）。

提议：`Dungeon` 里「一局游戏的状态」是逻辑；文件读写全部搬到平台服务，逻辑只把要存的东西交给存档的出口（原版的存盘单位 `Bundlable` 已经把「存什么」和「写到哪」分开了，见后面的章节）；「是不是夜晚」由逻辑向时钟出口要当前时间；快捷栏、复活窗口的状态不归它管。

### actors/hero/Hero.java 和 HeroClass.java

- 主角轮到行动时让精灵站好并通知场景（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 465–470 行，含 ready()`）；攻击前刷新攻击按钮的状态（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 384 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 1251 行`）；增减益变化时刷新状态栏（第 1117 行、第 1128 行）。
- 上下楼梯直接换页（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 705 行，含 actDescend()`，第 716–717 行；`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 731–760 行，含 actAscend()`，第 738–743 行、第 755–756 行，其中第 738 行弹窗口、第 741 行判胜、第 742 行删档）；死亡时删档并弹复活窗口（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 1152–1165 行`，第 1161–1162 行）。
- 职业类初始化主角时看徽章有没有解锁、并直接给快捷栏赋值（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/HeroClass.java 第 82 行，含 initHero()`，第 106 行、第 139 行、第 150 行、第 162 行、第 175 行）。

提议：「该主角行动了」「要下楼梯了」「主角死了」是出口；弹复活窗口和删档由页面和存档去做；快捷栏的初始值由界面在开局时自己设。

### ui/QuickSlot.java：界面控件里存着存档数据和瞄准规则

- 它是按钮，但带着全局变量记「快捷栏里放的是什么」，存盘读盘也归它（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 35 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 51–52 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 258 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 283 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 313 行，含 compress()`）。
- 点格子时它会用直线弹道算能不能打到，并且记着上一次的目标（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 189–205 行，含 useTargeting()`，第 191 行、第 194 行、第 205 行）；点中以后直接替主角使用道具（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 83–88 行`，第 85 行、第 88 行）。

提议：快捷栏的内容是界面状态，存盘时由界面交给存档出口；「能不能打到」是规则，留在逻辑里，界面只调它。这个文件是「界面可以调任何部分」这条规则最容易被滥用的地方：能调，不代表规则该写在这里。

### scenes/InterlevelScene.java：换层的规则写在过场页里

- 下到下一层的完整步骤——初始化、记章节、存当前层、生成新的一层、深度加一、读进来、切换——写在过场页的线程里（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/InterlevelScene.java 第 207–229 行，含 descend()`）；复活、回到原来的位置也是（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/InterlevelScene.java 第 255–292 行，含 returnTo()、restore()、resurrect()`）。
- 过场页还决定过完以后进哪一页（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/InterlevelScene.java 第 164 行，含 update()`，第 189 行、第 198 行）。

提议：把「下到下一层」「回到入口」「复活」搬回逻辑，做成不依赖画面的命令；过场页只负责动画，动画放到一半时调用逻辑的命令，然后换页。

### windows/WndGame.java、windows/WndResurrect.java、windows/WndBag.java：窗口里写着流程和共享状态

- 游戏菜单里直接清空主角、写设置、切场景、存盘（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndGame.java 第 77–104 行`，第 77 行、第 78 行、第 79–81 行、第 89–90 行、第 100 行、第 104 行）。
- 复活窗口把「自己开着」和「死因」放在静态字段上，让规则代码来看（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndResurrect.java 第 42–43 行`；读它的是 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 440–443 行，含 saveAll()`）；选了放弃就交排行榜并让主角真的死（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndResurrect.java 第 83–84 行`）。
- 背包窗口里把选中的物品塞进快捷栏（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndBag.java 第 430–431 行`）。

提议：窗口只收集玩家的选择，流程交给逻辑和页面；「正在等玩家决定复不复活」是逻辑的状态，由逻辑通过出口告诉页面去弹窗。

### PixelDungeon.java 和 Preferences.java：应用入口兼设置

`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 36 行` 继承引擎的应用类。它做的事按部分分：

- 属于平台服务：按设置开关音乐和音效并加载音效文件（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 139–189 行`）；读写各项设置（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 276–351 行`，含 `music()`、`soundFx()`、`zoom()` 等）；设置横竖屏（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 211–215 行，含 landscape()`）。设置真正的存取在 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Preferences.java 第 43–48 行，含 get()`，底下是安卓的设置存储。
- 属于界面和「把各部分连起来的代码」：创建时的初始化和第一次换页（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 125–126 行，含 onCreate()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 276–278 行，含 scaleUp()`）、不淡出的换页（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 202–204 行，含 switchNoFade()`）。
- 属于出口：报告异常（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 358–360 行，含 reportException()`），调用它的是规则代码，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Blob.java 第 208 行`。

提议：新项目里设置归平台服务，启动和换页归界面，「报告错误」归出口。`Preferences.java` 整份归平台服务。

### 引擎的 Game.java

它是安卓的应用类，同时管几样互不相干的事：接收触摸和按键（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 155–178 行`，含 `onTouch()`、`onKeyDown()`、`onKeyUp()`）；每一帧更新时钟（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 193 行，含 onDrawFrame()`，第 199–202 行）；换页（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 247–250 行，含 switchScene()`）；把自己交给纹理缓存当上下文（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 93 行，含 onCreate()`，第 96 行，这也是脚本把它标出来的原因）。它还被游戏代码当成全局对象拿去开文件，见后面的章节。

提议：新项目不需要一个这样的总类。时钟、文件、振动各是一个平台服务；换页归界面；图片解码归平台服务，能画的纹理归游戏画面。

### 其余文件

规则包里其余被标出的文件，从附录的分类看，越界的行大都是上面这些模式的重复：怪物、陷阱、植物、道具各自在效果发生时动精灵、放粒子、放声音、写字、记徽章（这个判断来自正则分类，没有逐个文件读）。逐个文件的行号见下面的附录。拆法提议和上面相同，不逐个展开。

### 附录：脚本找出的每个文件里像是属于别的部分的行

这张表由脚本生成，对应划分表里「例外文件」一列：被脚本标出的每个文件都在这里占一行。第三列写它 import 了哪些类落在规则不允许的部分里（只列两个仓库自己的类，安卓和 Java 自带的不列）。第四列是用正则按类别找出的行号，合并成了行段。这些行号没有逐行核对，可能误标，也可能漏标；类别名只是帮助阅读。读过源码、确认过的行号写在正文里。

| 文件（相对 src/com/watabou/pixeldungeon/） | 脚本归到 | import 了别的部分的哪些类 | 属于别的部分的行（按类别） |
| --- | --- | --- | --- |
| `Badges` | 逻辑 | 界面：PixelScene | 存档文件的读写 218–219、240–241；文字日志 864、873–875；徽章 169、893；场景类和换页 826、877 |
| `Dungeon` | 逻辑 | 游戏画面：GameScene；界面：QuickSlot、StartScene、WndResurrect | 存档文件的读写 409–413、426–427、506、544–545、553、557、567–568、586、599；状态栏和工具栏 134–135、401、511、519；徽章 140、409、506–508、595；请玩家选物品或选项 440–443；设置读写 101；场景类和换页 142；时钟 256；加进场景或刷新画面 613 |
| `PixelDungeon` | 平台服务 | 游戏画面：GameScene；界面：PixelScene、TitleScene | 设置读写 135、215、228、271、277、282、286、290、295、299、304、308、312、319、323、327、331、335、339、343、347、351；场景类和换页 39、202–203、278；声音 140–142、303；音乐 139、294；报告错误 265、358；应用对象的其他用法 212 |
| `actors/Char` | 逻辑 | 游戏画面：CellEmitter、CharSprite、PoisonParticle、com.watabou.noosa.Camera | 精灵和状态文字 76、164–165、198、277–279、295、360、364、368、372–373、377–378、382、386、390、394、398–401、405–414、425–433、455–465、494；文字日志 139、184、188、200–202、270；声音 154、205；特效 160、359 |
| `actors/blobs/Alchemy` | 逻辑 | 游戏画面：BlobEmitter、Speck | 特效 72–74；精灵和状态文字 66 |
| `actors/blobs/Blob` | 逻辑 | 游戏画面：BlobEmitter | 特效 41、132；报告错误 208 |
| `actors/blobs/ConfusionGas` | 逻辑 | 游戏画面：BlobEmitter、Speck | 特效 42–45 |
| `actors/blobs/Fire` | 逻辑 | 游戏画面：BlobEmitter、FlameParticle、GameScene | 加进场景或刷新画面 58–60；特效 104–106 |
| `actors/blobs/Foliage` | 逻辑 | 游戏画面：BlobEmitter、GameScene、ShaftParticle | 特效 77–79；加进场景或刷新画面 68 |
| `actors/blobs/Freezing` | 逻辑 | 游戏画面：CellEmitter、SnowParticle | 特效 50 |
| `actors/blobs/ParalyticGas` | 逻辑 | 游戏画面：BlobEmitter、Speck | 特效 42–45 |
| `actors/blobs/Regrowth` | 逻辑 | 游戏画面：BlobEmitter、GameScene、LeafParticle | 加进场景或刷新画面 55–57；特效 75–78 |
| `actors/blobs/SacrificialFire` | 逻辑 | 游戏画面：BlobEmitter、DungeonTilemap、Flare、GameScene、SacrificialParticle、Wound；界面：BuffIndicator | 特效 69、87–90、95、118；精灵和状态文字 69、118–119；文字日志 112、117、123；声音 70；加进场景或刷新画面 118；格子坐标换算 118；状态栏和工具栏 140 |
| `actors/blobs/ToxicGas` | 逻辑 | 游戏画面：BlobEmitter、Speck | 特效 75–78；徽章 89；文字日志 92 |
| `actors/blobs/WaterOfAwareness` | 逻辑 | 游戏画面：BlobEmitter、DungeonTilemap、GameScene、Identification、Speck | 特效 50、88、97–99；格子坐标换算 50、88；加进场景或刷新画面 60–63；声音 49；文字日志 73；徽章 86 |
| `actors/blobs/WaterOfHealth` | 逻辑 | 游戏画面：BlobEmitter、CellEmitter、ShaftParticle、Speck | 特效 50、73–75；声音 44；文字日志 54 |
| `actors/blobs/WaterOfTransmutation` | 逻辑 | 游戏画面：BlobEmitter、Speck | 特效 67–69 |
| `actors/blobs/Web` | 逻辑 | 游戏画面：BlobEmitter、WebParticle | 特效 50–53 |
| `actors/blobs/WellWater` | 逻辑 | 游戏画面：GameScene | 精灵和状态文字 90、101；加进场景或刷新画面 141 |
| `actors/buffs/Amok` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 26 |
| `actors/buffs/Barkskin` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 56 |
| `actors/buffs/Bleeding` | 逻辑 | 游戏画面：Splash；界面：BuffIndicator | 精灵和状态文字 70–72；状态栏和工具栏 55；特效 71；文字日志 77 |
| `actors/buffs/Blindness` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 33 |
| `actors/buffs/Buff` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 51 |
| `actors/buffs/Burning` | 逻辑 | 游戏画面：ElmoParticle、GameScene；界面：BuffIndicator | 文字日志 83、94、152；精灵和状态文字 92、103；特效 103；加进场景或刷新画面 111；状态栏和工具栏 133；徽章 149 |
| `actors/buffs/Charm` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 46 |
| `actors/buffs/Combo` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 33；徽章 47；文字日志 49 |
| `actors/buffs/Cripple` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 28 |
| `actors/buffs/Frost` | 逻辑 | 界面：BuffIndicator | 精灵和状态文字 48；状态栏和工具栏 67 |
| `actors/buffs/Fury` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 39 |
| `actors/buffs/GasesImmunity` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 31 |
| `actors/buffs/Hunger` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 98、123、133–137；文字日志 68、84、91、156；徽章 153 |
| `actors/buffs/Invisibility` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 46 |
| `actors/buffs/Levitation` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 48 |
| `actors/buffs/Light` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 51 |
| `actors/buffs/MindVision` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 31 |
| `actors/buffs/Ooze` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 35；文字日志 49 |
| `actors/buffs/Paralysis` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 46 |
| `actors/buffs/Poison` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 56；徽章 91；文字日志 94 |
| `actors/buffs/Rage` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 26 |
| `actors/buffs/Roots` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 43 |
| `actors/buffs/Shadows` | 逻辑 | 界面：BuffIndicator | 声音 49；状态栏和工具栏 88 |
| `actors/buffs/Slow` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 30 |
| `actors/buffs/SnipersMark` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 44 |
| `actors/buffs/Terror` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 47 |
| `actors/buffs/Vertigo` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 30 |
| `actors/buffs/Weakness` | 逻辑 | 界面：BuffIndicator | 状态栏和工具栏 31 |
| `actors/hero/Hero` | 逻辑 | 游戏画面：CharSprite、CheckedCell、Flare、GameScene、HeroSprite、Speck、com.watabou.noosa.Camera；界面：AttackIndicator、BuffIndicator、InterlevelScene、SurfaceScene、WndMessage、WndResurrect、WndTradeItem | 文字日志 584–586、591、628、689、1042、1082–1108、1384；精灵和状态文字 339、466、509、595、646、684、778、799、948、1043、1054、1100、1113、1125、1212、1342、1373–1374；声音 636、642、686、1044、1232–1234、1286、1385；特效 637、911、1054、1147、1342；场景类和换页 716–717、743、755–756；加进场景或刷新画面 1183、1216、1275、1349、1353；状态栏和工具栏 384、1117、1128、1251；请玩家选物品或选项 535、738、1162；存档文件的读写 742、1161、1222；请玩家选格子 470；徽章 1046 |
| `actors/hero/HeroClass` | 逻辑 | 界面：QuickSlot | 徽章 106、119–128；状态栏和工具栏 139、150、162、175 |
| `actors/mobs/Acidic` | 逻辑 | 游戏画面：AcidicSprite | 精灵和状态文字 29；徽章 46 |
| `actors/mobs/Albino` | 逻辑 | 游戏画面：AlbinoSprite | 精灵和状态文字 31；徽章 39 |
| `actors/mobs/Bandit` | 逻辑 | 游戏画面：BanditSprite | 精灵和状态文字 35；徽章 54 |
| `actors/mobs/Bat` | 逻辑 | 游戏画面：BatSprite、Speck | 精灵和状态文字 33、75；特效 75 |
| `actors/mobs/Brute` | 逻辑 | 游戏画面：BruteSprite、CharSprite | 精灵和状态文字 38、84；文字日志 83 |
| `actors/mobs/Crab` | 逻辑 | 游戏画面：CrabSprite | 精灵和状态文字 30 |
| `actors/mobs/CursePersonification` | 逻辑 | 游戏画面：CursePersonificationSprite、Pushing | 精灵和状态文字 39；特效 76 |
| `actors/mobs/DM300` | 逻辑 | 游戏画面：CellEmitter、DM300Sprite、ElmoParticle、GameScene、Speck、com.watabou.noosa.Camera | 加进场景或刷新画面 79、112–115、130；精灵和状态文字 52、90、131；特效 90、107–108；文字日志 93；声音 109；徽章 133 |
| `actors/mobs/Elemental` | 逻辑 | 游戏画面：ElementalSprite、Speck | 精灵和状态文字 38、81；特效 81 |
| `actors/mobs/Eye` | 逻辑 | 游戏画面：CellEmitter、CharSprite、EyeSprite、PurpleParticle | 精灵和状态文字 47、106、130、139；特效 131；文字日志 136 |
| `actors/mobs/FetidRat` | 逻辑 | 游戏画面：FetidRatSprite、GameScene | 精灵和状态文字 36、79；加进场景或刷新画面 70 |
| `actors/mobs/Gnoll` | 逻辑 | 游戏画面：GnollSprite | 精灵和状态文字 30 |
| `actors/mobs/Golem` | 逻辑 | 游戏画面：GolemSprite | 精灵和状态文字 35 |
| `actors/mobs/Goo` | 逻辑 | 游戏画面：CharSprite、GameScene、GooSprite、Speck | 精灵和状态文字 54、86、102、136、147、164–167、202；特效 86；文字日志 168；加进场景或刷新画面 201；徽章 204 |
| `actors/mobs/King` | 逻辑 | 游戏画面：Flare、GameScene、KingSprite、Speck、UndeadSprite | 精灵和状态文字 56、140–141、158、243；加进场景或刷新画面 139、181；特效 158、184；声音 159、297；徽章 145 |
| `actors/mobs/Mimic` | 逻辑 | 游戏画面：CellEmitter、GameScene、MimicSprite、Pushing、Speck | 精灵和状态文字 48、87、110、162；特效 140、165；加进场景或刷新画面 160；声音 166 |
| `actors/mobs/Mob` | 逻辑 | 游戏画面：CharSprite、Flare、Wound | 精灵和状态文字 62、122–125、139、187–191、201、219、275、347、391、414；特效 208、300；徽章 334、342；文字日志 367、418 |
| `actors/mobs/Monk` | 逻辑 | 游戏画面：MonkSprite | 精灵和状态文字 41、95；文字日志 96 |
| `actors/mobs/Piranha` | 逻辑 | 游戏画面：PiranhaSprite | 精灵和状态文字 40、81；徽章 85 |
| `actors/mobs/Rat` | 逻辑 | 游戏画面：RatSprite | 精灵和状态文字 29 |
| `actors/mobs/Scorpio` | 逻辑 | 游戏画面：ScorpioSprite | 精灵和状态文字 40、94–96 |
| `actors/mobs/Senior` | 逻辑 | 游戏画面：SeniorSprite | 精灵和状态文字 31；徽章 50 |
| `actors/mobs/Shaman` | 逻辑 | 游戏画面：CharSprite、ShamanSprite、SparkParticle、com.watabou.noosa.Camera | 精灵和状态文字 46、89、101–102、115；特效 101、106；文字日志 111 |
| `actors/mobs/Shielded` | 逻辑 | 游戏画面：ShieldedSprite | 精灵和状态文字 27；徽章 45 |
| `actors/mobs/Skeleton` | 逻辑 | 游戏画面：SkeletonSprite | 精灵和状态文字 42、93；声音 74；文字日志 79 |
| `actors/mobs/Spinner` | 逻辑 | 游戏画面：GameScene、SpinnerSprite | 精灵和状态文字 38；加进场景或刷新画面 92 |
| `actors/mobs/Statue` | 逻辑 | 游戏画面：StatueSprite | 精灵和状态文字 41、128 |
| `actors/mobs/Succubus` | 逻辑 | 游戏画面：Speck、SuccubusSprite | 精灵和状态文字 47、70；特效 70；声音 71 |
| `actors/mobs/Swarm` | 逻辑 | 游戏画面：GameScene、Pushing、SwarmSprite | 精灵和状态文字 42、135；加进场景或刷新画面 100；特效 101 |
| `actors/mobs/Tengu` | 逻辑 | 游戏画面：CellEmitter、GameScene、Speck、TenguSprite | 精灵和状态文字 53、96、100、159；徽章 80、95、103；加进场景或刷新画面 99、145；特效 163；声音 164 |
| `actors/mobs/Thief` | 逻辑 | 游戏画面：CharSprite、ThiefSprite | 精灵和状态文字 43、87、113、153；文字日志 124 |
| `actors/mobs/Warlock` | 逻辑 | 游戏画面：CharSprite、WarlockSprite | 精灵和状态文字 46、88、114；文字日志 111 |
| `actors/mobs/Wraith` | 逻辑 | 游戏画面：GameScene、ShadowParticle、WraithSprite、com.watabou.noosa.tweeners.AlphaTweener | 精灵和状态文字 43、118–121；特效 119–121；加进场景或刷新画面 116 |
| `actors/mobs/Yog` | 逻辑 | 游戏画面：BurningFistSprite、CharSprite、GameScene、LarvaSprite、Pushing、RottingFistSprite、ShadowParticle、YogSprite | 精灵和状态文字 61、149、191、231、241、285、337–338、348、401；加进场景或刷新画面 90–91、127、148、359；特效 128、241；文字日志 342 |
| `actors/mobs/npcs/Bee` | 逻辑 | 游戏画面：BeeSprite | 精灵和状态文字 36、132 |
| `actors/mobs/npcs/Blacksmith` | 逻辑 | 游戏画面：BlacksmithSprite、GameScene；界面：WndBlacksmith、WndQuest | 精灵和状态文字 72、84、102；请玩家选物品或选项 88、151、161；文字日志 100、212；声音 204；徽章 214 |
| `actors/mobs/npcs/Ghost` | 逻辑 | 游戏画面：CellEmitter、GameScene、GhostSprite、ShadowParticle、Speck、com.watabou.noosa.tweeners.AlphaTweener；界面：WndQuest、WndSadGhost | 精灵和状态文字 60、108、136–138、146–148、304、349–350、450；请玩家选物品或选项 374–376、381、408–410、415、439–442；特效 136、148、347、450；声音 70、109、451；加进场景或刷新画面 144、314 |
| `actors/mobs/npcs/Imp` | 逻辑 | 游戏画面：GameScene、ImpSprite；界面：WndImp、WndQuest | 精灵和状态文字 45、119、148、240；请玩家选物品或选项 124、139–140 |
| `actors/mobs/npcs/ImpShopkeeper` | 逻辑 | 游戏画面：CellEmitter、ElmoParticle、ImpSprite、Speck | 精灵和状态文字 34、61–62；特效 54、61 |
| `actors/mobs/npcs/MirrorImage` | 逻辑 | 游戏画面：CharSprite、MirrorSprite | 精灵和状态文字 38、89、118–120、132 |
| `actors/mobs/npcs/RatKing` | 逻辑 | 游戏画面：RatKingSprite | 精灵和状态文字 30、65 |
| `actors/mobs/npcs/Shopkeeper` | 逻辑 | 游戏画面：CellEmitter、ElmoParticle、GameScene、ShopkeeperSprite；界面：WndBag、WndTradeItem | 请玩家选物品或选项 84–88、92–93；精灵和状态文字 35、43、68；特效 61、69 |
| `actors/mobs/npcs/Wandmaker` | 逻辑 | 游戏画面：GameScene、WandmakerSprite；界面：WndQuest、WndWandmaker | 精灵和状态文字 59、93、354、383；请玩家选物品或选项 98、274 |
| `effects/EmoIcon` | 游戏画面 | 界面：Icons | 特效 27、36、65、81；精灵和状态文字 34–36、67、83；加进场景或刷新画面 40 |
| `effects/Fireball` | 游戏画面 | 界面：com.watabou.noosa.ui.Component | 特效 36、105、117–119 |
| `effects/FloatingText` | 游戏画面 | 界面：PixelScene | 特效 30、41–43、81–82、105、110、114–116、121–124；场景类和换页 83–85、92；加进场景或刷新画面 101、105；格子坐标换算 33 |
| `items/Amulet` | 逻辑 | 界面：AmuletScene | 场景类和换页 82–83；徽章 68；存档文件的读写 81 |
| `items/ArmorKit` | 逻辑 | 游戏画面：GameScene、HeroSprite、Speck；界面：WndBag | 精灵和状态文字 85、95、104；请玩家选物品或选项 62、116；特效 85；文字日志 89；声音 105 |
| `items/Bomb` | 逻辑 | 游戏画面：BlastParticle、CellEmitter、GameScene、SmokeParticle | 特效 55、63；声音 52；加进场景或刷新画面 68；文字日志 81 |
| `items/DewVial` | 逻辑 | 游戏画面：CharSprite、ItemSprite、ShaftParticle、Speck | 精灵和状态文字 97–98、107、157、166；文字日志 112、138、142、159；特效 97、157；声音 106 |
| `items/Dewdrop` | 逻辑 | 游戏画面：CharSprite、Speck | 精灵和状态文字 55–56；特效 55；声音 65 |
| `items/EquipableItem` | 逻辑 | 游戏画面：ShadowParticle | 精灵和状态文字 65；特效 65；声音 66；文字日志 78 |
| `items/Gold` | 逻辑 | 游戏画面：CharSprite、GameScene | 徽章 66；加进场景或刷新画面 68；精灵和状态文字 69；声音 72 |
| `items/Heap` | 逻辑 | 游戏画面：CellEmitter、ElmoParticle、FlameParticle、ItemSprite、ShadowParticle、Speck、Splash、com.watabou.noosa.tweeners.AlphaTweener | 精灵和状态文字 76、103–104、125、134–135、142–143、157、190、208、245、276、358；特效 121、125、135、208、283–284、302、307、343、348；声音 128、303、344；徽章 312、324；文字日志 111 |
| `items/Honeypot` | 逻辑 | 游戏画面：GameScene、Pushing、Splash、com.watabou.noosa.tweeners.AlphaTweener | 精灵和状态文字 58、109–110；特效 82、107–110；声音 79、112；加进场景或刷新画面 106 |
| `items/Item` | 逻辑 | 游戏画面：CellSelector、CharSprite、Degradation、GameScene、ItemSprite、MissileSprite、Speck；界面：QuickSlot | 精灵和状态文字 122、152、312–321、391、424、546、570；状态栏和工具栏 189、237、493–497、518、540、552；特效 315–321、391；声音 111、323、549；文字日志 195、304、309；请玩家选格子 126、582；加进场景或刷新画面 110；徽章 185 |
| `items/KindOfWeapon` | 逻辑 | 界面：QuickSlot | 状态栏和工具栏 56；文字日志 61 |
| `items/LloydsBeacon` | 逻辑 | 游戏画面：ItemSprite；界面：InterlevelScene | 场景类和换页 138–142；文字日志 105、111、128；精灵和状态文字 125、170；声音 126 |
| `items/TomeOfMastery` | 逻辑 | 游戏画面：GameScene、Speck、SpellSprite；界面：WndChooseWay | 请玩家选物品或选项 119–123；精灵和状态文字 136–140；文字日志 67、141；特效 139–140；徽章 95；声音 137 |
| `items/Torch` | 逻辑 | 游戏画面：FlameParticle、com.watabou.noosa.particles.Emitter | 精灵和状态文字 59、64；特效 65 |
| `items/Weightstone` | 逻辑 | 游戏画面：GameScene、com.watabou.noosa.BitmapTextMultiline；界面：IconTitle、PixelScene、RedButton、Window、WndBag | 请玩家选物品或选项 66、116、120、125、138–141、155、169、182；文字日志 92–95；精灵和状态文字 98；声音 99；场景类和换页 145 |
| `items/armor/Armor` | 逻辑 | 游戏画面：HeroSprite、ItemSprite | 精灵和状态文字 106、129、327–328、354–355；文字日志 103、158、196；徽章 197、362 |
| `items/armor/HuntressArmor` | 逻辑 | 游戏画面：MissileSprite | 精灵和状态文字 72、86；文字日志 80、95 |
| `items/armor/MageArmor` | 逻辑 | 游戏画面：ElmoParticle | 精灵和状态文字 71–74；特效 74；声音 75；文字日志 83 |
| `items/armor/RogueArmor` | 逻辑 | 游戏画面：CellEmitter、CellSelector、GameScene、Speck | 请玩家选格子 57、77；文字日志 65、87；特效 97、102；精灵和状态文字 97；声音 103 |
| `items/armor/WarriorArmor` | 逻辑 | 游戏画面：CellEmitter、CellSelector、GameScene、Speck、com.watabou.noosa.Camera | 请玩家选格子 62、82；特效 116–117；文字日志 70；精灵和状态文字 102 |
| `items/armor/glyphs/Affection` | 逻辑 | 游戏画面：ItemSprite、Speck | 精灵和状态文字 36、48、53、65；特效 48、53 |
| `items/armor/glyphs/AntiEntropy` | 逻辑 | 游戏画面：CellEmitter、FlameParticle、ItemSprite、SnowParticle | 精灵和状态文字 38、51、64；特效 48–51 |
| `items/armor/glyphs/AutoRepair` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 48 |
| `items/armor/glyphs/Bounce` | 逻辑 | 游戏画面：Pushing | 特效 47 |
| `items/armor/glyphs/Displacement` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 35、67 |
| `items/armor/glyphs/Entanglement` | 逻辑 | 游戏画面：CellEmitter、EarthParticle、ItemSprite、com.watabou.noosa.Camera | 精灵和状态文字 37、62；特效 48–49 |
| `items/armor/glyphs/Metabolism` | 逻辑 | 游戏画面：CharSprite、ItemSprite、Speck；界面：BuffIndicator | 精灵和状态文字 35、54–55、70；状态栏和工具栏 51；特效 54 |
| `items/armor/glyphs/Multiplicity` | 逻辑 | 游戏画面：GameScene、ItemSprite | 精灵和状态文字 39、78；加进场景或刷新画面 60 |
| `items/armor/glyphs/Potential` | 逻辑 | 游戏画面：ItemSprite、Lightning、com.watabou.noosa.Camera | 精灵和状态文字 36、56、69；特效 52、56 |
| `items/armor/glyphs/Stench` | 逻辑 | 游戏画面：GameScene、ItemSprite | 精灵和状态文字 35、57；加进场景或刷新画面 44 |
| `items/armor/glyphs/Viscosity` | 逻辑 | 游戏画面：CharSprite、ItemSprite；界面：BuffIndicator | 精灵和状态文字 40、60、75；状态栏和工具栏 114；文字日志 130；徽章 132 |
| `items/bags/Bag` | 逻辑 | 游戏画面：GameScene；界面：WndBag | 请玩家选物品或选项 58；徽章 80 |
| `items/food/Food` | 逻辑 | 游戏画面：Speck、SpellSprite | 精灵和状态文字 70、82–84；特效 70、84；文字日志 64；声音 85；徽章 90 |
| `items/food/FrozenCarpaccio` | 逻辑 | 游戏画面：Speck | 文字日志 51、55、59、66；精灵和状态文字 69；特效 69 |
| `items/potions/Potion` | 逻辑 | 游戏画面：GameScene、ItemSprite、Splash；界面：WndOptions | 请玩家选物品或选项 131–132、165–166；声音 189、218；精灵和状态文字 191、281；文字日志 217；徽章 232；特效 282 |
| `items/potions/PotionOfHealing` | 逻辑 | 游戏画面：Speck | 文字日志 40；精灵和状态文字 51；特效 51 |
| `items/potions/PotionOfInvisibility` | 逻辑 | 游戏画面：com.watabou.noosa.tweeners.AlphaTweener | 精灵和状态文字 59–62；文字日志 41；声音 42；特效 60 |
| `items/potions/PotionOfLiquidFlame` | 逻辑 | 游戏画面：GameScene | 声音 40；加进场景或刷新画面 43 |
| `items/potions/PotionOfMight` | 逻辑 | 游戏画面：CharSprite | 精灵和状态文字 38；文字日志 39；徽章 41 |
| `items/potions/PotionOfParalyticGas` | 逻辑 | 游戏画面：GameScene | 声音 39；加进场景或刷新画面 42 |
| `items/potions/PotionOfPurity` | 逻辑 | 游戏画面：CellEmitter、Speck | 文字日志 97、105、114；特效 77；声音 91 |
| `items/potions/PotionOfStrength` | 逻辑 | 游戏画面：CharSprite | 精灵和状态文字 36；文字日志 37；徽章 39 |
| `items/potions/PotionOfToxicGas` | 逻辑 | 游戏画面：GameScene | 声音 39；加进场景或刷新画面 42 |
| `items/quest/Pickaxe` | 逻辑 | 游戏画面：CellEmitter、GameScene、ItemSprite、Speck；界面：BuffIndicator | 文字日志 88、113、132；精灵和状态文字 100、115、176；特效 105；声音 106；加进场景或刷新画面 109；状态栏和工具栏 121 |
| `items/rings/Ring` | 逻辑 | 界面：WndOptions | 文字日志 166、360、373；徽章 253、361、374；请玩家选物品或选项 130–131 |
| `items/scrolls/InventoryScroll` | 逻辑 | 游戏画面：GameScene；界面：WndBag、WndOptions | 请玩家选物品或选项 31、47、51、60、71；声音 79 |
| `items/scrolls/Scroll` | 逻辑 | 游戏画面：HeroSprite | 文字日志 112；精灵和状态文字 131；徽章 143 |
| `items/scrolls/ScrollOfChallenge` | 逻辑 | 游戏画面：Speck | 文字日志 59；精灵和状态文字 62；特效 62；声音 63 |
| `items/scrolls/ScrollOfEnchantment` | 逻辑 | 游戏画面：Enchanting、Speck；界面：WndBag | 特效 56–57；请玩家选物品或选项 36；精灵和状态文字 56；文字日志 58 |
| `items/scrolls/ScrollOfIdentify` | 逻辑 | 游戏画面：Identification；界面：WndBag | 请玩家选物品或选项 31；精灵和状态文字 37；特效 37；文字日志 40；徽章 42 |
| `items/scrolls/ScrollOfLullaby` | 逻辑 | 游戏画面：Speck | 文字日志 58–64；精灵和状态文字 40；特效 40；声音 41 |
| `items/scrolls/ScrollOfMagicMapping` | 逻辑 | 游戏画面：CellEmitter、GameScene、Speck、SpellSprite | 加进场景或刷新画面 60–63；声音 75、79；特效 78、101；文字日志 73；精灵和状态文字 78 |
| `items/scrolls/ScrollOfMirrorImage` | 逻辑 | 游戏画面：GameScene | 加进场景或刷新画面 58；声音 69 |
| `items/scrolls/ScrollOfPsionicBlast` | 逻辑 | 游戏画面：GameScene | 加进场景或刷新画面 40；声音 42 |
| `items/scrolls/ScrollOfRecharging` | 逻辑 | 游戏画面：EnergyParticle、SpellSprite | 文字日志 44–47；精灵和状态文字 45、62；特效 45、62；声音 40 |
| `items/scrolls/ScrollOfRemoveCurse` | 逻辑 | 游戏画面：Flare、ShadowParticle | 特效 44、88；文字日志 58–60；声音 45；精灵和状态文字 88 |
| `items/scrolls/ScrollOfTerror` | 逻辑 | 游戏画面：Flare | 文字日志 57–63；特效 40；声音 41 |
| `items/scrolls/ScrollOfUpgrade` | 逻辑 | 游戏画面：Speck；界面：WndBag | 请玩家选物品或选项 35；文字日志 49；徽章 51；精灵和状态文字 55；特效 55 |
| `items/scrolls/ScrollOfWipeOut` | 逻辑 | 游戏画面：CellEmitter、GameScene、HeroSprite、Speck | 声音 90、106；精灵和状态文字 105、114；文字日志 69；加进场景或刷新画面 84；特效 100 |
| `items/wands/Wand` | 逻辑 | 游戏画面：CellSelector、GameScene、MagicMissile；界面：QuickSlot | 文字日志 354、418、448；请玩家选格子 169、410；精灵和状态文字 345、427；徽章 229；特效 345；声音 346；状态栏和工具栏 429 |
| `items/wands/WandOfAmok` | 逻辑 | 游戏画面：MagicMissile | 文字日志 51；精灵和状态文字 57；特效 57；声音 58 |
| `items/wands/WandOfAvalanche` | 逻辑 | 游戏画面：CellEmitter、GameScene、MagicMissile、Speck、com.watabou.noosa.Camera | 特效 91、101、111；声音 53、112；精灵和状态文字 72、111；加进场景或刷新画面 93；文字日志 106 |
| `items/wands/WandOfBlink` | 逻辑 | 游戏画面：MagicMissile、Speck、com.watabou.noosa.tweeners.AlphaTweener | 精灵和状态文字 48、55–57、62–72；特效 55、69–72；声音 56、73 |
| `items/wands/WandOfDisintegration` | 逻辑 | 游戏画面：CellEmitter、DeathRay、DungeonTilemap、GameScene、PurpleParticle | 特效 79、91、104；精灵和状态文字 91–92、104；加进场景或刷新画面 68、74；格子坐标换算 104 |
| `items/wands/WandOfFirebolt` | 逻辑 | 游戏画面：FlameParticle、GameScene、MagicMissile | 加进场景或刷新画面 54、58；精灵和状态文字 66、76；特效 66、76；文字日志 70；声音 77 |
| `items/wands/WandOfFlock` | 逻辑 | 游戏画面：CellEmitter、GameScene、MagicMissile、SheepSprite、Speck | 精灵和状态文字 97、113、126；特效 84、97；加进场景或刷新画面 81；声音 98 |
| `items/wands/WandOfLightning` | 逻辑 | 游戏画面：CellEmitter、Lightning、SparkParticle、com.watabou.noosa.Camera | 特效 41、54、65、71、105–108；精灵和状态文字 71–72、108；文字日志 54 |
| `items/wands/WandOfMagicMissile` | 逻辑 | 游戏画面：GameScene；界面：WndBag | 文字日志 79、135；请玩家选物品或选项 98、126；精灵和状态文字 75；声音 131；徽章 140 |
| `items/wands/WandOfPoison` | 逻辑 | 游戏画面：MagicMissile | 文字日志 45；精灵和状态文字 51；特效 51；声音 52 |
| `items/wands/WandOfReach` | 逻辑 | 游戏画面：GameScene、MagicMissile、Swap | 特效 66、125；加进场景或刷新画面 91–93；文字日志 113–115；精灵和状态文字 120、125；声音 126 |
| `items/wands/WandOfRegrowth` | 逻辑 | 游戏画面：GameScene、MagicMissile | 加进场景或刷新画面 50–52、65；文字日志 69；精灵和状态文字 75；特效 75；声音 76 |
| `items/wands/WandOfSlowness` | 逻辑 | 游戏画面：MagicMissile | 文字日志 45；精灵和状态文字 51；特效 51；声音 52 |
| `items/wands/WandOfTeleportation` | 逻辑 | 游戏画面：MagicMissile | 文字日志 59、66、72；精灵和状态文字 64–65、78；特效 78；声音 79 |
| `items/weapon/Weapon` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 221–222、247–248；文字日志 70、153；徽章 71 |
| `items/weapon/enchantments/Death` | 逻辑 | 游戏画面：ItemSprite、ShadowParticle | 精灵和状态文字 33、45、61；特效 45；徽章 48 |
| `items/weapon/enchantments/Fire` | 逻辑 | 游戏画面：FlameParticle、ItemSprite | 精灵和状态文字 33、49、61；特效 49 |
| `items/weapon/enchantments/Horror` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 34、58 |
| `items/weapon/enchantments/Leech` | 逻辑 | 游戏画面：CharSprite、ItemSprite、Speck | 精灵和状态文字 32、48–49、59；特效 48 |
| `items/weapon/enchantments/Luck` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 29、54 |
| `items/weapon/enchantments/Paralysis` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 31、52 |
| `items/weapon/enchantments/Poison` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 31、52 |
| `items/weapon/enchantments/Shock` | 逻辑 | 游戏画面：Lightning、SparkParticle | 精灵和状态文字 53、83–84；特效 53、83 |
| `items/weapon/enchantments/Slow` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 31、52 |
| `items/weapon/enchantments/Tempering` | 逻辑 | 游戏画面：ItemSprite | 精灵和状态文字 29、38 |
| `items/weapon/melee/ShortSword` | 逻辑 | 游戏画面：GameScene；界面：WndBag | 请玩家选物品或选项 88、103；文字日志 112、122；声音 108；徽章 117 |
| `items/weapon/missiles/Boomerang` | 逻辑 | 游戏画面：MissileSprite | 精灵和状态文字 87、95 |
| `items/weapon/missiles/IncendiaryDart` | 逻辑 | 游戏画面：GameScene | 加进场景或刷新画面 66；精灵和状态文字 72 |
| `items/weapon/missiles/MissileWeapon` | 逻辑 | 游戏画面：GameScene；界面：WndOptions | 请玩家选物品或选项 89–90 |
| `levels/CavesBossLevel` | 逻辑 | 游戏画面：CellEmitter、GameScene、Speck、com.watabou.noosa.Camera、com.watabou.noosa.Scene | 加进场景或刷新画面 230–233、252；特效 236–237、249；关卡自己带的装饰物 296–297；声音 238 |
| `levels/CavesLevel` | 逻辑 | 游戏画面：DungeonTilemap、com.watabou.noosa.Group、com.watabou.noosa.Scene、com.watabou.noosa.particles.PixelParticle | 关卡自己带的装饰物 218–223、231、265；格子坐标换算 256–259；特效 265 |
| `levels/CityBossLevel` | 逻辑 | 游戏画面：GameScene、com.watabou.noosa.Scene、com.watabou.noosa.tweeners.AlphaTweener | 加进场景或刷新画面 190、199、212；精灵和状态文字 194–195；关卡自己带的装饰物 258–259；特效 195 |
| `levels/CityLevel` | 逻辑 | 游戏画面：DungeonTilemap、com.watabou.noosa.Scene、com.watabou.noosa.particles.Emitter、com.watabou.noosa.particles.PixelParticle | 关卡自己带的装饰物 129–134、142、174；特效 150、174–176；格子坐标换算 160 |
| `levels/HallsBossLevel` | 逻辑 | 游戏画面：CellEmitter、FlameParticle、GameScene、com.watabou.noosa.Scene | 加进场景或刷新画面 180、190、211；关卡自己带的装饰物 248–249；特效 200 |
| `levels/HallsLevel` | 逻辑 | 游戏画面：DungeonTilemap、com.watabou.noosa.Group、com.watabou.noosa.Scene、com.watabou.noosa.particles.PixelParticle | 关卡自己带的装饰物 139–144、152、193；特效 178、187–189、193–195；格子坐标换算 177–180 |
| `levels/LastLevel` | 逻辑 | 游戏画面：com.watabou.noosa.Scene | 关卡自己带的装饰物 126–127 |
| `levels/LastShopLevel` | 逻辑 | 游戏画面：com.watabou.noosa.Scene | 关卡自己带的装饰物 222–223 |
| `levels/Level` | 逻辑 | 游戏画面：FlowParticle、GameScene、WindParticle、com.watabou.noosa.Scene | 文字日志 634、641、648、655、662、669、676、683；加进场景或刷新画面 374、576–579、609、714、779；特效 352–354、960；声音 709、776；关卡自己带的装饰物 349 |
| `levels/PrisonBossLevel` | 逻辑 | 游戏画面：GameScene、com.watabou.noosa.Scene | 加进场景或刷新画面 319、325、338；关卡自己带的装饰物 371–372 |
| `levels/PrisonLevel` | 逻辑 | 游戏画面：DungeonTilemap、FlameParticle、Halo、com.watabou.noosa.Scene、com.watabou.noosa.particles.Emitter | 关卡自己带的装饰物 152–157、165；特效 177–179；格子坐标换算 174 |
| `levels/SewerBossLevel` | 逻辑 | 游戏画面：GameScene、com.watabou.noosa.Scene | 加进场景或刷新画面 205–206、220；关卡自己带的装饰物 173–174 |
| `levels/SewerLevel` | 逻辑 | 游戏画面：DungeonTilemap、GameScene、com.watabou.noosa.Scene、com.watabou.noosa.particles.Emitter、com.watabou.noosa.particles.PixelParticle | 关卡自己带的装饰物 123–128、158、197；特效 167、197–199；格子坐标换算 177、190；加进场景或刷新画面 190 |
| `levels/features/AlchemyPot` | 逻辑 | 游戏画面：GameScene；界面：WndBag | 请玩家选物品或选项 37–40 |
| `levels/features/Chasm` | 逻辑 | 游戏画面：GameScene、MobSprite、com.watabou.noosa.Camera；界面：InterlevelScene、WndOptions | 场景类和换页 73–80；精灵和状态文字 82、90、107；请玩家选物品或选项 52–53；声音 69；特效 91；徽章 97；文字日志 100 |
| `levels/features/Door` | 逻辑 | 游戏画面：GameScene | 加进场景或刷新画面 31、42；声音 35 |
| `levels/features/HighGrass` | 逻辑 | 游戏画面：CellEmitter、GameScene、LeafParticle | 精灵和状态文字 54、59；加进场景或刷新画面 42；特效 71 |
| `levels/features/Sign` | 逻辑 | 游戏画面：CellEmitter、ElmoParticle、GameScene；界面：WndMessage | 请玩家选物品或选项 78、85；加进场景或刷新画面 89–90；特效 92；声音 93；文字日志 95 |
| `levels/traps/AlarmTrap` | 逻辑 | 游戏画面：CellEmitter、Speck | 文字日志 42；特效 43；声音 46 |
| `levels/traps/FireTrap` | 逻辑 | 游戏画面：CellEmitter、FlameParticle、GameScene | 加进场景或刷新画面 33；特效 34 |
| `levels/traps/GrippingTrap` | 逻辑 | 游戏画面：Wound | 特效 36–38 |
| `levels/traps/LightningTrap` | 逻辑 | 游戏画面：CellEmitter、Lightning、SparkParticle、com.watabou.noosa.Camera | 特效 45、59、63–66；精灵和状态文字 59、63；文字日志 49 |
| `levels/traps/ParalyticTrap` | 逻辑 | 游戏画面：GameScene | 加进场景或刷新画面 32 |
| `levels/traps/PoisonTrap` | 逻辑 | 游戏画面：CellEmitter、PoisonParticle | 特效 37 |
| `levels/traps/SummoningTrap` | 逻辑 | 游戏画面：GameScene | 加进场景或刷新画面 82 |
| `levels/traps/ToxicTrap` | 逻辑 | 游戏画面：GameScene | 加进场景或刷新画面 32 |
| `plants/Dreamweed` | 逻辑 | 游戏画面：GameScene | 加进场景或刷新画面 42 |
| `plants/Earthroot` | 逻辑 | 游戏画面：CellEmitter、EarthParticle、com.watabou.noosa.Camera；界面：BuffIndicator | 特效 51–52；状态栏和工具栏 118 |
| `plants/Fadeleaf` | 逻辑 | 游戏画面：CellEmitter、Speck | 精灵和状态文字 64–65；特效 72 |
| `plants/Firebloom` | 逻辑 | 游戏画面：CellEmitter、FlameParticle、GameScene | 加进场景或刷新画面 43；特效 46 |
| `plants/Plant` | 逻辑 | 游戏画面：CellEmitter、LeafParticle、PlantSprite | 精灵和状态文字 50、64、71–74、137；特效 66；声音 149 |
| `plants/Rotberry` | 逻辑 | 游戏画面：CellEmitter、GameScene、Speck | 加进场景或刷新画面 34；精灵和状态文字 36；文字日志 68；特效 69；声音 70 |
| `plants/Sorrowmoss` | 逻辑 | 游戏画面：CellEmitter、PoisonParticle | 特效 48 |
| `plants/Sungrass` | 逻辑 | 游戏画面：CellEmitter、ShaftParticle、Speck；界面：BuffIndicator | 特效 49、93；精灵和状态文字 93；状态栏和工具栏 101 |
| `scenes/GameScene` | 游戏画面 | 界面：AttackIndicator、Banner、BusyIndicator、GameLog、HealthIndicator、QuickSlot、StatusPane、Toast、Toolbar、Window、WndBag、WndGame、WndStory | 精灵和状态文字 94、201、389–391、396–398、403、413–416、501–505、551；特效 125、241、289、408、487、495–496、501–502、515–516、561、570；请玩家选物品或选项 252–264、364、371、541、596–601；文字日志 293–295、300–306、312–315；场景类和换页 78、238、291、318；请玩家选格子 100、208、582、626；状态栏和工具栏 114、206、215、623；设置读写 122–125、191；徽章 268、327、336；声音 296、565、574；存档文件的读写 327、335–336；关卡自己带的装饰物 89、144；音乐 119–120；格子坐标换算 133–134 |

## 规则代码直接去调画面、声音、界面、存档的各种方式

这一节把规则代码（脚本归到「逻辑」的文件）里越过部分边界的调用按做法分成类。每一类写三样：原版里怎么调（带引用）、出现在哪些包（脚本按正则统计的结果）、提议归到哪个出口。出口的名字都是提议，叫什么不重要，重要的是每一类只有一个入口、规则只报告「发生了什么」。

### 放声音

- 原版：规则代码直接调引擎的声音单例，声音文件名来自资源路径表。攻击命中时还用随机数变音高：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 154 行，含 attack()`；踩到陷阱 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 709 行，含 press()`；喝药水、药水瓶摔碎 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 189 行，含 drink()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 218 行，含 shatter()`。
- 出现在哪些包：actors、actors.blobs、actors.buffs、actors.hero、actors.mobs、actors.mobs.npcs、items、items.armor、items.food、items.potions、items.quest、items.scrolls、items.wands、items.weapon.melee、levels、levels.features、levels.traps、plants。
- 提议：归「出口：放一个声音」，参数是声音的编号；编号到文件的对应归内容数据；播放归平台服务。音量和音高由声音的实现自己决定，规则不拿随机数去调它。

### 给玩家一句话（文字日志）

- 原版：规则代码调一个静态的日志类，日志类同时写系统日志和向订阅者广播（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/GLog.java 第 35–43 行，含 i()`）。规则里的调用：命中 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 139 行，含 attack()`、打死对方（第 184 行）、怪物死了 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 367 行`、踩到格子 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 634 行，含 press()`。
- 出现在哪些包：几乎所有的规则包（actors 及其子包、items 及其子包、levels、levels.features、levels.traps、plants、根目录下的散文件）。
- 提议：归「出口：给玩家一句话」，带一个级别（原版用几个静态常量区分颜色，`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/GLog.java 第 28–31 行`）。文字本身归内容数据；怎么显示（滚动的日志、弹出后消失的提示）由界面决定。写系统日志那部分归平台服务。

### 放特效

- 原版：规则代码直接创建粒子发射器和一次性动画。在某个格子上放粒子：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 359 行，含 add()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/plants/Plant.java 第 65–67 行，含 wither()`；在角色身上放一圈光：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 208 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Heap.java 第 125 行，含 open()`；震镜头：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 160 行，含 attack()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/features/Chasm.java 第 91 行，含 heroLand()`；带回调的特效，规则等它放完再继续：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/Wand.java 第 344–345 行，含 fx()`。规则代码还自己判断格子看不看得见，看得见才放（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/plants/Plant.java 第 65–67 行`，在 `wither()` 里）。
- 出现在哪些包：格子上的粒子（actors、actors.blobs、actors.mobs、actors.mobs.npcs、items 及其子包、levels、levels.features、levels.traps、plants）；直接创建特效类（actors.blobs、actors.buffs、actors.hero、actors.mobs、actors.mobs.npcs、items、items.armor、items.armor.glyphs、items.food、items.potions、items.quest、items.scrolls、items.wands、items.weapon.enchantments、levels、levels.traps、plants）；震镜头（actors、actors.hero、actors.mobs、items.armor、items.armor.glyphs、items.wands、levels、levels.features、levels.traps、plants）。
- 提议：归「出口：在某个格子上放一个特效」「出口：让镜头震一下」，参数是特效的编号和格子。看不看得见由画面自己判断，规则不判断。带回调的特效：提议规则不等特效，特效放不放完不影响下一步；规则循环要不要等动画，列在「待项目主人拍板的问题」里。

### 动角色精灵（位置、动作、状态标记、头顶的文字）

这一类和别的类不一样：它不是放一个效果就完，而是让规则的节奏跟着动画走（见这一节末尾）。

- 原版：头顶冒字 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 188 行，含 attack()`；打中时让对方喷血、闪白（第 164–165 行）；加、减增减益时给精灵加、去掉一个状态标记（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 405–414 行，含 add()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 425–433 行，含 remove()`）；死的时候让精灵倒下（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 295 行，含 die()`）；走路、攻击时叫精灵走过去、做攻击动作（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 187–191 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 275 行`）；换装以后更新精灵的外观（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/armor/Armor.java 第 106 行`、第 129 行）；直接把精灵藏起来（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/features/Chasm.java 第 82 行，含 heroFall()`）。
- 出现在哪些包：actors、actors.blobs、actors.buffs、actors.hero、actors.mobs、actors.mobs.npcs、items、items.armor、items.armor.glyphs、items.food、items.potions、items.quest、items.scrolls、items.wands、items.weapon.enchantments、items.weapon.missiles、levels、levels.features、levels.traps、plants。头顶冒字只出现在 actors、actors.hero、actors.mobs、items、items.armor.glyphs、items.potions、items.weapon.enchantments。
- 提议：归几个「出口：角色做了什么」——移动、攻击、受伤、死了、得到了或失去了一种增减益、换了装备。精灵在哪个格子、播哪个动画、头上冒什么字，由画面按出口的消息自己决定。原版的精灵类是按角色类一对一写的，提议保留这种对应，只把方向反过来：不是规则去找精灵，而是精灵听着出口的消息。

反方向也要记一笔：精灵播完动画会回头告诉规则「走完了」「打完了」，规则这才花掉这一回合的时间（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/CharSprite.java 第 151 行，含 move()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/CharSprite.java 第 425–430 行，含 onComplete()`）。这一条本身符合规则（画面可以调逻辑的公开入口），但它让规则的节奏取决于动画的长短，见「待项目主人拍板的问题」。

### 往场景里加东西、让画面刷新

- 原版：规则代码把怪物、物品堆、植物、雾团交给画布场景去显示，场景顺手把它们登记进关卡和行动顺序：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 448–485 行，含 add()`。调用它的地方：刷新怪物 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 374 行，含 respawner()`；掉落、种植物 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 576–579 行，含 drop()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 609 行，含 plant()`；灼烧点着一团火 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/buffs/Burning.java 第 111 行`；捡起金币 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Gold.java 第 68 行`；踩到格子后刷新那一格 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 714 行，含 press()`；火蔓延后刷新 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Fire.java 第 58–60 行`。
- 出现在哪些包：actors.blobs、actors.buffs、actors.hero、actors.mobs、actors.mobs.npcs、items、items.armor、items.armor.glyphs、items.bags、items.potions、items.quest、items.scrolls、items.wands、items.weapon.melee、items.weapon.missiles、levels、levels.features、levels.traps、plants、根目录下的散文件。
- 提议：规则只改关卡里的数据（怪物列表、每个格子上的东西、地形），然后发「出口：这一格变了」；画面收到以后自己对账，该加的加、该删的删。「把怪物排进行动顺序」本来是规则，原版写在场景里，提议搬回逻辑。

### 读画面的状态

- 原版：怪物只在精灵看得见的时候才一步步走（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 187–191 行`）；规则循环看精灵是不是还在走（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 192–197 行，含 process()`）。要分清的是，「哪些格子看得见」（`Dungeon.visible`）是规则算出来的数据，不是画面状态，规则读它是合理的，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/plants/Plant.java 第 65 行，含 wither()`。
- 出现在哪些包：actors、actors.buffs、actors.mobs、actors.mobs.npcs、items.wands、levels.features、plants。
- 提议：规则不读画面。「屏幕外的怪物直接跳到新位置」这种优化，如果项目主人想保留，改成画面告诉逻辑「现在屏幕里是哪几格」，由逻辑自己决定怎么走。

### 问界面要东西（选格子、选物品、选是或否）

- 原版：规则代码直接调用画布场景去开一个窗口或开始监听点击，并把「玩家选了以后做什么」写在回调里。选格子：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/Wand.java 第 169 行，含 execute()`。选物品：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java 第 98 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java 第 47 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java 第 85 行，含 sell()`。选是或否：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 131–132 行，含 execute()`。只是给一句话：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 738 行，含 actAscend()`。规则代码甚至直接找当前页面上挂窗口：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/rings/Ring.java 第 130 行`。
- 出现在哪些包：actors.hero、actors.mobs.npcs、items、items.bags、items.potions、items.rings、items.scrolls、items.wands、items.weapon.melee、items.weapon.missiles、levels.features、根目录下的散文件。
- 提议：归三个出口——「出口：请玩家选一个格子」「出口：请玩家选一件物品」「出口：请玩家选是或否」。窗口长什么样、背包怎么排，由界面决定；回调里的规则留在逻辑里，等答案回来再跑。规则在等答案的时候停在哪里，列在「待项目主人拍板的问题」里。

### 读界面的状态

- 原版：规则代码直接读界面控件里的静态变量：快捷栏里放了什么（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Item.java 第 489–499 行，含 updateQuickslot()`）；过场页的模式（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 238 行，含 create()`）；复活窗口开没开（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 440–443 行，含 saveAll()`）；选职业页记住的职业（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 142 行，含 init()`）。
- 出现在哪些包：actors.hero、items、items.wands、根目录下的散文件（其中 actors.hero 和 items.wands 里是往快捷栏里写）。
- 提议：这些都改成逻辑自己的状态或者开局时传进来的参数。快捷栏里有什么，由界面在需要时通过一个出口告诉逻辑。

### 记徽章

- 原版：规则代码在事件发生时调徽章类的判断方法：赢的时候 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 595 行，含 win()`；用附魔武器打死对方 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/weapon/enchantments/Death.java 第 48 行`；摔死 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/features/Chasm.java 第 97 行，含 heroLand()`。
- 出现在哪些包：actors.blobs、actors.buffs、actors.hero、actors.mobs、actors.mobs.npcs、items 及其子包、levels.features、根目录下的散文件。
- 提议：这不是越界。判断徽章是规则，规则调规则没问题。要拆出去的只有徽章类里的两样：达成以后「弹出来」和「出口：给玩家一句话」是同一类事（或者单独一个「出口：达成了一枚徽章」），存盘走存档的出口。见前面 `Badges.java` 一节。

### 存档的读写

- 原版分两层。第一层：角色、增益、道具、关卡这些规则类都实现「把自己写进一个键值容器」和「从容器恢复」这对方法，例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 106 行，含 storeInBundle()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 117 行，含 restoreFromBundle()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Journal.java 第 90 行`；容器是引擎提供的，它靠类名把对象还原出来（见后面的章节）。第二层：打开文件、写字节，只有根目录下的散文件在做——`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 412–413 行，含 saveGame()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 240–241 行，含 saveGlobal()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 116–117 行，含 save()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Bones.java 第 73–74 行，含 leave()`；删文件 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 553 行，含 deleteGame()`。
- 出现在哪些包：第一层在 actors 及其子包、items 及其子包、levels、plants、根目录下的散文件；第二层只在根目录下的散文件。
- 提议：第一层可以保留思路——规则类负责把自己变成一张只有数据的表、再从表恢复，这是规则的事；但容器不该靠类名反射，见下一节。第二层全部归平台服务，逻辑只说「这是一局的全部数据，请存起来」。什么时候存，由页面决定（原版是画布场景暂停时存，`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 333–340 行，含 pause()`）。

### 时钟

- 原版：规则代码直接读真实时间的地方是换层时判断是不是夜晚（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 256 行，含 switchLevel()`）；排行榜用时间戳当文件名（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 60 行，含 submit()`）。规则的「时间」是回合数，不是真实时间：每走一步累加的是行动消耗的回合（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 117–133 行，含 fixTime()`）。帧间隔只在关卡类里做装饰物的内部类里被读（例如 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/CavesLevel.java 第 252 行`），那些内部类提议归游戏画面。
- 出现在哪些包：根目录下的散文件。
- 提议：「现在几点」是平台服务的一个出口。规则的时间全用回合数，不读帧间隔；装饰物归画面以后，规则代码里就没有读帧间隔的地方了。

### 换页

- 原版：规则代码设置过场页的模式，然后调引擎换页：下楼梯 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/hero/Hero.java 第 716–717 行，含 actDescend()`；掉进裂缝 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/features/Chasm.java 第 73–80 行，含 heroFall()`；传送回入口 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/LloydsBeacon.java 第 138–142 行`；拿着护身符离开 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Amulet.java 第 79–83 行，含 showAmuletScene()`。
- 出现在哪些包：actors.hero、items、levels.features。
- 提议：归「出口：要换层了」「出口：这一局结束了」。规则把换层需要的数据准备好，页面决定放什么过场、然后换页。

### 读设置、报告错误

- 原版：开新局时读设置里的挑战模式（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 101 行，含 init()`）；规则代码出错时找应用入口报告（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/Blob.java 第 208 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Room.java 第 85 行`）。
- 出现在哪些包：actors.blobs、items.rings、levels、根目录下的散文件。
- 提议：设置在开局时作为参数传给逻辑；报告错误归平台服务的日志。

### 把格子换算成画面上的坐标

- 原版：规则代码为了把一个特效放到准确的位置，自己把格子换算成画面上的坐标：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java 第 118 行，含 sacrifice()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java 第 50 行，含 affectHero()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java 第 104 行，含 fx()`。关卡类里做装饰物的内部类也这么做（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/CavesLevel.java 第 256–259 行`）。
- 出现在哪些包：actors.blobs、items.wands、levels。
- 提议：归「出口：在某个格子上放一个特效」以后，坐标换算由画面做，规则只给格子；装饰物归画面以后，规则代码里不再需要坐标换算。

## 平台服务和内容数据在原版里的位置

这两部分是提议。下面写原版里对应的东西各在哪里、被谁怎么用。

### 存档

- 容器是引擎提供的。`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 37 行` 是一个键值容器，里面装的是一棵 JSON 对象（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 43 行`）。读一个对象的时候，它按别名表查出类名，再用反射造出对象（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 100–104 行`）；别名是游戏入口逐个登记的（登记的方法 `对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 344–346 行，含 addAlias()`，登记的地方 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 41–120 行`）。整个容器变成一行 JSON 文本写出去（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 332 行，含 write()`，第 335 行）。
- 规则类通过实现一个接口参与存档：把自己写进容器、从容器恢复（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundlable.java 第 20–24 行`）。
- 真正开文件、写字节的只有根目录下的散文件：一局游戏的存、读、删（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 363–420 行，含 saveGame()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 422–429 行，含 saveLevel()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 539 行，含 loadLevel()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 551 行，含 deleteGame()`）；徽章（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 215–241 行，含 loadGlobal()、saveGlobal()`）；排行榜（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 108 行，含 save()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 123 行，含 load()`）；遗骨（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Bones.java 第 41 行，含 leave()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Bones.java 第 81 行，含 get()`）。它们都是拿着安卓的应用对象去开文件（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 412 行，含 saveGame()`），应用对象是引擎的 `Game` 的一个静态字段（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 50 行`）。
- 什么时候存：画布场景暂停时（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 333–340 行，含 pause()`）、换层时（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/InterlevelScene.java 第 218 行，含 descend()`）、在游戏菜单里选了存盘退出（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndGame.java 第 100 行`）、离开关卡时（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Amulet.java 第 81 行，含 showAmuletScene()`）。

提议：规则类「把自己变成一张只有数据的表、再从表恢复」这件事留在逻辑；文件开在哪里、用什么格式归平台服务；按类名反射还原对象的做法换成显式的编号表；什么时候存由页面决定。

### 声音

- 引擎里有两个单例：音效（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/audio/Sample.java 第 31 行`，`load( String... assets )` 在第 69 行，`play( Object id, float leftVolume, float rightVolume, float rate )` 在第 121 行）和背景音乐（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/audio/Music.java 第 28 行`，`play( String assetName, boolean looping )` 在第 39 行，第 56 行拿应用对象去开音频文件）。两者都是直接包住安卓的播放器。
- 加载和开关在应用入口里（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 139–189 行`，含 `music()`、`soundFx()`）。
- 用的人有三种：规则代码放音效（见上一节）；画布场景放背景音乐（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 119–120 行，含 create()`），脚本统计其它页面也各放各的；按开关决定放不放（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 293–308 行`）。

提议：播放归平台服务；声音编号到文件的对应归内容数据；规则只通过出口报事件。

### 时钟

- 引擎每画一帧之前更新一次「现在几点」，并算出这一帧花了多久（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 193 行，含 onDrawFrame()`，第 199–202 行；`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/SystemTime.java 第 24–26 行，含 tick()`）；帧间隔存在一个静态字段里（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 76 行`，在第 290 行被赋值）。
- 用的人：画面和界面拿帧间隔做动画（脚本统计：effects、sprites、scenes、ui、windows 和引擎的画面类）；规则代码碰真实时间的地方：换层时直接读系统时钟判断是不是夜晚（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Dungeon.java 第 256 行，含 switchLevel()`，没有走引擎的时钟），排行榜拿时间戳当文件名（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Rankings.java 第 60 行，含 submit()`）。

提议：时钟归平台服务。规则的时间全用回合数。

### 随机数

- 引擎只有一套全局的随机数（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Random.java 第 23 行`），底下是 `Math.random()`（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Random.java 第 25–26 行，含 Float()`），没有种子。
- 规则代码到处在用：按权重挑装备（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Generator.java 第 245–246 行，含 randomArmor()`）、未鉴定物品的配对（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/ItemStatusHandler.java 第 51 行`）。
- 画面也在用同一套：关卡装饰物撒亮点（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/CavesLevel.java 第 258–259 行`）；规则代码用随机数调音效的音高（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Char.java 第 154 行，含 attack()`）。

提议：随机数归平台服务，但要能指定种子。规则用一个随机数源，画面和声音用另一个，这样同样的种子一定能得到同样的一局。原版里规则和画面调的是同一个随机数源，画面的调用会改变规则之后抽到的数（推测：只核对了两者调的是同一个静态类，没有验证实际的调用顺序）。

### 输入

- 引擎把触摸和按键做成两个事件源（`对应 pd.ignore/original/PD-classes 的 com/watabou/input/Touchscreen.java 第 30 行`、`对应 pd.ignore/original/PD-classes 的 com/watabou/input/Keys.java 第 33 行`），事件源是引擎自己的订阅机制（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Signal.java 第 22 行`，`dispatch( T t )` 在第 65 行）。可点的东西订阅触摸事件（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/TouchArea.java 第 31 行`，第 35 行），场景订阅按键（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Scene.java 第 27 行，含 create()`，第 28 行起处理返回键和菜单键）。
- 游戏代码里直接碰事件源的地方（脚本统计）：页面基类清空触摸的订阅者（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/PixelScene.java 第 140 行`）；窗口订阅返回键和菜单键（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/Window.java 第 102 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/Window.java 第 130–146 行`）。其余都是通过引擎的触摸区域间接触摸，例如点格子（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/CellSelector.java 第 75–93 行，含 onTouchDown()`）。

提议：输入归平台服务，向上只提供「指针按下、移动、抬起」和「按键」两种事件；画布和页面各自处理，规则不碰输入。

### 图片加载

- 引擎有两个缓存：把资源名变成位图（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/BitmapCache.java 第 41 行，含 get()`），把位图变成能画的纹理（`对应 pd.ignore/original/PD-classes 的 com/watabou/gltextures/TextureCache.java 第 92 行，含 get()`）。应用创建时把自己交给它们当上下文（`对应 pd.ignore/original/PD-classes 的 com/watabou/noosa/Game.java 第 93 行，含 onCreate()`，第 96 行）。用它们的是精灵、特效、场景、窗口和根目录下的散文件（脚本统计），规则代码不用。

提议：解码图片归平台服务，纹理的管理归游戏画面。

### 安卓和 Java 自带的类

原版代码除了用引擎，还直接 import 了安卓和 Java 自带的类。按 import 行统计（脚本），规则代码里也有，但其余都在游戏画面、界面和平台服务里。

- 规则代码：行动循环用安卓的稀疏数组存每个角色的编号 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 101 行`；一个关卡类直接调 OpenGL 的混合函数 `对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/HallsLevel.java 第 187–189 行`；护身符的规则代码调用存档时要接住 Java 的输入输出异常，`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Amulet.java 第 79–86 行，含 showAmuletScene()`。
- 游戏画面：特效直接调 OpenGL（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/effects/Flare.java 第 156–158 行`）；光晕特效用安卓的位图、画布、画笔画出一张图（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/effects/Halo.java 第 41–43 行`）。
- 界面：页面基类直接调 OpenGL（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/PixelScene.java 第 307–309 行`）；关于页用安卓的「意图」打开一个链接（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/AboutScene.java 第 71 行`）；窗口和页面调用存档时也要接住输入输出异常（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndGame.java 第 99–103 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 333–340 行，含 pause()`）。
- 平台服务：应用入口和设置类直接用安卓的应用、显示和设置接口（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/PixelDungeon.java 第 125–126 行，含 onCreate()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Preferences.java 第 43–48 行，含 get()`）；文字日志写安卓的系统日志（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/utils/GLog.java 第 41 行`，在 `i()` 里）。

提议：这些类在浏览器里都没有。按本文对平台服务的判断标准（换一个运行环境就得重写的代码属于平台服务），它们都该被平台服务包起来：稀疏数组换成普通容器（引擎自己带了一份不依赖安卓的实现，`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/SparseArray.java 第 23 行`）；OpenGL 调用换成画布的绘图接口；输入输出异常换成平台服务自己的错误报告，规则代码不再接这种异常。

### 内容数据

原版没有把游戏内容写成数据文件：仓库里除了 Java 源码、图片和声音，只有一个放应用名的字符串资源文件和说明文档（`对应 pd.ignore/original/pixel-dungeon 的 res/values/strings.xml 第 1–6 行`，文件清单是脚本核对过的）。下面这些表都写在 Java 类里。

- 资源路径表：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Assets.java 第 20 行`。
- 图集切图表：`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java 第 20 行`，每个常量是图集里一张小图的编号（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java 第 23–34 行`）。
- 文本：道具类里的字符串常量（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 44–51 行`）；死亡原因的模板（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ResultDescriptions.java 第 23–28 行`）。
- 药水、卷轴这类东西的名字、颜色、图标三张平行的表（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 55–84 行`）。
- 按深度出怪的表：每个深度一张权重表，表里写的是怪物的类（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java 第 69–175 行，含 mobClass()`），取的时候用反射造实例（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java 第 27–35 行，含 mob()`）。
- 各类物品的概率表（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Generator.java 第 79–177 行`）和类别枚举（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Generator.java 第 41 行`）。
- 房间类型和画房间代码的对应（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Room.java 第 52–69 行`），以及哪些房间算特殊房间（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Room.java 第 90–93 行`）。
- 挑战模式的编号（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Challenges.java 第 22–27 行`）。
- 徽章的说明和图编号（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/Badges.java 第 54–66 行`）。
- 每种关卡的地形贴图和水面贴图的文件名（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 333 行，含 tilesTex()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 337 行，含 waterTex()`）；地形的名字和说明是两个查找方法（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 887 行，含 tileName()`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 976 行，含 tileDesc()`；里面的写法推测是按地形编号分支，没有读方法体）。

提议：这些表搬到数据文件里。表里原来写类的地方改写成编号，「编号对应哪段代码」留在代码里的一张注册表上。注册表归逻辑还是归内容数据，列在「待项目主人拍板的问题」里。

## 待项目主人拍板的问题

这 17 条的取舍汇总在 [../roadmap.md](../roadmap.md) 的「还没定」里；定下来以后这里改写成结论。

下面的问题都没有替项目主人做决定，每个写了选项和各自的后果。排在前面的影响面大。

### 一、要不要立「平台服务」和「内容数据」这两个部分

- 都立：换运行环境时只重写平台服务；改内容时不动代码。代价是规则代码不能直接拿随机数和容器，要经过接口。
- 只立平台服务，内容数据并进逻辑：少一个部分，规则读表最直接。代价是图集坐标、文本和规则混在同一处，做编辑器或者多语言时要再拆一次。
- 只立内容数据，平台服务并进界面：内容可以先独立出来。代价是声音、存档、时钟跟页面绑在一起，画布要用图片解码时得绕界面。
- 都不立：只保留项目主人定的三部分，平台能力并进界面、表并进逻辑。代价是界面的体积和职责变大，换环境时界面要跟着改。

### 二、逻辑能不能直接调平台服务

- 能直接调（随机数、存档容器、时钟都算平台服务，逻辑可以直接用）：原版的规则代码几乎不用改结构。代价是规则依赖接口的具体实现，测试时要换实现。
- 全部走出口：逻辑只和自己声明的接口打交道。代价是每个能力都要多写一层转接。
- 折中：只读的能力（随机数、时钟）直接调，会留下痕迹的能力（存档）走出口。

上面的核对是按「逻辑可以直接用平台服务」做的；如果项目主人选「全部走出口」，用随机数和容器的规则文件要重新核对一遍。

### 三、规则等玩家回答时怎么停、怎么续

原版是把「回答以后做什么」写在窗口的回调里（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/potions/Potion.java 第 131–132 行，含 execute()`）。

- 沿用回调：写法最接近原版，移植时容易对照。代价是规则的流程被切成很多段，读代码时要跳着看。
- 规则停在「等回答」的状态，回答来了再从那里继续：流程写成一整段。代价是每个会等的地方都要存「等的是什么」，存档和读档要多考虑一种情况。
- 用语言自带的暂停恢复机制（例如 TypeScript 的异步函数）：流程写成一整段，也不用自己存状态。代价是规则的时间顺序不再完全由规则循环控制，自动跑一局做测试时要特别处理。

### 四、规则循环由谁驱动，要不要等动画

原版是画布场景每一帧调一步规则（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/GameScene.java 第 352 行`，在 `update()` 里），规则循环在轮到某个角色时看它的精灵走完没有，没走完就停下（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/Actor.java 第 192–197 行，含 process()`）；特效也有「放完再继续」的回调（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/wands/Wand.java 第 344–345 行，含 fx()`）。

- 由页面每一帧驱动，规则等动画：和原版一样，画面表现最贴近原版。代价是规则离不开画面，自动测试时要做一个假的画面。
- 由页面每一帧驱动，规则不等动画：规则一步算完，画面自己排队播放。代价是动画可能跟不上规则，需要画面决定是快进还是延迟。
- 规则自己按时间推进，画面只读结果：规则完全不依赖画面。代价是「玩家看到主角走到一半时怪物已经动了」这类错位要专门处理。

### 五、「把各部分连起来的代码」算哪一部分

- 算界面的一部分：页面启动时顺手把各部分接起来。代价是界面要知道所有部分的接口。
- 单独算一部分：依赖关系最清楚。代价是多一个部分，和项目主人定的划分不一样。
- 不算一部分，散在各处：少一个概念。代价是找不到「谁创建了逻辑」。

### 六、表示坐标、做数学运算的小工具算不算一部分

- 不算，谁都可以用（本文暂按这个写的）：最省事。
- 单立一部分，只许被用、不许用别人：规则最严，但要给它们起名字、定范围。

### 七、声音归平台服务，还是算游戏画面的一部分

- 归平台服务：声音和画布外的界面都能用。代价是画布里的音效要多经过一层。
- 归游戏画面：地牢里的音效和粒子一样由画面统一处理，规则只报事件。代价是页面上的声音（例如按钮的点击声）要另找地方。

### 八、文字日志算界面还是平台服务

- 算界面：日志显示在画布外，规则通过出口说话。
- 算平台服务：把「给玩家一句话」和「写系统日志」当成同一种能力的两个去向。代价是规则的话可能绕过页面直接显示。

### 九、关卡类里的装饰物搬到画面以后由谁创建、怎么按关卡挑

原版是关卡类自己带着装饰物的内部类，并提供一个往场景里加东西的方法（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/levels/Level.java 第 349–357 行，含 addVisuals()`）。

- 画面按关卡的编号查表创建：关卡类里不再有画面代码。
- 保留在关卡类里，但只允许在画面里调用：改动小。代价是关卡类仍然同时属于两个部分。

### 十、表里原来写类名的地方，改成编号还是保留类引用

- 改成编号，另有一张「编号到代码」的注册表：数据文件里没有代码。代价是加一种怪物要改两处。
- 保留类引用：加一种怪物只改一处。代价是数据文件离不开代码，没法单独编辑。

### 十一、存档格式怎么定

原版靠类名反射还原对象（`对应 pd.ignore/original/PD-classes 的 com/watabou/utils/Bundle.java 第 100–104 行`）。

- 沿用「每个类自己写存和读」，但对象里记编号不记类名：和原版对照最方便。
- 整局游戏的状态做成一张纯数据的大表，统一存读：存档代码集中。代价是每加一个状态都要改大表。
- 要不要兼容原版的存档文件：兼容的话，玩家可以带着进度过来；不兼容就不用管类名和别名的对照。

### 十二、换层的规则要不要从过场页搬回逻辑

- 搬回去（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/scenes/InterlevelScene.java 第 207–229 行，含 descend()` 那一段）：规则不依赖页面。代价是过场动画和生成交替的节奏要重新安排。
- 留在过场页：和原版一样。代价是换层这一步没法在没有页面的场合测试。

### 十三、「屏幕外的怪物直接跳到新位置」保不保留

原版是看精灵在不在画面上决定的（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/actors/mobs/Mob.java 第 187–191 行`）。

- 保留，由画面告诉逻辑屏幕里有哪些格子：表现和原版一样。代价是逻辑要读一个来自画面的信息。
- 不保留，所有怪物都一步步走：逻辑完全不依赖画面。代价是屏幕外的怪物多了会多做无意义的动画（画面可以自己选择不画）。

### 十四、快捷栏里放了什么，算界面的状态还是一局游戏的状态

原版把它存在界面控件里，并且跟着存档走（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 258 行`、`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/ui/QuickSlot.java 第 283 行`），规则代码也去读它（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/items/Item.java 第 489–499 行，含 updateQuickslot()`）。

- 算一局游戏的状态，由逻辑保管，界面只显示：存档自然，规则可以直接读。代价是界面的一个偏好被算进了游戏规则。
- 算界面的状态：逻辑不读它。代价是存档时界面要单独交出这一项，读档时再单独恢复。

### 十五、「界面可以调用所有部分」这条要不要收紧

原版的窗口直接改一局游戏的总状态（`对应 pd.ignore/original/pixel-dungeon 的 src/com/watabou/pixeldungeon/windows/WndGame.java 第 77–81 行`）。

- 不收紧：页面做起事来最方便。
- 收紧成「界面只能调逻辑公开的入口，不能直接改逻辑的状态」：规则只从固定的几个入口被触发。代价是要为每个入口多写一层。

### 十六、`ItemStatusHandler.java` 的线索不成立，是否同意它整份归逻辑

- 同意：不用拆。
- 不同意：请指出担心的具体行，再按行核对。

### 十七、引擎源码的路径和任务说明不一致

任务说明里引擎源码在 `pd.ignore/original/PD-classes/src/com/watabou/`，实际克隆下来的仓库里没有 `src` 这一层，源码直接在 `pd.ignore/original/PD-classes/com/watabou/`。本文的引用按实际路径写。

- 按实际路径：引用现在就能核对。
- 说明里的路径需要改：请项目主人确认以后交给核对工具。

## 例外清单是怎么核对的

上面的「例外文件」一列和附录不是凭印象写的。做法是：写一个脚本，读游戏代码每一个源文件的 import 行，把 import 进来的每个类按本文提议的归划分成某一部分，再和这个文件自己所在的部分对照；只要 import 了按调用规则不该用的部分，就记下来。记下来的文件全部出现在划分表的「例外文件」一列里，并且在附录里逐个列出它 import 了什么、按正则哪些行像是属于别的部分。附录里的行号是正则找出来的，类别名只是帮助阅读，没有逐行核对；读源码核实过的行号写在正文里。

这种做法有看不到的地方，靠读代码补上：同一个包里的类不写 import，脚本看不到（例如关卡基类里的装饰物、出怪表、物品生成表、按类名找画房间代码的表）；用通配符 import 的只按那个包的默认划分算；只 import 了规则允许的类、但方法体里做着别的部分的事的文件（例如过场页里的换层规则、界面控件里的存档数据和瞄准规则），脚本不标，是读代码时发现的。补上的文件都写在「混在一起的文件怎么拆」里。

引擎代码用同样的脚本核对了一遍，被标出的只有引擎的应用类（它 import 了纹理缓存的类）。引擎代码没有 import 任何游戏代码的类，这一点脚本也核对了。

最后说明核对时的两个口径。第一，「逻辑」这一行对「平台服务」那一格按「可以」算，原因写在「哪部分可以调用哪部分」里；所以直接用随机数和存档容器的规则文件没有被列出来，它们直接用平台服务的地方写在「规则代码直接去调画面、声音、界面、存档的各种方式」里。第二，安卓和 Java 自带的类没有单独算一部分，脚本按它们的性质归到最接近的部分（系统日志归平台服务，位图和 OpenGL 归游戏画面），只在判断一个文件有没有越界时用到；原版代码直接用这些类的地方列在「安卓和 Java 自带的类」里。
