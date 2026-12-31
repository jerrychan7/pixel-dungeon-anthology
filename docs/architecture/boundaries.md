# 架构骨架：分哪几部分、哪部分可以 import 哪部分、目录怎么分

状态：已定。这是现在的架构。

## 这份文档只定到包这一层

本文只做三件事：把原版的代码分成五个部分，规定哪部分可以 import 哪部分，给出新仓库的目录和这五个部分的对应。每一部分对应原版的哪些「包」，下文都点名了。包是 Java 源码的目录，写出来的每个包都能点开核对。

文件一级的依赖不在这里定。每搬一个单元之前，先在 `docs/research/<变体>/` 写好它的[调研文档](../conventions/documentation.md#写调研)。里面要写清：上游怎么实现，这个单元要用到的类各属于哪一部分，越界的地方怎么拆。

搬运时如果发现是调用规则本身不对，回来改本文；只是某个文件怎么拆的问题，不回来改。

## 五个部分各管什么

先说两个词。「调用」就是 import：一部分 import 了另一部分，就算调用了它。「对外接口」是逻辑自己声明的一组接口，逻辑用它们通知画面和界面「发生了什么」、请玩家做选择、请求平台服务（存档、随机数、时钟、声音这些依赖运行环境的代码，下面单独说）。接口里只说发生了什么，不说怎么画、怎么响、窗口长什么样；事件可以带粒子个数、颜色、音量这类表现用的参数，照原版的数值给，规则不读它们。对外接口由界面那一层实现，启动时交给逻辑；只通知、不需要回答的，也可以是逻辑公开的一个 `Signal`，由界面登记监听者。

原版的代码不是按这些边界写的。规则包里到处是直接改精灵（角色和物品在画面上的形象）、放特效、弹窗口、读写文件的代码；画面的包里有切图表（记录一张拼起来的大图里哪个位置是哪个小图）；界面的包里有规则和存档。所以下面「原版里的包」说的是一个包主要归哪一部分，不是说包里的每个类都干净。哪个类里有哪种越界、怎么拆，留给各单元的调研文档。

### 游戏逻辑

管规则：地图怎么生成，轮到谁行动，移动、攻击、伤害怎么结算，物品和技能有什么效果，怪物怎么挑目标，一局游戏要记住哪些状态。不管怎么画、放什么声音和特效、窗口怎么弹、文件存在哪里。把画面、声音、窗口全部拿掉，算出来的结果一点不变，这样的代码就是逻辑。

- 可以 import：内容数据（切图表、文本、数值这些可以写成表的东西），只读。画面、界面、平台服务都不 import，只通过对外接口跟它们打交道。
- 被谁 import：画面、界面。
- 原版里的包：[actors](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/) 和它的子包 [actors.blobs](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/)、[actors.buffs](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/)、[actors.hero](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/)、[actors.mobs](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/)、[actors.mobs.npcs](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/)；[items](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/) 和它的子包 [items.armor](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/)、[items.armor.glyphs](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/)、[items.bags](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/)、[items.food](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/)、[items.keys](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/)、[items.potions](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/)、[items.quest](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/)、[items.rings](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/)、[items.scrolls](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/)、[items.wands](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/)、[items.weapon](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/)、[items.weapon.enchantments](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/)、[items.weapon.melee](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/)、[items.weapon.missiles](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/)；[levels](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/) 和它的子包 [levels.features](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/)、[levels.painters](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/)、[levels.traps](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/)；[plants](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/)、[mechanics](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/)。引擎的 [utils](/pd.ignore/original/PD-classes/com/watabou/utils/) 包里的寻路 [PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java) 也对应这里。
- 根包（[com.watabou.pixeldungeon](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/) 这一层本身，不在任何子包里的那些类）里记一局游戏的进度、记录和统计的类也归逻辑：[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java)、[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java)、[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java)、[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java)、[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java)、[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java)、[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java)。

### 游戏画面

专指画布里的地牢。画布是网页上用 canvas 画图的那一块，和界面的分工见[技术选型](../architecture/tech-stack.md)。画布用 WebGL2 画，实现只在 `src/render/webgl2/` 里，画面的其余代码只依赖画图接口，见[画图接口和它的实现](renderer.md)。画面管地形、雾、角色和物品的图怎么画、怎么动，粒子特效，镜头的移动和缩放，把画布上的点击换算成地牢里的格子。不管规则怎么算，不管画布以外的按钮、窗口、文字，不管文件怎么存。

- 可以 import：逻辑（只调它对外公开的方法）、平台服务、内容数据（只读）。不 import 界面。
- 被谁 import：界面。逻辑不直接 import 它，只通过对外接口通知它。
- 原版里的包：[sprites](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/)（切图表 [ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java) 除外，它归内容数据）、[effects](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/) 和它的子包 [effects.particles](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/)；[scenes](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/) 包里画地牢的 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java) 和点格子用的 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java)；根包的 [DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java)、[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java)。引擎里对应的是画图的包：[glscripts](/pd.ignore/original/PD-classes/com/watabou/glscripts/)、[gltextures](/pd.ignore/original/PD-classes/com/watabou/gltextures/)、[glwrap](/pd.ignore/original/PD-classes/com/watabou/glwrap/)、[noosa](/pd.ignore/original/PD-classes/com/watabou/noosa/)、[noosa.particles](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/)、[noosa.tweeners](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/)。

