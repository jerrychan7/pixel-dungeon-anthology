# 写 wiki 的一个分类

设计见 [wiki.md](../architecture/wiki.md)。这里写第 2 批的代理改哪些文件、数怎样取、草稿怎样写、怎样运行和检查。

## 改哪些文件

只改自己分类的目录。`src/wiki/core/` 和 `src/wiki/components/` 只读；缺什么向派任务的代理提出。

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

每个目录里：`index.ts` 用 `defineCategory` 交出分类，`draft.ts` 是新写的文字，`sites.ts` 是扫描说明，`category.test.ts` 是测试，取数写在 `collect.ts`，页面用组件写在 `.tsx` 文件里。照着 `src/wiki/example/` 写，大一点的分类看 `src/wiki/equipment/`。做完把 `index.ts` 里的 `implemented` 改成 `true`，这时扫描、条目齐不齐、存下的取数结果三项检查开始生效。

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

几页都要说的话在 `src/wiki/core/draft.ts` 里，用 `ctx.common` 取，不各写各的。`ctx` 是组件里 `usePage()` 的结果：

| 名字 | 说什么 |
|---|---|
| `shopFloor21` | 第 21 层商店要什么条件才有 |
| `timerRestarts` | 状态再次挂上时重新计时，不累加 |
| `elementsShorten` | 戴元素之戒时缩短 |
| `pickupTitle`、`pickupNote` | 每层捡到的概率的标题；统计口径的说明，写在页首一次 |

### 搜索和页首目录

页首目录和按名字搜索里，除了条目，还有带锚点的小标题。要让一节能搜到，给它锚点：`<Heading anchor="锚点">标题</Heading>`，机制说明的标题本来就有。名字取渲染出的标题，中英文各取各的，不用另外登记。锚点发布以后不改。

链到别的页的某一节用 `<PageLink page="页面" anchor="锚点">文字</PageLink>`，机制说明里写 `page:页面名#锚点`；那一页没有这个锚点时生成失败。

读者会用的别的词（陷阱、诅咒、解毒、旧译名）登记在 `src/wiki/core/aliases.ts`。

状态页的来源不把火和气体单独列一行，列放出它们的药剂、种子、法杖、怪物和陷阱；`src/wiki/effects/category.test.ts` 核对规则代码里放出火和气体的每一处都有对应的一行。

英文页面上，填进来的数是 1 时单位改成单数，元音开头的名字前面的 a 改成 an（`src/wiki/core/english.ts`），草稿里不用为此另写。

适用于整页条目的通用规则用 `<Rules title={标题}>正文</Rules>` 放在页首，默认收起，不在每个条目后面重复。

