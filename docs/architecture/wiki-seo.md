# wiki 的搜索引擎优化怎么做

状态：做法已由使用者定下，还没有实现。等 wiki 改用 SolidJS 写完、新的外观合入以后，在翻译 wiki 之前做，见[次序](#次序)。

库的比较、试用结果和各家搜索引擎的文档在[调研](../research/seo-libraries.md)里，本文只写决定和做法。wiki 本身的设计见 [wiki.md](wiki.md)。

## 决定

- 给搜索引擎看的标签直接写在一个 Solid 组件里，不用 SEO 库。
- 使用者问库，是想靠它减少写错和漏写。不用库，就要由下面四样东西保证，**不靠人或 AI 逐页看**：
  1. 标签只在一处写，页面只交数据。
  2. 类型：漏了必填的数据，编译不过。
  3. 每次打包都有一段程序读完最后的每一个 HTML 文件，有一处不对就打包失败。
  4. 这段程序自己也有测试：每条规则都有一个故意弄坏的例子，必须查得出来。
- 结构化数据的类型用 schema-dts，HTML 的结构用 html-validate 查。两个都只作开发依赖，不进产物。
- schema.org 的词汇比搜索引擎用到的多得多。核对时照搜索引擎文档写明的要求，不以类型通过为准。
- agentic-seo-check 只在发布前手工跑一次，用固定的版本，设 `DO_NOT_TRACK=1` 关掉它的统计，不用它的 `share` 命令。它是多看一眼，打包过不过不取决于它。

## 只在一处写

wiki 页面的 `<head>` 由外壳里的 `Head` 组件写出，分类和页面都碰不到它。它要的东西只有三个来源：

| 数据 | 从哪里来 |
|---|---|
| 标题和描述 | 一张表，每个页面一行，中文和英文都要写 |
| 网址、语言列表、收不收录、面包屑 | 由页面清单 `routes()` 算出来，不许手写 |
| 网站名、预览图 | 共用的常量 |

分享用的标题、描述和网址，从同一份标题、描述和规范网址得来，不另外写，所以不会改了一处忘了另一处。

首页和游戏页是两个手写的 HTML 文件，标签直接写在文件里。它们和 wiki 页面受同一段程序核对。

## 类型保证什么

- 标题和描述的表，键写成「全部页面名」，值里中英文都必填。加了页面没写标题或描述，编译不过。
- 规范网址、语言列表、面包屑用一种专门的网址类型，只有 [project-url.ts](../../src/shared/project-url.ts) 里新加的那个函数能造出它。直接写字符串编译不过。
- 面包屑用 schema-dts 的 `WithContext<BreadcrumbList>`，字段名写错编译不过。
- `Head` 组件的每个属性都必填。确实可以没有的（例如不收录的页面没有语言列表）写成明确的两种情形，不写成可以省略。

类型管不到文字对不对、最后的 HTML 对不对，这些由下面的检查管。

## 每次打包都查什么

**在哪里跑。** 一个新的 Vite 插件，排在最后，等全部文件写完以后从磁盘上读。读的就是要发布的那些文件，别的插件改过的地方也看得到。查出问题就让打包失败，把全部问题一次列出来。本机的 `pnpm run build` 和持续集成跑的是同一条命令，所以不用另外接。

**查哪些页面。** 清单来自生成页面的代码：wiki 页面用 `routes()`，首页和游戏页用 [pages.plugin.ts](../../scripts/pages.plugin.ts) 的 `PAGES`，再加上 `404.html`。产物里有一个 HTML 文件不在清单里，或清单里有一页没生成，都算错。所以加了新页面，不用任何人记得，它就在检查范围里。

**哪些页面该收录**也由程序算，不靠记：

- 这种语言的 wiki 文字全部译好，才收录。迁进 `i18n/` 以前只有中文简体和英文是这样；迁进去以后按「一条不缺」来算。
- 只有一个 wiki 的时候，`/wiki/` 那几页不收录：它只有一个标题和一个链接，也没有别的页面链到它。有了第二个 wiki 自动改成收录。
- `404.html` 不收录。

下面的「宽度」指中文字算 2、英文字母算 1。标了「自定」的数字没有官方依据，是我们为了查出太短和太长的文字定的，写在一处，可以改。

### 页面清单

| 规则 | 依据或原因 |
|---|---|
| 清单里的每一页都有文件，产物里没有清单以外的 HTML 文件 | 新页面不会漏查 |
| 首页、游戏页、英文和中文简体的 wiki 首页一定是收录的 | 防止一处写错，让全站变成不收录 |
| 产物里没有 `robots.txt` | 放在子路径下无效，留着会让人以为它有用 |

### 标题

| 规则 | 依据或原因 |
|---|---|
| 正好一个 `<title>`，不空 | 各家都用 |
| wiki 页面以本页 `<h1>` 的文字开头，以网站名结尾，网站名只出现一次（wiki 首页的 `<h1>` 就是网站名，只查开头） | 谷歌会拿标题和页面上的大标题对照 |
| 宽度不超过 60（中文）或 70（别的语言，自定） | 百度只留 60 个字节 |
| 同一种语言里，收录的页面标题各不相同 | 每家都要求 |

### 描述

| 规则 | 依据或原因 |
|---|---|
| 正好一个，不空，没有换行和 HTML 标签 | |
| 宽度 70 到 160（自定） | 太短说不清，太长会截断 |
| 同一种语言里，收录的页面描述各不相同，也不和标题相同 | 谷歌、百度、Naver |

### 标题和描述里的文字

| 规则 | 依据或原因 |
|---|---|
| 没有没填的占位符（`{`、`__`、`undefined`、`null`、`[object`），没有转义了两次的字符（`&amp;amp;`） | 数字和名字是填进去的，最容易漏 |
| 中文页的标题和描述里有汉字，英文页的没有 | 查出拿错了语言 |
| 别的语言收录以后，描述不能和英文页的相同 | 查出漏译：现在缺译文时会悄悄显示英文 |
| 含剧透的页面，标题、描述、分享标签和面包屑里没有本页任何一个条目的名字 | 不能在搜索结果里先说出来 |

### 规范网址

| 规则 | 依据或原因 |
|---|---|
| 正好一个，等于网站网址加本页的路径 | 最常见的错是所有语言都指到英文页 |
| 是 https 的完整网址，以 `/` 结尾，没有 `index.html`、`?` 和 `#` | 谷歌、Yandex、Naver 要完整网址 |
| `og:url` 和它相同 | |

### 收录

| 规则 | 依据或原因 |
|---|---|
| 不该收录的页面正好有一个 `noindex` | |
| 该收录的页面没有任何 `robots` 标签 | 防止把调试时加的留到发布 |

### 语言列表

| 规则 | 依据或原因 |
|---|---|
| 收录的页面正好列出这一页全部收录的语言，包括自己，不多不少 | 谷歌：漏了自己或对方时可能整组不算 |
| 甲列了乙，乙也列了甲 | 同上。从最后的 HTML 里两边都查 |
| 另有一个 `x-default`，指到英文版 | |
| 列出的每个网址都存在、都收录、规范网址就是它自己 | 指到不收录的页面没有用，还可能连累别的语言 |
| 语言代码在[语言表](i18n.md#语言表)里，同一个代码只出现一次 | |
| 不收录的页面、首页、游戏页和 `404.html` 没有语言列表 | 首页和游戏页各语言共用一个网址 |

### 站点地图

| 规则 | 依据或原因 |
|---|---|
| 部署根下有 `sitemap.xml`，里面的网址正好是全部收录的页面，不重复 | 两边都查：漏了收录的，或多了不收录的 |
| 每个网址和那一页的规范网址一字不差 | 谷歌：两处不一致时会混乱 |
| 是合法的 XML，命名空间正确，只有 `<loc>` | 格式固定，不用另装校验工具 |
| 不超过五万个网址和 50 MB | 各家相同的上限 |

### 面包屑

| 规则 | 依据或原因 |
|---|---|
| 收录的 wiki 页面正好有一段结构化数据，能解析，`@type` 是 `BreadcrumbList` | |
| 有 2 到 3 项，`position` 从 1 起连续 | 谷歌至少两项，Yandex 建议不超过三项 |
| 每项的 `name` 不空，第一项写网站名，不写「首页」「Home」 | Naver 不要笼统的词 |
| 每项有 `item` 和 `url`，两个相同，都是收录的页面的规范网址，最后一项是本页 | 谷歌读 `item`，Yandex 的文档写的是 `url` |
| 最后一项的 `name` 和本页的 `<h1>` 相同 | 谷歌：不能写页面上看不到的内容 |
| 页面里 `<script` 和 `</script>` 的个数相同 | 数据里的 `<` 没转义时，脚本会提前结束 |
| 不收录的页面没有结构化数据 | |

### 分享标签和预览图

| 规则 | 依据或原因 |
|---|---|
| `og:type`、`og:site_name`、`og:title`、`og:description`、`og:url`、`og:image` 和它的宽、高、说明，加上 `twitter:card`，各正好一个，不空 | |
| `og:title`、`og:description` 和标题、描述相同 | |
| 预览图是完整网址，文件在产物里，真的宽高和写的相同 | 写成相对地址是常见的错 |
| 图不小于 1200×630，不小于 5000 字节，宽高比不超过 3:1 | Facebook 和 Naver |

### 正文和链接

| 规则 | 依据或原因 |
|---|---|
| `<html>` 的 `lang` 和清单里的语言相同，`dir` 和语言表相同 | |
| 正好一个不空的 `<h1>` | |
| 有 `charset`，在文件的前 1024 个字节里；有 `viewport` | |
| 没有 `<base>` 和自动跳转的 `<meta>` | 它们会改变相对地址，或让页面不被收录 |
| 站内链接指到的文件和锚点都存在，不指到 `index.html`，指到目录时以 `/` 结尾 | 前一半 [built.ts](../../scripts/wiki/built.ts) 已经在查，搬过来每次打包都跑 |
| 从首页沿链接走，到得了每一个收录的页面 | 只靠站点地图的页面很难被收录 |
| 每个链接都有文字或朗读用的名字 | |
| 页面里没有 `localhost`、`127.0.0.1` 这类开发用的地址 | |
| 含剧透的内容在 HTML 里，外面有 `data-nosnippet` | 谷歌和必应都认它 |

### html-validate

每次打包对全部 HTML 文件跑它的 `standard` 规则，有一条不过就失败。调研时 536 页用了约 12 秒。关掉两条：`input-attributes` 和 `valid-autocomplete`。它们不许勾选框写 `autocomplete`，而含剧透的页面有意这样写。以后再要关哪一条，在配置里写明原因。

### 例外

- 游戏页的画面全由脚本画，HTML 里没有正文，所以「正好一个 `<h1>`」不查它。
- `404.html` 只查标题、`<h1>`、`noindex`、链接和 html-validate，它不需要描述、规范网址和分享标签。

每个例外写在代码的一张表里，带原因；表里的例外用不上了，检查也失败，免得留着旧的例外盖住新的错。

## 怎样证明检查有用

- 每条规则有一个名字，全部名字写成一个类型。测试里的「弄坏的办法」是一张以规则名为键的表，**少一条编译不过**。
- 测试先用真的生成器生成一个小网站：两种收录的语言、一种不收录的，各有一个普通页和一个含剧透的页，加上首页、游戏页和 `404.html`。原样检查，必须没有问题。
- 然后逐条弄坏：每次只改一处，检查必须报出那条规则的名字，并且指出是哪一页。
- 「产物里多了一页」「少了一页」也各有一个例子，证明新页面不会漏查。
- 测试不用打包，也不开浏览器，放在 `scripts/` 的测试里。

## 每种页面写什么

标题的格式：wiki 首页自成一句；别的页面是「页面名：这一页有什么 · 网站名」。页面上的 `<h1>` 仍是短的页面名。描述写读者会搜的词，说清这一页有哪些内容。

下面两张表里，除 wiki 首页以外，标题后面都还要接网站名，表里省略了：中文是「 · 像素地牢 Wiki」，英文是「 · Pixel Dungeon Wiki」。例如「药剂：效果、价格和出现几率 · 像素地牢 Wiki」。表里的标题和描述都用脚本量过，合乎上面的长度和不重复的规则。

- 描述里的数目（例如「全部 18 种武器」）由登记表填，不手写。
- 标 ※ 的是含剧透的页面。它们的描述另写，不再用提示里的那句话。只说有哪类内容，不出现条目的名字，末尾写明含剧透。
- 没译好的语言：标题和描述照样要有（现在显示英文），只是不收录。译 wiki 时，这两张表和别的词条一起译。

### 中文

| 页面 | 标题 | 描述 |
|---|---|---|
| wiki 首页 | 像素地牢 Wiki：原版 1.9.2a 的物品、怪物和规则 | 《像素地牢》原版 1.9.2a 的中文资料：物品、怪物、楼层、房间、状态和打法。名字和数值直接取自这款网页版游戏的代码。 |
| `interface/screen/` | 地牢画面：每个图标和按钮是什么 | 《像素地牢》地牢画面上的状态栏、工具栏、图标、地图标记和飘字各是什么，点了会怎样，配有标注的截图。 |
| `interface/controls/` | 操作：触摸、鼠标和键盘怎样用 | 《像素地牢》网页版用触摸、鼠标和键盘怎样操作：点一格会做什么，怎样休息、扔东西、用法杖、拖动和缩放。 |
| `interface/windows/` | 窗口和菜单：背包数字和各个窗口 | 《像素地牢》背包格上的数字和颜色是什么意思，物品、英雄、图鉴、日志、设置等窗口和菜单里各有什么。 |
| `heroes/` | 英雄：四个职业、专精和护甲技能 | 战士、法师、盗贼和女猎手的开局装备、职业特性和护甲技能，每个职业的两种专精，以及精通之书从哪里来。 |
| `weapons/` | 武器：伤害、力量需求和命中 | 全部 18 种武器的伤害、力量需求、攻击速度和命中，近战和投掷各有一张总表，附各强化等级的数值和获得方式。 |
| `armor/` | 护甲：减伤、力量需求和强化 | 全部 9 种护甲每次减掉多少伤害、需要多少力量，强化以后怎样变化，力量不够时会怎样，以及获得方式。 |
| `potions/` | 药剂：效果、价格和出现几率 | 全部 12 种药剂喝下和扔出去的效果、卖价和买价、随机生成时的占比，以及在哪些楼层和房间能捡到。 |
| `scrolls/` | 卷轴：效果、价格和出现几率 | 全部 13 种卷轴读了以后的效果、卖价和买价、随机生成时的占比，以及升级卷轴在各个区域一共有几张。 |
| `wands/` | 法杖：各强化等级的伤害和效果 | 全部 13 种法杖在各强化等级的伤害、持续时间和充能，飞弹怎样飞、会被什么挡住，以及获得方式。 |
| `rings/` | 戒指：各强化等级的加成 | 全部 12 种戒指在各强化等级给多少加成，戴两枚同样的戒指叠不叠加，有哪几种例外，以及获得方式。 |
| `food/` | 食物和种子：饱食、回复和植物效果 | 口粮、馅饼和各种肉填多少饱食、有什么副作用，八种种子长出的植物有什么效果，以及在哪里能得到。 |
| `other-items/` | 其他物品：钥匙、袋子和任务物品 | 钥匙、袋子、任务物品、炸弹、露珠、火把等物品有什么用，哪些复活后还在、哪些不能卖，以及从哪里来。 |
| `monsters/` | 普通怪物：生命、伤害、命中和掉落 | 全部 28 种普通怪物的生命、伤害、命中率、护甲和出现楼层，附掉落、抗性、免疫和特殊攻击，开头有一张总表。 |
| `bosses/` ※ | 首领：数值、攻击方式和掉落 | 《像素地牢》原版每个首领的生命、伤害、攻击方式、免疫和掉落。本页含剧透，打开后先看到提示。 |
| `characters/` | 角色：任务、奖励和店主 | 地牢里给任务的四个角色在哪几层出现、要你做什么、给什么奖励，以及店主、鼠王、金色蜜蜂和镜像的规则。 |
| `effects/` | 状态：由什么造成、持续多久 | 中毒、燃烧、麻痹、隐形等状态有什么效果，由哪些怪物、物品和陷阱造成，各持续多少回合，怎样提前解除。 |
| `enchantments/` | 附魔和刻印：发动几率和效果 | 武器附魔和护甲刻印各有什么效果，在各强化等级有多大几率发动，随机出现时各占多少，负等级怎样算。 |
| `floors/` | 楼层：每层的怪物、陷阱和物品 | 《像素地牢》五个区域每一层的怪物和数量、陷阱、商店货物和能捡到的东西，以及怪物多久补充、夜里有什么不同。 |
| `rooms/` | 房间：特殊房间里有什么 | 商店、图书馆、宝库、墓室、魔法井等特殊房间在哪些楼层出现，有多大机会遇到，里面有什么，怎样进去。 |
| `badges/` ※ | 徽章：全部徽章怎样获得 | 《像素地牢》原版全部徽章的获得条件，按类别列出，附徽章会解锁什么。本页含剧透，打开后先看到提示。 |
| `challenges/` ※ | 挑战与得分：每项挑战和计分办法 | 《像素地牢》每项挑战改了哪些规则、会让哪些徽章得不到，以及排行榜的得分怎样算。本页含剧透，打开后先看到提示。 |
| `mechanics/combat/` | 命中与伤害：命中率和减伤怎样算 | 《像素地牢》怎样决定打没打中，伤害怎样算、怎样被护甲减掉，偷袭、力量不够和攻击快慢各有什么影响。 |
| `mechanics/hunger/` | 饥饿：多久会饿、挨饿掉多少生命 | 《像素地牢》的饥饿值多久涨一次，多久开始饿、多久开始掉生命，各种食物能顶多久，盗贼有什么不同。 |
| `mechanics/levelling/` | 升级：经验、强化物品和耐久 | 《像素地牢》升到下一级要多少经验、每级加多少属性，怪物给多少经验，物品强化、耐久和诅咒怎样算。 |
| `mechanics/identification/` | 鉴定：怎样认出药剂、卷轴和装备 | 《像素地牢》每局打乱药剂、卷轴、法杖和戒指的外观，怎样认出它们，装备多久知道等级，诅咒怎样解除。 |
| `tactics/start/` | 打法：开头几层怎样活下来 | 《像素地牢》开头几层怎样偷袭、搜索、休息，怎样试不认识的药剂和卷轴，每条建议都写明依据的游戏规则。 |
| `tactics/regions/` ※ | 打法：五个区域的危险和任务 | 《像素地牢》五个区域各有哪些危险和任务、该做什么准备，每条建议都写明依据的规则。本页含剧透，打开后先看到提示。 |
| `tactics/bosses/` ※ | 打法：首领怎样行动、怎样应付 | 《像素地牢》每个首领怎样行动、怎样应付、哪些状态对它有效，每条建议都写明依据的规则。本页含剧透，打开后先看到提示。 |
| `tactics/classes/` | 打法：职业的长处和用法 | 《像素地牢》战士、法师、盗贼和女猎手各有什么长处、开局怎样打、专精选哪个，每条建议都写明依据的游戏规则。 |

### 英文

| 页面 | Title | Description |
|---|---|---|
| wiki 首页 | Pixel Dungeon Wiki: items, monsters and rules of version 1.9.2a | A guide to the original Pixel Dungeon 1.9.2a: items, monsters, floors, status effects and tactics, with numbers taken from the game code. |
| `interface/screen/` | The dungeon screen: every icon and button | What every bar, icon, map mark and floating number on the Pixel Dungeon screen means and what tapping it does, with a labelled picture. |
| `interface/controls/` | Controls: touch, mouse and keyboard | How to play Pixel Dungeon in the browser by touch, mouse or keyboard: what a tap does, resting, throwing, zapping, panning and zooming. |
| `interface/windows/` | Windows and menus: the backpack and every window | What the numbers and colours in the Pixel Dungeon backpack mean, and what the item, hero, Catalogus, journal and settings windows hold. |
| `heroes/` | Heroes: classes, subclasses and armor abilities | Starting gear, class traits and armor abilities of the Warrior, Mage, Rogue and Huntress, their two subclasses each, and the Tome of Mastery. |
| `weapons/` | Weapons: damage, strength and accuracy | Damage, strength needed, speed and accuracy of all 18 Pixel Dungeon weapons, with one table for melee and one for thrown, and where to find them. |
| `armor/` | Armor: damage reduction, strength and upgrades | How much damage each of the 9 armors in Pixel Dungeon absorbs, the strength it needs, how upgrades change it and where to find it. |
| `potions/` | Potions: effects, prices and how common they are | What each of the 12 Pixel Dungeon potions does when drunk or thrown, its price, how common it is and on which floors it can be found. |
| `scrolls/` | Scrolls: effects, prices and how common they are | What each of the 13 Pixel Dungeon scrolls does, its price, how common it is, and how many Scrolls of Upgrade each region holds. |
| `wands/` | Wands: damage and effects at each level | Damage, duration and recharge of all 13 Pixel Dungeon wands at each upgrade level, how their bolts travel and where to find them. |
| `rings/` | Rings: bonuses at each upgrade level | The bonus each of the 12 Pixel Dungeon rings gives at every upgrade level, whether two of a kind add up, and where to find them. |
| `food/` | Food and seeds: hunger, healing and plants | How filling each food in Pixel Dungeon is and its side effects, what the plant from each seed does, and where to find them. |
| `other-items/` | Other items: keys, bags and quest items | What keys, bags, quest items, bombs, dewdrops and torches do in Pixel Dungeon, which survive an Ankh, which cannot be sold and where they come from. |
| `monsters/` | Monsters: health, damage, hit chance and loot | Health, damage, hit chance, armor and floors of all 28 ordinary Pixel Dungeon monsters, with their loot, resistances and special attacks. |
| `bosses/` ※ | Bosses: numbers, attacks and loot | Health, damage, attacks, immunities and loot of every boss in the original Pixel Dungeon. Contains spoilers; the page asks before showing them. |
| `characters/` | Characters: quests, rewards and shopkeepers | Where the four quest givers of Pixel Dungeon appear, what they ask for and what they give, plus shopkeepers, the Rat King, bees and mirror images. |
| `effects/` | Status effects: causes and how long they last | What poison, burning, paralysis, invisibility and the other Pixel Dungeon effects do, what causes them, how long they last and what ends them. |
| `enchantments/` | Enchantments and glyphs: chances and effects | What every weapon enchantment and armor glyph in Pixel Dungeon does, its chance to take effect at each level and how common it is. |
| `floors/` | Floors: monsters, traps and items on each floor | Monsters, traps, shop goods and items on every floor of Pixel Dungeon, how often new monsters arrive and what changes at night. |
| `rooms/` | Rooms: what each special room holds | On which floors the shops, libraries, treasuries, crypts, magic wells and other special rooms of Pixel Dungeon appear, and what is inside. |
| `badges/` ※ | Badges: how to earn every badge | How to earn every badge of the original Pixel Dungeon, listed by group, and what badges unlock. Contains spoilers; the page asks before showing them. |
| `challenges/` ※ | Challenges and score: every rule change | What each Pixel Dungeon challenge changes, which badges it rules out and how the score is counted. Contains spoilers; the page asks before showing them. |
| `mechanics/combat/` | Hitting and damage: hit chance and armor | How Pixel Dungeon decides whether an attack hits, how damage and armor are rolled, and what surprise attacks and missing strength change. |
| `mechanics/hunger/` | Hunger: when you get hungry and starve | How fast hunger grows in Pixel Dungeon, when you get hungry and start losing health, how far each food goes and what differs for the Rogue. |
| `mechanics/levelling/` | Levelling up: experience, upgrades and durability | Experience needed for each Pixel Dungeon level and what a level gives, plus how upgrading items, durability and curses work. |
| `mechanics/identification/` | Identification: potions, scrolls and equipment | How to identify potions, scrolls, wands, rings, weapons and armor in Pixel Dungeon, what found items can be and how curses come off. |
| `tactics/start/` | Tactics: the first floors and how to survive them | How to survive the first floors of Pixel Dungeon: surprise attacks, searching, resting and testing unknown potions, each tip with its rule. |
| `tactics/regions/` ※ | Tactics: the five regions, dangers and quests | The dangers and quests of the five Pixel Dungeon regions and how to prepare, each tip with its rule. Contains spoilers; the page asks before showing them. |
| `tactics/bosses/` ※ | Tactics: bosses and how to fight them | How each Pixel Dungeon boss acts, how to fight it and which effects work on it, each tip with its rule. Contains spoilers; the page asks before showing them. |
| `tactics/classes/` | Tactics: classes and how to play them | How to play the Warrior, Mage, Rogue and Huntress in Pixel Dungeon: strengths, openings and subclasses, each tip with its rule. |

### 首页、游戏页和别的页面

| 页面 | 标题 | 描述 | 说明 |
|---|---|---|---|
| 首页 | Pixel Dungeon Anthology: Web Edition | Play Pixel Dungeon free in the browser, with a full wiki in several languages. An unofficial web collection of Pixel Dungeon and its variants. | 收录。各语言共用一个网址，HTML 里是英文，打开后由脚本换成读者的语言。中文读者搜到的是中文的 wiki 页面，从那里能回到首页 |
| 游戏页 | Pixel Dungeon - Pixel Dungeon Anthology: Web Edition | Play the original Pixel Dungeon 1.9.2a in the browser, free, on a phone or a computer. No install; saves stay on your device. | 收录。标题的组成和脚本里换的那个相同，不改 |
| `/wiki/` | Wikis · Pixel Dungeon Anthology | 现在不收录，有第二个 wiki 时再定 | 现在的标题只有「Wiki」，太含糊，一起改掉 |
| `404.html` | 不变 | 不写 | 已经有 `noindex` |

面包屑写三项：「像素地牢合集·网页版 › 像素地牢 Wiki › 药剂」。wiki 首页只有前两项。中间不放 `/wiki/`，读者走不到那里。

预览图全站共用一张，1200×630 的 PNG，由一个手工运行的截图脚本画出，图存进版本库。Naver 说全站共用的图它可能不用，这一点接受。

## 各家搜索引擎：做什么，不做什么

依据见[各家搜索引擎的要求](../research/seo-libraries.md#各家搜索引擎的要求)。上面的检查已经取了各家要求里最严的一条，例如标题按百度的 60 个字节，面包屑同时写 `item` 和 `url`。

| 搜索引擎 | 要做的 |
|---|---|
| 谷歌、必应 | 第一次发布就做：登记网站，提交站点地图 |
| Yandex、Naver、Seznam | 等俄语、韩语、捷克语译好。通知它们最省事的办法是 IndexNow，不需要域名根下的文件 |
| 百度 | 只照它的标题长度写。它的爬虫可能进不了 github.io，不为它做别的 |

**语言列表只写在页面里，不写进站点地图。** 谷歌说写一处就够，Yandex 已经不认站点地图里的。

下面这些不值得做：

- **`WebSite` 结构化数据。** 谷歌只认域名的首页。
- **`VideoGame` 结构化数据。** 只有 Yandex 会用，而且不保证显示，我们的游戏页又只有英文。没有真的评分，谷歌那边不起作用。
- **`FAQPage`、`HowTo`。** 谷歌支持的类型里已经没有这两种，页面内容也不是这种形式。
- **`keywords` 标签。** 谷歌不看。
- **`content-language` 标签。** 只有第三方文章说必应看它，HTML 标准不让用。
- **站点地图里的 `priority` 和 `changefreq`。** 谷歌和必应都不看。
- **每页一张预览图。** 要多出几百张图，好处只在分享时。
- **为百度另做一份镜像或备案。**

**以后再做的两件事**，都要先知道哪些页面真的变了：站点地图里的 `lastmod`（必应很看重），和发布以后用 IndexNow 通知改过的网址。做法是发布时把新的产物和线上的页面逐页比较，正文变了的写当天，没变的沿用线上站点地图里的日期。第一次发布没有可比的，所以放到第二次。不能图省事写打包时间：谷歌和必应都会因此不再信它。

## 次序

在 wiki 改用 SolidJS、新的外观合入之后，在翻译之前。早做的话，外壳和分类还在改，要做两遍。翻译在后面，是因为标题和描述也要译，检查还能查出漏译。

| 步 | 做什么 | 主要改哪些文件 |
|---|---|---|
| 1 | 先加 html-validate，修好它查出的三处结构错误 | `package.json`、[badges.tsx](../../src/wiki/badges/badges.tsx) 的「全包裹购入」（段落里放了列表）、[challenges.tsx](../../src/wiki/badges/challenges.tsx) 的「没入黑暗」（段落里放了表格）、[start.zh-Hans.md](../../src/wiki/tactics/start.zh-Hans.md) 和英文版第 151 行（链接里套了链接） |
| 2 | 写检查程序和它的测试，先不接到打包上 | 新的 `scripts/seo/check.ts`、`scripts/seo/check.test.ts`；[built.ts](../../scripts/wiki/built.ts) 里查规范网址、语言列表的部分搬过来 |
| 3 | 算出哪些页面收录；语言列表只列收录的；加 `noindex` | [pages.ts](../../src/wiki/core/pages.ts)、[site.ts](../../src/wiki/core/site.ts) |
| 4 | 标题和描述的表，中英文 | 新的 `src/wiki/layout/page-seo.ts`、含剧透页面的描述从 `spoiler` 里挪出来 |
| 5 | `Head` 组件加上分享标签和面包屑；加 schema-dts | 外壳 `src/wiki/layout/shell.tsx`、[project-url.ts](../../src/shared/project-url.ts)、`package.json` |
| 6 | 首页和游戏页的标签 | [index.html](../../index.html)、[original/index.html](../../original/index.html) |
| 7 | 预览图和画它的脚本 | 新的 `scripts/preview-image.ts`、`public/` |
| 8 | 站点地图 | [output.ts](../../scripts/wiki/output.ts) 或新的 `scripts/seo/sitemap.ts` |
| 9 | 把检查接到打包上，从此有错就打包失败 | 新的 `scripts/seo.plugin.ts`、[vite.config.ts](../../vite.config.ts) |
| 10 | 确认站点地图和预览图不进离线清单；更新 [wiki.md](wiki.md) 和[发布步骤](../operations/releasing.md) | [offline.plugin.ts](../../scripts/offline.plugin.ts) |
| 11 | 发布前手工跑一次 agentic-seo-check | 不改文件 |

第 3 步以后，每做一步，对应的规则就应该全部通过。第 9 步做完才算完成。

第 1 步里的文件名是现在的。改成 Solid 以后文件会改名，那三处错误可能还在，也可能换了样子，到时以 html-validate 报的为准。

## 只有使用者能做的事

1. **第一次发布前定下网址。** 现在是 github.io 的子路径。用自己的域名，就能放 `robots.txt`、在谷歌显示网站名、在 Naver 和 Yandex 登记。以后换了，搜索引擎要重新认一遍；玩家的存档存在浏览器里，跟着网址走，换了域名就看不到旧存档。所以最好先定。
2. 不用自己的域名时，要不要建一个和 github.io 域名同名的仓库。它能放 `robots.txt`，写上站点地图的网址，Seznam 只认这个办法。
3. 发布以后在 Search Console 登记子路径，证明网站是自己的，提交站点地图。验证用的文件由使用者下载，放进 `public/`。
4. 在必应的站长工具里登记，可以从 Search Console 导入。
5. 在谷歌的[富媒体搜索结果测试](https://search.google.com/test/rich-results)里各查一个普通页和一个含剧透的页。打包时的检查替代不了谷歌自己怎么读。
6. 以后要不要用 IndexNow：它会在每次发布后把网址发给外面的几家公司。
