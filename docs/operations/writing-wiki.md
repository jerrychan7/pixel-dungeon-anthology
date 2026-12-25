# 写 wiki 的一个分类

设计见 [wiki.md](../architecture/wiki.md)。这里写改哪些文件、数怎样取、新写的文字怎样写、怎样运行和检查、怎样翻译。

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

每个目录里：`index.ts` 用 `defineCategory` 交出分类，新写的文字在 `i18n/`（`draft.ts` 把它们合成条目），`sites.ts` 是扫描说明，`category.test.ts` 是测试，取数写在 `collect.ts`，页面用组件写在 `.tsx` 文件里。照着 `src/wiki/example/` 写，大一点的分类看 `src/wiki/equipment/`。做完把 `index.ts` 里的 `implemented` 改成 `true`，这时扫描、条目齐不齐、存下的取数结果三项检查开始生效。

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
| 名字、说明、图 | 渲染时向对象取：`game.ts` 的 `itemOf`、`objectOf`，`png.ts` 的 `itemSprite`、`mobSprite`。页面里的图块只写类名，取图函数给每块起名；页面自己从原图上切的零散一块用 `named(名字, 位置)`，名字全站不能重 |

注意：

- `Random.Int(a, b)` 不含 b，`IntRange` 两端都含，`NormalIntRange` 不均匀。`walk` 照这些算概率。
- `Random.Float` 是连续的，列不完：取到它而没给分界点时 `walk` 抛错，`bounds` 也抛错。代码拿它和常数比较时用 `floatCuts` 给出分界点（相对范围的位置，0 到 1 之间），`walk` 会在每段的两端各走一次，和给的分界点对不上就抛错。
- `walk` 查不出的几种情形：`prepare` 里取的随机数由场面的固定种子定死，只会得到那一种结果，所以构造函数或摆场面时取随机数的东西（例如雕像的武器）要在 `act` 里造；分支之间漏掉的状态如果不改变可选结果的个数和权重，也查不出；`act` 里不能调用 `openScene`。
- 默认最多 500 个分支、抽样 500 次。每个分类的 `collect()` 不超过 5 秒：推送前跑的测试每个分类取数一次，超了就少列几个强化等级或层数。
- 只量目标受到什么。法杖的伤害不在 `onZap` 里的也有，所以走 `castWand`。
- 读不到、只能从代码里看出来的规则写进词条，见[取数带不出、要写进词条的规则](../architecture/wiki.md#取数带不出要写进词条的规则)。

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

几页都要说的话在 `src/wiki/core/i18n/` 里，用 `ctx.common` 取，不各写各的。`ctx` 是组件里 `usePage()` 的结果：

| 名字 | 说什么 |
|---|---|
| `shopFloor21` | 第 21 层商店要什么条件才有 |
| `timerRestarts` | 状态再次挂上时重新计时，不累加 |
| `elementsShorten` | 戴元素之戒时缩短 |
| `pickupTitle`、`pickupNote` | 每层捡到的概率的标题；统计口径的说明，写在页首一次 |

### 搜索和页首目录

页首目录和按名字搜索里，除了条目，还有带锚点的小标题。要让一节能搜到，给它锚点：`<Heading anchor="锚点">标题</Heading>`，机制说明的标题本来就有。名字取渲染出的标题，中英文各取各的，不用另外登记。锚点发布以后不改。

链到别的页的某一节用 `<PageLink page="页面" anchor="锚点">文字</PageLink>`，机制说明里写 `page:页面名#锚点`；那一页没有这个锚点时生成失败。链接的文字是机制说明或打法页里那一节的标题时，用 `core/markdown.ts` 的 `sectionTitle(页面, 锚点, 语言)` 从正文里取，引号写在词条里（`heroes` 的 `sectionName`），不把标题另抄进词条。

读者会用的别的词（陷阱、诅咒、解毒、旧译名）登记在 `src/wiki/core/aliases.ts`。

状态页的来源不把火和气体单独列一行，列放出它们的药剂、种子、法杖、怪物和陷阱；`src/wiki/effects/category.test.ts` 核对规则代码里放出火和气体的每一处都有对应的一行。

英文页面上，填进来的数是 1 时单位改成单数，元音开头的名字前面的 a 改成 an（`src/wiki/core/english.ts`），词条里不用为此另写。

适用于整页条目的通用规则用 `<Rules title={标题}>正文</Rules>` 放在页首，默认收起，不在每个条目后面重复。

页面怎样写见[用组件写页面](#用组件写页面)。游戏说明里的 `_强调_` 在生成页面时统一换成强调，分类不用处理。

版面（J）：页首目录是外壳收到的 `contents`，每项 `{ anchor, title, level }`，按页面次序；`title` 是纯文字，`level` 2 是顶层，3 是条目里或下一级的小标题。网站首页的地址是 `siteHomeUrl`，浏览器脚本写在 `layout/client.ts`（打成 `assets/wiki-client.js`）。样式在 `layout/style/`，见[三种外观](../architecture/wiki-looks.md#样式表)；页面里的图用 `<Sprite>` 从游戏的大图上切，见[页面里的图](../architecture/wiki.md#页面里的图)。标题字体写 `url(../fonts/wiki-title-编号.woff2)`，编号是 `src/shared/pixel-font.ts` 的语言编号和英文的 `en`。

新写的文字按分类放在各自目录的 `i18n/` 里，共用标签在 `src/wiki/core/i18n/`，页面标题和描述在 `src/wiki/layout/seo/i18n/`：`en.ts` 定有哪些键，`zh-Hans.ts` 是简体中文，两个都要写全；`sources.ts`、`zh-Hans.sources.ts` 用 `ownSources` 写出处，不用逐条添。键里的点号在文件里写成嵌套的对象。分类的 `draft.ts` 用 `wikiTexts` 把它们合成条目，代码里用带点号的完整键取。
讲规则的句子在本目录的 `text-rules.ts` 里写依据哪些文件（从 `src/` 起）和摘要，依据相同的键列在一项里，摘要用 `pnpm run wiki digest <文件…>` 算。随数量变的英文写成 `{ one, other }`，按占位符 `{n}` 或 `{count}` 的数选。给别的分类显示的句子用 `TextRef`，占位符的值写在它的 `params` 里（数、范围，或 `{ entry: 编号 }`）。句子里不写数字，数字用 `{名字}` 占位，从取数结果填。多个分类都要的标签用 `ctx.common(键)`。没人用的键 `pnpm run i18n` 会报。

机制说明（K、L）的正文是目录里的 `en.md` 和 `zh-Hans.md`（别的语言的译文见[翻译机制说明和打法的正文](#翻译机制说明和打法的正文)），用 `readMarkdown(import.meta.url, ctx.language)` 读进来交给 `<Markdown source={正文} values={占位符的值} />`，单独占一行的 `{table.名字}` 换成 `tables` 里的表，支持的写法见 `core/markdown.ts` 开头。每个标题末尾写 `{#锚点}`，两种语言相同。有文字的每一节，在标题下面（或者上一级标题下面、文件开头）写一行 `<!-- rules: logic/a.ts logic/b.ts | digest: 摘要 -->`；用 `markdownProblems` 查占位符和直接写的数字。每条公式配一个测试，和规则代码用固定种子跑很多次的结果比。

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
| 不是条目的一节，带标题 | `<Section anchor="锚点" title={标题}>正文</Section>` |
| 小标题 | `<Heading anchor="锚点" depth={1}>`，两个参数都可以不写。条目里是 h3，条目外是 h2，`depth` 每加一再低一级 |
| 页首收起的通用规则 | `<Rules title={标题}>正文</Rules>` |
| 指到条目、指到一页的链接 | `<EntryLink id="条目编号" />`、`<PageLink page="页面名" anchor="锚点" />`，不写内容时用名字 |
| 条目开头的图和游戏里的说明 | `<ItemIntro id="条目编号" />`、`<MobIntro id="条目编号" />`。说明不是 `desc()`、`description()` 时写在内容里：`<ItemIntro id={id}>{item.info()}</ItemIntro>`。图特别时用 `<Intro picture={图块}>说明</Intro>`，`picture` 是哪一块图（`SpriteRef`，例如 `itemSprite(…)`、`mobPicture(编号)`），不是组件；只有说明时用 `<Description>` |
| 条目的几项数值，左边名称、右边值，没有表头 | `<Facts rows={[[名称, 值], …]} />`，紧跟在上一行那几个组件后面，见[条目怎样排](#条目怎样排) |
| 有表头的表格 | `<Table head={[…]} rows={[[…], …]} />` |
| 列表 | `<List items={[…]} />` |
| 别处的图 | `<ItemSprite id="条目编号" name="名字" />`、`<MobSprite …>`，别的图用 `<Sprite of={图块} name="名字" />`。旁边已经写着名字时不给 `name` |
| 页首总表 | `<Overview tables={[…]} />`，每行给条目编号、图和各格 |
| 机制说明、打法 | `<Markdown source={…} values={…} tables={{ 名字: 表 }} />`。正文分栏写规则和建议时加 `asides`（两种栏显示的名字），见[打法页](../architecture/wiki.md#打法页) |
| 数值 | 函数 `ltr`、`range`、`span`、`signed`、`times`（×1.5）、`percent`；抽样得到的概率用 `wholePercent`，两个概率写成一段用 `percentRange`；“3 回合”用 `<Turns n={3} />` |
| 连着的层数写成 1–3、6 | `core/floor-spans.ts` 的 `floorSpans(层数)` |
| 物品由谁掉落 | `<DroppedBy id="条目编号" />` |
| 指到状态的链接 | `<StatusLink name="Burning" />` |
| 几个名字、几个条目链接连成一行 | `<Names items={[…]} />`、`<EntryLinks ids={[…]} />`；用别的符号隔开时用函数 `joined(东西, ' · ')` |
| 冒号、分号、括号 | `marksOf(ctx.language)` 的 `colon`、`semicolon`、`brackets` |
| 按编号取一项，取不到就抛错 | `core/must.ts` 的 `must(值)` |

### 条目怎样排

[三种外观](../architecture/wiki-looks.md)把条目的几块放在不同的地方，靠下面的次序和组件认出它们。`<Entry>` 里从上到下是：

1. `ItemIntro`、`MobIntro`、`Intro` 或 `Description`：图和游戏里的说明。
2. `Facts`：这个条目的几项数值。一个条目最多一个，**紧跟在第 1 块后面**，中间不插别的东西。走进地牢的宽屏上，不超过四项时排在右边的图下面，超过四项时在图的左边排成两栏；中间隔着别的东西就排不成这样。
3. 其余：wiki 自己写的句子、列表、小标题、有表头的表格。

- 游戏里的说明、条目的图和没有表头的数值只用上面这几个组件写，不直接写 `<p>` 和 `<Sprite>`；wiki 自己写的话才用 `<p>`。
- 一项数值是「名称和一个值」：名称是现成的标签，值是数、范围、百分数、是否、一两个链接。要用一句话才说得清的（带条件、带原因、几种情形分开说）留作句子。
- 值太长时 `Facts` 让它自己占一行，不用另外处理。
- 名称放进 `Facts` 以后不带冒号。原来写在 `<p>` 里的那一行整个去掉，不要两处都写。
- 一项没有值的（概率是零、不出售）不进 `rows`，不写「无」。全部没有时不写 `<Facts>`：`rows.length > 0 && <Facts rows={rows} />`。药剂和卷轴例外：商店不出售、不会随机出现照样写出来，免得读者以为缺了数据。
- 几个条目都一样、已经写在页首通用规则里的数，不在每个条目里重复。

武器（`equipment/Weapons.tsx`）、怪物（`monsters/Monsters.tsx`）、首领（`bosses-characters/BossPage.tsx`）是照这个次序写的例子。

把一个分类里写成句子的数值改成 `Facts` 的步骤：

1. 只改自己分类的目录。标签先找 `core/draft.ts` 里现成的（`price`、`chance`、`pickupTitle` 等），没有时写进本分类的 `i18n/`，中英文都写，只写名称，不带冒号和数。去掉不再用的词条。
2. `pnpm run wiki:compare --page 页面名 --lang en,zh-Hans,ar` 看差异。应当只有：句子换成 `<table class="facts">` 里的行，其余一处不变。锚点、链接、小标题的级别不应当变。
3. 改对应的测试：从 `Facts` 里取数用 `rowsOf`、`cellsOf`。不要删掉断言。
4. `pnpm exec vitest run --project node src/wiki/分类 src/wiki/layout`、`pnpm run typecheck`、`pnpm run lint`。
5. `pnpm run wiki 分类` 生成页面，三种外观、宽 390 和 1280 像素各看一眼：数值在图旁边或紧跟说明，名称和值没有挤成一团。

### 有意不一样的几处

几处写法各分类不一样，是有意留着的，改的时候不要顺手统一：

- 两个句子之间写 `marksOf(ctx.language).space`，不写死空格：中文和日语是空串。百分号放在数的哪一边是词条 `marks.percent`，程序里用 `percent` 或 `percentText`，不自己拼 `%`。
- 把名字连成一行的标点是词条 `marks.*`。繁体中文没译这几条时和英文一样，只有状态页、其他物品页和徽章页的括号在繁体页也用简体中文的全角标点，写 `<Names traditional>`、`marksOf(ctx.language, true)`。
- `signed` 的负号平常是连字符。鉴定页和升级页用 −，写 `signed(数, '\u2212')`。
- 状态页的回合数套着从左往右的标记，写 `<Turns n={ltr(数)} />`，别的页直接写 `<Turns n={数} />`。

### 规则

- **名字。** 组件写成大写开头的名词，说清它显示什么，例如 `Sources`、`LevelTable`。只在一个分类里用的组件放在那个分类的目录里；三个分类以上写法相同时才放进 `components/`，由派任务的代理安排。
- **参数。** 写成 `props.rows`，不在参数列表里解构，和游戏里一样。`children` 只能读一次，读一次就算一遍里面的组件：写 `props.children !== undefined && <div>{props.children}</div>` 会算两遍，里面有带锚点的小标题时报“锚点用了两次”。要判断有没有内容时，先 `const text = props.children`，再用 `text`；里面可能有小标题的不能这样提前取，改成由调用的地方决定写不写。
- **小标题直接写在 `<Entry>` 里面**，或者写在 `<Entry>` 里用到的组件里。先存进变量再放进去，变量在进入条目以前就算好了，级别会高一级。没写 `depth` 的，生成时抛错并指出是哪个标题；写了 `depth` 的查不出来，页面上静静地错一级，要自己看。链接、图、表格可以先存进变量。
- **列表用 `.map()`，有条件的部分用 `&&` 或者 `? :`。** 不用 `<For>` 和 `<Show>`，它们是给会变化的列表和条件用的。条件要是真假值，`{count > 0 && …}`，不写 `{count && …}`。一整块可能没有内容时，组件返回 `条件 && (…)`，条件写在标签外面：段落、列表、表格、小标题里什么都没有时生成会抛错。
- **名字填进句子里。** 句子在词条里，链接作占位符的值：`ctx.text('smith', { smith: <EntryLink id="…" /> })`。不要把一句话拆成几段拼起来，各语言的词序不同。
- **行内元素之间的空格。** 换行和缩进在组件里不算空格，这和 HTML 不同。两个行内元素（链接、数、加粗、图标）之间要有空格时，写在同一行，或者在行尾写 `{' '}`；`pnpm run fmt` 折行时会自动补上。段落、表格、列表之间不用管。
- **属性。** 写 HTML 里的名字：`class`、`colspan`、`for`、`aria-label`。值是 `undefined` 或 `false` 时不写出这个属性，`true` 只写名字。要写出文字 `false` 的（`aria-current`、`spellcheck`）给字符串。样式变量写 `style={{ '--名字': 值 }}`。
- **只能放文字的地方**（`aria-label` 这类）用 `plainText(组件)` 取显示出来的字。
- **转义。** 花括号里的文字和属性自动转义。不用 `innerHTML`。写进 `<script>` 的内容 Solid 不转义，数据用 `scriptData`，见 `core/markup.ts`。
- **箭头、连接号、中文这类字符**直接写在标签之间，例如 `{low}–{high}`，不用写成 `{'–'}` 或编号。Solid 编译时把写死的这些字符变成 `&#8211;` 这样的编号，生成 HTML 的那一步统一换回来。
- **花括号里只放文字、数、组件和它们的数组。** 把取数结果里的对象（例如 `{ min, max }`）放进去，类型检查不一定报；生成页面和 `wiki:compare` 时抛错，测试里不抛。范围用 `span(…)`。
- **模块最外层不写标签。** 那里不在页面里面，`<EntryLink>` 这类要用 `usePage()` 的组件载入时就抛错。要反复用的一小块写成组件：`const Diamond = () => <span aria-hidden="true">◆</span>`。
- **按编号查写法的表**，例如 `effects` 的 `DETAILS`、`potions-scrolls` 的 `POTIONS`，里面写函数，不写组件，收 `(data, ctx: PageInfo)`，返回 `JSX.Element`，在 `<Entry>` 里面调用。
- **能搜到的列表项**写 `<li id="…" data-find>`，名字取里面第一个 `<bdi>`。
- **比较组件。** 组件转成字符串都是 `[object Object]`，`String(x)`、`x.toString()` 相等不说明什么，也不能当 `Map`、`Set` 的键，而且不报错。比较造出它们的数据；做不到时比较 `markupOf(() => x)`。
- **片段 `<>…</>` 只在一次要返回几个并排的元素时用。** 直接写在标签里会编译失败，也没有必要。

测试：

- 查整页时用分类的 `render` 得到 HTML 文字，和生成页面走同一条路：`分类.restore(data).render('页面名', createPageInfo({ … }))`。
- 单独查一个组件时写成 `.test.tsx`，用 `markupIn(createPageInfo({ … }), () => <组件 />)`，例子见 `core/render.test.tsx`。
- 从 HTML 里取元素用 `core/testing.ts` 的 `entryOf`、`overviewOf`、`rowsOf`、`cellsOf` 和 `core/body.ts` 的 `elementsOf`，不要写死 `<section id="…">`、`<th>` 这样的标签：标签多一个属性就对不上，`not.toContain` 会永远通过。取文字用 `textOfMarkup`。组件里的 `<br />` 输出成 `<br>`，文字里的 `>`、`'` 不转义，测试里的正则式照这个写。

## 含剧透的页面

一页写的是玩家喜欢自己摸索的东西（首领的打法和数值这类）时，读者要先确认才看得到。在分类的 `index.ts` 里列出页面名，值是本分类词条里的一个键：

```ts
spoilers: { bosses: 'spoiler' },
```

那个键的中英文各写一句话，说明这一页会透露哪一类内容，主语写“这一页”，不写数字，也不写出具体内容。搜索结果里显示的描述是另一句，写在标题和描述的表里（见 [wiki 的搜索引擎优化](../architecture/wiki-seo.md#每种页面写什么)）：

```ts
spoiler: { en: 'This page shows …', 'zh-Hans': '这一页写明了……' },
```

提示、按钮、记住选择、导航和首页上的“剧透”两个字都由版面做，分类不用写别的。提示只管本页：别的页面照常写和这些条目有关的事，例如物品页的掉落来源里写首领的名字和掉落概率。只能写本分类 `pages` 里的页面。页面的行为见[含剧透的页面](../architecture/wiki.md#含剧透的页面)。

## 扫描说明

扫描检查按 `scan-table.ts` 找出你负责的规则文件，其中每一处取随机数、造成伤害、挂状态（怪物还有造出来以后改 `HT`、`defenseSkillValue`）都要在 `sites.ts` 里写一条：`{ read: '字段名' }` 或 `{ skip: '为什么不取' }`。`read` 的字段要出现在对应条目的数据里；条目按文件和类名推出，推不出时（父类、`Char` 这类）写 `{ read: '字段名', entry: '条目编号' }`。测试失败时列出缺的条目，可以直接粘进去。

## 改写法时核对输出没有变

重新整理页面的代码、拆组件、改公共部分时，用比较工具核对全部语言的输出一处没变。

1. 从改以前的提交存一份参照。参照放在家目录的 `.cache/pixel-dungeon-anthology/wiki-reference`，这台机器上的几个检出共用；几个代理同时改时由派任务的代理存一次，别的代理只比较：

   ```bash
   pnpm run wiki:compare save            # 已经有参照、确定要换时加 --replace
   ```

   `src/wiki` 里有没提交的改动时不给存，免得拿改了一半的页面当参照。main 上的页面本身改过以后，参照就过时了，要重新存。

2. 边改边比，只比改到的页面，几秒钟一次，不用排队。首页写成 `home`。机制说明和打法只在 `core/pages.ts` 的 `MECHANICS_LANGUAGES` 列出的语言里生成：

   ```bash
   pnpm run wiki:compare --page monsters --lang en,zh-Hans,zh-Hant,ar
   ```

   报“改以前 `…</a> <bdi>…`、现在 `…</a><bdi>…`”的是少了空格，加 `{' '}`。

3. 改完以后去掉 `--lang` 比这几页的全部语言。改了 `core/`、`components/`、`layout/` 时再比全部页面：`pnpm run wiki:compare`，约半分钟，占内存多，会排队。

两边都拆成标签和文字逐段比。属性的次序、转义的写法、块的边上和 flex、grid 里的空白这些看不出来的差别不算，其余都报，包括行内元素之间的空格、注释和小标题的级别。规则和报不出来的几种差别写在 `scripts/wiki/page-diff.ts` 开头。

## 翻译 wiki

一个代理译一种语言。术语、语气、怎样绕开名字的词形变化和逐项核对的清单见[翻译的步骤](translating.md)，这里只写文件、占位符和命令。

**译全以后让搜索引擎收录。** 一种语言的 wiki 词条全部译好时，打包会失败一次，让你看过译文以后把语言代码加进 [indexed-languages.ts](../../scripts/seo/indexed-languages.ts)。已经在表里的语言缺了词条，打包也失败。原因见 [wiki-seo.md](../architecture/wiki-seo.md#每次打包都查什么)。

**要写的文件。** 每个有 `en.ts` 的词条目录写两个文件，`src/wiki/example/` 只在本地预览里用，不用译。目录用 `find src/wiki -name en.ts -path '*i18n*'` 列出。

```ts
// src/wiki/equipment/i18n/ru.ts
import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Оружие',
} satisfies WikiTranslation<typeof en>;

// src/wiki/equipment/i18n/ru.sources.ts
import { ownSources } from '../../core/own-sources';
import ru from './ru';

export default ownSources(ru, '自译，未经母语者审校');
```

引用路径里 `core/` 前面的 `../` 个数随目录深度变，照同目录的 `zh-Hans.ts` 写。不改 `en.ts`、`zh-Hans.ts`、`text-rules.ts` 和页面代码；发现英文写错或和中文说的不一样时报给派任务的代理。机制说明和打法的 `.md` 正文另有写法，见[翻译机制说明和打法的正文](#翻译机制说明和打法的正文)。繁体中文是单独一种语言，要自己译。

**占位符。** `{wand}`、`{n}`、`{depth}` 这类原样保留，个数和名字要和英文一致，可以换位置。名字（物品、怪物、状态、房间等）由程序填游戏自己的译名，或者填 wiki 别的词条，不要自己写在句子里。填进去的名字是词典里的原形，不按格变化。不知道一个占位符填什么时，对照同一个键的中文，或者在本分类的 `.tsx` 里搜这个键。句子里不直接写数字。从右往左的语言里，紧挨占位符的 `+ - : / %` 和它一起写在 U+2066、U+2069 中间。

有两句把游戏里的名字直接写在了句子里（`src/wiki/misc-items/i18n/` 的 `wardenAnyPlant`、`tomeFury`，名字传不进去），译时用游戏里这种语言的专精名，见 `src/logic/actors/hero/i18n/`。

**复数。** 句子里有 `{n}` 或 `{count}` 时，可以写成几种形式，要写齐[语言表](../../src/shared/languages.ts)里这种语言的 `plurals`：`{ one: '{n} ход', few: '{n} хода', many: '{n} ходов', other: '{n} хода' }`。英文这一条已经分单复数、而这种语言有不止一种形式时必须写。按数量选形式只看 `{n}` 或 `{count}` 这一个数；它是一个两端不同的范围（例如“{n} 回合”填 3–5）时用 `other`；句子里别的数不影响形式。

**页面标题和描述**在 `src/wiki/layout/seo/i18n/`。`{version}` 是原版版本号，`{n}` 是条目数。宽度按中文、日文、韩文字和全角标点算 2、别的字母算 1：标题接上“ · ”和网站名（本语言的 `page.home`；`directory.title` 接 `anthology.short`，`home.title` 不接）以后，中文最多 60，别的语言最多 70；描述在 70 到 160 之间；同一种语言里标题、描述互不相同。含剧透页面的描述不写条目的名字。见 [wiki 的搜索引擎优化](../architecture/wiki-seo.md)。

**检查一种语言**（缺键、多键、占位符、复数形式、出处、标点、标题和描述的长度、术语）：

```bash
pnpm run i18n --wiki ru
```

缺一条或有一处问题时退出码是 1。“和英文相同”只是请确认不是漏译。俄语这类有词形变化的语言，术语表的不一致只列出来，请逐条看。文件的类型另用 `pnpm run typecheck` 查。

**看页面：** `pnpm run wiki --lang en,ru` 生成到 `wiki.ignore/`，标题字体缺字时它会报错；再运行它打印出的 `python3 -m http.server` 命令。没译的句子显示英文。这条命令重新取数，占内存多，几个代理不要同时运行。

### 翻译机制说明和打法的正文

一共八篇：`src/wiki/mechanics/题目/en.md` 四篇和 `src/wiki/tactics/页名.en.md` 四篇。译文放在同一个目录，文件名里的 `en` 换成语言代码。`zh-Hans` 的八篇和英文一起写，下面关于第一行和 `rules` 注释行的两条对它不适用。

**要和英文一样的：**

- 节：每个标题的 `#` 个数和末尾的 `{#锚点}`，各节的次序。
- 每一节里段落、列表项、表、表的行和列的个数。
- 占位符和链接地址，各自的个数。占位符可以换位置。
- 单独占一行的 `{table.名字}`、`{rules}`、`{advice}`，以及它们的次序。后两个是打法页的栏标记，页面上显示的栏名取自 `src/wiki/tactics/i18n/` 的 `rules` 和 `advice`。
- 数字只能由占位符带来；英文里直接写着的数（公式里的）照抄。

**不抄英文的 `<!-- rules: … -->` 行。** 第一行写 `<!-- en: 摘要 -->`。摘要按英文文件算，算的时候去掉 `rules` 注释行，换行写法和行末空白不影响结果。英文改了以后摘要对不上，检查列出过期的译文。

```bash
pnpm run wiki digest --lang ru            # 列出这种语言已有的译文第一行应写什么
pnpm run wiki digest --lang ru --write    # 写进去
pnpm run wiki digest src/wiki/tactics/start.ru.md --write    # 只写一篇
```

**写进摘要就是在说这篇译文已经对照现在的英文看过、改好了。** 只为让检查通过而写，读者看到的就是和英文对不上的页面。

**检查。** `pnpm run i18n --wiki ru` 连同词条一起查这种语言的八篇，缺一篇也算问题；不需要先生成页面。上面各条之外还查：标点和用字（和词条一样的几项）、从右往左的语言里会错位的符号，以及术语。术语按同一节里同一个位置的英文段落对照术语表；简体中文、繁体中文、日语的不一致算问题，别的语言只列出来。确实该用别的说法时，在 `scripts/lib/i18n/glossary.json` 那个术语的 `except` 里登记问题行给出的名字（例如 `wiki/mechanics/combat#armor:item1`，可以以 `*` 结尾）。和英文一字不差的段落只提示。

不带 `--wiki` 的 `pnpm run i18n` 查已有的全部正文；缺的文件只在这种语言列在 `MECHANICS_LANGUAGES` 里时算问题。简体中文不比各节里的个数、占位符、链接和数字（它有两处分段和占位符个数与英文不同），术语的不一致只算提示。实现在 `scripts/lib/i18n/wiki-body.ts`。

**让页面生成出来。** `src/wiki/core/pages.ts` 的 `MECHANICS_LANGUAGES` 列出有这八页的语言，现在是全部。新增的语言在八篇都通过检查以前先不列进去；没列的语言链到英文版，繁体中文链到简体版。

## 运行和检查

```bash
source ~/.nvm/nvm.sh && nvm use 26
pnpm run wiki                          # 全部页面（英文、简体中文）写到 wiki.ignore/
pnpm run wiki monsters --lang zh-Hans  # 只生成一个分类；参数是分类名，不是页面名
pnpm run wiki example                  # 看示例
pnpm run wiki:compare --page monsters  # 和改以前的页面比，见「改写法时核对输出没有变」
pnpm exec vitest run --project node src/wiki/monsters
pnpm run typecheck && pnpm run lint && pnpm run fmt:check
```

规则改了、取数结果跟着变时，看过差异再加 `-u` 更新分类目录里的 `data.txt`。