页面怎样写见[用组件写页面](#用组件写页面)。游戏说明里的 `_强调_` 在生成页面时统一换成强调，分类不用处理。

版面（J）：页首目录是外壳收到的 `contents`，每项 `{ anchor, title, level }`，按页面次序；`title` 是纯文字，`level` 2 是顶层，3 是条目里或下一级的小标题。网站首页的地址是 `siteHomeUrl`，浏览器脚本写在 `layout/client.ts`（打成 `assets/wiki-client.js`）。样式表里不用图片；页面里的图用 `<Sprite>` 从游戏的大图上切，见[页面里的图](../architecture/wiki.md#页面里的图)。标题字体写 `url(../fonts/wiki-title-编号.woff2)`，编号是 `src/shared/pixel-font.ts` 的语言编号和英文的 `en`。

草稿每条写中文和英文。随数量变的写法写成 `{ one, other }`，按占位符 `{n}` 或 `{count}` 的数选。给别的分类显示的句子用 `TextRef`，占位符的值写在它的 `params` 里（数、范围，或 `{ entry: 编号 }`）。
讲规则的句子带 `rules: { files, digest }`，`files` 从 `src/` 起，摘要用 `pnpm run wiki digest <文件…>` 算。句子里不写数字，数字用 `{名字}` 占位，从取数结果填。多个分类都要的标签在 `core/draft.ts`，用 `ctx.common(键)`。

机制说明（K、L）的正文是目录里的 `en.md` 和 `zh-Hans.md`，用 `readFileSync(new URL('./en.md', import.meta.url), 'utf8')` 读进来交给 `<Markdown source={正文} values={占位符的值} />`，支持的写法见 `core/markdown.ts` 开头。每个标题末尾写 `{#锚点}`，两种语言相同。有文字的每一节，在标题下面（或者上一级标题下面、文件开头）写一行 `<!-- rules: logic/a.ts logic/b.ts | digest: 摘要 -->`；用 `markdownProblems` 查占位符和直接写的数字。每条公式配一个测试，和规则代码用固定种子跑很多次的结果比。

## 用组件写页面

页面用 SolidJS 的组件写，在打包时变成 HTML，见[设计](../architecture/wiki.md#用组件写页面)。页面生成以后不再变化，所以不用 `createSignal`、`createMemo`、事件处理和 `onSettled`。要在浏览器里动的东西写在 `layout/client.ts`。

`index.ts` 里按页面名挑组件：

```ts
render: (page, data) => (page === 'weapons' ? Weapons({ data }) : Armor({ data })),
```

组件里用 `usePage()` 取正在生成的这一页，变量名写 `ctx`：

```tsx
function Luck(props: { rows: Data['luck'] }) {
  const ctx = usePage();
  return (
    <Entry id="items.weapon.enchantments.Luck">
      <p>{ctx.text('luck')}</p>
      <Table
        head={[ctx.common('level'), ctx.common('chance')]}
        rows={props.rows.map((row) => [row.level, percent(row.chance)])}
      />
      {props.rows.some((row) => row.sampled) && <p>{ctx.common('sampled')}</p>}
    </Entry>
  );
}
```

现成的组件和函数在 `src/wiki/components/`：

| 写什么 | 用什么 |
|---|---|
| 一个条目 | `<Entry id="条目编号">正文</Entry>` |
| 小标题 | `<Heading anchor="锚点" depth={1}>`，两个参数都可以不写。条目里是 h3，条目外是 h2，`depth` 每加一再低一级 |
| 页首收起的通用规则 | `<Rules title={标题}>正文</Rules>` |
| 指到条目、指到一页的链接 | `<EntryLink id="条目编号" />`、`<PageLink page="页面名" anchor="锚点" />`，不写内容时用名字 |
| 条目开头的图和游戏里的说明 | `<ItemIntro id="条目编号" />`、`<MobIntro id="条目编号" />`。说明不是 `desc()`、`description()` 时写在内容里：`<ItemIntro id={id}>{item.info()}</ItemIntro>`。图或名字特别时用 `<Intro picture={图}>说明</Intro>`；只有说明时用 `<Description>` |
| 条目的几项数值，左边名称、右边值，没有表头 | `<Facts rows={[[名称, 值], …]} />` |
| 有表头的表格 | `<Table head={[…]} rows={[[…], …]} />` |
| 列表 | `<List items={[…]} />` |
| 别处的图 | `<ItemSprite id="条目编号" name="名字" />`、`<MobSprite …>`，别的图用 `<Sprite of={图块} name="名字" />`。旁边已经写着名字时不给 `name` |
| 页首总表、机制说明 | `<Overview tables={[…]} />`、`<Markdown source={…} values={…} />` |
| 数值 | 函数 `ltr`、`range`、`span`、`signed`、`percent`；“3 回合”用 `<Turns n={3} />` |
| 指到状态的链接 | `<StatusLink name="Burning" />` |
| 几个名字、几个条目链接连成一行 | `<Names items={[…]} />`、`<EntryLinks ids={[…]} />`；用别的符号隔开时用函数 `joined(东西, ' · ')` |
| 冒号、分号、括号 | `marksOf(ctx.language)` 的 `colon`、`semicolon`、`brackets` |
| 按编号取一项，取不到就抛错 | `core/must.ts` 的 `must(值)` |

一个条目由名字、说明、图和数值、其余几块组成，换外观时这四块要分开排。所以游戏里的说明、条目的图和没有表头的数值只用上面的 `ItemIntro` 这类组件和 `Facts` 写，不直接写 `<p>` 和 `<Sprite>`；wiki 自己写的话才用 `<p>`。

有几个小函数以前每个分类各写一份，写法还不全一样。改写时用现成的，照下表选，输出才不变：

| 用什么 | 哪些分类 |
|---|---|
| `<Names>`、`<EntryLinks>`、`marksOf(ctx.language)`：只有简体中文用中文标点 | `badges`（连名字）、`bosses-characters`、`enchantments`、`heroes`、`levels`、`mechanics/*`、`monsters`、`potions-scrolls`、`tactics`、`wands-rings`。`badges`、`enchantments` 草稿里的 `comma` 结果相同，可以换成它 |
| 加 `traditional`（`marksOf(ctx.language, true)`）：繁体中文也用中文标点 | `effects`、`misc-items`，和 `badges` 的括号 |
| `<Turns n={数} />` | `enchantments`、`misc-items`、`wands-rings`（`oneTurn` 不用再单独判断） |
| `<Turns n={ltr(数)} />`，范围直接给 `{ min, max }` | `effects` |
| `signed(数)`，负号是连字符 | `mechanics/hunger`、`wands-rings` |
| `signed(数, '\u2212')`，负号是 −（U+2212） | `mechanics/identification`、`mechanics/levelling` |
| `<StatusLink>` | `heroes`、`potions-scrolls` |
| `must` | `heroes` |
| `<Facts>` | `bosses-characters`、`enchantments`、`monsters` |

规则：

- **名字。** 组件写成大写开头的名词，说清它显示什么，例如 `Sources`、`LevelTable`。只在一个分类里用的组件放在那个分类的目录里；三个分类以上写法相同时才放进 `components/`，由派任务的代理安排。
- **参数。** 写成 `props.rows`，不在参数列表里解构，和游戏里一样。`children` 只能读一次，读一次就算一遍里面的组件：写 `props.children !== undefined && <div>{props.children}</div>` 会算两遍，里面有带锚点的小标题时报“锚点用了两次”。要判断有没有内容时，先 `const text = props.children`，再用 `text`；里面可能有小标题的不能这样提前取，改成由调用的地方决定写不写。
- **小标题直接写在 `<Entry>` 里面**，或者写在 `<Entry>` 里用到的组件里。先存进变量再放进去，变量在进入条目以前就算好了，级别会高一级。没写 `depth` 的会抛错并指出是哪个标题；写了 `depth` 的查不出来，页面上静静地错一级，改写时靠比较工具发现，新写的页面要自己看。链接、图、表格可以先存进变量。
- **列表用 `.map()`，有条件的部分用 `&&` 或者 `? :`。** 不用 `<For>` 和 `<Show>`，它们是给会变化的列表和条件用的。条件要是真假值，`{count > 0 && …}`，不写 `{count && …}`。一整块可能没有内容时，组件返回 `条件 && (…)`。
- **名字填进句子里。** 句子在草稿里，链接作占位符的值：`ctx.text('smith', { smith: <EntryLink id="…" /> })`。不要把一句话拆成几段拼起来，各语言的词序不同。
- **行内元素之间的空格。** 换行和缩进在组件里不算空格，这和 HTML 不同。两个行内元素（链接、数、加粗、图标）之间要有空格时，写在同一行，或者在行尾写 `{' '}`；`pnpm run fmt` 折行时会自动补上。段落、表格、列表之间不用管。
- **属性。** 写 HTML 里的名字：`class`、`colspan`、`for`、`aria-label`。值是 `undefined` 或 `false` 时不写出这个属性，`true` 只写名字。要写出文字 `false` 的（`aria-current`、`spellcheck`）给字符串。样式变量写 `style={{ '--名字': 值 }}`。
- **只能放文字的地方**（`aria-label` 这类）用 `plainText(组件)` 取显示出来的字。
- **转义。** 花括号里的文字和属性自动转义。不用 `innerHTML`。写进 `<script>` 的内容 Solid 不转义，数据用 `scriptData`，见 `core/markup.ts`。
- **花括号里只放文字、数、组件和它们的数组。** 把取数结果里的对象（例如 `{ min, max }`）放进去，类型检查不一定报；生成页面和 `wiki:compare` 时抛错，测试里不抛。范围用 `span(…)`。
- **模块最外层只能写普通标签**，例如 `const SHAPE = <span aria-hidden="true">◆</span>`。`<EntryLink>` 这类要用 `usePage()` 的组件写在最外层，载入时就抛错，要写成函数。
- **比较组件。** 组件转成字符串都是 `[object Object]`，`String(x)`、`x.toString()` 相等不说明什么，也不能当 `Map`、`Set` 的键，而且不报错。比较造出它们的数据；做不到时比较 `markupOf(() => x)`。
- **片段 `<>…</>` 只在一次要返回几个并排的元素时用。** 直接写在标签里会编译失败，也没有必要。

测试：

- 查整页时用分类的 `render` 得到 HTML 文字，和生成页面走同一条路：`分类.restore(data).render('页面名', createContext({ … }))`。
- 单独查一个组件时写成 `.test.tsx`，用 `markupIn(createPageInfo({ … }), () => <组件 />)`，例子见 `core/render.test.tsx`。
- 从 HTML 里取文字用 `textOfMarkup`。组件里的 `<br />` 输出成 `<br>`，文字里的 `>`、`'` 不转义，测试里的正则式照这个写。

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

## 改写一个分类

把还用 `html` 模板的分类改成组件，输出不许变。一个分类一个代理，只改自己的目录，互不等待。

1. 先运行一次 `pnpm run wiki:compare --page 自己的页面`，确认改以前就“全部相同”。参照是派任务的代理从改写以前的提交存好的，这台机器上的检出共用一份，在家目录的 `.cache/pixel-dungeon-anthology/wiki-reference`；比较时会打印它来自哪个提交。改写的代理只比较，不运行 `save`。

2. 把 `render.ts` 改名成 `.tsx`（`git mv`，留住历史）。先原样逐个函数改，再拆组件；一个文件超过 400 行时按内容拆开，例如按页面、按“来路”这样的一块。取数、草稿、测试数据不动。

   | 原来 | 改成 |
   |---|---|
   | 收到 `ctx`、返回 `Html` 的函数 | 返回一块的写成组件，用 `usePage()`；返回一格、一个词的仍写成函数，类型写 `JSX.Element`，要用 `ctx` 时收 `PageInfo` |
   | `` html`<p>${x}</p>` `` | `<p>{x}</p>` |
   | `ctx.entry(id, …)`、`ctx.heading(…)`、`ctx.rules(…)` | `<Entry>`、`<Heading>`、`<Rules>` |
   | `ctx.link(id)`、`ctx.link(id, 文字)` | `<EntryLink id={id} />`、`<EntryLink id={id}>文字</EntryLink>` |
   | `ctx.pageLink(page, 文字, 锚点)` | `<PageLink page="…" anchor="…">文字</PageLink>` |
   | 条目开头的 `ctx.sprite(…)` 和 `` html`<p>${item.desc()}</p>` `` | `<ItemIntro>`、`<MobIntro>`、`<Intro>`，见[用组件写页面](#用组件写页面) |
   | 别处的 `ctx.sprite(图块, 名字, 倍数)` | `<ItemSprite>`、`<MobSprite>`、`<Sprite>` |
   | `table([], rows)`、`table(head, rows)` | `<Facts rows>`、`<Table head rows>` |
   | 按编号查函数的表，例如 `effects` 的 `DETAILS`、`potions-scrolls` 的 `POTIONS`、`wands-rings` 的 `RING_EFFECTS` | 保留成函数，不改成组件，收 `(data, ctx: PageInfo)`，返回 `JSX.Element`。在 `<Entry>` 里面调用：`{DETAILS[id]?.(data, ctx)}` |
   | `renderMarkdown(正文, 值, ctx)`、`overview(ctx, 表)` | `<Markdown>`、`<Overview>` |
   | `core/html` 的 `ltr`、`range`、`percent` | `components/numbers` 的同名函数 |
   | `HtmlValue`、`Html` | `JSX.Element` |
   | 用 `String(x)`、`x.toString()` 比较，或者拿它当 `Map`、`Set` 的键 | 用造出它的数据；做不到时用 `markupOf(() => x)`。这里最容易错：改漏了会当成全部相等，也不报错 |

   `ctx.text`、`ctx.textFrom`、`ctx.common` 的参数照抄，看起来多余的也不要删：传进去的数和默认填的数，标记不一样。

3. 边改边比，只比自己的页面，几秒钟一次，不用排队。首页写成 `home`。机制说明和打法只有 `en`、`zh-Hans`：

   ```bash
   pnpm run wiki:compare --page monsters --lang en,zh-Hans,zh-Hant,ar
   ```

   报“改以前 `…</a> <bdi>…`、现在 `…</a><bdi>…`”的是少了空格，加 `{' '}`。

4. 改完以后去掉 `--lang` 比自己页面的全部语言，要写“全部相同”。再跑本分类的测试、`typecheck`、`lint`。确认目录里没有再引用 `core/html` 和 `core/context`（测试里的 `createContext` 除外）。比全部页面的 `pnpm run wiki:compare`（不带 `--page`）占内存多，会排队，由派任务的代理合到一起以后跑一次。

各分类里要留意的地方：

| 分类 | 留意什么 |
|---|---|
| `effects` | `sources` 用 `String` 比较各行的说明是否一样；`DETAILS` 是按编号查函数的表；条目的图是状态图标，用 `<Intro picture={…} />` |
| `levels` | `pickupSection`、`chanceRange` 用 `String` 比较两个概率；`shopPointer` 等处的链接带文字 |
| `monsters` | `statRows` 用 `toString` 认“经验”“护甲”两行；`statTable` 拿整行的 HTML 当 `Set` 的键；`depthColumns`、`twoFloors` 用它判断两层的数是否一样。图的名字是 `mob.name`，不是条目名，说明要去掉下划线，所以用 `<Intro>`。`category.test.ts` 直接调用 `render` 再 `String()`，换成 `monsters.restore(data).render('monsters', ctx)` |
| `misc-items` | `dropLine` 拿概率和条件的 HTML 当 `Map` 的键；金币要先 `setQuantity(0)` 再取说明，用 `<ItemIntro id={id}>{item.info()}</ItemIntro>` |
| `bosses-characters` | 镜像没有怪物的图，尤格的部件不写说明，用 `<Intro>`；楼层链接的文字是数 |
| `wands-rings` | 只有 `WandOfMagicMissile` 有图，名字是 `wand.name()`；`category.test.ts` 从 `./render` 引入 `RESISTED`、`SHORTENED`、`THROUGH` |
| `potions-scrolls` | 只有 `ScrollOfWipeOut` 有图，名字是 `item.name()`；`POTIONS`、`SCROLLS` 是按编号查函数的表 |
| `enchantments` | `glyphBodies` 里有几张没有表头的表 |
| `heroes`、`tactics`、`mechanics/combat`、`mechanics/hunger` | 测试从 `./render` 引入 `WAYS`、`source`。`render.ts` 改名成 `render.tsx` 不影响，把它们挪到别的文件时要跟着改 |
| `interface` | 能搜到的列表项要写成 `<li id="…" data-find>`，`id` 在前，里面第一个 `<bdi>` 是名字：`core/body.ts` 的 `listedOf` 按这个样子找 |

比较的办法：两边都拆成标签和文字逐段比。属性的次序、转义的写法、块的边上和 flex、grid 里的空白这些看不出来的差别不算，其余都报，包括行内元素之间的空格、注释和小标题的级别。规则写在 `scripts/wiki/page-diff.ts` 开头。有几种差别它报不出来，也写在那里。

参照由派任务的代理管：main 上的页面本身有改动时，参照就过时了，要从那个还没改写的提交上运行 `pnpm run wiki:compare save --replace` 重新存。`src/wiki` 里有没提交的改动时不给存，免得拿改了一半的页面当参照。

## 运行和检查

```bash
source ~/.nvm/nvm.sh && nvm use 26
pnpm run wiki                          # 全部页面（英文、简体中文）写到 wiki.ignore/
pnpm run wiki monsters --lang zh-Hans  # 只生成一个分类；参数是分类名，不是页面名
pnpm run wiki example                  # 看示例
pnpm run wiki:compare --page monsters  # 和改写以前的页面比，见「改写一个分类」
pnpm exec vitest run --project node src/wiki/monsters
pnpm run typecheck && pnpm run lint && pnpm run fmt:check
```

规则改了、取数结果跟着变时，看过差异再加 `-u` 更新分类目录里的 `data.txt`。
