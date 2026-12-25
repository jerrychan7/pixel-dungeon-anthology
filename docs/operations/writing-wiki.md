# 写 wiki 的一个分类

设计见 [wiki.md](../architecture/wiki.md)。这里写第 2 批的代理改哪些文件、数怎样取、草稿怎样写、怎样运行和检查。

## 改哪些文件

只改自己分类的目录。`src/wiki/core/` 只读；缺什么向派任务的代理提出。

| 任务 | 目录 |
|---|---|
| A 武器和护甲 | `src/wiki/equipment/` |
| B 药剂和卷轴 | `src/wiki/potions-scrolls/` |
| C 法杖和戒指 | `src/wiki/wands-rings/` |
| D 食物、种子、其他物品 | `src/wiki/misc-items/` |
| E 普通怪物 | `src/wiki/monsters/` |
| F 首领和角色 | `src/wiki/bosses-characters/` |
| G 状态 | `src/wiki/effects/` |
| H 附魔和刻印 | `src/wiki/enchantments/` |
| I 楼层和房间、关卡统计 | `src/wiki/levels/`、`scripts/wiki/levels*` |
| J 版面、样式、首页、目录页、搜索、语言切换 | `src/wiki/layout/` |
| K 命中与伤害、饥饿 | `src/wiki/mechanics/combat/`、`src/wiki/mechanics/hunger/` |
| 第三轮 英雄 | `src/wiki/heroes/` |
| L 升级、鉴定 | `src/wiki/mechanics/levelling/`、`src/wiki/mechanics/identification/` |

扫描的字段要能对到条目：取数结果里属于一个条目的数据，用条目编号作键，或者在对象里写 `id: 条目编号`。

每个目录里：`index.ts` 用 `defineCategory` 交出分类，`draft.ts` 是新写的文字，`sites.ts` 是扫描说明，`category.test.ts` 是测试，取数和渲染另开文件。照着 `src/wiki/example/` 写。做完把 `index.ts` 里的 `implemented` 改成 `true`，这时扫描、条目齐不齐、存下的取数结果三项检查开始生效。

## 数怎样取

`collect()` 返回能写成 JSON 的结果，和语言无关，同一份代码两次结果相同。工具在 `src/wiki/core/`。

| 要什么 | 用什么 |
|---|---|
| 一个场面（地图、英雄） | `scene.ts` 的 `openScene({ depth, heroClass, heroLevel, equipped })`；每次都是从头来的全局状态 |
| 只记下受到什么的靶子 | `measure.ts` 的 `putTarget`、`Target.taken()`、`buffsOn` |
| 强化几级以后的物品 | `upgradeTo(item, level)`、`UPGRADE_LEVELS` |
| 法杖的效果 | `castWand(scene, wand, cell)`，走完整的施放流程 |
| 每种结果和精确概率 | `walk.ts` 的 `walk(prepare, act)`；`prepare` 每条分支重新摆场面，`act` 返回一个能写成 JSON 的值 |
| 分支太多或算不准时 | `walkOrSample`：改用固定种子抽样，结果的 `sampled` 是 `true`，页面上注明 |
| 状态的时长和强度 | `measure.ts` 的 `buffsOn(角色)` 给出 `turns` 和 `strength`，时长的定义见下面 |
| 戴着戒指的英雄 | `scene.hero.belongings.ring1 = ring;` 再 `ring.activate(scene.hero)`，只赋值不调 `activate` 没有效果 |
| 怪物的闪避 | 先设 `mob.enemySeen = true`，没发现英雄的怪物闪避是 0 |
| 只要最小和最大 | `bounds(prepare, act)`，`rangeOf(distribution)` |
| 某件事的概率 | `chanceThat(distribution, test)` |
| 随层数变的值 | `over(DEPTHS, take)`，`varies(series)` |
| 命中率 | `hit-chance.ts` 的 `hitChance`、`referenceScene(depth)`（没有装备和戒指的战士，等级等于层数）、`firstDepth(id)`（没有固定层数的返回 `null`，用页面那一行写的层数） |
| 名字、说明、图 | 渲染时向对象取：`game.ts` 的 `itemOf`、`objectOf`，`png.ts` 的 `itemSprite`、`mobSprite` |

注意：

