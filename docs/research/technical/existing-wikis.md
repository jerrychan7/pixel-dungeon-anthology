# 现有的游戏 wiki 是什么样的，我们能学什么

本文看了像素地牢系列现有的 wiki 和四个同类游戏的 wiki，和本项目的[内置 wiki](../../architecture/wiki.md) 逐类页面对照，最后给出建议。使用者已经定下的几件事单独列出，其余建议由使用者决定。

访问日期都是 2026-12-25。说到本项目页面的地方，都指当天打包的那一份，主要看简体中文版；以后页面改了，以页面为准。各站的内容只转述，没有抄进来。

写法约定：没有特别标明的，是打开页面后直接看到或量到的，或者从代码读到的。标「推断」的是由此推出来的，没有别的证据。Fandom 的页面经使用者授权，在使用者自己的 Chrome 里打开看，没有登录。

## 结论

- **Fandom 上的像素地牢 wiki 仍是原版资料最多的一个**：看过的站里只有它有成套的原版武器、状态、首领和英雄页。它拒绝自动访问，页面是经使用者授权在使用者的 Chrome 里看的，只看了电脑宽度。对照代码，它的规则大多对，也有十来处错或过时。
- 接替它的社区 wiki 是 <https://pixeldungeon.wiki/>，首页写明 2025-06-28 建立，用来取代 Fandom 上的那个。
- **接替的站以破碎版为主，原版几乎是空的**：原版名下只有 9 个页面，首页指向原版英雄、敌人、地牢的三个入口都是还没建的页面。原版的资料，本项目那一份比它多得多。
- **没有找到像素地牢的中文专门 wiki**。萌娘百科有一篇介绍，里面混进了破碎版的内容。
- 和别人差距最明显的是**武器和怪物没有一张总表**。pixeldungeon.wiki、NetHack、DCSS 和泰拉瑞亚的 wiki 都有这种表；Fandom 的原版武器页和我们一样没有。我们的条目数值更全，但只能一条一条往下翻。
- 对照中发现我们自己的几处问题：商店里买不到的物品也写了商店价；很多已有的内容搜不到；升级卷轴只按区域写数量，自己相加会得到错的总数；没有写复活后饱食恢复；树肤没有写起始强度是多少；没有写怪物多久补充一只，也没有写夜里会加快。

## 看了哪些站

| 站 | 讲什么 | 结果 |
|---|---|---|
| <https://pixeldungeon.fandom.com/> | 原版和各变体 | 拒绝自动访问。经使用者授权，在使用者的 Chrome 里看了十几页，只有电脑宽度 |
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

