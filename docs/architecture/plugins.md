# 插件系统怎么做

状态：定下来的只有[「已定」一节](#已定)的几条。其余内容是建议，或者还没定。代码里还没有插件系统。Remixed 的插件系统见 [Remixed Dungeon 的插件系统](../research/technical/remixed-plugins.md)。

本文的两个说法：

- 核心接口：游戏提供给插件调用的那一套函数和插件可以实现的函数。
- 兼容层：让 Remixed 的 Lua 脚本能在本项目里运行的代码，它把脚本调用的 Remixed 类和方法转成对本项目代码的调用。

## 已定

- 要有插件系统，主推用 JavaScript 或 TypeScript 写插件。
- Lua 只用来兼容 Remixed 已有的插件。
- 以后会移植 Remixed。

## 现有代码里可以直接用的部分

- 类有稳定的字符串编号和登记表，存档记编号不记类名（[class-ids.ts](../../src/logic/class-ids.ts#fillClassIds,idOfClass)、[classes.ts](../../src/logic/classes.ts#fillClasses,classOf)、[Bundle.ts](../../src/platform/Bundle.ts#Bundle)）。
- 规则发给画面和界面的事件、向玩家提的问题都是普通数据（[GameEvent.ts](../../src/logic/GameEvent.ts)、[questions.ts](../../src/logic/questions.ts#Question)）。
- 界面的窗口用一个栈管理（[window-stack.ts](../../src/ui/windows/window-stack.ts)），加一种「照插件给出的表来画」的窗口不需要改这个栈。窗口内容的类型 [WindowData](../../src/ui/game-session.ts#WindowData) 要加一项。
- 随机数、时钟、存档从一个入口交给规则代码（[outside.ts](../../src/logic/outside.ts#connect)）。插件取随机数也必须走这里，否则同一种子结果不能复现。

## 现有代码里和插件冲突的部分

### 规则代码和画面分开

[架构骨架](boundaries.md)规定规则代码只通过对外接口通知画面。Remixed 的脚本有一部分直接操作精灵、特效和窗口。兼容层要把这些调用翻成事件和问题，翻不了的就支持不了。

### 规则同步执行

一个角色行动时要当场返回结果（[Actor.ts](../../src/logic/actors/Actor.ts#process)），界面也直接查询规则状态（[GameQueries.ts](../../src/logic/GameQueries.ts)）。所以插件函数必须当场返回。把插件单独放进 Worker（浏览器的后台线程）做不到这一点，因为和 Worker 通信是异步的。嵌在页面里的解释器可以当场返回，同时把插件和页面隔开，见[三种运行方式](#三种运行方式)。

把整套规则和插件一起放进 Worker 也能让两者之间保持同步，但界面对规则的直接查询都要改成异步。

### 一个页面只有一套内容

一局游戏的状态放在静态字段里，例如 `Dungeon` 和 `Actor`。按变体整套换内容没有问题，在一局里混装两套同名的内容不行。

### 写死的内容清单

这些地方只认现有的内容，插件新增不了：

| 内容 | 位置 |
|---|---|
| 要登记的包 | [register-all.ts](../../src/logic/register-all.ts#packages) |
| 类编号表：一次换上整张表，不能追加 | [class-ids.ts](../../src/logic/class-ids.ts#fillClassIds) |
| 职业 | [HeroClass.ts](../../src/logic/actors/hero/HeroClass.ts#HeroClass) |
| 粒子的种类 | [GameEvent.ts](../../src/logic/GameEvent.ts#ParticleName) |
| 窗口的种类 | [game-session.ts](../../src/ui/game-session.ts#WindowData) |
| 精灵：不认识的名字会抛错 | [create-char-sprite.ts](../../src/render/sprites/create-char-sprite.ts#createCharSprite) |

其中有些是联合类型，类型检查靠它查出漏写。给插件开口子时另开运行时的登记入口，不把现有的类型放宽成任意字符串。

### 地图大小是常量

地图固定是 32×32（[LevelGrid.ts](../../src/logic/levels/LevelGrid.ts#WIDTH,HEIGHT,LENGTH)），很多文件直接用这几个常量。

### 存档

- 文件名只按职业区分（[DungeonSaves.ts](../../src/logic/DungeonSaves.ts#GAME_FILES,DEPTH_FILES)），两个变体或者两套插件会互相覆盖。
- 存档里写了版本号（[writeGame](../../src/logic/DungeonSaves.ts#writeGame)），读档时不核对。
- 类编号不带来源，例如 `actors.mobs.Acidic`，两个来源可以重名。
- 读到不认识的编号时恢复结果是 `null`（[Bundle.ts](../../src/platform/Bundle.ts#restore)）。怪物会被悄悄跳过，物品堆、植物、气体和背包里的物品会让读档抛错（[Level.ts](../../src/logic/levels/Level.ts#restoreFromBundle)、[Bag.ts](../../src/logic/items/bags/Bag.ts#restoreFromBundle)）。

### 素材和文字

- 贴图和声音在打包时生成（[vite.config.ts](../../vite.config.ts)），没有运行时载入外部素材的入口。
- 词条的键由类型检查核对，插件的词条需要另一条运行时的取词入口。
- 像素字体按版本库里的词条切子集（[字体文件](tech-stack.md#字体文件)），插件带来的文字可能不在子集里。

### 页面没有内容安全策略

游戏页 [original/index.html](../../original/index.html) 没有声明 Content Security Policy。直接在页面里运行别人的 JavaScript，它能读写这个网站的全部数据，包括存档。

## 建议的结构

以下都是建议，没有定。

- 底下做一套核心接口，JavaScript 和 TypeScript 插件直接用它。
- Lua 兼容层架在核心接口上面，随移植 Remixed 一起做。
- 核心接口按本项目的分层来设计，不照抄 Remixed 的类和方法。
- 来源不明的插件放进嵌在页面里的解释器运行。直接在页面里运行只给随游戏发布、审过代码的插件。
- 移植 Remixed 时直接运行它较新版本的 Lua 脚本，不改写成 TypeScript。这样官方内容和第三方插件走同一个兼容层，兼容层是否好用由官方内容先验证。代价是兼容层要在移植 Remixed 内容之前就基本可用。

## 建议的次序

以下是建议。下一个移植哪个变体还没定。

1. 定几个变体怎样共用代码。
2. 存档按游戏分开，并核对版本。
3. 地图大小改成跟着关卡走，原版的测试全部通过。
4. 移植下一个变体。建议 espd，也可以先做 YAPD（Yet Another Pixel Dungeon），两者的理由和反对理由见[移植次序](../research/shared/variants.md#移植次序)。
5. 移植 Remixed，同时做核心接口和 Lua 兼容层。

这个次序里插件接口排得靠后，理由是现在只有原版一个例子，提前抽象容易抽错。

## 兼容层的优先次序

以下是建议。依据是[第三方插件的情况](../research/technical/remixed-plugins.md#第三方插件的情况)。

不为第三方插件单独立一项大工作。移植 Remixed 自带内容时，保住插件的文件格式和 `RPD` 公用库，再拿现有插件当验收样本：

1. Maze、Conundrum、Faith：主要是地图、JSON 和图片，脚本很少，最便宜，适合检验文件格式。
2. Remixed Additions：直接绑定 Java 类的地方集中在一个公用文件里，适合检验 `RPD` 接口够不够用。
3. Remixed RPG：原作者近一年还提交过，但它牵涉窗口和背包。
4. The epic dungeon：内容和代码量都最大，只作参考，不承诺完整支持。

前两项随移植 Remixed 一起做，后两项等有玩家要求、或者前两项证明花费不大时再决定。不承诺兼容任意 Java 类。

反对这个建议的理由有两面。一面是应当多做：Remixed 自带内容用的是同一套 Lua 和 `RPD`，只要完整移植 Remixed，这套接口本来就要做，故意收窄省不了多少。另一面是一点不做：插件很少、原作者大多不再改、没有许可、接口还在变，不如把时间用在别处。本项目要不要完整运行 Remixed 自带的 Lua，对这个建议影响最大。

## 三种运行方式

三种方式都没有实测过，表里的快慢是按它们的工作方式推测的。

| 运行方式 | 速度 | 和页面是否隔开 | 能否当场返回 | 适合 |
|---|---|---|---|---|
| JavaScript 直接在页面里运行 | 最快 | 否 | 能 | 随游戏发布、审过代码的插件 |
| JavaScript 在解释器里运行（例如编译成 WebAssembly 的 QuickJS） | 较慢 | 是 | 能 | 来源不明的 JavaScript 插件 |
| Lua 在解释器里运行（例如 wasmoon 或 fengari） | 较慢 | 是 | 能 | Remixed 的脚本 |

「是」只说明插件代码拿不到页面里的对象。插件能做什么，还取决于核心接口交给它什么：兼容层如果让脚本改任意状态，脚本就能改坏存档。解释器和页面之间每调用一次都要转换数据，插件函数在每回合里被调用很多次时开销多大，要实测才知道。

## 移植下一个变体时顺手做

以下是建议。这些改动不做插件也用得上。

- 存档按游戏分开（分库或者分文件名），记下游戏和内容版本，读档时先核对。最好在玩家有更多存档之前做，以后改需要迁移旧存档。
- 内容编号带上来源。已经写进存档的旧编号用别名对应到新编号（[addAlias](../../src/platform/Bundle.ts#addAlias)）。
- 读到不认识的内容时明确告诉玩家，不悄悄丢掉，也不只是抛错。
- 地图大小跟着关卡走。espd 就有 48×48 和 48×39 的层（[ThiefBossLevel](../../pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/ThiefBossLevel.java#L78)、[DragonCaveLevel](../../pd.ignore/espd/app/src/main/java/com/github/epd/sprout/levels/DragonCaveLevel.java#L548)）。
- 写死的内容清单，移植时碰到哪一张改哪一张，让它按变体整套选。不预先全部改掉。

## 还没定

- 下一个移植哪个变体。
- [建议的结构](#建议的结构)、[建议的次序](#建议的次序)和[兼容层的优先次序](#兼容层的优先次序)里的建议。
- 插件怎样打包、安装、启用，多个插件怎样决定优先级。
- 只替换素材和数据、不带脚本的插件要不要先做。

## 还不知道

- 官方清单和 GitHub 以外还有没有 Remixed 插件，各插件的发布包里有没有许可声明。
- 现有插件在 Remixed 新版本上能不能正常运行。
- 解释器在本项目里的实际速度和增加的下载体积。
- 插件陷入死循环时怎样打断。
- 插件自己的状态怎样和存档、读档配合。
