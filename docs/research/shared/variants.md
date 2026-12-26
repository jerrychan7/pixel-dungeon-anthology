# 各变体移植前的调研

本文记移植原版以外的几个游戏之前要知道的事：各自从哪里来、和原版差多少、我们现有的代码哪里挡路、许可有什么疑点。结论只来自阅读源码和 Git 记录，没有编译、没有运行过任何一个变体。

本文里的行数、比例和工作量只对应 [upstream.lock.json](../../../upstream.lock.json) 钉住的提交，另有标明的除外。插件系统不在本文范围：本项目打算怎么做见[插件系统怎么做](../../architecture/plugins.md)，Remixed 现有的插件系统见 [Remixed Dungeon 的插件系统](../technical/remixed-plugins.md)。

## 对照

比较的方法：

- 文件数和行数数的是 `.java` 文件的全部行。原版包括引擎 `PD-classes`，是 571 个文件、68278 行。
- 「相同代码行」的算法：去掉注释、`package`、`import`、空行和只有括号的行，文件名相同的两个文件按行取交集（不看先后次序），相同的行数除以变体的行数。改了名的类算作不相同；`break;` 这类到处都有的行算作相同。所以它只能用来比较各变体之间的远近。
- 工作量以移植原版为 1，都是估算，没有实测依据。

| | espd | YAPD | Remixed | Sprouted | Shattered |
|---|---|---|---|---|---|
| 钉住的提交 | `a370e2d7` | `8cfaed92` | `b2a2e03d` | `5eaf51d7` | `0fbf411d` |
| 来历 | Sprouted 的简单版，引入了 Shattered 0.6.0 的代码 | 原版 1.7.5 | 原版 1.7.1c，后来合入 1.7.2 | 原版 1.7.5 加 Shattered 0.2.4c | 原版，长期独立发展 |
| Java 文件 / 行 | 1004 / 120393 | 673 / 98043 | 1035 / 111279（只数 `src/main`），另有 Lua | 872 / 124659 | 1324 / 235589 |
| 和原版的相同代码行 | 约 23% | 约 44% | 约 20% | 约 26% | 约 12% |
| 地图大小 | 随关卡变化，很多层是 48×48 | 32×32 | 随关卡变化，默认 32×32 | 默认 48×48 | 随关卡变化 |
| 关卡生成 | Shattered 式的 Builder、Room、Painter | 和原版一样切分矩形 | Java 生成器、JSON 固定地图和 Lua 脚本并用 | 和原版一样切分矩形 | Builder、Room、Painter |
| 中文 | 自带 | 没有 | 自带简体和繁体 | 没有 | 自带 |
| 许可疑点 | 部分素材和字体来源不明 | 新增图片和配乐没有逐个文件的来源 | 素材没有单独的许可，音乐来自多个署名者 | 没有查证素材 | 没有查证素材 |
| 工作量（估算） | 1.3～1.5 | 0.8～1.0，不含翻译 | 2～2.5 | 没有单独估 | 没有估 |

各列的工作量算法不完全一样，只适合看大小关系。

## espd

### 来历

第一个导入代码的提交 `2a7c60d4` 里的包名是 `com.github.dachhack.sprout`，也就是 Sprouted；[README](/pd.ignore/espd/README.md) 自称是简单版的 Sprouted PD，支持多语言。提交记录里有引入 Shattered 0.6.0 的一段（提交 `9fdd0fdb` 起）。钉住的提交是上游的最终版。

和三个相关游戏的相同代码行（算法同上）：对 Sprouted 约 65%，对 Shattered 约 24%，对原版约 23%。

### 独有内容