看过的页面：[首页](https://pixeldungeon.fandom.com/wiki/Main_Page)、[武器](https://pixeldungeon.fandom.com/wiki/Weapons)、[武器怎样计算](https://pixeldungeon.fandom.com/wiki/Game_mechanics/Weapons)、[机制目录](https://pixeldungeon.fandom.com/wiki/Game_mechanics)、[装备磨损](https://pixeldungeon.fandom.com/wiki/Game_mechanics/Degrading)、[增益状态](https://pixeldungeon.fandom.com/wiki/Buffs)、[敌人](https://pixeldungeon.fandom.com/wiki/Enemies)、[老鼠](https://pixeldungeon.fandom.com/wiki/Marsupial_rat)、[粘咕](https://pixeldungeon.fandom.com/wiki/Goo)、[治疗药剂](https://pixeldungeon.fandom.com/wiki/Potion_of_Healing)、[战士](https://pixeldungeon.fandom.com/wiki/Warrior)、[攻略目录](https://pixeldungeon.fandom.com/wiki/Dungeon_guide)、[破碎版的武器](https://pixeldungeon.fandom.com/wiki/Shattered_Pixel_Dungeon/Weapons)。没有出现人机验证。

- **导航**：顶部五个菜单，分别是探索、地牢、物品、角色、代码。首页把原版和变体分成左右两栏；原版有地牢、英雄、敌人、物品、附魔、状态、攻略七个带图的入口，变体是一排图标。页头写有 761 页。有切换语言的地方。
- **怎样分开变体**：原版的页面名不带前缀，变体的放在自己的名字下面，例如 `Shattered_Pixel_Dungeon/Weapons`，标题带变体名，上方有回到变体首页的链接。搜索结果里另有 `Mod-Sprouted_Pixel_Dungeon/Bosses` 这种写法。推断：读者从搜索引擎进来，容易把变体的数值当成原版的。
- **武器页**：先是占满一屏多的目录，然后按层级分节。每把武器有图、游戏内说明、一句平均伤害，再放一张只有一行的表，列是层级、力量、伤害、命中、延迟、买价、卖价。没有把全部武器放在一起的表。末尾有生成规则、小贴士、版本历史；怎样计算另放一页，那一页给每把武器列出 0 到 +13 级的最小、平均、最大伤害。破碎版的武器页多一节数值比较，没有看内容。
- **状态页**：增益和减益分成两页，各是图、名字、说明三列的表。英雄的、敌人的、已经从游戏里删掉的分开放。照明一项的十种来源里，火把以外都是着火的各种原因，其中七种的持续时间写着问号。
- **首领页**：粘咕有信息框，然后是描述、能力、战斗、小贴士、趣闻、版本历史。小贴士约占全页一半，里面留着标明已经失效的打法。另有一篇单独的粘咕攻略。
- **英雄页**：战士先照抄游戏里的五条特点，再补具体数字；然后是两个专精、两个专精怎么选、职业护甲、小贴士、版本历史。
- **样子**：深灰底，页面背景是地牢墙砖，小标题和导航条是暗红色，链接是黄色，正文是 16 像素的无衬线字体，不用像素字体。首页的入口是凸起的灰色方块，中间放像素图，下面一行黄字。游戏内说明放在照游戏窗口画的框里。状态页把持续时间等数字标成绿色，放大的图标在左，一眼能找到数。粘咕的图放大到约两百像素宽，格子分明，占信息框的整个上部；我们的条目图小得多，放在右上角。
- **广告和版面**：窗口宽 1231、高 892 像素时，刚载入的武器页顶部是一块高 293 像素的广告位，看的时候是空的，标题在 523 像素处；目录高 946 像素，正文从 1980 像素处开始。目录有收起的链接。正文宽 706 像素，右边一栏宽 324 像素，放注册框、最近的图片和广告；正文中间每隔一段有一条 43 像素高的广告位。左下角的问卷会盖住一块正文，点叉就关掉了。滚下去再滚回来，顶部的广告位还在，也没有找到收起它的按钮。使用者指出很多广告可以折叠，不同时候载入的广告可能不同，所以这里只是这一次看到的样子。窗口宽 1568 像素时，左边另外展开一栏推荐，里面混着别的游戏的 wiki，栏边有收起的箭头，没有点。
- **敌人页**：按区域分节，每种怪物有图、游戏内说明和一张小表（生命、给经验的最高等级、经验、掉落），再链到自己的条目；没有伤害，也没有总表。单独的老鼠页有完整的信息框，普通的和白化的用两个标签切换。
- **物品页**：治疗药剂有信息框、获得、用法、怎样不喝就认出它、在哪里刷。价格四项都写着未知，提示里混进了破碎版才有的怪物。
- **机制和攻略**：机制目录列了几十项，不少标着待写。攻略目录链到五个区域、五个首领的攻略和几条专题；它给出的界面说明，按链接的名字去打开时没有页面。
- **别的**：有评论区，不登录看不到内容。有的页面只能看源码，不能编辑。

### pixeldungeon.wiki

看过的页面：[首页](https://pixeldungeon.wiki/)、[近战武器](https://pixeldungeon.wiki/Melee_Weapons)、[长剑](https://pixeldungeon.wiki/Longsword)、[敌人](https://pixeldungeon.wiki/Enemies)、[粘咕](https://pixeldungeon.wiki/Goo)、[状态](https://pixeldungeon.wiki/Status_Effects)、[命中率](https://pixeldungeon.wiki/Hit_chance)，以及[原版名下](https://pixeldungeon.wiki/Special:AllPages?namespace=3000)的物品总览、重生十字架、奥术刻笔、金钥匙、铁钥匙、时空道标、升级卷轴、灭绝卷轴。

- **导航**：首页把原版和破碎版分成两块，各有物品、英雄、敌人、地牢四个带图的入口。左栏只有最近更改、随机页面这类链接，没有分类。每页最后有一张可以收起的大导航表，列出同类的全部条目。
- **怎样分开变体**：破碎版放在默认位置，原版的页面名前面加 `OriginalPD:`。另有几页用旧的写法，在名字后面加 `(Vanilla)`，其中灭绝卷轴的新地址会转到旧地址。两种写法并存，说明规矩定晚了会留下痕迹（推断）。
- **条目模板**：右侧信息框（怪物是生命、闪避、护甲、命中、伤害、经验；物品是能否堆叠、是否唯一、价格、默认动作），正文依次是一句定义、游戏内说明、从哪里来、用法，部分页有提示和趣闻。游戏内说明放在照游戏窗口画的框里，用像素字体。
- **表格**：敌人页一张表列完全部普通怪物，列是生命、近战伤害、远程伤害、命中、闪避、护甲、特性；随层数变的怪物另列一张，数值写成公式。近战武器页一张表列力量、平均伤害、每级增加多少、命中、速度、距离。表都不能排序。
- **写法**：数值写得很具体，是不是都对没有核对。命中和闪避直接给内部数，读者要自己代公式。命中率页写出公式，并列出所有会加减它的来源。粘咕页的行为是一整段长文字，手机上难读。
- **手机**：换成另一套版面，各节默认收起，敌人页打开时看不到表，要点一下。状态表比屏幕宽，在表内横向滚动。
- **广告和语言**：没有看到广告，底部有一条 cookie 提示，没有点。没有看到内容的其他语言版本。
- **弱点**：很多页标着未完成，长剑的用法一节只写了待补。红色的未建链接很多，粘咕和升级卷轴的图也缺。

### Remixed 的 wiki

看过的页面：[首页](https://wiki.nyrds.net/)、[物品](https://wiki.nyrds.net/doku.php?id=en:rpd:items)、[装备](https://wiki.nyrds.net/doku.php?id=en:rpd:equipment)、[敌人](https://wiki.nyrds.net/doku.php?id=en:rpd:enemies_overview)、[老鼠](https://wiki.nyrds.net/doku.php?id=en:rpd:rat_mob)、[首领](https://wiki.nyrds.net/doku.php?id=en:rpd:bosses)、[增益状态](https://wiki.nyrds.net/doku.php?id=en:rpd:buffs)、[战斗](https://wiki.nyrds.net/doku.php?id=en:rpd:combat)。没有打开单件物品的页面：猜的单手剑地址不存在。

- 左栏固定列出物品、敌人、机制、职业、地点。首页先分成给玩家的和给做模组的两组。
- 五种语言，每页顶部一排国旗切换，中文页是整篇译文。
- 老鼠页有生命、伤害、层数，并写明数值出自哪个配置文件（`Rat.json`），一处技能指到 Java 源码的行。总览页列出相关的 Java 文件名。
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

- **每页顶部有版本横幅**，写明内容核对到哪一版、可能过时。看过的五个条目页停在 0.31 到 0.34，首页说正在找人帮忙把内容更新到 0.35。这正好说明手工维护跟不上游戏（推断）。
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
| 首页 | 写明收什么、提醒剧透；先分变体再分类 | 带图带条目数的分类入口；只有一句话说明，没有写依据 1.9.2a | 入口我们更清楚，说明不够 |
| 武器、护甲 | 一张总表比较全部 | 每条有逐级强化表、来源和概率，没有总表 | 条目我们更全；比较他们好 |
| 药剂、卷轴、法杖、戒指 | 来源写到具体房间和怪物 | 来源、概率、价格都有；没有整局合计 | 我们更全 |
| 普通怪物 | 一张总表；行动写成表 | 直接给「它打中你几成」，有逐层出现概率和掉落；没有总表，手机上要翻很久 | 单条我们好懂；比较他们好 |
| 首领 | 行为分条或分表；Fandom 的对策很长，另有单独的攻略 | 特点分条，每条带数值；没有对策 | 事实我们清楚；对策他们有，我们的[正在补](#使用者已经定下的) |
| 状态 | 泰拉瑞亚按来源分表，列对齐；Fandom 把英雄的和敌人的分开 | 来源、解除办法、免疫都有，但来源是列表里夹小表 | 内容相当，排法泰拉瑞亚好 |
| 机制说明 | 公式加影响因素清单 | 公式、对照表、算例都有，数字由代码填 | 我们更好 |
| 楼层、房间 | 萌娘百科的房间说明好懂 | 每层怪物、商店货物、房间概率 | 我们更全 |
| 搜索 | pixeldungeon.wiki 有几个缩写也能到，例如 `PoH` 转到极速药剂 | 按名字、英文名和一部分别的叫法找；专精、复活、暗门、遗骸这些已经写了的内容搜不到 | 没有比较各站的搜索；我们自己有缺口 |
| 手机 | pixeldungeon.wiki、两个 wiki.gg 站、Remixed、萌娘百科都适配；NetHackWiki 和 CrawlWiki 是缩小的电脑版面 | 单列，量过的十一个页面在 375 像素宽时都不横向溢出；搜索框不固定在顶部，长页面里要先回到页首 | 和适配的几个站相当 |
| 离线 | 没有查 | 不能离线看，而游戏可以。这是[已定的做法](../../architecture/wiki.md#离线)，代价是断网玩的时候查不了 | |

### 我们已经做得更好的

- 数值由代码生成并有测试核对。别的站能看到停在旧版本、标着待补和自相矛盾的页面。
- 命中率换算成百分比，不要求读者代公式。
- 26 种语言都有页面，没有广告，没有 cookie 提示。但那一份里只有游戏自带的名字和说明是译文，标签和新写的说明只有中文和英文，其余语言显示英文；机制说明按设计只有中文和英文。
- 每个变体一个目录，从第一天起地址就分开，不会出现两种命名并存。

### 不要照抄的

- 广告、浮层、要点「同意」的横幅。
- 每页最后列出几百个条目的导航表：手机上很长，我们有左栏和页首目录。
- 手机上默认收起全部正文：页内查找和从搜索引擎进来的读者都会扑空。
- 历史、趣闻、文学引文：代码核对不了，也不在[已定的范围](../../architecture/wiki.md#范围和已定的事)里。
- 只有定义、没有数值的总览页。
- 把已经失效的打法留在正文里，或者用问号代替查不到的数值。
- 把打法建议混进事实里。

## 建议

### 使用者已经定下的

下面这些使用者已经要求在发布前加上，正在做，不算本文的建议：英雄页、徽章和挑战页、打法、介绍界面各部分的一页、进入页面前的剧透提醒。看过的站里可以参考的：

- 英雄页：<https://zh.moegirl.org.cn/像素地牢> 收了开局装备、特长、开局认识的物品和专精。只参考收哪些内容，数值有错。
- 打法：CrawlWiki 的[兽人祭司](https://crawl.chaosforge.org/Orc_priest)和泰拉瑞亚的[永夜刃](https://terraria.wiki.gg/wiki/Night%27s_Edge)都把建议单独成节，和事实分开。
- 英雄页的结构：Fandom 的战士页在游戏原有的特点后面补具体数字，并专门用一节比较两个专精怎么选。
- 界面说明：看过的站里没有找到可以参考的。Fandom 的攻略目录留了入口，但按那个名字打开没有页面。
- 剧透提醒：<https://nethackwiki.com/wiki/Main_Page> 写在首页显眼的地方，并给想自己摸索的人另指一页。

### 其余的建议

按「对读者的好处」和「要花的工夫」排，前面的先做。「能核对」指内容能由代码生成，或者能用现有的检查发现过时。

**翻译的代价**：每加一句新话，就要再译成 24 种语言。要加字的几条最好在[草稿迁进 `i18n/` 并翻译](../../architecture/wiki.md#之后各批)之前定下来，否则要译两遍。

| 次序 | 改哪种页面 | 改什么 | 做得好的例子 | 工夫和新增的文字 | 能核对 |
|---|---|---|---|---|---|
| 1 | 药剂、卷轴 | 商店里买不到的四样物品，商店价改成一句「商店不卖」，卖价保留。见[下面的说明](#商店里买不到的物品写了商店价) | 没有找例子，这是改错 | 小，一句 | 能 |
| 2 | 搜索 | 给已有的内容补别的叫法：八个专精、复活、解除诅咒、暗门、遗骸、监狱。英文缩写（例如 SoU）顺带加，一个缩写对得上几个条目时全部列出：pixeldungeon.wiki 的 `PoH` 只转到极速药剂，想找治疗药剂的人会走错 | <https://pixeldungeon.wiki/PoH>（只学有缩写这一点） | 小，每种语言一些词 | 只能查指到的条目存在 |
| 3 | 卷轴、药剂、楼层 | 升级卷轴写到每个区域为止的累计数和全局的概率；力量药剂写一句。数见[下面](#升级卷轴和力量药剂一共有几个) | <https://pixeldungeon.wiki/OriginalPD:Scroll_of_Upgrade> | 小，一两句 | 能 |
| 4 | 其他物品：重生十字架；饥饿 | 写明复活后饥饿从零算起 | <https://pixeldungeon.wiki/OriginalPD:Ankh> | 小，一句 | 能，写成草稿句子并登记依据文件 |
| 5 | 首页 | 写明依据原版 1.9.2a、只讲原版 | CrawlWiki 每页的版本横幅 | 小，一句 | 版本号能 |
| 6 | 房间：献祭室 | 链到状态页的献祭标记；写明英雄带着标记时，近战或投掷打中谁，谁就带上标记；给出奖励后火不再打新标记，但还没消失的标记照样算数 | <https://pixeldungeon.wiki/OriginalPD:Scroll_of_Wipe_Out> | 小，两三句 | 能，办法同第 4 条 |
| 7 | 武器、普通怪物 | 一张总表，和「本页内容」合成一个，点名字跳到条目。手机上放不下很多列，限四五列。怪物按出现层数排，方便查当前这层。护甲和首领条目少，先不做 | <https://pixeldungeon.wiki/Enemies>、<https://terraria.wiki.gg/wiki/Swords> | 中，标签多数现成 | 能，数据已经有 |
| 8 | 游戏里的物品和怪物说明窗口 | 加一个直接到对应条目的链接。[已有的计划](../../architecture/wiki.md#之后各批)只有标题页和游戏菜单。先要确认打开 wiki 不会丢掉当前这一局 | 没有找例子 | 中，一个按钮的字 | 能，靠类编号对应 |
| 9 | 状态 | 来源改成对齐的表：来源、持续、概率，按物品、怪物、其他分组。很多来源的时长和概率随强化等级变，一行写不下，手机上更挤，要先想好这些怎样放 | <https://terraria.wiki.gg/wiki/On_Fire!> | 中偏大，几个标签 | 能，数据已经有 |
| 10 | 以后的变体 | 同名条目之间放一排标签，点了到另一个游戏的同一条 | <https://slaythespire.wiki.gg/wiki/Vajra> | 中，等有第二个变体 | 能，靠类编号对应 |

架构文档写着原定的内容[做完就发布，不再加内容](../../architecture/wiki.md#范围和已定的事)。使用者放宽了这一条，加上了前一小节的几件事；第 2 到 9 条也是加东西，放不放在发布前要另外决定。第 1 条是改错。

另有一处样子上的小改可以考虑：首领和怪物的图放大一些，参考 Fandom 的粘咕页。

还有三处补内容，数都见[下面](#fandom-的原版页面)：楼层页写出怪物多久补充一只、夜里和拿到护符以后加快；状态页的树肤写出起始强度；职业护甲写明不要用损坏的护甲去改。第一处最值得先做。

看过以后不建议做的：

- **点表头排序**：我们最长的一类不到三十行，默认次序排好就够，手机上表头也难点。
- **一个条目一页**：它对搜索引擎有好处，但[架构文档](../../architecture/wiki.md#有哪些页面)已经比较过并选了锚点，这次没有看到推翻它的理由。

### 商店里买不到的物品写了商店价

商店的货由 [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range) 决定：固定几样，加上按权重抽的药剂和卷轴。升级卷轴、力量药剂、根骨药剂的权重是零（[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L96-L111)），灭绝卷轴不在抽取的列表里，所以四样都不会出现在货架上。我们的页面给它们列了第 6、11、16、21 层的商店价，读者会以为买得到（推断）。价格本身没有算错，是多写了。这四样能卖给店主，卖价仍然有用。

### 升级卷轴和力量药剂一共有几个

我们按区域写升级卷轴的数量：2–3、2–4、2–4、2–4、0–2。各区的数互相牵制，前面多了后面就少，读者自己相加会得到 8–17，这是错的。写累计数没有这个问题，玩到一半的人还能据此判断有没有漏捡。

下表按 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#souNeeded,chance) 的公式逐层精确算出：

| 到哪一层为止 | 楼层专门安排的升级卷轴 |
|---|---|
| 第 4 层 | 2 张 60%，3 张 40% |
| 第 9 层 | 5 张 72%，6 张 28% |
| 第 14 层 | 8 张 74.4%，9 张 25.6% |
| 第 19 层 | 11 张 74.9%，12 张 25.1% |
| 第 24 层 | 11 张 7.5%，12 张 55.0%，13 张 37.5% |

第 21 层照样抽，抽中了也计数，但[那一层](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#createItems)不放出来，等于丢了一张。

力量药剂用同样的办法（[posNeeded](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#posNeeded)）：前四个区域各正好 2 瓶，整局 8 瓶 25%、9 瓶 75%。

页面上要写成「楼层专门安排的」，不能写「一共能找到」：注魔卷轴扔进蜕变之泉能换成升级卷轴，[腐莓之种](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java)能炼成力量药剂，都不在这些数里。

## Fandom 的读者会找、我们没有的

下面是 Fandom 的原版页面上有、我们那一份里没有的。

正在补的，见[使用者已经定下的](#使用者已经定下的)：

- **打法**：五个区域和五个首领各有一篇攻略，另有几条专题；武器、怪物、首领、物品页都有小贴士。
- **英雄和专精的页面**，包括两个专精怎么选。
- **徽章和挑战**：Fandom 的原版部分也没有这样的页面。菜单里没有，站内搜索只找到一个变体的页面。

没有计划的：

- **版本历史和已经删除的内容**：看过的武器、状态、粘咕、战士页都有版本历史，状态页还列了删掉的状态。按已定的范围不写。
- **变体的资料**：那一份里只有原版。
- **趣闻**。
- **评论和编辑**：按已定的范围不做编辑。

一张表比较全部武器或怪物，Fandom 的原版武器页和敌人页也没有，是别的站有，见建议第 7 条。

## 和我们说法不同的地方

原版的说法对照了 1.9.1 的 Java 源码；1.9.2a 改过的地方按[改动清单](../original/version-1-9-2a.md)判断。没有对照破碎版和 Remixed 的数值，它们是别的游戏，和我们不同不算矛盾。

### Fandom 的原版页面

| 它的说法 | 代码 | 谁对 |
|---|---|---|
| 短剑要 10 点力量，平均伤害 5 | 力量 11，伤害 1–12，按游戏自己的算法平均是 6（[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#ShortSword,max0)）。它写的是一阶武器的通用公式，短剑另有规定 | 我们对 |
| 战锤平均伤害 15 | 伤害 5–24，平均 14：最大值按小数算出来略小于 25，取整成 24（[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#max0)） | 我们对 |
| 隐形时读卷轴、用法杖、攻击就会现身 | 只有视野里有敌人时才会（[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#dispel)） | 我们对，它少了条件 |
| 离开花园后，暗影融合再持续 1 回合 | 每 2 回合检查一次，第二次才消失，所以是 2 到 4 回合；看到敌人时提前消失（[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#act,prolong)） | 我们对 |
| 粘咕蓄力的概率是 1 | 能攻击时三分之一（[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack)） | 我们对 |
| 粘咕在水里每移动一步回 1 点生命；进场后楼梯就消失 | 站在水里每次行动都回，不必移动；它第一次移动时楼梯才消失（[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#act,move)） | 我们对 |
| 英勇之跃消耗当前生命的一半，眩晕 2 回合 | 消耗三分之一，麻痹 3 回合，1.9.1 和 1.9.2a 相同（[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper,SHOCK_TIME)） | 我们对 |
| 近战伤害在最小和最大之间均匀分布 | 不是均匀的，中间的数出现得多（[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#damageRoll)、[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#NormalIntRange)） | 我们对，命中与伤害页写了 |
| 长剑平均伤害 15（武器怎样计算那一页） | 伤害 4–22，平均 13。它的武器页写的就是 13，两页不一致 | 我们对 |
| 白化老鼠一定掉神秘的肉（敌人页） | 白化老鼠没有自己的掉落（[Albino.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Albino.java)）。它的老鼠页写的是什么都不掉 | 我们对 |
| 老鼠出现时有三十分之一是白化的 | 只有进层以后补充的怪物才会换成稀有变种，一开始就在的不会（[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner)） | 我们对 |
| 治疗药剂每回合回复一些，并解除全部负面状态 | 一次回满，只解除中毒、残废、虚弱、流血（[PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#heal)） | 我们对 |

说得不够准的两处：

- **狙击手的标记**：它说狙击手和法师都能得到。法师里只有战斗法师能，而且要用投掷武器打中，原因是代码里少了一个 `break`（[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc)）。下一次投同一个目标只花一半时间，这一点它说得对。我们写的是狙击手或战斗法师。
- **角斗士连击最多 13 下**：代码里没有这个上限。允许的间隔每一下少 0.1 回合，第 13 下后只剩 0.11 回合，所以能连几下由出手快慢决定（[Combo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Combo.java#hit)）。我们写的是间隔表。

它说得对，而我们没有写全的：

- **树肤的起始强度**：守望者踩到植物或高草时是生命上限的三分之一（[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java)、[HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java)），吃冷冻生肉片时是四分之一（[FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java)）。我们只写了随生命上限变。

- **怪物补充的快慢**：它在治疗药剂页提到夜里刷怪更快。代码里怪物不够数时每 50 回合补一只，夜里和拿到护符以后每 25 回合（[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner,TIME_TO_RESPAWN)）；夜里指设备时间早于 7 点（[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel)）。我们只写了会陆续补充，没有写多久，全站没有提到夜里。游戏进入楼层时会提醒夜里更危险，读者很可能来查。
- **把护甲配件包用在损坏的护甲上**：减伤按损坏时的数固定下来，以后修不回来（[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#upgrade)）。我们写的是照搬当时的减伤，没有点明损坏时会吃亏。

核对过、和代码一致的：其余武器和投掷武器的平均伤害、力量、命中和延迟，列出的买价和卖价；命中 20 次鉴定；升级、磨损、力量富余和投掷武器力量的规则；装备磨损页的各项次数、损坏后的效果和修理办法；附魔的抽取比例和触发概率；植被护甲、草药疗养、火把、气体免疫、漂浮和灵视的数值；豺狼暴徒激怒；粘咕的其余数值；狂暴的界限；狂战士被围住时攻击加快，这一条是 1.9.2a 才有的（[Hero.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay)）。

### pixeldungeon.wiki 的原版页面

| 它的说法 | 代码 | 谁对 |
|---|---|---|
| 前一局英雄遗骸里的装备一定带诅咒，但不会降级 | 强化等级超过由层数算出的上限时降到上限（[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get)） | 我们对，鉴定页写了上限 |
| 打开后冒出怨灵的遗骸都是前一局英雄的 | 普通楼层随机放的物品也有一部分是遗骸（[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#createItems)），里面有诅咒物品就会冒怨灵（[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open)） | 我们对 |
| 灭绝卷轴消灭本层全部角色 | 首领除外（[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)） | 我们对 |
| 重生十字架不能堆叠 | `stackable` 是真（[Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#L24-L28)） | 它错；我们没有写 |

下面几条它说得对，而我们没有写全：

- **整局的升级卷轴**：它给的是到每个区域为止的累计数，全局写 11 张约 7.5%、12 张约 55%、13 张约 37.5%，和[按公式算的](#升级卷轴和力量药剂一共有几个)一致。
- **复活后饱食恢复**：它在提示里讲到饿死时用十字架，复活后饱食是满的。对，而且不限于饿死：死亡时英雄移出行动者，[全部状态都去掉](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#destroy,onRemove)，饥饿也在内；[复活](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resurrect,live)再挂上从零开始的饥饿。我们没有写。
- **灭绝卷轴可以多得**：给出奖励后，火的浓度是零，[不再起作用](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#act)，也不再打新标记，但火还记在关卡里。这时还带着标记的生物死去、又算得上经验，就再给一张（[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice)）。机会很短：标记从打上起只有 5 回合，不过英雄身上的没消失时，打中的目标会得到新的 5 回合。我们没有写。
- **英雄带着标记去杀怪**：它说这样杀死的都算献祭，说宽了。1.9.2a 是在英雄的近战或投掷打中时给目标打上标记，1.9.1 没有这一条，见[献祭之火](../original/version-1-9-2a.md#献祭之火)；用法杖、毒气、燃烧杀死的，要目标自己已经带着标记才算。我们的状态页写的是对的，献祭室没有写。

给出奖励后如果存档再读档，火的位置会丢，变成地图左上角的第一格，之后再给的卷轴落在那里，拿不到。这是读代码推断的，没有实际运行。

### 萌娘百科

以下都是我们对。多数错处像是把破碎版的规则写了进来（推断）。

| 它的说法 | 代码 |
|---|---|
| 战士开局带 8 支标枪 | 8 支飞镖（[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior)） |
| 法师开局的武器是魔杖，认识鉴定卷轴、升级卷轴和液火药剂 | 武器是指虎，另带魔弹法杖；药剂和卷轴里只认识鉴定卷轴（[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initMage)） |
| 盗贼带暗影斗篷，认识三种物品 | 带 +1 的暗影戒指（已鉴定）；药剂和卷轴里只认识探地卷轴（[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initRogue)） |
| 女猎手带灵能弓，认识三种物品 | 带回旋镖，药剂和卷轴一种都不认识（[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHuntress)） |
| 第 21 层商店有五阶武器、板甲 | 关刀、战锤、板甲三样里只有一样（[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range)） |
| 铁匠在 11 到 14 层 | 12 到 14 层（[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn)） |
| 小恶魔要 6 个徽记；戒指 +3、+4 各 35%，+0、+1 是 15% | 杀魔像要 6 个，杀武僧要 8 个；先抽到没有诅咒的 +1 或 +2，再加 2，所以 +3、+4 各一半（[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#spawn)、[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#random)） |
| 老杖匠有两种任务 | 三种，另一种是幻影鱼（[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn)） |
| 狂战士生命到零时狂暴，伤害翻倍 | 生命不高于四成时，伤害乘 1.5（[Fury.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Fury.java#LEVEL)、[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damageRoll)） |

## 各站的许可

「能不能用」是按许可名称作的判断，没有请人核实。本项目按 GPL-3.0-or-later 发布，见[许可记录](../../licenses.md)。现在一个字都没有用，[已定的范围](../../architecture/wiki.md#范围和已定的事)也写明不抄。

| 站 | 页面上写的许可 | 如果以后要用它的文字 |
|---|---|---|
| Fandom 像素地牢 | CC BY-SA，页面上没有写版本号 | 先确认版本，再照下面同名许可办 |
| pixeldungeon.wiki | CC BY-SA 4.0 | 可以改编后按 GPL 第 3 版并进来，不能反过来，也不包括「或以后的版本」：并进来的那部分要单独标明只按 GPLv3。要署名、给出原页链接、写明改过 |
| 杀戮尖塔 | CC BY-SA 4.0 | 同上 |
| NetHackWiki | 大部分页面 CC BY-SA 3.0，少数另有约定 | 3.0 不能直接并进 GPL。它允许改编作品改用同一许可的更高版本，所以可以先改按 4.0，再照上面办；真要用时先找懂的人确认 |
| CrawlWiki | 大部分页面是 GNU 自由文档许可 | 和 GPL 不兼容，不能并进来 |
| 泰拉瑞亚 | CC BY-NC-SA 4.0 | 禁止商用，和 GPL 不兼容，不能并进来 |
| 萌娘百科 | CC BY-NC-SA 4.0，另写明禁止商业使用 | 同上 |
| Remixed | 看过的页面上没有看到许可 | 当作不许用，要用先问作者 |

各站的游戏图片属于游戏的作者，不随文字的许可走。数值和规则这类事实可以自己从代码里得出，不需要用它们的文字。

## 没有查清的

- Fandom：手机上的样子；广告在别的时候载入是什么样、能不能折叠；附魔页、各篇攻略的正文、破碎版武器页里的数值比较。装备磨损页说电脑版退出再进游戏会修好全部损坏的物品，没有核对。
- 各站的打开速度：只在一台机器上看，缓存有影响，没有列数字。
- Remixed 的 wiki 和 pixeldungeon.wiki 破碎版页面的数值对不对。
- 只用脚本读了结构、没有截图看版面的：NetHackWiki 的失明页和命中页，CrawlWiki 的减速、护甲值和斧类页，泰拉瑞亚的防御页，杀戮尖塔的易伤页和机制页，Remixed 除首页、敌人页和物品页以外的页面。各站手机宽度只看了一到三页。