- `Random.Int(a, b)` 不含 b，`IntRange` 两端都含，`NormalIntRange` 不均匀。`walk` 照这些算概率。
- `Random.Float` 是连续的，列不完：取到它而没给分界点时 `walk` 抛错，`bounds` 也抛错。代码拿它和常数比较时用 `floatCuts` 给出分界点（相对范围的位置，0 到 1 之间），`walk` 会在每段的两端各走一次，和给的分界点对不上就抛错。
- `walk` 查不出的几种情形：`prepare` 里取的随机数由场面的固定种子定死，只会得到那一种结果，所以构造函数或摆场面时取随机数的东西（例如雕像的武器）要在 `act` 里造；分支之间漏掉的状态如果不改变可选结果的个数和权重，也查不出；`act` 里不能调用 `openScene`。
- 默认最多 500 个分支、抽样 500 次。每个分类的 `collect()` 不超过 5 秒：推送前跑的测试每个分类取数一次，超了就少列几个强化等级或层数。
- 只量目标受到什么。法杖的伤害不在 `onZap` 里的也有，所以走 `castWand`。
- 读不到、只能从代码里看出来的规则写进草稿，见[取数带不出、要写进草稿的规则](../architecture/wiki.md#取数带不出要写进草稿的规则)。

时长 `turns` 按玩家要知道的数给：

- 每回合造成伤害的状态（燃烧、中毒、延迟伤害）是造成几次伤害。燃烧是 8，不按它挂上后过几回合消失算（那样是 7，因为挂上的当回合就受第一次伤害）。
- 其余状态是挂上以后过几回合消失。
- 由状态自己决定何时结束（流血、淤泥、饥饿、地根护甲等）是 `null`。

## 几个分类共用的数据

类型在 `types.ts` 的 `SharedData`。分类用 `defineCategory` 的 `shared(data)` 交出自己那部分，渲染时从 `ctx.shared` 读全部分类的。

- 掉落 `drops`：E、F 产出。
- 关卡统计 `found`、`foundRuns`：I 的脚本写 `src/wiki/levels/statistics.txt`（JSON，`{ "runs": 次数, "floors": [...] }`）。没有这个文件时页面照样生成。脚本从第 1 层起连续生成，跑 1000 局，不放进推送钩子跑的测试。怎样读见下面。
- 状态来源 `buffSources`（时长、强度、概率随强化等级变时填 `byLevel`）：每个分类交出自己负责的规则文件里造成的状态，G 补其余的并查有没有漏。

### 关卡统计怎样读

页面上写“捡到”的概率时用 `src/wiki/core/found.ts` 的 `pickupChance`，它按下面的读法算：

- 有 `rule` 就用 `rule`：它是按规则算出的分配概率，不从 `chance` 里扣 `shopChance`。力量药剂、升级卷轴、注魔卷轴、露珠瓶由楼层分类带上它。
- 没有 `rule` 时，`chance` 含商店出售，写“捡到”要扣掉 `shopChance`。

统计里要注意的：

- 不含怪物掉落、踩高草所得和活化石像的武器。
- 第 21 层以完成小恶魔任务为前提。
- 抽样误差约 3 个百分点，页面上不写小数。

## 页面和文字

几页都要说的话在 `src/wiki/core/draft.ts` 里，用 `ctx.common` 取，不各写各的：

| 名字 | 说什么 |
|---|---|
| `shopFloor21` | 第 21 层商店要什么条件才有 |
| `timerRestarts` | 状态再次挂上时重新计时，不累加 |
| `elementsShorten` | 戴元素之戒时缩短 |
| `pickupTitle`、`pickupNote` | 每层捡到的概率的标题；统计口径的说明，写在页首一次 |

### 搜索和页首目录

页首目录和按名字搜索里，除了条目，还有带锚点的小标题。要让一节能搜到，给它锚点：`ctx.heading(标题, '锚点')`，机制说明的标题本来就有。名字取渲染出的标题，中英文各取各的，不用另外登记。锚点发布以后不改。

链到别的页的某一节用 `ctx.pageLink(页面, 文字, 锚点)`，机制说明里写 `page:页面名#锚点`；那一页没有这个锚点时生成失败。

读者会用的别的词（陷阱、诅咒、解毒、旧译名）登记在 `src/wiki/core/aliases.ts`。

状态页的来源不把火和气体单独列一行，列放出它们的药剂、种子、法杖、怪物和陷阱；`src/wiki/effects/category.test.ts` 核对规则代码里放出火和气体的每一处都有对应的一行。

英文页面上，填进来的数是 1 时单位改成单数，元音开头的名字前面的 a 改成 an（`src/wiki/core/english.ts`），草稿里不用为此另写。

适用于整页条目的通用规则用 `ctx.rules(标题, 正文)` 放在页首，默认收起，不在每个条目后面重复。

`render(page, data, ctx)` 返回 `Html`。用 `html` 模板拼，填进去的字符串自动转义；数值用 `range`、`percent`、`ltr`，表格用 `table`。每个条目一节用 `ctx.entry(id, body)`，链接用 `ctx.link(id)`（编号不在 `anchors.ts` 里会抛错），页内小标题只经 `ctx.heading`，可以直接传 `ctx.common`、`ctx.text` 的结果；级别跟着位置（条目里 h3，条目外 h2），第二个参数给锚点的进页首目录。游戏说明里的 `_强调_` 在生成页面时统一换成强调，分类不用处理。条目正文为空时抛错。

版面（J）：页首目录是外壳收到的 `contents`，每项 `{ anchor, title, level }`，按页面次序；`title` 是纯文字，`level` 2 是顶层，3 是条目里或下一级的小标题。网站首页的地址是 `siteHomeUrl`，浏览器脚本写在 `layout/client.ts`（打成 `assets/wiki-client.js`）。样式表里不用图片；页面里的图用 `ctx.sprite` 从游戏的大图上切，见[页面里的图](../architecture/wiki.md#页面里的图)。标题字体写 `url(../fonts/wiki-title-编号.woff2)`，编号是 `src/shared/pixel-font.ts` 的语言编号和英文的 `en`。

草稿每条写中文和英文。随数量变的写法写成 `{ one, other }`，按占位符 `{n}` 或 `{count}` 的数选。给别的分类显示的句子用 `TextRef`，占位符的值写在它的 `params` 里（数、范围，或 `{ entry: 编号 }`）。
讲规则的句子带 `rules: { files, digest }`，`files` 从 `src/` 起，摘要用 `pnpm run wiki digest <文件…>` 算。句子里不写数字，数字用 `{名字}` 占位，从取数结果填。多个分类都要的标签在 `core/draft.ts`，用 `ctx.common(键)`。

机制说明（K、L）的正文是目录里的 `en.md` 和 `zh-Hans.md`，用 `readFileSync(new URL('./en.md', import.meta.url), 'utf8')` 读进来交给 `markdown.ts` 的 `renderMarkdown(source, values, ctx)`，支持的写法见该文件开头。每个标题末尾写 `{#锚点}`，两种语言相同。有文字的每一节，在标题下面（或者上一级标题下面、文件开头）写一行 `<!-- rules: logic/a.ts logic/b.ts | digest: 摘要 -->`；用 `markdownProblems` 查占位符和直接写的数字。每条公式配一个测试，和规则代码用固定种子跑很多次的结果比。

## 含剧透的页面

一页写的是玩家喜欢自己摸索的东西（首领的打法和数值这类）时，读者要先确认才看得到。在分类的 `index.ts` 里列出页面名，值是本分类 `draft.ts` 里的一个键：

```ts
spoilers: { bosses: 'spoiler' },
```

那个键的中英文各写一句话，说明这一页会透露哪一类内容（这句话也单独出现在搜索结果里，所以主语写“这一页”），不写数字，也不写出具体内容：

```ts
spoiler: { en: 'This page shows …', 'zh-Hans': '这一页写明了……' },
```

提示、按钮、记住选择、导航和首页上的“剧透”两个字都由版面做，分类不用写别的。提示只管本页：别的页面照常写和这些条目有关的事，例如物品页的掉落来源里写首领的名字和掉落概率。只能写本分类 `pages` 里的页面。页面的行为见[含剧透的页面](../architecture/wiki.md#含剧透的页面)。

## 扫描说明

扫描检查按 `scan-table.ts` 找出你负责的规则文件，其中每一处取随机数、造成伤害、挂状态（怪物还有造出来以后改 `HT`、`defenseSkillValue`）都要在 `sites.ts` 里写一条：`{ read: '字段名' }` 或 `{ skip: '为什么不取' }`。`read` 的字段要出现在对应条目的数据里；条目按文件和类名推出，推不出时（父类、`Char` 这类）写 `{ read: '字段名', entry: '条目编号' }`。测试失败时列出缺的条目，可以直接粘进去。

## 运行和检查

```bash
source ~/.nvm/nvm.sh && nvm use 26
pnpm run wiki                          # 全部页面（英文、简体中文）写到 wiki.ignore/
pnpm run wiki monsters --lang zh-Hans  # 只生成一个分类；参数是分类名，不是页面名
pnpm run wiki example                  # 看示例
pnpm exec vitest run --project node src/wiki/monsters
pnpm run typecheck && pnpm run lint && pnpm run fmt:check
```

规则改了、取数结果跟着变时，看过差异再加 `-u` 更新分类目录里的 `data.txt`。