### 界面

专指画布以外的页面和交互，用 HTML 和 CSS 做。管标题页、选职业页、过场页（换层、通关这类切换时显示的页面），设置和背包这些窗口，工具栏、状态栏、文字日志，以及页面之间怎么切换。不管画布里画什么，不管规则怎么算。

- 可以 import：其余四个部分都可以，内容数据只读。
- 被谁 import：没有谁。逻辑和画面都不 import 界面。
- 原版里的包：[scenes](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/)（`GameScene`、`CellSelector` 除外）、[ui](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/)、[windows](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/)；根包的 [Chrome.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Chrome.java)（按窗口类型取边框的图）。引擎里对应 [noosa.ui](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/)。

### 平台服务

把依赖运行环境的能力包起来的代码：存档文件的读写、随机数、时钟、声音、触摸和按键、图片解码。它不管游戏规则，也不管任何显示出来的东西长什么样。换一个运行环境就得重写的代码，属于平台服务。

- 可以 import：只 import 自己。不 import 逻辑、画面、界面，也不读内容数据。
- 被谁 import：画面和界面直接 import；逻辑不直接 import，只通过对外接口。
- 原版里的位置：游戏代码里没有单独的包。根包的 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java)（应用入口，管设置的读写和声音的开关）和 [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java)（设置的存取）直接用安卓的接口；打开和写入存档文件的代码散在 `Dungeon`、`Badges`、`Rankings`、`Bones` 里。引擎里对应 [input](/pd.ignore/original/PD-classes/com/watabou/input/)、[noosa.audio](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/)、[noosa](/pd.ignore/original/PD-classes/com/watabou/noosa/) 包里的应用类 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java)（接收触摸和按键、更新时钟），和 [utils](/pd.ignore/original/PD-classes/com/watabou/utils/) 包里的存档容器 [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java)、随机数 [Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java)、时钟 [SystemTime.java](/pd.ignore/original/PD-classes/com/watabou/utils/SystemTime.java)、图片解码 [BitmapCache.java](/pd.ignore/original/PD-classes/com/watabou/utils/BitmapCache.java)。

### 内容数据

可以写成表、不必写成代码的东西：切图表，界面和道具的文本，每种深度出什么怪的表，物品生成的概率表，物品和怪物的数值。它不含任何计算和流程。只改它，改变的是「游戏里有什么」，不改变「游戏怎么算」。

每一项内容数据用稳定的编号标识（编号以后不改）；代码里保留一张编号到代码的注册表，不靠类名去查。存档里记编号，以后做插件也靠编号认东西。

- 可以 import：谁也不 import。数据不执行。
- 被谁 import：逻辑、画面、界面，只读。平台服务不读。
- 原版里的位置：没有单独的包。图片和声音文件在原版的 [assets](/pd.ignore/original/pixel-dungeon/assets/) 目录里；表都写在类里，散在各个包：根包的 [Assets.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Assets.java)（资源文件名）、[Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java)（挑战模式的编号和名字）、[ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java)（死亡原因的文本），[sprites](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/) 包的 `ItemSpriteSheet`，[actors.mobs](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/) 包的 [Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java)（按深度出怪的表），[items](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/) 包的 [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java)（物品生成的概率表）。道具和地形的名字、说明这类文本也散在各自的规则类里。
- 物品、怪物、状态、地形的名字和说明，还有怪物和物品的数值，是例外：名字和说明跟着使用它的代码走，放在同一目录的 `i18n/` 里，见[多语言怎么做](i18n.md)；数值照原版写在类里。原版已经集中成一张表的文本，和出怪、物品生成这类概率表，仍然归内容数据。

### 不归任何一部分的小工具

表示坐标和矩形的类、做数学运算的函数、格式化字符串的函数，不归五个部分里的任何一个。它们放在公共目录里，谁都可以用；它们自己不 import 任何一部分。多语言的取词函数和当前语言也在这里，见[多语言怎么做](i18n.md)。原版在两个 `utils` 包里：

