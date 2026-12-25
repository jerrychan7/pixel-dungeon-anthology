# 现有的游戏 wiki 是什么样的，我们能学什么

本文看了像素地牢系列现有的 wiki 和四个同类游戏的 wiki，和本项目的[内置 wiki](../architecture/wiki.md) 逐类页面对照，最后给出建议。建议都没有定，由使用者决定。

访问日期都是 2026-12-25。本项目的页面看的是当天打包的一份，简体中文版。各站的内容只转述，没有抄进来。

写法约定：标「看到」的是打开页面后直接看到或量到的；标「推断」的是由此推出来的，没有别的证据。

## 结论

- **Fandom 上的像素地牢 wiki 打不开**：它拒绝自动访问，本文没有绕过去，也没有看过它的任何一页。能看到的是接替它的社区 wiki <https://pixeldungeon.wiki/>，首页写明 2025-06-28 建立，用来取代 Fandom 上的那个。
- **接替的站以破碎版为主，原版几乎是空的**：原版名下只有 9 个页面，首页指向原版英雄、敌人、地牢的三个入口都是还没建的页面。原版的完整资料，本项目现在比它多得多。
- **没有找到像素地牢的中文专门 wiki**。萌娘百科有一篇介绍，里面混进了破碎版的内容。
- 我们最该补的是**每类页首的一张总表**。pixeldungeon.wiki、NetHack、DCSS 和泰拉瑞亚的 wiki 都有这种表。我们的条目数值更全，但只能一条一条往下翻。
- 对照中发现我们自己的两处问题：不会出售的物品也写了商店价；整局一共有几张升级卷轴没有写。

## 看了哪些站

| 站 | 讲什么 | 结果 |
|---|---|---|
| <https://pixeldungeon.fandom.com/> | 原版和各变体 | 打不开。浏览器和命令行的连接都被对方断开；同一公司的 `www` 和 `community` 两个子域返回人机验证页（403） |
| <https://pixeldungeon.wiki/> | 破碎版为主，原版另放 | 能看，电脑和手机宽度都看了 |
| <https://wiki.nyrds.net/> | Remixed | 能看，电脑和手机宽度都看了 |
| <https://zh.moegirl.org.cn/像素地牢> | 原版介绍，中文 | 能看，只有一篇 |
| <https://nethackwiki.com/> | NetHack | 能看 |
| <https://crawl.chaosforge.org/> | Dungeon Crawl Stone Soup（下文写 DCSS） | 能看 |
| <https://terraria.wiki.gg/> | 泰拉瑞亚 | 能看 |
| <https://slaythespire.wiki.gg/> | 杀戮尖塔 | 能看 |

别的变体（Sprouted、Darkest 等）在搜索结果里只有 Fandom 上的页面，没有搜到独立的 wiki。按名字猜的几个地址也没有结果：wiki.gg 上的两个返回 401，灰机的一个返回 403，BWIKI 的一个转回它的总首页。猜错地址也会这样，所以这不能证明那些平台上没有。

选后四个站的理由：NetHack 和 DCSS 是规则最细的回合制地牢游戏；泰拉瑞亚物品最多，表格成熟；杀戮尖塔的 wiki 同时放两代游戏，和我们以后放多个变体的情形相同。

## 像素地牢系列的 wiki

### Fandom 上的那个

没有看到页面，下面只来自搜索结果里的标题和地址：

- 同一个站放全部变体。破碎版的页面写成 `Shattered_Pixel_Dungeon/Weapons`，别的变体写成 `Mod-Sprouted_Pixel_Dungeon/Bosses`，原版的 `Weapons`、`Buffs` 不带前缀。
- 有中文分站 `/zh/`，搜到的是「角色状态」一页的旧版本。
- 状态页有一段讲已经从游戏里删掉的状态。变体的页面有首领打法、通关后的建议和徽章说明。
- 推断：读者从搜索引擎进来，容易把变体的数值当成原版的。

版面、广告、手机上的样子都没有看到，本文不写。

### pixeldungeon.wiki

