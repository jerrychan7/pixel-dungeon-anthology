# 文档

本目录只写现在成立的事实、规则和做法。当时的现状、量出来的数字、改动历史写在 Git 提交信息里。

目录划分与写法见 [conventions/documentation.md](conventions/documentation.md)。

| 文件 | 一句话 |
|---|---|
| [conventions/documentation.md](conventions/documentation.md) | 哪些内容进文档、哪些进提交信息；目录、文件名和决定怎么写 |
| [conventions/references.md](conventions/references.md) | 引用怎么写：Markdown 链接的路径、片段、标题锚点，核对规则与查询命令；调研文档怎样才算指到一个成员 |
| [conventions/testing.md](conventions/testing.md) | 测试怎么写：放在哪、适应代码的写法、覆盖注释 |
| [conventions/ui-testing.md](conventions/ui-testing.md) | 界面测试怎么加，在无头 Chrome 里查位置、遮挡、滚动条和换行；这套环境查不了什么 |
| [conventions/java-to-typescript.md](conventions/java-to-typescript.md) | Java 搬到 TypeScript 时容易写错的地方：重载、数值、数组和映射、集合、类名和随机数 |
| [conventions/workflow.md](conventions/workflow.md) | 工作流程与约定：分工、汇报、提交与推送、子代理、产物放置、质量门 |
| [porting/README.md](porting/README.md) | 移植清单与覆盖率：生成、状态与查询命令，清单里有什么，声明怎么写，`status` 怎样核对已移植、已验证的条目有没有被调研文档指到 |
| [porting/manual.md](porting/manual.md) | 移植的手工补充：排除理由、数据表 diff 记录、交互与流程核对、行为验证说明 |
| [operations/porting-a-unit.md](operations/porting-a-unit.md) | 移植一个单元的步骤：选单元、写并审调研文档、移植、写测试、对抗审核、汇报与提交 |
| [operations/writing-wiki.md](operations/writing-wiki.md) | 写 wiki 的一个分类：改哪些文件、数怎样取、草稿怎样写、怎样运行和检查 |
| [operations/releasing.md](operations/releasing.md) | 检查、发布和回退：分支规则，什么事件触发检查和部署，怎样打版本标签，GitHub 上要设置什么 |
| [operations/translating.md](operations/translating.md) | 给一个游戏做多语言的步骤：盘点文字、术语表、移植时写词条、配译文、整合、字体、走查，和每一步容易错的地方 |
| [architecture/tech-stack.md](architecture/tech-stack.md) | 用什么写，界面怎么分 |
| [architecture/boundaries.md](architecture/boundaries.md) | 架构骨架：分哪几部分、哪部分可以 import 哪部分、目录怎么分（只定到包） |
| [architecture/i18n.md](architecture/i18n.md) | 多语言怎么做：译文放在哪、键、参数、取词时机、存档、检查、译名、迁一个目录的步骤 |
| [architecture/renderer.md](architecture/renderer.md) | 画图接口和它的实现：接口的约定、模块边界、换一种画法要做什么、WebGL2 怎样实现每种画面效果 |
| [architecture/wiki.md](architecture/wiki.md) | 内置 wiki 的设计：页面清单、数值从代码里怎样取、怎样生成、测试、分工 |
| [architecture/wiki-interface-guide.md](architecture/wiki-interface-guide.md) | wiki 里讲游戏界面的几页怎么做，界面上每样东西是什么、点了会怎样，放几页，标编号的图怎样做，说明怎样和代码保持一致 |
| [architecture/wiki-looks.md](architecture/wiki-looks.md) | wiki 的三种外观：为什么用同一份 HTML，读者怎样换、存在哪里，样式表怎样分，改样式要守的规则 |
| [architecture/wiki-seo.md](architecture/wiki-seo.md) | wiki 的搜索引擎优化，还没有实现：已定的做法，每次打包自动查的全部规则，每个页面的标题和描述，次序，只有使用者能做的事 |
| [research/shared-tools.md](research/shared-tools.md) | 共享小工具的原版行为：`Point`、`PointF`、`Rect`、`Graph`、`Signal`、`Callback`、`BArray` 各成员做什么、容易写错的地方 |
| [research/random-and-math.md](research/random-and-math.md) | 随机数、颜色与数学运算、稀疏数组、时钟的原版行为：`Random`、`ColorMath`、`GameMath`、`SparseArray`、`SystemTime`，以及网页版怎么放、怎么拆 |
| [research/bundle.md](research/bundle.md) | 存档容器的原版行为：`Bundle`、`Bundlable` 怎么读写各种数据、怎么恢复对象、出错时返回什么，以及网页版怎么放、怎么拆 |
| [research/log-and-text.md](research/log-and-text.md) | 文字日志与字符串工具的原版行为：`GLog`、`Utils`，以及网页版怎么放、怎么拆 |
| [research/content-tables.md](research/content-tables.md) | 资源文件名、挑战模式、结局文本、物品切图编号四张表：`Assets`、`Challenges`、`ResultDescriptions`、`ItemSpriteSheet`，谁在用、哪些值不能改 |
| [research/path-finding.md](research/path-finding.md) | 寻路：算步数、选下一步、逃跑，`PathFinder` 谁在用、怎么用 |
| [research/terrain-statistics-subclass.md](research/terrain-statistics-subclass.md) | 地形编号和标志位、本局统计、子职业：`Terrain`、`Statistics`、`HeroSubClass`，以及 Java 枚举在 TypeScript 里怎么写 |
| [architecture/logic-core.md](architecture/logic-core.md) | 规则代码的共同写法：导入的先后、通知画面、全局状态、命名、编号 |
| [research/remixed-plugins.md](research/remixed-plugins.md) | Remixed 的插件系统：覆盖规则、脚本在哪些时机被调用、能访问什么、安全限制、接口稳不稳定 |
| [architecture/plugins.md](architecture/plugins.md) | 插件系统：已定的方向、现有代码哪里合适哪里冲突、建议的结构和次序、还没定的事 |
| [research/actors-and-buffs.md](research/actors-and-buffs.md) | 回合调度、角色和状态：`Actor`、`Char`、`Buff`、`FlavourBuff`、`Burning`、`Frost` |
| [research/levels-and-rooms.md](research/levels-and-rooms.md) | 关卡、房间与画房间的工具：`Level`、`RegularLevel`、`PrisonLevel`、`Room`、`Painter`，生成次序、标志数组、视野、存档 |
| [research/items-base.md](research/items-base.md) | 物品基类、背包、地上的物品堆、按概率造物品：`Item`、`EquipableItem`、`Heap`、`Dewdrop`、`Generator`、`Bag`、`Key`、`Food` |
| [research/hero.md](research/hero.md) | 英雄的行动、每回合流程和职业：`Hero`、`HeroClass` |
| [research/mobs-and-npcs.md](research/mobs-and-npcs.md) | 怪物的行为和任务角色：`Mob`、`Bestiary`、`NPC`、`Ghost`、`Imp` |
| [research/weapons-and-armor.md](research/weapons-and-armor.md) | 武器和护甲的基类：`KindOfWeapon`、`Weapon`、`MeleeWeapon`、`MissileWeapon`、`Armor`、`ClassArmor` |
| [research/wands-rings-scrolls-potions.md](research/wands-rings-scrolls-potions.md) | 法杖、戒指、卷轴、药水的基类：`Wand`、`Ring`、`RingOfElements`、`Scroll`、`InventoryScroll`、`Potion` |
| [research/dungeon-and-badges.md](research/dungeon-and-badges.md) | 一局游戏的状态、换层、存档和徽章：`Dungeon`、`Badges` |
| [research/blobs-and-plants.md](research/blobs-and-plants.md) | 气体、火、井水和植物：`Blob`、`Fire`、`WellWater`、`Plant` |
| [research/logic-to-view-calls.md](research/logic-to-view-calls.md) | 原版的规则代码怎样调用画面、界面和平台，网页版用哪组对外接口代替 |
| [research/noosa-scene-graph.md](research/noosa-scene-graph.md) | 引擎的场景树、动画、镜头和粒子怎样工作 |
| [research/buffs-list.md](research/buffs-list.md) | 除基类以外的全部具体状态：怎样叠加、每回合做什么、存什么 |
| [research/mobs-list.md](research/mobs-list.md) | 普通怪物各自和基类不同的行为 |
| [research/bosses.md](research/bosses.md) | 五个首领和它们的部件，以及和首领关卡的配合 |
| [research/npcs-list.md](research/npcs-list.md) | 店主、铁匠、魔杖匠、镜像、鼠王、蜜蜂等角色和任务 |
| [research/rules-in-windows-and-scenes.md](research/rules-in-windows-and-scenes.md) | 写在窗口和场景里的规则：买卖、领奖、重铸、复活、开局、换层、到达结算、快捷栏。 |
| [research/weapons-armor-list.md](research/weapons-armor-list.md) | 具体的近战武器、投掷武器和护甲 |
| [research/enchantments-and-glyphs.md](research/enchantments-and-glyphs.md) | 全部武器附魔和护甲刻印 |
| [research/wands-list.md](research/wands-list.md) | 具体的法杖，以及弹道 `Ballistica` 和视野 `ShadowCaster` |
| [research/rings-list.md](research/rings-list.md) | 具体的戒指，以及外观分配 `ItemStatusHandler` |
| [research/scrolls-potions-list.md](research/scrolls-potions-list.md) | 具体的卷轴和药水 |
| [research/blobs-plants-traps-list.md](research/blobs-plants-traps-list.md) | 具体的气体、植物、陷阱和门、草丛、深渊等地物 |
| [research/painters-list.md](research/painters-list.md) | 全部房间画师和取随机数的次序 |
| [research/levels-list.md](research/levels-list.md) | 各层、首领层和特殊楼层，以及 `Patch` |
| [research/misc-items-list.md](research/misc-items-list.md) | 其余物品：任务物品、食物、钥匙、背包和各种工具 |
| [research/belongings-and-records.md](research/belongings-and-records.md) | 随身物品 `Belongings` 和遗骨、排行榜、存档摘要、日志的记录 |
| [research/input.md](research/input.md) | 按键和触摸事件怎样排队、分发 |
| [research/sprites-and-effects.md](research/sprites-and-effects.md) | 角色和物品的精灵、各种特效、关卡装饰粒子和气体的画法 |
| [research/html-ui.md](research/html-ui.md) | HTML 界面：各个页面和界面件显示什么、读哪些数据、调用哪些入口 |
| [research/html-windows.md](research/html-windows.md) | HTML 界面：全部窗口 |
| [research/game-scene.md](research/game-scene.md) | 地牢画面：镜头、图层、点格子、地砖、迷雾、血条，事件由谁处理 |
| [research/common-logic-parts.md](research/common-logic-parts.md) | 各类共用的逻辑文件：登记表、事件、等待、问题、重置，对应原版哪些代码 |
| [research/audio.md](research/audio.md) | 声音和背景音乐：在哪里放，音量、音高和左右声道，网页版怎样放 |
| [research/original-behavior-issues.md](research/original-behavior-issues.md) | 原版行为的问题汇总：按后果分三张表，编号供用户决定改不改 |
| [research/i18n.md](research/i18n.md) | 多语言调研：现状、上游仓库的做法和现成译文、类型推导耗时、中文字体 |
| [licenses.md](licenses.md) | 发布物里别人的代码、素材、译文、字体和依赖各用什么许可，发布时要一起给出什么 |
| [roadmap.md](roadmap.md) | 接下来要做的事 |
| [research/version-1-9-2a.md](research/version-1-9-2a.md) | 原版从 1.9.1 到 1.9.2a 改了什么、对应哪些代码、怎样分工，依据是官方安装包的字节码 |
| [research/existing-wikis.md](research/existing-wikis.md) | 现有的像素地牢 wiki 和四个同类游戏的 wiki 是什么样的，和我们逐类页面对照，建议、说法不同的地方和各站许可 |
| [research/seo-libraries.md](research/seo-libraries.md) | 搜索引擎用的标签、结构化数据、站点地图、检查和预览图，哪些用第三方库、哪些自己写，试用结果；改用 SolidJS 组件以后怎样，Astro 这类框架值不值得换；谷歌、必应、Yandex、百度、Naver、Seznam 各有什么要求 |
| [research/variants.md](research/variants.md) | 原版以外各变体移植前的调研：来历、和原版的差距、移植阻碍、许可、工作量和建议的次序 |
| [drafts/sharing-code.md](drafts/sharing-code.md) | 草稿，没有定：几个游戏怎样共用代码，讨论过的各种做法和问题、判断的标准、目录和步骤的倾向 |
| [drafts/original-vs-espd.md](drafts/original-vs-espd.md) | 草稿，没有定：按功能对照原版和 espd，哪些一样、哪些不同、难点在哪里 |