- 引擎的 [utils](/pd.ignore/original/PD-classes/com/watabou/utils/)：[Point.java](/pd.ignore/original/PD-classes/com/watabou/utils/Point.java)、[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java)、[Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java)、[GameMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/GameMath.java)、[ColorMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/ColorMath.java)、[SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java)、[Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java)、[Callback.java](/pd.ignore/original/PD-classes/com/watabou/utils/Callback.java)、[Signal.java](/pd.ignore/original/PD-classes/com/watabou/utils/Signal.java)。
- 游戏的 [utils](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/)：[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java)、[BArray.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/BArray.java)。
- 同在这两个包里、但不属于小工具的几个类，各归各的：引擎的 `PathFinder`、`Bundle`、`Random`、`SystemTime`、`BitmapCache`，游戏的 `GLog` 两头都沾，写安卓系统日志的那一半不移植，把文字发给文字日志窗口的那一半由对外接口代替；引擎的 [BitmapFilm.java](/pd.ignore/original/PD-classes/com/watabou/utils/BitmapFilm.java) 对应画面，[Highlighter.java](/pd.ignore/original/PD-classes/com/watabou/utils/Highlighter.java) 对应界面。

## 哪部分可以 import 哪部分

行是调用方，列是被调用方。「只走对外接口」是不允许直接 import，只允许调用逻辑自己声明的对外接口。

| 调用方 ↓ 被调用方 → | 游戏逻辑 | 游戏画面 | 界面 | 平台服务 | 内容数据 |
| --- | --- | --- | --- | --- | --- |
| 游戏逻辑 | 允许 | 只走对外接口 | 只走对外接口 | 只走对外接口 | 允许，只读 |
| 游戏画面 | 允许 | 允许 | 不允许 | 允许 | 允许，只读 |
| 界面 | 允许 | 允许 | 允许 | 允许 | 允许，只读 |
| 平台服务 | 不允许 | 不允许 | 不允许 | 允许 | 不允许 |
| 内容数据 | 不允许 | 不允许 | 不允许 | 不允许 | 允许 |

第一张图只画允许接上的方向（箭头从调用方指向被调用方），没画出来的方向都不允许；内容数据只读。

```mermaid
flowchart LR
  U[界面] --> R[游戏画面]
  U --> L[游戏逻辑]
  U --> S[平台服务]
  U --> C[(内容数据)]
  U --> A[src/agent]
  A --> L
  A --> C
  R --> L
  R --> S
  R --> C
  L --> C
```

逻辑不直接 import 画面、界面和平台服务，只通过对外接口；第二张图是对外接口：

```mermaid
flowchart LR
  L[游戏逻辑] -->|调用| O(["对外接口（逻辑声明，外面实现）"])
  O -->|通知| R[游戏画面]
  O -->|通知、问玩家| U[界面]
  O -->|请求存档、随机数、时钟| S[平台服务]
  U -.->|实现，启动时交给逻辑| O
```

表改了，两张图也要跟着改。

关键的几格：

- 逻辑 → 画面、界面：不允许。原版的规则代码直接改精灵、放特效、弹窗口；现在改成只通过对外接口说「发生了什么」「要问玩家什么」。对外接口里的命令和事件只用普通数据（能写成 JSON 的对象），不传函数，也不传界面对象。对外接口有哪几个，等第一次搬运时按需要列出，写进那个单元的调研文档。
- 逻辑 → 平台服务：不允许直接 import，只走对外接口。随机数、时钟、存档的接口都由逻辑声明，启动时外面把实现交给逻辑。这样同一份规则既能接真的文件，也能接内存里的假存档和固定种子的随机数来测试。逻辑的测试文件和 `src/logic/testing/` 可以直接 import 平台服务，因为它们和启动入口一样，要把实现交给逻辑。
- 画面、界面 → 逻辑：允许，但只调逻辑对外公开的方法，不直接读写它内部的数据。画地牢要读地图和角色的状态；玩家点了画布或按钮，要把这一下变成给逻辑的命令。
- 画面 → 界面：不允许。工具栏、状态栏是画布外面的 HTML，画布里的代码不去创建它们。
- 界面 → 画面：允许。界面把画布摆到页面上，需要时调它的方法。
- 平台服务：画面和界面可以直接 import，逻辑只通过对外接口；它自己不 import 任何部分，也不读内容数据。原版的引擎就是这个样子：游戏代码到处 import 引擎，引擎的源码不 import 任何游戏代码。运行时引擎按类名造对象，那些类名是游戏事先登记给它的，这属于存档的细节，留给调研文档。
- 内容数据：逻辑、画面、界面都能读，平台服务不读；它自己不 import 任何部分，因为数据不执行。

