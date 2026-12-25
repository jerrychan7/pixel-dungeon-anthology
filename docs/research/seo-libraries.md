# 搜索引擎优化要不要用第三方库

给首页、游戏页和[内置 wiki](../architecture/wiki.md) 加搜索引擎用的标签、结构化数据、站点地图和检查时，哪些部分用现成的库，哪些自己写。本文查了现有的库，拿几个真的试了一遍，又把原来的做法对照谷歌现在的文档核了一遍。

资料的访问日期都是 2026-12-25。版本号、发布日期和下载量取自当天的 npm 登记处，仓库的活动取自当天的 GitHub 和 GitLab。说到本项目页面的地方，都指提交 `024aa5b6` 打包出来的那一份。标「推断」的没有直接证据。

我们的情形：页面是打包时由自己的代码拼出来的静态 HTML，一共 536 个 wiki 页面，26 种语言，页面里用相对地址，部署在 github.io 的子路径下，另有手写的首页和游戏页。项目要求 Node 26，用 Vite 8 和 TypeScript 7，许可是 GPL-3.0-or-later。

## 结论

| 部分 | 建议 | 原因 |
|---|---|---|
| 标题、描述、分享用的标签 | 自己写 | 约 32 行。用 unhead 写出的内容完全一样，调用它的代码也要 40 行左右 |
| 结构化数据 | 自己写，也不装类型包 | 只剩面包屑一种，约 15 行 |
| 站点地图 | 自己写 | 约 8 行。专门的 Vite 插件在我们的地址下写出的结果是错的 |
| 各页标签的核对 | 自己写，加在 [built.ts](../../scripts/wiki/built.ts) 里 | 约 60 行。「哪些语言该收录」只有我们自己知道 |
| HTML 结构的检查 | **用 html-validate**，只作开发依赖 | 试用时在 54 个页面里查出三处真的结构错误，现有的检查都没发现。自己写要先有一个 HTML 解析器 |
| 预览图 | 自己写截图脚本，生成的图存进版本库 | 只有一张图。Playwright 已经装着；satori 会把像素图放大得发糊 |

「全部自己写、不加依赖」这个设想，除了 HTML 结构检查以外都成立。