看过的页面：[首页](https://pixeldungeon.wiki/)、[近战武器](https://pixeldungeon.wiki/Melee_Weapons)、[长剑](https://pixeldungeon.wiki/Longsword)、[敌人](https://pixeldungeon.wiki/Enemies)、[粘咕](https://pixeldungeon.wiki/Goo)、[状态](https://pixeldungeon.wiki/Status_Effects)、[命中率](https://pixeldungeon.wiki/Hit_chance)，以及[原版名下](https://pixeldungeon.wiki/Special:AllPages?namespace=3000)的物品总览、重生十字架、奥术刻笔、金钥匙、铁钥匙、时空道标、升级卷轴、灭绝卷轴。

- **导航**：首页把原版和破碎版分成两块，各有物品、英雄、敌人、地牢四个带图的入口。左栏只有最近更改、随机页面这类链接，没有分类。每页最后有一张可以收起的大导航表，列出同类的全部条目。
- **怎样分开变体**：破碎版放在默认位置，原版的页面名前面加 `OriginalPD:`。另有几页用旧的写法，在名字后面加 `(Vanilla)`，其中灭绝卷轴的新地址会转到旧地址。两种写法并存，说明规矩定晚了会留下痕迹（推断）。
- **条目模板**：右侧信息框（怪物是生命、闪避、护甲、命中、伤害、经验；物品是能否堆叠、是否唯一、价格、默认动作），正文依次是一句定义、游戏内说明、从哪里来、用法，部分页有提示和趣闻。游戏内说明放在照游戏窗口画的框里，用像素字体。
- **表格**：敌人页一张表列完全部普通怪物，列是生命、近战伤害、远程伤害、命中、闪避、护甲、特性；随层数变的怪物另列一张，数值写成公式。近战武器页一张表列力量、平均伤害、每级增加多少、命中、速度、距离。表都不能排序。
- **写法**：数值准确，命中和闪避直接给内部数，读者要自己代公式。命中率页写出公式，并列出所有会加减它的来源。粘咕页的行为是一整段长文字，手机上难读。
- **手机**：换成另一套版面，各节默认收起，敌人页打开时看不到表，要点一下。状态表比屏幕宽，在表内横向滚动。
- **广告和语言**：没有看到广告，底部有一条 cookie 提示，没有点。没有看到内容的其他语言版本。
- **弱点**：很多页标着未完成，长剑的用法一节只写了待补。红色的未建链接很多，粘咕和升级卷轴的图也缺。

### Remixed 的 wiki

看过的页面：[首页](https://wiki.nyrds.net/)、[物品](https://wiki.nyrds.net/doku.php?id=en:rpd:items)、[装备](https://wiki.nyrds.net/doku.php?id=en:rpd:equipment)、[敌人](https://wiki.nyrds.net/doku.php?id=en:rpd:enemies_overview)、[老鼠](https://wiki.nyrds.net/doku.php?id=en:rpd:rat_mob)、[首领](https://wiki.nyrds.net/doku.php?id=en:rpd:bosses)、[增益状态](https://wiki.nyrds.net/doku.php?id=en:rpd:buffs)、[战斗](https://wiki.nyrds.net/doku.php?id=en:rpd:combat)。没有打开单件物品的页面：猜的单手剑地址不存在。

- 左栏固定列出物品、敌人、机制、职业、地点。首页先分成给玩家的和给做模组的两组。
- 五种语言，每页顶部一排国旗切换，中文页是整篇译文。
- 条目页写明数值出自哪个 Java 文件。老鼠页有生命、伤害、层数。
- 总览页很泛：敌人页每种怪物一句话，没有数值；增益状态页不给持续时间。老鼠页同一页里对出现层数有两种说法，开头写 1 到 4 层，下面写 2 到 4 层。
- 几乎没有图。电脑上目录和语言栏把标题挤成几个字母一行；手机上反而正常。
- 没有看到广告。

### 萌娘百科

[一篇长文](https://zh.moegirl.org.cn/像素地牢)，讲英雄、关卡、特殊房间、任务，自己写明缺道具和敌人信息。特殊房间写得好懂：每种房间说里面有什么、需要的东西会出现在同一层。页面上有广告位，手机上有「在应用中打开」的浮层。内容混了破碎版的规则，见[和我们说法不同的地方](#和我们说法不同的地方)。

## 同类游戏的 wiki

### NetHackWiki

看过：[首页](https://nethackwiki.com/wiki/Main_Page)、[长剑](https://nethackwiki.com/wiki/Long_sword)、[兵蚁](https://nethackwiki.com/wiki/Soldier_ant)、[失明](https://nethackwiki.com/wiki/Blindness)、[命中](https://nethackwiki.com/wiki/To-hit)、[武器总表](https://nethackwiki.com/wiki/Weapon)。

- 条目固定次序：定义、怎样生成、打法、历史、出处、各变体的不同、参考。**变体的不同写在同一条目的末尾，一个变体一小节**。
- 右上角标着页面核对到哪个游戏版本。数值带脚注，指到源代码的行。
- 武器总表有 75 种左右，可以按列排序。
- 首页提醒全站都是剧透，并把想自己摸索的人引到打法页。
- 弱点：文字长，兵蚁一页约 1.3 万字符。手机上仍是电脑版面，页面按 1120 像素宽缩小，字小得看不清。

### CrawlWiki

看过：[首页](https://crawl.chaosforge.org/)、[宽斧](https://crawl.chaosforge.org/Broad_axe)、[兽人祭司](https://crawl.chaosforge.org/Orc_priest)、[减速](https://crawl.chaosforge.org/Slow)、[护甲值](https://crawl.chaosforge.org/Armour_class)、[斧类](https://crawl.chaosforge.org/Axes)。

- **每页顶部有版本横幅**，写明内容核对到哪一版、可能过时。看过的五个条目页分别停在 0.31 到 0.34，首页在征人更新到 0.35。这正好说明手工维护跟不上游戏（推断）。
- 减速页第一句就说清效果：所有动作耗时变成 150%。然后是怎样解除、谁免疫、来源。
- 兽人祭司页把它为什么危险放在最前面，再给法术表，最后是应对办法。
- 护甲值页先用一个具体的数举例，再列哪些伤害不看护甲。
- 手机上同样是缩小的电脑版面。

### 泰拉瑞亚 wiki

看过：[首页](https://terraria.wiki.gg/wiki/Terraria_Wiki)、[永夜刃](https://terraria.wiki.gg/wiki/Night%27s_Edge)、[克苏鲁之眼](https://terraria.wiki.gg/wiki/Eye_of_Cthulhu)、[着火](https://terraria.wiki.gg/wiki/On_Fire!)、[防御](https://terraria.wiki.gg/wiki/Defense)、[剑](https://terraria.wiki.gg/wiki/Swords)。

- **剑一页有两张可排序的表**，较长的一张九十多行，列是伤害、用时、击退、暴击、稀有度、售价、来源。
- **着火页把来源分成玩家造成、敌人造成、其他三张表**，列都是来源、持续时间、概率、总伤害。
- 事实、提示、趣闻分成三节，读者知道哪句是数值、哪句是建议。易混的条目在开头互相指。
- 首领按难度切换数值。
- 弱点：顶部和右侧有大块广告位，手机上正文前先是站标、工具栏、广告位、版本说明，然后才是信息框。

### 杀戮尖塔 wiki

看过：[首页](https://slaythespire.wiki.gg/)、[遗物列表](https://slaythespire.wiki.gg/wiki/Relics_List)、[金刚杵](https://slaythespire.wiki.gg/wiki/Vajra)、[大颚虫](https://slaythespire.wiki.gg/wiki/Jaw_Worm)、[易伤](https://slaythespire.wiki.gg/wiki/Vulnerable)、[机制](https://slaythespire.wiki.gg/wiki/Mechanics)。

- **同名条目顶上有「一代／二代」两个标签**，标题也写明是哪一代。
- 遗物列表能按名字、关键词、稀有度、角色筛选，写着当前剩多少条。
- 大颚虫页把行动写成一张表，再写每一招之后各招的概率。
- 物品页的信息框里直接解释它提到的状态，不用跳走。
- 弱点：首页和条目页都有广告位；机制页自己写明未完工。

## 逐类页面对照

| 我们的页面 | 别人怎样做得好 | 我们现在 | 谁更好 |
|---|---|---|---|
| 首页 | 写明是哪个版本、收什么；先分变体再分类 | 带图带条目数的分类入口；只有一句话说明，没有写依据 1.9.2a | 入口我们更清楚，说明不够 |
| 武器、护甲 | 一张总表比较全部 | 每条有逐级强化表、来源和概率，没有总表 | 条目我们更全；比较他们好 |
| 药剂、卷轴、法杖、戒指 | 来源写到具体房间和怪物 | 来源、概率、价格都有；没有整局合计 | 我们更全 |
| 普通怪物 | 一张总表；行动写成表 | 直接给「它打中你几成」，有逐层出现概率和掉落；没有总表，手机上整页约两万像素高 | 单条我们好懂；比较他们好 |
| 首领 | 行为分条或分表，有对策 | 特点分条，每条带数值；没有对策 | 事实我们清楚；对策我们不写 |
| 状态 | 来源分类列表，列对齐 | 来源、解除办法、免疫都有，但来源是列表里夹小表 | 内容相当，排法泰拉瑞亚好 |
| 机制说明 | 公式加影响因素清单 | 公式、对照表、算例都有，数字由代码填 | 我们更好 |
| 楼层、房间 | 萌娘百科的房间说明好懂 | 每层怪物、商店货物、房间概率 | 我们更全 |
| 搜索 | 有几个缩写也能到，例如 `PoH` 转到极速药剂 | 按名字、英文名和一些别的叫法找，没有缩写 | 他们多了缩写 |
| 手机 | 只有 pixeldungeon.wiki 和 wiki.gg 适配 | 单列，十一个页面在 375 像素宽时都不横向溢出 | 我们更好 |

### 我们已经做得更好的

- 数值由代码生成并有测试核对。别的站看得到停在旧版本、标着待补和自相矛盾的页面。
- 命中率换算成百分比，不要求读者代公式。
- 26 种语言，没有广告，没有 cookie 提示。
- 每个变体一个目录，从第一天起地址就分开，不会出现两种命名并存。

### 不要照抄的

- 广告、浮层、要点「同意」的横幅。
- 每页最后列出几百个条目的导航表：手机上很长，我们有左栏和页首目录。
- 手机上默认收起全部正文：页内查找和从搜索引擎进来的读者都会扑空。
- 历史、趣闻、文学引文：代码核对不了，也不在[已定的范围](../architecture/wiki.md#范围和已定的事)里。
- 只有定义、没有数值的总览页。
- 把打法建议混进事实里。

## 建议

按「对读者的好处」和「要花的工夫」排，前面的先做。「能核对」指内容能由代码生成，或者能用现有的检查发现过时。

| 次序 | 改哪种页面 | 改什么 | 做得好的例子 | 工夫 | 能核对 |
|---|---|---|---|---|---|
| 1 | 药剂、卷轴 | 商店永远不卖的物品不写商店价，只写卖价。升级卷轴、灭绝卷轴、力量药剂、根骨药剂现在都写了 | 见[下面的说明](#不出售的物品写了商店价) | 小 | 能 |
| 2 | 武器、护甲、普通怪物、首领 | 页首加一张总表，每行一个条目，点名字跳到条目。武器列力量、伤害、命中、用时；怪物列生命、伤害、护甲、经验、出现层数 | <https://pixeldungeon.wiki/Enemies>、<https://terraria.wiki.gg/wiki/Swords> | 中 | 能，数据已经有 |
| 3 | 卷轴、药剂 | 升级卷轴、力量药剂写整局一共能找到几个和各数目的概率 | <https://pixeldungeon.wiki/OriginalPD:Scroll_of_Upgrade> | 小 | 能 |
| 4 | 首页 | 写明依据原版 1.9.2a、只讲原版、全是剧透 | <https://nethackwiki.com/wiki/Main_Page> | 小 | 版本号能，其余是固定文字 |
| 5 | 房间：献祭室 | 链到状态页的献祭标记，写出英雄带标记时打中谁谁就带标记，以及给出奖励后剩下的标记仍然有用 | <https://pixeldungeon.wiki/OriginalPD:Scroll_of_Wipe_Out> | 小 | 能，写成草稿句子并登记依据文件 |
| 6 | 搜索 | 加玩家常用的缩写，例如 SoU。一个缩写对得上几个条目时全部列出：那边的 `PoH` 只转到极速药剂，想找治疗药剂的人会走错 | <https://pixeldungeon.wiki/PoH> | 小 | 只能查指到的条目存在 |
| 7 | 状态 | 来源改成一张对齐的表：来源、持续、概率；按物品、怪物、陷阱和其他分组 | <https://terraria.wiki.gg/wiki/On_Fire!> | 中 | 能，数据已经有 |
| 8 | 新页面：英雄 | 四个职业的开局装备、特长、怎样解锁，八个专精。现在散在升级、鉴定、饥饿等页 | <https://zh.moegirl.org.cn/像素地牢>（只学页面收哪些内容，数值有错） | 中 | 能 |
| 9 | 新页面：徽章、挑战 | 徽章怎样得到，每个挑战改了什么 | Fandom 上变体的徽章页（只见标题） | 中 | 挑战能；徽章的条件要手写并登记依据文件 |
| 10 | 总表 | 点表头排序，没有脚本时按默认次序显示 | <https://nethackwiki.com/wiki/Weapon> | 小，先要有第 2 条 | 不涉及内容 |
| 11 | 以后的变体 | 同名条目之间放一排标签，点了到另一个游戏的同一条 | <https://slaythespire.wiki.gg/wiki/Vajra> | 中，等有第二个变体 | 能，靠类编号对应 |

第 8、9 条超出第一版已定的范围。本文建议放到第一版发布以后；第 1 到 6 条都小或者直接影响读者，值得先看。

没有列进建议的：一个条目一页。它对搜索引擎有好处，但[架构文档](../architecture/wiki.md#有哪些页面)已经比较过并选了锚点，这次没有看到推翻它的理由。

### 不出售的物品写了商店价

商店的货由 [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range) 决定：固定几样，加上按权重抽的药剂和卷轴。升级卷轴、力量药剂、根骨药剂的权重是零（[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L96-L111)），灭绝卷轴不在抽取的列表里，所以四样都不会出现在货架上。我们的页面给它们列了第 6、11、16、21 层的商店价，读者会以为买得到。价格本身没有算错，是多写了。

## Fandom 的读者会找、我们没有的

Fandom 的页面没有看到，下面由它的页面标题和接替它的站推断：

- **打法**：首领怎样打、先强化什么、未鉴定的物品怎样判断。我们按已定的范围不写。
- **英雄和专精的页面**：我们没有单独一页。
- **徽章**：我们没有。
- **挑战模式**：我们只在受影响的条目里零散提到，没有一页说清。
- **版本历史和已删除的内容**：例如奥术刻笔。我们按范围不写。
- **变体的资料**：我们现在只有原版。
- **趣闻、名字出处、音乐**：我们没有。
- **一张表比较全部武器或怪物**：我们没有，见建议第 2 条。
- **评论和编辑**：我们没有，也不打算有。

## 和我们说法不同的地方

原版的说法对照了 1.9.1 的 Java 源码；1.9.2a 改过的地方按[改动清单](version-1-9-2a.md)判断。没有对照破碎版和 Remixed 的数值，它们是别的游戏，和我们不同不算矛盾。

### pixeldungeon.wiki 的原版页面

| 它的说法 | 代码 | 谁对 |
|---|---|---|
| 前一局英雄遗骸里的装备一定带诅咒，但不会降级 | 强化等级超过由层数算出的上限时降到上限（[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get)） | 我们对，鉴定页写了上限 |
| 打开后冒出怨灵的遗骸都是前一局英雄的 | 普通楼层随机放的物品也有一部分是遗骸（[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems)），里面有诅咒物品就会冒怨灵（[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open)） | 我们对 |
| 灭绝卷轴消灭本层全部角色 | 首领除外（[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)） | 我们对 |
| 重生十字架不能堆叠 | `stackable` 是真（[Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#L24-L28)） | 它错；我们没有写 |

下面几条它说得对，而我们没有写全：

- **整局的升级卷轴**：它写 11 张约 7.5%、12 张约 55%、13 张约 37.5%。按 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#souNeeded,chance) 的公式逐层精确算，得到 7.5%、55.0%、37.5%。算的时候要注意第 21 层：那一层照样抽，抽中了也计数，但[那一层](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#createItems)不放出来，等于丢了一张。我们写了每个区域的数量，和它一致，只差合计。
- **灭绝卷轴可以多得**：给出奖励后，火的格子还记在关卡里，再有带标记的生物死去、又算得上经验，就再给一张（[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice)）。我们没有写。它说英雄带着标记杀死的都算，这对 1.9.2a 成立，1.9.1 不成立，见[献祭之火](version-1-9-2a.md#献祭之火)；我们的状态页写了，献祭室没有写。

### 萌娘百科

以下都是我们对。多数错处像是把破碎版的规则写了进来（推断）。

| 它的说法 | 代码 |
|---|---|
| 战士开局带 8 支标枪 | 8 支飞镖（[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior)） |
| 法师开局的武器是魔杖，认识鉴定卷轴、升级卷轴和液火药剂 | 武器是指虎，另带魔弹法杖，只认识鉴定卷轴（[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initMage)） |
| 盗贼带暗影斗篷，认识三种物品 | 带 +1 的暗影戒指，只认识探地卷轴（[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initRogue)） |
| 女猎手带灵能弓，认识三种物品 | 带回旋镖，什么都不认识（[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHuntress)） |
| 第 21 层商店有五阶武器、板甲 | 关刀、战锤、板甲三样里只有一样（[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range)） |
| 铁匠在 11 到 14 层 | 12 到 14 层（[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn)） |
| 小恶魔要 6 个徽记；戒指 +3、+4 各 35%，+0、+1 是 15% | 杀魔像要 6 个，杀武僧要 8 个；先抽到没有诅咒的 +1 或 +2，再加 2，所以 +3、+4 各一半（[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#spawn)、[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#random)） |
| 老杖匠有两种任务 | 三种，另一种是幻影鱼（[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn)） |
| 狂战士生命到零时狂暴，伤害翻倍 | 生命不高于四成时，伤害乘 1.5（[Fury.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Fury.java#LEVEL)、[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damageRoll)） |

## 各站的许可

「能不能用」是按许可名称作的判断，没有请人核实。本项目是 GPL-3.0。现在一个字都没有用，[已定的范围](../architecture/wiki.md#范围和已定的事)也写明不抄。

| 站 | 页面上写的许可 | 如果以后要用它的文字 |
|---|---|---|
| Fandom 像素地牢 | 没有看到页面；萌娘百科的外部链接处说是 CC BY-SA | 先确认版本，再照下面同名许可办 |
| pixeldungeon.wiki | CC BY-SA 4.0 | 可以改编后并进 GPL-3.0 的作品，方向只能是这一边。要署名、给出原页链接、写明改过 |
| 杀戮尖塔 | CC BY-SA 4.0 | 同上 |
| NetHackWiki | 大部分页面 CC BY-SA 3.0，少数另有约定 | 3.0 不能直接并进 GPL-3.0，要先确认能否改按 4.0 使用 |
| CrawlWiki | 大部分页面是 GNU 自由文档许可 | 和 GPL 不兼容，不能并进来 |
| 泰拉瑞亚 | CC BY-NC-SA 4.0 | 禁止商用，和 GPL 不兼容，不能并进来 |
| 萌娘百科 | CC BY-NC-SA 4.0，另写明禁止商业使用 | 同上 |
| Remixed | 看过的页面上没有看到许可 | 当作不许用，要用先问作者 |

各站的游戏图片属于游戏的作者，不随文字的许可走。数值和规则这类事实可以自己从代码里得出，不需要用它们的文字。

## 没有查清的

- Fandom 上原版部分的版面、内容、广告和手机上的样子。
- 各站的打开速度：只在一台机器上看，缓存有影响，没有列数字。
- pixeldungeon.wiki 的重生十字架页说饿死前用十字架，复活后饱食也会恢复。没有核对代码。
- Remixed 的 wiki 数值对不对。
- 只用脚本读了结构、没有截图看版面的：NetHackWiki 的失明页和命中页，CrawlWiki 的减速、护甲值和斧类页，泰拉瑞亚的防御页，杀戮尖塔的易伤页和机制页，Remixed 除首页、敌人页和物品页以外的页面。各站手机宽度只看了一到三页。
