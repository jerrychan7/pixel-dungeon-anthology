# Remixed Dungeon 的插件系统

本文依据的是 [NYRDS/remixed-dungeon](https://github.com/NYRDS/remixed-dungeon/tree/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f) 的提交 `0024350`（2026-12-22）。下文的链接都指向这个提交。它不是 [upstream.lock.json](../../../upstream.lock.json) 钉住的提交，见[和本仓库钉住的提交差在哪里](#和本仓库钉住的提交差在哪里)。

Remixed 把插件叫做 mod，本文写「插件」。下文的「脚本」指插件和游戏自带的 Lua 文件。

## 插件由什么组成

插件是一个文件夹，里面放要替换或新增的资源：图片、声音、JSON、Lua 脚本、译文。插件不能带 Java 代码。文件夹里要有 `version.json`。玩家拿到的发布包是压缩包，安装时解压，步骤见[官方 wiki 的安装说明](https://wiki.nyrds.net/doku.php?id=en:rpd:mods)。

游戏自带的内容也用同一套文件表达，仓库根的 [scripts](https://github.com/NYRDS/remixed-dungeon/tree/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/scripts) 目录就是自带的脚本。

## 安装和覆盖规则

- 读一个资源时，先在启用的插件目录里找同名文件，找到就整个用它，找不到才读游戏自带的（[ModdingMode.getInputStream](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/android/java/com/nyrds/util/ModdingMode.java#L291-L306)）。
- 列一个目录时，自带的文件名和各插件的文件名合在一起（[listResources](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/android/java/com/nyrds/util/ModdingMode.java#L197-L245)），所以插件新增的文件会出现。
- 可以同时启用多个插件，排在前面的优先（[setModStack](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/util/ModdingBase.java#L134-L150)）。这项功能是提交 `c22de43fde`（2026-12-19）加的。
- 译文表不是整个文件替换：按插件的次序从低到高逐个读入，同一个键后读的覆盖先读的（[StringsManager](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/android/java/com/nyrds/platform/util/StringsManager.java#L181-L195)）。
- `scripts/services` 下的文件插件盖不掉。文件名含 `accessories` 或 `banners` 的资源，只有启用的插件全在代码里写死的可信名单上才能替换（[isModdingAllowed](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/android/java/com/nyrds/util/ModdingMode.java#L308-L315)）。
- 版本兼容检查只有一张写死的表，给三个官方插件规定了最低版本（[minModVersion](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/util/ModdingBase.java#L45-L68)），开局和读档时不够新就报错（[Dungeon.reset](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/Dungeon.java#L417-L423)）。别的插件不检查。
- 网页版不支持插件（[HTML_PORT_PLAN.md](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/HTML_PORT_PLAN.md#L486-L487)）。

## 存档

- 切换排在最前面的插件时，当前进度复制到以原插件命名的存档目录，再取出新插件名下的进度（[WndModStack](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/windows/WndModStack.java#L176-L192)、[copySaveToSlot](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/android/java/com/nyrds/platform/storage/SaveUtils.java#L136-L144)）。只改变下面几层时不切换。
- 游戏文件里记了插件名。读档时插件名对不上只记一条异常日志，照常读（[Dungeon](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/Dungeon.java#L1091-L1097)）。
- 读档时构造不出来的对象变成 `null`（[Bundle](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/utils/Bundle.java#L272-L278)，调试版本改为抛错）。怪物列表跳过 `null`（[Level](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/levels/Level.java#L796-L800)），玩家看不到任何提示。别的种类的对象缺失时会怎样，没有查证。

## 插入点

插入点指游戏的 Java 代码里调用脚本的位置。下表的脚本数是 `scripts/` 下对应子目录的 Lua 文件数；另有公用库 `lib/` 和几个零散目录没有列出。

| 脚本的种类（脚本数） | 什么时候调用，能改什么 | 代码位置 |
|---|---|---|
| 物品 228，附魔和刻印 21 | 使用、装备、投掷、拾取、攻击和防御；返回值决定伤害、价格、可选的动作 | [CustomItem](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/items/CustomItem.java#L56-L625) |
| 怪物 90，NPC 29 | 行动、受伤、死亡、移动、对话、买卖价格；返回值可以替换伤害和命中数值，也可以接管攻击 | [Char](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/actors/Char.java#L335-L440)、[Mob](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/actors/mobs/Mob.java#L505-L575) |
| AI 20 | 每次行动、受伤 | [MobAi](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/ai/MobAi.java#L46-L100) |
| 状态 62 | 附着、每回合、解除、图标、外观 | [Buff](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/actors/buffs/Buff.java#L90-L202) |
| 法术 45 | 能否施放、施放的效果、说明 | [Spell](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/mechanics/spells/Spell.java#L65-L305) |
| 陷阱 20 | 踩到时触发 | [Trap](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/levels/objects/Trap.java#L284-L315) |
| 地图上的物件 13 | 踩、碰、推、烧、每回合；能否通行、是否挡视线 | [CustomObject](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/levels/objects/CustomObject.java#L30-L195) |
| 气体 15，植物 9 | 气体和植物各自的效果 | [blobs](https://github.com/NYRDS/remixed-dungeon/tree/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/scripts/blobs)、[plants](https://github.com/NYRDS/remixed-dungeon/tree/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/scripts/plants) |
| 关卡 21 | 生成整层地图；固定地图和层间连接用 JSON 写 | [CustomLevel](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/levels/CustomLevel.java#L74-L155)、[ScriptedLevel](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/levels/ScriptedLevel.java#L40-L50) |
| 职业 14 | 攻击、防御、受伤、速度、回复 | [HeroClass](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/pixeldungeon/actors/hero/HeroClass.java#L427-L520) |
| 窗口 41 | 脚本给出一张描述布局的表，Java 照表画窗口 | [ScriptedWindow](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/pixeldungeon/windows/ScriptedWindow.java#L134-L300) |
| 全局服务 | 每次画面更新、切换场景模式、点击格子（脚本可以把点击拦下） | [Scene](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/watabou/noosa/Scene.java#L60-L114) |

职业、怪物、关卡等的属性还有很大一部分写在 JSON 里。音效和特效由脚本直接调用引擎的类。上表列的调用大多挂在某一个物品、角色或职业自己的脚本上；有没有对所有伤害都生效的入口，没有查证。

## 脚本能调用什么

脚本用 luaj 的 `luajava` 直接绑定和构造 Java 类。自带的公用库 [commonClasses.lua](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/scripts/lib/commonClasses.lua) 绑定了一百多个游戏类，再以 `RPD` 这个表给别的脚本用。所以脚本能用的接口不是一套单独设计的插件接口，而是游戏内部的类和方法，内部代码一改，脚本就可能失效。

## 脚本的依赖程度

下面是对 `0024350` 上 608 个内容脚本（不算公用库和窗口脚本）用正则表达式做的粗分，没有逐个人工复核。

| 脚本做的事 | 占比 |
|---|---|
| 只声明数据 | 22% |
| 在固定时机被调用，只操作传进来的对象 | 27% |
| 直接调用规则代码 | 19% |
| 直接操作精灵、特效、声音 | 25% |
| 直接使用窗口或别的 Java 类 | 8% |

也就是说，自带内容里大约一半只靠一套小接口就能运行，另一半需要能访问游戏内部。第三方插件的粗分见[用到的接口](#用到的接口)。

## 安全限制

- 安卓版的脚本引擎载入了 luaj 的 `JseIoLib` 和 `JseOsLib`（读写文件、执行系统命令这类功能在这两个库里），见 [LuaEngine](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/lua/LuaEngine.java#L144-L155)。
- 绑定类时，没有用 `@LuaInterface` 标注过的类只记一条警告，仍然放行（[LuaSandbox.warnIfNotAllowed](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/main/java/com/nyrds/lua/LuaSandbox.java#L351-L377)，[PlatformLuajavaLib](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/RemixedDungeon/src/android/java/com/nyrds/platform/lua/PlatformLuajavaLib.java#L39-L57)）。
- 仓库的[迁移记录](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/docs/entity_lua_migration.md)说，已标注的类只能调用标注过的方法，这条限制在网页版生效，在桌面版没有生效。实现这一点的 luaj 是子模块，没有查证。

因此安装一个插件，应当按运行一个来源不明的程序看待。

## 接口稳不稳定

不稳定。

- 主干在 2026-09-01 到 12-22 之间大量把 Java 实现改写成 Lua：`RemixedDungeon/src/main/java` 下的 `.java` 文件从 1034 个减到 519 个，`.lua` 文件从 170 个增到 693 个。
- 官方插件也跟着改过多次。[Remixed Additions](https://github.com/NYRDS/Remixed-Additions/commits) 在 9 月 18 日、11 月 27 日、12 月 12 日和 12 月 19 日都有兼容或崩溃修复。

## 和本仓库钉住的提交差在哪里

[upstream.lock.json](../../../upstream.lock.json) 钉住的 `b2a2e03d4` 在 `beta.8` 发布分支上，这条分支和主干在 2026-09-10 前后分开。它只有 182 个 Lua 文件，没有用脚本描述窗口的功能。移植 Remixed 之前要先决定钉哪条线上的提交。

## 官方文档和代码不一致的地方

以代码为准。

- 仓库的 [modding.md](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/docs/modding.md#L215-L218) 仍然教人用 `WndChooseWay`，这个 Java 类已经删掉。
- wiki 的 [Lua 脚本页](https://wiki.nyrds.net/doku.php?id=en:rpd:lua_scripts)没有列出脚本能实现哪些函数。
- wiki 的[插件能做什么](https://wiki.nyrds.net/doku.php?id=en:rpd:mods_possibilities)把复杂的新界面列在需要改 Java 的一类里，现在脚本就能描述窗口。

## 第三方插件的情况

本节是 2026-12-24 查询的结果。来源是[官方清单](https://nyrds.net/rpd/mods2.json)（游戏里读的就是它和[俄罗斯镜像](https://ru.nyrds.net/rpd/mods2.json)）、[2019 年的旧清单](https://github.com/NYRDS/pixel-dungeon-remix-mods)和 GitHub 仓库搜索。仓库里的 `tools/mods/mods2.json` 是空的，不能当清单用。

看不到的地方：VK、Reddit、Discord 的内容没有读到；4PDA 和中文社群只用搜索引擎查过，没有结果；GitHub 不登录不能搜代码；插件的发布包没有下载。所以下面的数量是下限。下载量和玩家数没有公开数字。

### 数量和活跃程度

插件很少。官方清单有 8 项，其中 HiFi DLC 是音乐包。去掉它，再加上清单外找到的、有实际内容又不是换皮或变体的几个，大约 10 个。

清单里的内容插件是 [The epic dungeon](https://github.com/NYRDS/The-epic-dungeon)、[Remixed RPG](https://github.com/NYRDS/RemixedRPG)、[Remixed Additions](https://github.com/NYRDS/Remixed-Additions)、[Maze](https://github.com/NYRDS/Maze-RPD-MOD)、[Conundrum](https://github.com/NYRDS/Conundrum)、[D.U.N.G.E.O.N](https://github.com/NYRDS/D.U.N.G.E.O.N-RPD-Mod) 和 [Faith](https://github.com/NYRDS/RPD-Faith-Mod)。清单外的有 [The Dungeon of Heroes](https://github.com/NYRDS/The-dungeon-of-heroes-RPD-MOD)、[The Fallen](https://github.com/NYRDS/The-Fallen-RPD-MOD) 和没做完的 [Dungeon Brawl](https://github.com/Hyasabaru/RPD-Dungeon-Brawl)。

原作者大多不再提交，改兼容的是 Remixed 官方：

- 上面这些插件里，查询日前 12 个月内原作者提交过的只查到 Remixed RPG 一个，前 3 个月内一个也没有。
- 清单里的 7 个内容插件，官方维护的仓库在前 3 个月内都有提交，多是修兼容、整理格式和写说明。
- 官方的[迁移记录](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/docs/entity_lua_migration.md#L616)写着对插件的检查 7 项全过。检查脚本不在仓库里，查了什么看不到。
- 官方定下的规矩是：引擎删掉 Java 类弄坏插件时，改插件，不改回引擎（[gameplay_design_decisions.md](https://github.com/NYRDS/remixed-dungeon/blob/00243500d01fb8dad47c2e9b0e9f7e9f9e3a682f/docs/gameplay_design_decisions.md#L68)）。

### 授权

读过文件列表的 11 个插件（清单里的 7 个内容插件，清单外的 The Dungeon of Heroes、The Fallen、Dungeon Brawl 和换图插件 PD Mini）都没有许可证文件，清单里 7 个的 README 也没提许可。发布包里有没有声明不清楚。所以没有一个插件能确认可以由本项目分发。Remixed 本体是 GPL-3.0，不能据此认定插件也是。要用的话，让玩家自己导入；要内置就逐个问作者。

### 用到的接口

下面是对上述 11 个插件公开源码用正则表达式做的粗分，没有逐个人工复核。

| 脚本依赖的程度 | 插件 |
|---|---|
| 没有 Lua，只有数据和图片 | PD Mini、The Fallen |
| 只有几个脚本，不直接绑定 Java 类 | Maze、Conundrum、Faith、The Dungeon of Heroes、Dungeon Brawl |
| 脚本直接用 `luajava` | The epic dungeon、Remixed RPG、Remixed Additions、D.U.N.G.E.O.N |

- The epic dungeon 的脚本远多于其他插件，约一半直接用 `luajava`，绝大多数是为了同一个类 `Treasury`。它还有脚本用 `io.open` 读写文件。
- Remixed Additions 把直接绑定集中在一个公用文件里；Remixed RPG 和 D.U.N.G.E.O.N 直接绑定的文件很少。
- 直接绑定少不等于依赖浅：多数脚本经 `RPD` 使用 `Dungeon`、`Actor`、`GameScene`、`Ballistica` 这些游戏内部对象。
- 没有发现插件自己描述窗口布局。几个大插件会弹游戏现成的窗口，Remixed RPG 还直接构造带图的窗口，并接管背包选择的回调。

## 还不知道的事

- 官方清单和 GitHub 以外还有没有插件，发布包里有没有许可声明。
- 现有插件在 Remixed 新版本上能不能正常运行。本项目没有运行过任何一个。
- 安卓版和桌面版的 luaj 对类的成员有没有任何过滤。