发布前可以另外手工跑一次 agentic-seo-check 当作复查，不写进 `package.json`，原因见[检查](#检查)。

原来的做法有几处要改，见[对照谷歌文档以后要改的地方](#对照谷歌文档以后要改的地方)。最要紧的两条：不收录的语言必须同时从别的页面的语言列表里拿掉；`WebSite` 和 `VideoGame` 两种结构化数据在谷歌搜索里不会带来任何效果，不用写。

## 怎样试的

在仓库外面的临时目录里从 npm 装各个包，不运行安装脚本。没有改本项目的 `package.json`。

- 用打包出来的全部 536 个 wiki 页面作输入，网址换成假的域名。
- 自己写了一份用完就扔的实现，和库的输出逐页比较。去掉空行和注释：各种标签 32 行，结构化数据 15 行，站点地图 8 行，核对 61 行。转义函数 [html.ts](../../src/wiki/core/html.ts) 里已经有，没有算进去。
- 检查类的工具，除了跑正常的页面，还故意弄坏几处，看查不查得到。

耗时是在同时跑着别的任务的机器上量的，只看数量级。

## 生成标签

| 候选 | 版本和日期 | 依赖和大小 | 许可 | 结果 |
|---|---|---|---|---|
| [unhead](https://github.com/unjs/unhead) | 3.5.5，2026-12-01 | 11 个包，2.5 MB | MIT | 试了 |
| [@unhead/schema-org](https://www.npmjs.com/package/@unhead/schema-org) | 3.5.5，2026-12-01 | 和 unhead 一起 12 个包，3 MB | MIT | 试了 |
| [vite-plugin-html](https://github.com/vbenjs/vite-plugin-html) | 3.2.2，2024-01-17 | 直接依赖 12 个 | MIT | 没有试：快三年没发新版，处理的是 Vite 自己的入口页面，我们的 wiki 页面不是入口 |
| [vite-plugin-open-graph](https://github.com/Lmmmmmm-bb/vite-plugin-open-graph) | 2.2.1，2026-10-31 | 没有依赖 | MIT | 没有试：给整个站点配一组标签，我们每页不同 |
| next-seo、astro-seo、nuxt-seo-utils 等 | | | | 只给对应的框架用 |

unhead 不需要框架，`unhead/server` 可以在打包时直接调用。它维护得很勤，一年里发了 61 个版本，TypeScript 7 查它的类型没有报错。

试用结果：同样的输入，536 页里每一页的标签内容都和自己写的相同，只有次序和转义的写法不一样。自己写的全部页面用了不到 10 毫秒，unhead 用了 300 到 400 毫秒，两者都可以忽略。

不用它的原因：

- 它的长处是合并各个组件给出的标签、去掉重复的、在浏览器里跟着页面更新。我们每页的标签只在一处写出，用不上。
- 调用它的代码不比自己写的短。
- 它更新很快，大版本之间改过写法（它为此专门出了从第 2 版迁到第 3 版的工具），以后要跟着改。

## 结构化数据的类型

| 候选 | 版本和日期 | 依赖和大小 | 许可 |
|---|---|---|---|
| [schema-dts](https://github.com/google/schema-dts) | 2.1.0，2026-10-02 | 2 个包，1 MB，只有类型 | Apache-2.0 |
| [@unhead/schema-org](https://www.npmjs.com/package/@unhead/schema-org) | 见上 | 见上 | MIT |

schema-dts 在 TypeScript 7.1.2 下能用，检查时多用约 50 MB 内存，时间几乎不变。属性名写错时它会报错并给出正确的名字。但它只照 schema.org 的词汇表查：面包屑少了谷歌要求的 `name`、只有一项、网址写成相对地址，它都不报错。

我们只剩一种固定样子的结构化数据，写错的机会在内容里，不在属性名里，所以不装。以后要写很多种时再考虑，它只有类型，不进产物。

## 站点地图

| 候选 | 版本和日期 | 依赖和大小 | 许可 | 结果 |
|---|---|---|---|---|
| [sitemap](https://github.com/ekalinin/sitemap.js) | 10.0.0，2026-10-19 | 5 个包，3.3 MB | MIT | 试了，结果正确 |
| [vite-plugin-sitemap](https://github.com/jbaubree/vite-plugin-sitemap) | 0.11.0，2026-11-16 | 1 个包，0.6 MB | MIT | 试了，结果不对 |
| [@astrojs/sitemap](https://www.npmjs.com/package/@astrojs/sitemap) | 3.7.8，2026-12-11 | | MIT | 只给 Astro 用 |

`sitemap` 支持各语言版本的列表，写出的内容和自己写的逐条相同。它的长处是流式写出、自动拆成多个文件、图片和视频的扩展，这些在几百个网址时用不上。

vite-plugin-sitemap 用 Vite 8 开发，能运行，但在我们的站点上写出的网址都不对：

- 部署的子路径丢了，`/project/wiki/` 变成 `/wiki`，结尾的斜杠也去掉了。
- 语言只能放在网址的最前面或最后面。我们的在中间（`wiki/original/de/potions/`），列出的各语言网址都不存在。
- 写了 `noindex` 的页面也列进去。
- 每个网址都写上打包的时刻作修改时间，还多写一个在子路径下不起作用的 `robots.txt`。

用官方的格式定义核对站点地图可以用 [xmllint-wasm](https://github.com/noppa/xmllint-wasm)（5.3.0，2026-08-05，MIT）。试过，只有网址的站点地图通过，写错标签名查得到；带各语言列表的那种，官方定义本身不认，要另配一份。站点地图的样子固定，写一条测试就够，不装。

## 检查

| 候选 | 版本和日期 | 依赖和大小 | 许可 | 能不能不联网 | 结果 |
|---|---|---|---|---|---|
| [html-validate](https://gitlab.com/html-validate/html-validate) | 11.30.0，2026-12-20 | 12 个包，16 MB | MIT | 能 | **建议用** |
| [@rivi-software/agentic-seo-check](https://github.com/rivi-software/agentic-seo-check) | 1.6.1，2026-12-19 | 122 个包，54 MB | MIT | 能 | 查得最全，只建议手工用 |
| [@adobe/structured-data-validator](https://github.com/adobe/structured-data-validator) | 1.7.1，2026-11-12 | 连同取数据的包 2 个，0.3 MB，另要下载 1.5 MB 的词汇表 | Apache-2.0 | 能 | 好用，但我们用不上 |
| [linkinator](https://github.com/JustinBeckwith/linkinator) | 8.1.0，2026-08-29 | 26 个包，12 MB | MIT | 能 | 和现有的检查重复 |
| [Lighthouse](https://github.com/GoogleChrome/lighthouse) 和 [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | 13.9.1 和 0.18.0，2026-12 | 257 个包，127 MB，还要浏览器 | Apache-2.0 | 能 | 太重，查得少 |
| [Unlighthouse](https://github.com/harlan-zw/unlighthouse) | 0.20.0，2026-11-20 | 600 个包，436 MB | MIT | 没有试 | 用 Lighthouse 扫全站，更重 |
| [@seomator/seo-audit](https://www.npmjs.com/package/@seomator/seo-audit) | 8.1.0，2026-12-11 | 198 个包，73 MB | MIT | 没有试 | `npm audit` 报 11 个已知漏洞，10 个是高危 |
| [seo-crawl-audit](https://github.com/MelnixDev/seo-crawl-audit) | 0.26.1，2026-12-21 | 1 个包，2.7 MB | MIT | 没有试 | 按网址扫描线上站点，比较两次结果 |
| [structured-data-testing-tool](https://github.com/iaincollins/structured-data-testing-tool) | 4.5.0，2020-03-11 | 87 个包，14 MB | ISC | 能 | 六年没更新，`npm audit` 报 10 个已知漏洞，9 个是高危 |
| hreflang-checker、sitemap-validator | 2023 年、2020 年 | | MIT、GPL-3.0 | 没有试 | 没人维护 |

### html-validate

它逐页按 HTML 标准查标签的嵌套、重复的编号、没有闭合的标签。只开它的 `standard` 规则，536 页用了约 12 秒，中文和英文的 28 页用了 3 到 5 秒。它要求 Node 24.8 以上，支持 Vitest 5。

它查出三处真的错误，一共在 54 个页面上，现有的检查和测试都没有发现：

| 错误 | 出处 | 页面 |
|---|---|---|
| 段落里放了列表 | [badges.ts](../../src/wiki/badges/badges.ts) 里「全包裹购入」那个徽章 | 徽章页，26 种语言 |
| 段落里放了表格 | [challenges.ts](../../src/wiki/badges/challenges.ts) 里「没入黑暗」那项挑战 | 挑战页，26 种语言 |
| 链接里又套了链接 | [start.zh-Hans.md](../../src/wiki/tactics/start.zh-Hans.md) 和英文版里讲遗骸的那一条 | 打法的开头几层，2 种语言 |

浏览器会自己补救，读者看到的差别很小：段落提前结束，链接断成两截。

它和搜索引擎也有关系：`<head>` 里混进不该有的标签时，浏览器会提前结束 `<head>`，后面的规范网址和语言列表就不算数了。谷歌的[各语言版本的文档](https://developers.google.com/search/docs/specialty/international/localized-versions)要求这些标签放在格式正确的 `<head>` 里。故意在 `<head>` 里放一个 `<div>`，它查得到。

它不管搜索引擎的事：两个互相矛盾的规范网址、坏掉的结构化数据，它都不报。

另有一条报告要关掉：它不认勾选框上的 `autocomplete`，含剧透的页面在那里写了 `autocomplete="off"`。

### 各页标签的核对为什么自己写

要核对的事大多跨页面，而且和我们的打算有关：

- 每页有一个标题、一句描述、一张预览图，规范网址等于自己的地址。
- 收录的页面之间标题和描述不重复。
- 语言列表里的页面都存在、都收录、都指回来。
- 站点地图里正好是收录的那些页面。
- 结构化数据能解析。

试写的那份 61 行，536 页用了约 6 毫秒，故意弄坏的七处都查到了。[built.ts](../../scripts/wiki/built.ts) 已经在核对规范网址和语言列表，加进去就行。

html-validate 和 Lighthouse 一次只看一页，linkinator 只看链接。Lighthouse 每页用 4 到 8 秒，关于搜索引擎的项目约十项，和上面的重复；不收录的页面它一律判为不合格；结构化数据它只提醒人工去查。

agentic-seo-check 是例外。它能直接读打包产物的目录，断网也能用。故意弄坏的四处（没有指回来的语言、指到不收录的页面、坏掉的结构化数据、提前结束的 `<head>`）它都查到了。不把它写进依赖，是因为：

- 仓库 2026-11-08 才建，到现在不到七周，GitHub 上只有 2 个收藏，除了机器人只有一个人提交，已经发了 43 个版本。
- 默认向外发送使用统计，运行时设 `DO_NOT_TRACK=1` 可以关掉。它还有一个 `share` 命令会把报告上传，不要用。
- 它的基准网址只认域名，不认子路径。要把产物放进一个和子路径同名的目录再查，那时它又找不到站点地图。
- 每个有意不收录的页面都报一条警告，一共四百多条。

所以它适合发布前手工跑一次，写明版本，关掉统计。

已有的链接检查不用换。linkinator 查到了故意弄坏的链接和锚点，[built.ts](../../scripts/wiki/built.ts) 本来就查这两样，还查图块和没人用的文件。

## 预览图

| 候选 | 版本和日期 | 依赖和大小 | 许可 |
|---|---|---|---|
| [satori](https://github.com/vercel/satori) 加 [@resvg/resvg-js](https://github.com/thx/resvg-js) | 0.67.1，2026-12-18；2.6.2，2024-03-26 | 33 个包，39 MB | MPL-2.0 |
| [@vercel/og](https://github.com/vercel/og) | 1.4.0，2026-12-18 | 里面就是 satori | MPL-2.0 |
| [Takumi](https://github.com/kane50613/takumi) | 2.23.2，2026-12-12 | 没有试 | MIT 或 Apache-2.0 |

用同一个图标、同一个字体各画了一张 1200×630 的图。satori 不理会 `image-rendering: pixelated`，图标放大八倍以后边缘是糊的，文件 61 KB。浏览器截图的边缘是硬的，8 KB。

这类库的用处是不开浏览器、给每页现场画一张。我们只有一张共用的图，项目里已经有 Playwright。写一个手工运行的截图脚本，图存进版本库，打包时原样带上，持续集成不用重画。

图的尺寸用 1200×630，Facebook 的[文档](https://developers.facebook.com/documentation/sharing/webmasters/images)建议至少这么大。

## 对照谷歌文档以后要改的地方

### 没译好的语言

现在除了中文简体和英文，别的语言的页面是两种文字混着的：物品的名字和说明是译文，我们自己写的标签和句子还是英文。拿十个页面逐段和英文页比较，德语页有 31% 到 66% 的文字和英文页相同，日语页 38% 到 76%，繁体中文页 23% 到 78%。

给这些页面写 `noindex` 是对的，但要一起改两处：

- **它们要从所有页面的语言列表里拿掉。** `noindex` 的页面不会出现在搜索结果里，把读者指过去没有用。谷歌的 Gary Illyes 2022 年在播客里说过，同一组里有一个页面写了 `noindex`，在谷歌把它们当成重复内容时，可能连累整组，不过很难触发（[Search Engine Roundtable 的转述](https://www.seroundtable.com/google-hreflang-noindex-33882.html)）。拿掉以后风险变小，不能说完全没有。
- **它们不进站点地图。**

现在的 [built.ts](../../scripts/wiki/built.ts) 要求每页列出全部语言，要跟着改。收录哪些语言只写在一处，标签、语言列表、站点地图和核对都从那里读。译好一种就在那里加一种。页面上给读者用的语言菜单不变。

没有选另外两种办法：

- **把规范网址指到英文页。** 规范网址用在重复的页面上，谷歌[只在正文是同一种语言时](https://developers.google.com/search/docs/crawling-indexing/canonicalization)才把各语言版本算作重复，我们的正文有一部分译了。它也只是建议，谷歌可以不听。
- **照常收录。** 谷歌允许只译了一部分的页面，但[建议一页只用一种语言](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)，否则它可能认错页面的语言。

谷歌的[规范网址文档](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)不建议用 `noindex` 在重复的页面里选一个。我们不是这种用法，我们是暂时不想让没做完的页面出现在搜索里。

代价：撤掉 `noindex` 以后要等谷歌重新来看，[文档](https://developers.google.com/search/docs/crawling-indexing/block-indexing)说可能要几个月。如果第一次发布前就能译完，就不需要写它。

### 站点地图不写各语言的版本

谷歌说在页面里写、在站点地图里写、在响应头里写[三种办法效果一样](https://developers.google.com/search/docs/specialty/international/localized-versions)，同时用几种没有好处，只是更难维护。页面里已经写了，站点地图只列网址。

`lastmod` 只有一直准确时谷歌才用，我们没有每页的修改时间，不写。`priority` 和 `changefreq` 谷歌不看，也不写。

### 站点地图怎样让谷歌知道

`robots.txt` [只在域名的根下有效](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)。放在项目的子路径下没有用，不要生成。根下没有这个文件时，谷歌当作没有限制。

站点地图放在部署根下，能管它所在目录以下的全部网址。让谷歌知道它有两条路，都要由使用者操作：

- 在 Search Console 里按[网址前缀](https://support.google.com/webmasters/answer/34592)添加这个子路径，用网页文件或首页里的标签[证明网站是自己的](https://support.google.com/webmasters/answer/9008080)，再提交站点地图。
- 建一个和域名同名的 github.io 仓库，在里面放 `robots.txt`，写一行站点地图的网址。

不提交也能被收录，只是要靠谷歌自己顺着链接找过来。

### 结构化数据只留面包屑

- **`WebSite` 不写。** 它用来告诉谷歌网站叫什么。谷歌[只认域名或子域名的首页](https://developers.google.com/search/docs/appearance/site-names)，不支持子路径。
- **`VideoGame` 和 `WebApplication` 不写。** 谷歌[不为只写了 `VideoGame` 的页面显示特别的样式](https://developers.google.com/search/docs/appearance/structured-data/software-app)。两种一起写时，还必须有评分或评论。我们没有真的评分，编造评分违反[它的规定](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)。
- **`BreadcrumbList` 照写。** [文档](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)要求至少两项，只在电脑的搜索结果里显示。它建议按读者实际走的路写，不照搬网址的层次，所以写「首页 › wiki 首页 › 本页」，不放 `/wiki/`。

以后要看别的搜索引擎或工具用不用 `VideoGame`，可以在游戏页手写一段，不影响上面的结论。

### 标题的长度

谷歌[没有规定标题的长度](https://developers.google.com/search/docs/appearance/title-link)，超出屏幕宽度时截断。中文也没有单独的说明，网上流传的字数都不是官方的数。现在最长的英文标题 46 个字符，中文 15 个字左右，不用缩短。写标题时把本页的内容放在前面，网站名放在最后。

同一份文档还要求标题说清本页讲什么，不要用含糊的词。`/wiki/` 的标题在各种语言里都只是「Wiki」，要改。

### `/wiki/` 这一页没有链接指过去

从首页沿页面里的链接走，26 种语言的 `/wiki/` 都到不了：首页直接链到 `/wiki/original/`，wiki 页面也不链回它。它的内容只有一个标题和一个链接。只有一个 wiki 的时候，建议它写 `noindex`、不进站点地图，等有了第二个 wiki 再收录。

### 含剧透的页面

[含剧透的页面](../architecture/wiki.md#含剧透的页面)现在的做法不用改。

- 内容用样式不显示，点了才显示，不算作弊。谷歌的[垃圾内容规定](https://developers.google.com/search/docs/essentials/spam-policies)把能展开和收起的内容列为允许的做法。
- 内容一直在 HTML 里，谷歌读得到。它现在的文档没有说这样的内容排名时算不算得轻，网上的说法互相矛盾。
- `data-nosnippet` 写在 `<div>` 上有效，[文档](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)只认 `span`、`div`、`section` 三种标签。
- 代价：搜索结果里不会出现直接跳到某一节的链接，谷歌[建议想要这种链接的内容打开时就看得见](https://developers.google.com/search/docs/appearance/snippet)。
- 结构化数据[不能描述读者看不见的内容](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)，所以这些页面也只写面包屑。

### 描述

现在只有含剧透的页面有描述。谷歌[建议每页写不同的描述](https://developers.google.com/search/docs/appearance/snippet)，没时间全写时先写首页和重要的页面，也赞成用页面自己的数据生成。

### 分享用的标签

标题、描述和图只写 Open Graph 的一份，另加一个 `twitter:card`。X 在没有自己的标签时改用 Open Graph 的，这一条来自第三方的说明，X 的官方文档没能打开，没有核实。

## 没有核实的事

- 没有用谷歌的富媒体搜索结果测试和 Schema 标记校验器试过，它们要联网提交网页。发布以后各查一页。
- 没有查本项目的域名根下现在有没有 `robots.txt`。
- 没有查必应和别的搜索引擎对 `noindex`、语言列表和站点地图的规定。
- 没有试 Takumi、Unlighthouse、@seomator/seo-audit 和 seo-crawl-audit，写的只是它们自己的说明和登记处里的数据。