## 目录骨架

每个目录只允许 import 下表「只允许 import」一列列出的目录，和上面的调用规则一致。

| 目录 | 放哪一部分 | 对应原版的包 | 只允许 import |
| --- | --- | --- | --- |
| `src/logic/` | 游戏逻辑 | actors 及其子包、items 及其子包、levels 及其子包、plants、mechanics，和上面点名的根包里的类 | `src/content/`、`src/shared/` |
| `src/agent/` | 不算一部分，见[下面](#srcagent让-ai-读局面和下命令) | 没有对应 | `src/logic/`、`src/content/`、`src/shared/` |
| `src/render/` | 游戏画面（画布） | sprites、effects 及其子包，scenes 里的 GameScene 和 CellSelector，DungeonTilemap、FogOfWar | `src/logic/`、`src/platform/`、`src/content/`、`src/shared/` |
| `src/ui/` | 界面（HTML 与 CSS） | scenes（除 GameScene、CellSelector）、ui、windows、Chrome | 全部都可以 |
| `src/platform/` | 平台服务 | PixelDungeon、Preferences 里用安卓接口的部分；引擎的 input、noosa.audio、Game 和 utils 里的几个类 | 只 `src/shared/` |
| `src/content/` | 内容数据 | assets 目录，和上面点名的几张表与文本 | 只 `src/shared/` |
| `src/shared/` | 公共小工具，不算一部分 | 引擎和游戏两个 utils 包里的小工具 | 谁也不 import |
| `src/wiki/` | 打包时生成 wiki 页面的代码，和浏览器里做搜索的脚本，不算一部分 | 没有对应 | `src/logic/`、`src/content/`、`src/shared/`、`src/platform/`，`src/render/` 里只有 `sprites/mob-specs.ts`，`src/ui/` 里只有各目录的 `i18n/` |

- 测试文件挨着被测的代码放，文件名以 `.test.ts` 结尾，和现在的做法一样。
- 逻辑的测试文件和 `src/logic/testing/` 还可以 import `src/platform/`。`src/logic/testing/` 放测试共用的代码，只有测试文件和它自己可以 import 它。
- `scripts/` 放检查工具和打包插件；`scripts/play/` 是在命令行里玩游戏的工具。
- `src/wiki/` 只有 `scripts/` 里生成 wiki 和 wiki 链接表的代码（`scripts/wiki.plugin.ts`、`scripts/wiki-links.plugin.ts` 和 `scripts/wiki/`）可以 import，别的部分不 import 它。它的浏览器脚本（`src/wiki/layout/client.ts`）打进产物时不许带 `src/logic/`、`src/render/`、`src/content/` 下的模块、wiki 页面的组件和 `node_modules/` 里的包，打包会检查。见[内置 wiki](wiki.md)。
- `src/ui/` 各目录的 `i18n/` 里只有文字，讲界面的几页要和游戏用同一套按钮和窗口的名字，所以可以 import。样式表当文本读，只取有名字的变量，不算 import。
- 启动入口（原来的 `src/app/`）并进 `src/ui/`：把界面挂到网页上的代码算界面的一部分。

## src/agent/：让 AI 读局面和下命令

`src/agent/` 不是上面五个部分之一，不对应原版的任何代码。它做的事是：收一条短命令，替玩家一步步操作到出现意外为止，返回发生了什么，并把结果写成文字。浏览器里的页面函数和命令行都用它。

- 可以 import：游戏逻辑、内容数据、公共小工具。不 import 画面、界面、平台服务，也不用 `window`、`document` 和计时器；需要外面做的事（推进一帧、回答问题、存档、看时间）写在它自己声明的 `Port` 接口里，由使用它的一方实现。读地图只经 `GameQueries.known()`，给 AI 什么信息只在那一处决定。
- 被谁 import：界面和 `scripts/play/`。游戏逻辑、画面、平台服务、内容数据、公共小工具、`src/wiki/` 都不 import 它。
- `src/agent/testing/` 只给测试用。它和 `src/agent/` 的测试文件可以 import `src/logic/testing/` 和 `src/platform/`。`scripts/play/` 可以 import `src/logic/testing/`。

## 本文不写的事

文件一级的依赖、代码行号、逐个文件的清单、脚本统计出来的数字，都不写。它们留给各单元的调研文档和提交信息。

文件一级的划分和其余细节问题，等写各单元的调研文档时再定；这份文档只定到包这一层。