相对原版有宠物、神器、露水、推箱子关卡、城镇、矿洞和额外的首领。子职业仍是原版那 8 个，见 [HeroSubClass.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/HeroSubClass.java#HeroSubClass)，没有天赋。文本放在 `.properties` 里，只有英文和中文，中文只缺个别键。

### 移植阻碍

按从重到轻：

1. 变体之间怎样共用代码还没定（见 [roadmap.md](../../roadmap.md#还没定)），现有的规则代码只按一个游戏写。下面「所有变体都会遇到的阻碍」一节列出具体文件。
2. 地图大小跟着关卡走：[Level.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/Level.java#setSize) 在建关卡和读档时设宽高。我们的 [LevelGrid.ts](../../../src/logic/levels/LevelGrid.ts) 固定 32×32，相邻格子的偏移和标志数组的长度都由它算出，很多文件直接用这几个常量。
3. 关卡生成换了一套：[RegularLevel.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/RegularLevel.java#build,initRooms) 先排房间（`builders/`），再画格子（`painters/`、`rooms/`）。我们的 [RegularLevel.ts](../../../src/logic/levels/RegularLevel.ts) 和画师基本用不上。
4. 内容多，能照搬的规则代码少：和原版同名文件的相同代码行，`actors` 约两成，`items` 不到两成，`levels` 约一成。

引擎是内嵌在源码里的 `com.watabou`，和原版同一套。没有编译过；构建用的是旧版 Gradle 插件和已经停用的 jcenter 仓库。

### 许可

- 仓库根的 [LICENSE](/pd.ignore/espd/LICENSE) 是 GPLv3。
- Java 文件里没有版权声明，而它的前身 Sprouted 的文件保留着 Oleg Dolya 的声明。移植时要按来源补上。
- MP3 音效和原版逐字节相同。PNG 图片没有一张和原版或 Sprouted 逐字节相同，是重新压缩过还是改过，没有查证。
- [AboutScene.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/AboutScene.java#L41-L42) 把美术记给 Watabou，音乐记给 Cube_Code。没找到单独的素材许可。
- `game.ogg` 和 `pixelfont.ttf` 的来源和授权没有查到，建议先不用。

### 阶段

1. 定共用代码的办法，地图大小改为跟着关卡走，原版测试全部通过。
2. 新的关卡生成，第 1～5 层能走通。
3. 基础战斗、物品、神器，主线各层和存读档。
4. 露水、宠物、城镇和特殊层。
5. 额外的首领、矿洞和结局。
6. 设置、帮助窗口、中英文本，处理素材授权。

## YAPD

指 Yet Another Pixel Dungeon。下文的代码路径都在 `pd.ignore/YetAnotherPixelDungeon/` 下。

### 来历

底子是原版 1.7.5，不是 1.9.1：拿它最早导入代码的提交 `09db3df` 对照原版的两个版本，只在 1.7.5 里出现的代码行约有一半能在它里面找到，只在 1.9.1 里出现的几乎找不到。没找到并入其他变体的记录。钉住的版本是 0.3.4。

### 独有内容

- 命中改为按双方数值的比例掷骰，计入距离和周围的空地；护甲从减法改成按比例削减。见 [Char.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/actors/Char.java#hit,absorb:296-299)。
- 饥饿改成一个饱食度数值，并影响回血，见 [Satiety.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/actors/buffs/special/Satiety.java#Satiety)。
- 物品的升级上限是 +3，诅咒用负数表示，见 [Item.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/items/Item.java#upgrade:360-368,curse:401-409)。
- 主线 31 层，每 6 层一个首领，每 5 层一家商店，见 [Dungeon.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/Dungeon.java#newLevel,shopOnLevel,bossLevel)。
- 药草炼药取代了植物，另有多档难度。
- 转职书的类还在，但没找到任何生成它的地方，等于停用了转职。
- [README](/pd.ignore/YetAnotherPixelDungeon/README.md) 写着只重做了第一个和第四个首领的战斗，其余以后再做。

### 移植阻碍

按从重到轻：

1. 规则和物品大半重写，我们的 `src/logic/actors`、`src/logic/items` 多数不能直接用。
2. 两个游戏怎样放在一起，见下面「所有变体都会遇到的阻碍」。
3. 没有中文，给玩家看的文字直接写在代码里，译文要自己做。条数没有查证。
4. 存档文件名和原版相同，见 [Dungeon.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/Dungeon.java#L424-L434)，两个游戏的存档必须分开放。
5. 房间类型靠反射调用画师（[Room.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/levels/Room.java#L74-L90)），要像原版那样换成登记表。

地图尺寸仍是 32×32（[Level.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/levels/Level.java#WIDTH,HEIGHT)），关卡生成仍是递归切分矩形（[RegularLevel.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/levels/RegularLevel.java#initRooms,split)），这两处改动不大。

### 许可

- 代码是 GPLv3（[LICENSE.txt](/pd.ignore/YetAnotherPixelDungeon/LICENSE.txt)）。
- MP3 和原版逐字节相同，PNG 有不到一半相同，其余图片和全部 OGG 配乐是新的或改过的。
- [AboutScene.java](/pd.ignore/YetAnotherPixelDungeon/app/src/main/java/com/consideredhamster/yetanotherpixeldungeon/scenes/AboutScene.java#L45-L73) 列了画师，配乐署名 Jivvy，但没有逐个文件的来源，也没有单独的授权说明。发布前要核实。

### 工作量和阶段

工作量 0.8～1.0 的算法：和原版不同的代码行数除以原版的行数，约 0.8；相同的行按一到两成的核对成本再加约 0.1。不含翻译，也不含让两个游戏共存的一次性改造。

阶段：定共用代码的办法并把存档分开 → 战斗、属性、状态 → 物品和炼药 → 怪物和首领 → 关卡差异 → 界面和素材 → 中文和通关验证。

## Remixed

以后会移植。下文的代码路径都在 `pd.ignore/remixed-dungeon/` 下。

### 来历

首批源码（提交 `842286d30`）的 `AndroidManifest.xml` 写着 1.7.1c，之后合入原版 1.7.2（提交 `3ce26c254`），个别物品和怪物取自 1.7.5。没找到合入 1.9.1 的记录，所以不能把它当成「1.9.1 加改动」。

### 独有内容

- 9 个职业（[HeroClass.java](/pd.ignore/remixed-dungeon/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/actors/hero/HeroClass.java#HeroClass)，比原版多精灵、死灵法师、豺狼人、牧师、医生），13 个子职业（[HeroSubClass.java](/pd.ignore/remixed-dungeon/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#HeroSubClass)）。
- 关卡由 [Dungeon.json](/pd.ignore/remixed-dungeon/RemixedDungeon/src/main/assets/levelsDesc/Dungeon.json) 描述，有城镇、蜘蛛巢、冰洞、墓地等原版没有的区域和一批固定地图。
- 法术、宠物、炼金、尸体、饰品、国际象棋等系统。
- 一部分怪物、物品、状态、法术用 Lua 写在 `scripts/` 下；怪物、关卡、精灵另有 JSON 描述。
- 能用 mod 覆盖资源和脚本。

### 上游在大改

钉住的版本里 Lua 是补充。上游 `master` 到提交 [`0024350`](https://github.com/nyrds/remixed-dungeon/tree/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f)（2026-12-22）比钉住的版本多两千个左右的提交，Java 大批改写成了 Lua：

| 提交 | `src/main` 的 Java 文件 / 行 | `scripts/` 的 Lua 文件 / 行 |
|---|---|---|
| `b2a2e03d`（钉住） | 1035 / 111279 | 178 / 约 1.5 万 |
| `0024350` | 519 / 约 9.4 万 | 692 / 约 4.0 万 |

它自己也在做网页版（TeaVM）。`0024350` 里的 [HTML_PORT_PLAN.md](https://github.com/nyrds/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/HTML_PORT_PLAN.md) 记着开不了新游戏，原因之一是 Lua 靠反射调用 Java 类。

### 移植阻碍

按从重到轻：

1. 要钉哪个版本。钉现在的版本会很快和上游脱节；跟新版则 Lua 是主体。
2. Lua。脚本用 `luajava.bindClass` 直接调用 Java 的类（例如 [commonClasses.lua](/pd.ignore/remixed-dungeon/scripts/lib/commonClasses.lua)），能碰规则、界面和声音。两种做法：
   - 在网页里用解释器直接运行它的脚本：官方内容和第三方 mod 走同一个兼容层；要给脚本用到的每个 Java 类写适配层，还要处理 Lua 的整数、协程、错误定位和速度。
   - 把脚本改写成 TypeScript：有类型、好测试；失去 mod 兼容，上游每次更新都要重写。

   建议是第一种（还没定），见[建议的结构](../../architecture/plugins.md#建议的结构)。解释器的速度没有实测。
3. 按我们的分层，规则代码不能直接调画面。原版部分已经有对外接口（见 [logic-to-view-calls.md](../original/logic-to-view-calls.md)），Lua 脚本里的调用要另外处理。
4. 存档是压缩过的 JSON，按 Java 类名恢复对象，并夹带 Lua 数据；代码还用了注解和 Lombok。我们可以自定存档格式，不兼容旧档。
5. JSON 描述的字段要逐个对照 Java 里的默认值。
6. 多个线程和界面任务队列要改成单线程。

钉住的版本里，`luaj`、`teavm`、`wiki-data` 三个子模块目录是空的，当前检出不能直接编译。广告、内购、统计和调试用的网页服务不需要移植。

### 许可

- 代码是 GPLv3（[LICENSE.txt](/pd.ignore/remixed-dungeon/LICENSE.txt)）。例外：[sunfish.lua](/pd.ignore/remixed-dungeon/scripts/stuff/chess/sunfish.lua) 标 BSD，[serpent.lua](/pd.ignore/remixed-dungeon/scripts/lib/serpent.lua) 和 [SClientLua.java](/pd.ignore/remixed-dungeon/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/networking/SClientLua.java#L17) 标 MIT。
- 素材没有单独的许可。[strings_not_translate.xml](/pd.ignore/remixed-dungeon/RemixedDungeon/src/main/res/values/strings_not_translate.xml) 把音乐署给 Cube_Code、Misaerit、GILSIDISY，音效里有来自 Freesound 的，都没写许可；`HiFiDLC/` 的音乐署 Shinori's Team，也没写许可。公开发布前要问作者，或者先不带新增的音乐。
- 第三方 mod 的数量、活跃程度和授权没有查证。

### 工作量和阶段

工作量 2～2.5 的算法：钉住版本的 Java 行数约是原版的 1.6 倍，Lua 再加约 0.2 倍，扣掉能和原版共用的部分，加上适配层和测试。要兼容 mod 或跟上游新版，估计在 3 倍以上，把握很低。

规则、内容和界面建议单独一套，引擎、画图和平台服务和原版共用：它改到了职业、宠物、法术这些核心类，在原版代码上加分支会损害已经做完的原版。

阶段：

1. 定钉哪个版本、Lua 怎么处理、素材授权。
2. 读 JSON 的怪物、精灵、关卡，城镇里能走动。
3. 原有四个职业走通原版各区域。
4. 法术、宠物、炼金和新增的职业。
5. 新增的区域和首领，可以通关。
6. 任务角色、国际象棋、界面和多语言。
7. mod 支持。

## Sprouted

没有单独调研，只查了和 espd 有关的部分。

- [WelcomeScene.java](/pd.ignore/SproutedPixelDungeon/src/com/github/dachhack/sprout/scenes/WelcomeScene.java#L22) 写明版本 0.4.1 基于 Shattered 0.2.4c 和原版 1.7.5。
- 默认地图是 48×48（[Level.java](/pd.ignore/SproutedPixelDungeon/src/com/github/dachhack/sprout/levels/Level.java#L126-L127)）。
- 代码是 GPLv3（[LICENSE.txt](/pd.ignore/SproutedPixelDungeon/LICENSE.txt)）。
- 做 espd 不需要先做 Sprouted：两者的关卡生成不同，Sprouted 的那套到了 espd 会被换掉。本来就打算发布 Sprouted 时，先做它才划算。

## Shattered

没有单独调研，只查了和 espd 有关的部分。

- 地图大小随关卡变化（[Level.java](/pd.ignore/shattered-pixel-dungeon/core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/levels/Level.java#setSize)），关卡生成是 `levels/builders/`、`rooms/`、`painters/` 三部分，另有原版没有的天赋系统。
- 代码是 GPLv3（[LICENSE.txt](/pd.ignore/shattered-pixel-dungeon/LICENSE.txt)）。
- 做 espd 不需要先做 Shattered：两者相同的代码行不到三成，钉住的 4.0.3 又比 espd 引入的版本新很多。写 espd 的关卡生成时可以拿它对照，以 espd 的源码为准。

## 所有变体都会遇到的阻碍

第一个变体要把下面这些做掉，和选哪一个无关：

- [class-ids.ts](../../../src/logic/class-ids.ts) 的类编号是原版的类名和包名，表里只放一个游戏的类。
- [HeroClass.ts](../../../src/logic/actors/hero/HeroClass.ts) 是固定的四个职业。
- [DungeonSaves.ts](../../../src/logic/DungeonSaves.ts) 按职业决定存档文件名，不区分游戏；版本号只写进存档，读档时不核对。
- 规则代码的全局状态只为一个游戏设计，向画面报告的事件（[GameEvent.ts](../../../src/logic/GameEvent.ts)）要为新内容增加。

## 移植次序

**还没定。** 下面是建议：

1. 定共用代码的办法。
2. 存档按游戏分开，读档时核对版本。
3. 地图大小跟着关卡走，原版测试全部通过。
4. 移植 espd。
5. 移植 Remixed。

下一个移植哪个，建议 espd；也可以先做 YAPD。

| | 理由 | 反对理由 |
|---|---|---|
| 先做 espd | 可变大小的地图和 Shattered 式的关卡生成以后还用得上；自带中文；上游已是最终版 | 工作量更大；第一个变体就要同时改共用方式、地图大小和关卡生成，出了差异不容易找原因 |
| 先做 YAPD | 工作量更小；地图和关卡生成沿用原版做法；第一个变体只需要解决两个游戏怎样放在一起 | 它的规则是独有的，做完很难用到别的变体上；没有中文；转职停用、部分首领没重做 |
