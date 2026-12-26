# 搜索引擎优化要不要用第三方库

给首页、游戏页和[内置 wiki](../../architecture/wiki.md) 加搜索引擎用的标签、结构化数据、站点地图和检查时，哪些部分用现成的库，哪些自己写。本文查了现有的库，拿几个真的试了一遍，又把原来的做法对照谷歌现在的文档核了一遍。

资料的访问日期都是 2026-12-25。版本号、发布日期和下载量取自当天的 npm 登记处，仓库的活动取自当天的 GitHub 和 GitLab。说到本项目页面的地方，都指提交 `024aa5b6` 打包出来的那一份。标「推断」的没有直接证据。

我们的情形：页面是打包时由自己的代码拼出来的静态 HTML，一共 536 个 wiki 页面，26 种语言，页面里用相对地址，部署在 github.io 的子路径下，另有手写的首页和游戏页。项目要求 Node 26，用 Vite 8 和 TypeScript 7，许可是 GPL-3.0-or-later。

调研分两轮。第一轮按现在拼字符串的写法查。之后使用者定下 wiki 改用 SolidJS 组件写，打包时渲染成静态 HTML，读者的浏览器里不带 Solid。第二轮按这个前提重查，见[改用 SolidJS 组件以后](#改用-solidjs-组件以后)。两轮的结论相同，下表对两种写法都成立。

使用者看过以后定下的做法和两处改动（装 schema-dts，照各家搜索引擎的文档核对）写在 [wiki 的搜索引擎优化怎么做](../../architecture/wiki-seo.md)，本文相应的地方已经改过。

## 结论

| 部分 | 建议 | 原因 |
|---|---|---|
| 标题、描述、分享用的标签 | 自己写成一个 Solid 组件 | 约 30 行。用 Solid 官方的 @solidjs/meta 写是 31 行，还会漏掉一条语言标签 |
| 结构化数据 | 自己写，用 schema-dts 作类型（只作开发依赖） | 只剩面包屑一种，约 15 行。类型只管字段名，搜索引擎的要求另由打包时的检查核对。放进 `<script>` 的文字要自己转义，Solid 不管 |
| 站点地图 | 自己写 | 约 8 行。专门的 Vite 插件在我们的地址下写出的结果是错的 |
| 各页标签的核对 | 自己写，加在 [built.ts](../../../scripts/wiki/built.ts) 里 | 约 60 行。「哪些语言该收录」只有我们自己知道 |
| HTML 结构的检查 | **用 html-validate**，只作开发依赖 | 试用时在 54 个页面里查出三处真的结构错误，现有的检查都没发现。自己写要先有一个 HTML 解析器 |
| 整套换成 Astro 这类框架 | 不提议 | 能用 Solid 2 的只有 Astro 比较成熟，换过去省下的少，要重做的多 |
| 预览图 | 自己写截图脚本，生成的图存进版本库 | 只有一张图。Playwright 已经装着；satori 会把像素图放大得发糊 |

「全部自己写、不加依赖」这个设想，除了 HTML 结构检查以外都成立。

发布前可以另外手工跑一次 agentic-seo-check 当作复查，不写进 `package.json`，原因见[检查](#检查)。

原来的做法有几处要改，见[对照谷歌文档以后要改的地方](#对照谷歌文档以后要改的地方)。最要紧的两条：不收录的语言必须同时从别的页面的语言列表里拿掉；`WebSite` 和 `VideoGame` 两种结构化数据在谷歌搜索里不会带来任何效果，不用写。

## 怎样试的

在仓库外面的临时目录里从 npm 装各个包，不运行安装脚本。没有改本项目的 `package.json`。

- 用打包出来的全部 536 个 wiki 页面作输入，网址换成假的域名。
- 自己写了一份用完就扔的实现，和库的输出逐页比较。去掉空行和注释：各种标签 32 行，结构化数据 15 行，站点地图 8 行，核对 61 行。转义函数当时的代码里已经有，没有算进去。这是第一轮的数，组件的写法见[改用 SolidJS 组件以后](#改用-solidjs-组件以后)。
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

**使用者定了装它，只作开发依赖。** 它只有类型，不进产物，能让字段名写错的代码编译不过。它管不到的那些（必填的字段、项数、网址是不是完整的）由打包时的检查按搜索引擎的文档核对。schema.org 的词汇比各家搜索引擎用到的多得多，所以类型通过不等于写对了，见[各家搜索引擎的要求](#各家搜索引擎的要求)。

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
| 段落里放了列表 | [badges.tsx](../../../src/wiki/badges/badges.tsx) 里「全包裹购入」那个徽章 | 徽章页，26 种语言 |
| 段落里放了表格 | [challenges.tsx](../../../src/wiki/badges/challenges.tsx) 里「没入黑暗」那项挑战 | 挑战页，26 种语言 |
| 链接里又套了链接 | [start.zh-Hans.md](../../../src/wiki/tactics/start.zh-Hans.md) 和英文版里讲遗骸的那一条 | 打法的开头几层，2 种语言 |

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

试写的那份 61 行，536 页用了约 6 毫秒，故意弄坏的七处都查到了。[built.ts](../../../scripts/wiki/built.ts) 已经在核对规范网址和语言列表，加进去就行。

html-validate 和 Lighthouse 一次只看一页，linkinator 只看链接。Lighthouse 每页用 4 到 8 秒，关于搜索引擎的项目约十项，和上面的重复；不收录的页面它一律判为不合格；结构化数据它只提醒人工去查。

agentic-seo-check 是例外。它能直接读打包产物的目录，断网也能用。故意弄坏的四处（没有指回来的语言、指到不收录的页面、坏掉的结构化数据、提前结束的 `<head>`）它都查到了。不把它写进依赖，是因为：

- 仓库 2026-11-08 才建，到现在不到七周，GitHub 上只有 2 个收藏，除了机器人只有一个人提交，已经发了 43 个版本。
- 默认向外发送使用统计，运行时设 `DO_NOT_TRACK=1` 可以关掉。它还有一个 `share` 命令会把报告上传，不要用。
- 它的基准网址只认域名，不认子路径。要把产物放进一个和子路径同名的目录再查，那时它又找不到站点地图。
- 每个有意不收录的页面都报一条警告，一共四百多条。

所以它适合发布前手工跑一次，写明版本，关掉统计。

已有的链接检查不用换。linkinator 查到了故意弄坏的链接和锚点，[built.ts](../../../scripts/wiki/built.ts) 本来就查这两样，还查图块和没人用的文件。

## 预览图

| 候选 | 版本和日期 | 依赖和大小 | 许可 |
|---|---|---|---|
| [satori](https://github.com/vercel/satori) 加 [@resvg/resvg-js](https://github.com/thx/resvg-js) | 0.67.1，2026-12-18；2.6.2，2024-03-26 | 33 个包，39 MB | MPL-2.0 |
| [@vercel/og](https://github.com/vercel/og) | 1.4.0，2026-12-18 | 里面就是 satori | MPL-2.0 |
| [Takumi](https://github.com/kane50613/takumi) | 2.23.2，2026-12-12 | 没有试 | MIT 或 Apache-2.0 |

用同一个图标、同一个字体各画了一张 1200×630 的图。satori 不理会 `image-rendering: pixelated`，图标放大八倍以后边缘是糊的，文件 61 KB。浏览器截图的边缘是硬的，8 KB。

这类库的用处是不开浏览器、给每页现场画一张。我们只有一张共用的图，项目里已经有 Playwright。写一个手工运行的截图脚本，图存进版本库，打包时原样带上，持续集成不用重画。

图的尺寸用 1200×630，Facebook 的[文档](https://developers.facebook.com/documentation/sharing/webmasters/images)建议至少这么大。

## 改用 SolidJS 组件以后

项目用的是 Solid 2.0.6（`solid-js` 和 `@solidjs/web`，2026-12-20）。很多库的说明还是按 Solid 1 写的，下面都按 Solid 2 查。

试用的做法：在仓库外面装好包，用打包工具的 `runnerImport` 载入组件，`@solidjs/vite-plugin` 设 `ssr: false`，再用 `renderToString` 加 `noScripts: true` 渲染。这样出来的 HTML 没有脚本，也没有给浏览器接管用的编号。536 页、26 种语言在一个进程里渲染，前一页的标签没有带到后一页。

### 写在 `<head>` 里的标签

| 候选 | 版本和日期 | 支持 Solid 2 吗 | 结果 |
|---|---|---|---|
| 直接在外壳组件的 `<head>` 里写 | | 是 | **建议** |
| `@solidjs/web` 自带的 `useHead` | 2.0.6，2026-12-20 | 是 | 不用另装，但我们用不上 |
| [@solidjs/meta](https://github.com/solidjs/solid-meta) | 2.0.0，2026-11-17，MIT，没有别的依赖 | 是。Solid 1 用 0.29 版 | 试了，能用，有一处要小心 |
| [@unhead/solid-js](https://www.npmjs.com/package/@unhead/solid-js) | 3.5.5，2026-12-01，MIT | **不能**。登记的条件是 1.9 以上，实际一载入就报错：它要用的 `solid-js/web` 在 Solid 2 里没有了 | 试了，用不了 |

没有找到叫 solid-seo 或 solid-helmet 的包。

Solid 2 不会把写在正文里的 `<title>` 挪进 `<head>`，写在哪里就输出在哪里。用 `useHead` 登记的标签，渲染时才会放进 `<head>`。@solidjs/meta 只是把 `useHead` 包成 `<Title>`、`<Meta>`、`<Link>` 几个组件。它们解决的是：深处的组件要改标题，切换页面时要把标题换回来。我们每页的标签在外壳里一次写齐，没有这个问题。

直接写的组件，30 行：

```tsx
export function SeoHead(props: Seo) {
  return (
    <>
      <title>{props.title}</title>
      <meta name="description" content={props.description} />
      <Show when={!props.indexed}>
        <meta name="robots" content="noindex" />
      </Show>
      <link rel="canonical" href={props.url} />
      <For each={props.alternates}>
        {(one) => <link rel="alternate" hreflang={one.language} href={one.url} />}
      </For>
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={props.title} />
      <meta property="og:description" content={props.description} />
      <meta property="og:url" content={props.url} />
      <meta property="og:image" content={`${SITE}icons/preview.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={SITE_NAME} />
      <meta name="twitter:card" content="summary_large_image" />
      <Show when={props.indexed}>
        <script type="application/ld+json" innerHTML={scriptJson(breadcrumbs(props.trail))} />
      </Show>
    </>
  );
}
```

另有约 24 行是输入的类型、`breadcrumbs` 和 `scriptJson`，两种写法都要。

用 @solidjs/meta 写是 31 行，把标签名换成它的组件名就是。差别有三处：

- **它会丢掉一条语言标签。** 它把 `rel` 和 `href` 都相同的 `<link>` 当成同一个，只留最后一个。英文页同时是 `en` 和 `x-default`，网址一样，`en` 那条就没了。56 个收录的页面全都少了一条，没有任何提示。给每条写上不同的 `key` 以后，536 页的标签和直接写的相同。直接用 `useHead` 也一样。
- 每个标签上多一个 `data-dh` 属性，留给浏览器接管用，我们用不上。
- 标签的次序由它排，样式表跑到标题前面。

### 载入时会遇到的一个问题

开发模式的 `runnerImport` 把 `@solidjs/web` 一起处理，却让 @solidjs/meta 走 Node 自己的载入，于是同时有两份 Solid，渲染时报 `NoOwnerError`。设 `resolve.noExternal: [/solid/]` 就好了。不用 @solidjs/meta 时遇不到，但以后装任何依赖 Solid 的包都会遇到。

### 结构化数据

- **放进 `<script>` 的文字，Solid 不转义。** 写成子内容或 `innerHTML` 都一样，数据里有 `</script>` 时标签会提前结束。普通标签的文字和属性它会转义。所以要像上面的 `scriptJson` 那样，先把 `<` 换成 `\u003c`。@solidjs/meta 的 `<Script>` 会自己换。
- schema-dts 能给组件的属性当类型，TypeScript 7.1.2 下写错属性名会报错。
- 没有找到支持 Solid 2、专门写结构化数据的组件包。

### 现成的整套方案

| 方案 | 版本和日期 | Solid 2 | Vite 8 | 静态输出、站点地图和语言标签 |
|---|---|---|---|---|
| [Astro](https://github.com/withastro/astro) 加 [@astrojs/solid-js](https://www.npmjs.com/package/@astrojs/solid-js) | 7.5.3，2026-12-21；8.0.1，2026-12-10 | 支持 | 用的就是 | 本来就做静态站。站点地图是另一个官方包，标签自己写 |
| [@solidjs/vite-plugin](https://github.com/solidjs/solid-vite-plugin) 的 `start` 加 [prerender-crawler](https://github.com/solidjs/prerender-crawler) | 3.0.1，2026-11-17；0.3.0，2026-10-20 | 支持，是 Solid 官方的 | 支持 | 顺着链接把每页存成文件。站点地图会跳过 `noindex` 的页面，没有语言列表 |
| [TanStack Start](https://github.com/TanStack/router) 的 Solid 版 | 正式版 1.170.3 用 Solid 1；2.0.0-rc.12，2026-11-23 用 Solid 2 | 只有预发布版 | 支持 | 能存成文件。站点地图的各语言网址要逐页自己填，修改时间没填就写打包当天 |
| [SolidStart](https://github.com/solidjs/solid-start) | 2.2.5，2026-12-08 | **不支持**，要 Solid 1.9 | 支持 | Solid 2 上由上面第二行的 `start` 代替，这是那个插件的说明里写的 |
| [vike-solid](https://github.com/vikejs/vike-solid) | 0.8.11，2026-12-09 | **不支持**，要 Solid 1.8 以上的 1.x | 支持 | 没有细看 |
| [vite-plugin-solid](https://www.npmjs.com/package/vite-plugin-solid) | 2.11.17，2026-11-18 | **不支持**，Solid 2 的插件改名为 @solidjs/vite-plugin | 支持 | 只编译组件 |

只有 Astro 真的试了，其余看的是各自的说明、登记的条件和代码。

Astro 用同一个 `SeoHead` 组件，一次打包 536 页约 1.5 秒，内存最多约 400 MB。只抽看了德语的药剂页，标签齐全。同时看到：

- 装下来 315 个包，200 MB。
- 每个由组件画出的标签上都留着 `_hk` 编号，虽然这些页面不在浏览器里运行。
- 站点地图把 `noindex` 的页面也列了进去。它按网址的第一段认语言，我们的语言在中间，所以认不出，要自己写函数过滤和补上。
- 检查 `.astro` 文件类型的 [@astrojs/check](https://www.npmjs.com/package/@astrojs/check)（0.9.12，2026-10-21）只登记了 TypeScript 5 和 6，没有 7。

把现在的生成器搬到这类框架上，得失大致如此：

| 我们的需要 | 搬过去以后 |
|---|---|
| 从游戏代码取数，规则代码里有静态字段，每次要从头执行 | 照旧自己写，换个地方调用 |
| 开发时按请求生成一页，改了源文件自动刷新 | 框架自带。这是最大的好处，能省掉 [wiki.plugin.ts](../../../scripts/wiki.plugin.ts) 一半左右的代码（推断） |
| 26 种语言，语言在网址中间，机制说明和打法只有两种语言 | 各框架自带的多语言网址都不是这个样子，要用自己的页面清单 |
| 相对地址，放在哪个子路径下都能打开 | 这些框架写的是固定的绝对路径，要改做法和 [check-subpath.ts](../../../scripts/check-subpath.ts) |
| 标题字体按最后的 HTML 切子集，图用游戏的大图，离线清单排除 wiki | 照旧自己写，要接到框架的打包步骤上 |
| 和游戏一起打包成一份产物 | 变成两次打包，再合到一起 |
| 含剧透的提示、[built.ts](../../../scripts/wiki/built.ts) 的检查 | 照旧 |
| 标签、规范网址、语言列表 | 照旧自己写，没有一个框架会替我们写 |

**没有一个值得提议。** 框架擅长的是路由、浏览器里的交互和从零开始的站点，我们的难处在取数和核对，搬过去都还在。SEO 这一块一行也省不下来。

以后 wiki 要是需要很多在浏览器里运行的组件，或者要和游戏分开发布，可以再看 Astro。

### 第一轮的结论还成立吗

- **标签、面包屑、站点地图自己写：成立。** 标签从函数变成组件，行数差不多。站点地图不是 HTML，照旧拼字符串。
- **html-validate：成立，用处比以前小一点。** Solid 的编译器会查嵌套：在同一个组件里把 `<ul>` 写进 `<p>`、把 `<a>` 写进 `<a>`，载入时就报错。隔着组件它看不出来，试过，照样输出错的 HTML，html-validate 查得到。wiki 里那三处错误都是内容从别的函数传进来的，改成组件以后编译器大概仍然看不出（推断）。
- **预览图用截图：成立，** 和怎样写页面无关。
- **各页标签的核对：成立。** 它看的是最后的 HTML。Solid 输出的标签没有结尾的 `/`，属性按写的次序排，[built.ts](../../../scripts/wiki/built.ts) 里认规范网址和语言列表的那几条照样能用。

## 对照谷歌文档以后要改的地方

### 没译好的语言

现在除了中文简体和英文，别的语言的页面是两种文字混着的：物品的名字和说明是译文，我们自己写的标签和句子还是英文。拿十个页面逐段和英文页比较，德语页有 31% 到 66% 的文字和英文页相同，日语页 38% 到 76%，繁体中文页 23% 到 78%。

给这些页面写 `noindex` 是对的，但要一起改两处：

- **它们要从所有页面的语言列表里拿掉。** `noindex` 的页面不会出现在搜索结果里，把读者指过去没有用。谷歌的 Gary Illyes 2022 年在播客里说过，同一组里有一个页面写了 `noindex`，在谷歌把它们当成重复内容时，可能连累整组，不过很难触发（[Search Engine Roundtable 的转述](https://www.seroundtable.com/google-hreflang-noindex-33882.html)）。拿掉以后风险变小，不能说完全没有。
- **它们不进站点地图。**

现在的 [built.ts](../../../scripts/wiki/built.ts) 要求每页列出全部语言，要跟着改。收录哪些语言只写在一处，标签、语言列表、站点地图和核对都从那里读。译好一种就在那里加一种。页面上给读者用的语言菜单不变。

没有选另外两种办法：

- **把规范网址指到英文页。** 规范网址用在重复的页面上，谷歌[只在正文是同一种语言时](https://developers.google.com/search/docs/crawling-indexing/canonicalization)才把各语言版本算作重复，我们的正文有一部分译了。它也只是建议，谷歌可以不听。
- **照常收录。** 谷歌允许只译了一部分的页面，但[建议一页只用一种语言](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)，否则它可能认错页面的语言。

谷歌的[规范网址文档](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)不建议用 `noindex` 在重复的页面里选一个。我们不是这种用法，我们是暂时不想让没做完的页面出现在搜索里。

代价：撤掉 `noindex` 以后要等谷歌重新来看，[文档](https://developers.google.com/search/docs/crawling-indexing/block-indexing)说可能要几个月。如果第一次发布前就能译完，就不需要写它。

### 站点地图不写各语言的版本

谷歌说在页面里写、在站点地图里写、在响应头里写[三种办法效果一样](https://developers.google.com/search/docs/specialty/international/localized-versions)，同时用几种没有好处，只是更难维护。页面里已经写了，站点地图只列网址。

`lastmod` 只有一直准确时谷歌才用，必应则[很看重它](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/)，同时叮嘱不要写成打包的时间。我们现在没有每页的修改时间，第一次发布先不写。`priority` 和 `changefreq` 这两家都不看，不写。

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

别的搜索引擎里，Yandex 的文档写明支持 `VideoGame`，见[各家搜索引擎的要求](#各家搜索引擎的要求)。

### 标题的长度

谷歌[没有规定标题的长度](https://developers.google.com/search/docs/appearance/title-link)，超出屏幕宽度时截断。中文也没有单独的说明，网上流传的字数都不是官方的数。现在最长的英文标题 46 个字符，中文 15 个字左右，不用缩短。写标题时把本页的内容放在前面，网站名放在最后。

同一份文档还要求标题说清本页讲什么，不要用含糊的词。`/wiki/` 的标题在各种语言里都只是「Wiki」，要改。

### `/wiki/` 这一页没有链接指过去

从首页沿页面里的链接走，26 种语言的 `/wiki/` 都到不了：首页直接链到 `/wiki/original/`，wiki 页面也不链回它。它的内容只有一个标题和一个链接。只有一个 wiki 的时候，建议它写 `noindex`、不进站点地图，等有了第二个 wiki 再收录。

### 含剧透的页面

[含剧透的页面](../../architecture/wiki.md#含剧透的页面)现在的做法不用改。

- 内容用样式不显示，点了才显示，不算作弊。谷歌的[垃圾内容规定](https://developers.google.com/search/docs/essentials/spam-policies)把能展开和收起的内容列为允许的做法。
- 内容一直在 HTML 里，谷歌读得到。它现在的文档没有说这样的内容排名时算不算得轻，网上的说法互相矛盾。
- `data-nosnippet` 写在 `<div>` 上有效，[文档](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)只认 `span`、`div`、`section` 三种标签。
- 代价：搜索结果里不会出现直接跳到某一节的链接，谷歌[建议想要这种链接的内容打开时就看得见](https://developers.google.com/search/docs/appearance/snippet)。
- 结构化数据[不能描述读者看不见的内容](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)，所以这些页面也只写面包屑。

### 描述

现在只有含剧透的页面有描述。谷歌[建议每页写不同的描述](https://developers.google.com/search/docs/appearance/snippet)，没时间全写时先写首页和重要的页面，也赞成用页面自己的数据生成。

### 分享用的标签

标题、描述和图只写 Open Graph 的一份，另加一个 `twitter:card`。X 在没有自己的标签时改用 Open Graph 的，这一条来自第三方的说明，X 的官方文档没能打开，没有核实。

## 各家搜索引擎的要求

谷歌以外，按我们的语言看，有关的是必应（各种语言）、Yandex（俄语、乌克兰语、白俄语等）、百度（简体中文）、Naver（韩语）和 Seznam（捷克语）。现在能收录的只有中文简体和英文，所以后三家里先只有百度有关，Yandex、Naver 和 Seznam 要等那几种语言译完。

访问日期都是 2026-12-25。写「没有找到」的，是看过它的帮助目录或搜过也没看到。

| | 标题和描述 | 规范网址 | 语言 |
|---|---|---|---|
| 谷歌 | [标题](https://developers.google.com/search/docs/appearance/title-link)和[描述](https://developers.google.com/search/docs/appearance/snippet)都不限长度，太长截断；每页要不同；标题要和正文同一种语言 | [网址要完整](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)，规范网址所在的页面自己也要写 | 看正文认语言，不看 `lang`。[`hreflang`](https://developers.google.com/search/docs/specialty/international/localized-versions) 要互相指、列出自己 |
| 必应 | 缺少、重复或太短会影响收录（[帮助](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)，看的是摘要） | 用来处理重复的页面，[各种信号要一致](https://blogs.bing.com/webmaster/2025/12/Does-Duplicate-Content-Hurt-SEO-and-AI-Search-Visibility/) | 2025-12-19 的[博客](https://blogs.bing.com/webmaster/2025/12/Does-Duplicate-Content-Hurt-SEO-and-AI-Search-Visibility/)建议写 `hreflang`，并说几乎相同的各语言页面算重复。第三方文章说它更看 `content-language`，没有找到现在的官方说法 |
| Yandex | [标题](https://yandex.com/support/webmaster/en/search-results/title)写网站名，用符号隔开；[描述](https://yandex.com/support/webmaster/en/indexing-options/description.html)把要紧的放在前面，不要只有几个词；重复时在站长工具里提醒 | [只是建议](https://yandex.com/support/webmaster/en/robot-workings/canonical)，内容差得多时不听；要写完整网址，不能跨域名 | [支持 `hreflang`](https://yandex.com/support/webmaster/en/yandex-indexing/locale-pages.html)，要求每个版本是完整准确的译文。**不再支持写在站点地图里的语言版本** |
| 百度 | [标题](https://ziyuan.baidu.com/college/articleinfo?id=1264)（2019-10-23）不超过 60 个字节，多出的丢掉；要紧的放最前面；每页不同。[描述](https://ziyuan.baidu.com/college/documentinfo?id=193&page=3)（2014-12-12）不影响排名，可能用作摘要，每页不同 | 没有找到 | 没有找到 |
| Naver | [标题](https://searchadvisor.naver.com/guide/markup-content)不限字数，不要重复关键词；描述一两句，不要和标题相同，也不要各页相同 | [要写完整网址](https://searchadvisor.naver.com/guide/markup-structure) | 没有找到 |
| Seznam | 只有一般的写作建议 | [内容不够像时不听](https://o-seznam.cz/napoveda/vyhledavani/seznambot/kanonicke-url/)；指向自己的会忽略，写了没有坏处 | [按各种语言文字的多少](https://o-seznam.cz/napoveda/vyhledavani/optimalizace/)认主要语言 |

| | `noindex` | 站点地图 | 结构化数据和预览图 |
|---|---|---|---|
| 谷歌 | [支持](https://developers.google.com/search/docs/crawling-indexing/block-indexing) | [支持](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)，在 Search Console 提交或写进 `robots.txt` | [面包屑](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)至少两项，每项有 `position`、`name`，除最后一项都要有 `item` |
| 必应 | [支持](https://www.bing.com/webmasters/help/robots-meta-tags-and-attributes-that-bing-supports-5198d240)（看的是摘要）。[`data-nosnippet`](https://blogs.bing.com/webmaster/2025/10/Bing-Introduces-Support-for-the-data-nosnippet-HTML-Attribute/) 也支持，内容照样收录 | 只列规范网址，要准确的 [`lastmod`](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/) | 要和看得见的内容一致（看的是摘要）；支持哪些类型没有查到 |
| Yandex | [支持](https://yandex.com/support/webmaster/en/controlling-robot/metatags) | [支持](https://yandex.com/support/webmaster/en/controlling-robot/sitemap.html) | [面包屑](https://yandex.ru/support/webmaster/en/supported-schemas/navigation-links)每项写 `name`、`url`、`position`，建议不超过三项；中间一项少于四个字符时可能被去掉 |
| 百度 | 没有找到 | 有提交的入口，要先验证网站 | 没有查 |
| Naver | [支持](https://searchadvisor.naver.com/guide/markup-structure) | [支持](https://searchadvisor.naver.com/guide/request-feed)，在站长工具提交 | [面包屑](https://searchadvisor.naver.com/guide/structured-data-breadcrumb)的 `name` 必填，不要写「首页」这类笼统的词。[预览图](https://searchadvisor.naver.com/guide/markup-content)大于 150×150、不小于 5000 字节、宽高比不超过 3:1，全站共用一张时可能不用 |
| Seznam | [支持](https://o-seznam.cz/napoveda/vyhledavani/seznambot/meta-tag-robots/)，不认写在响应头里的 | [只从 `robots.txt` 里找](https://o-seznam.cz/napoveda/vyhledavani/seznambot/sitemap-xml/) | [用 schema.org 和 Open Graph](https://o-seznam.cz/napoveda/vyhledavani/strukturovana-data/)，列出的类型里没有面包屑，也没有游戏 |

**游戏的结构化数据。** 只有 Yandex 写明支持 [`VideoGame`](https://yandex.com/support/webmaster/en/supported-schemas/software.html)：`description` 必填，另外至少两个可选的字段，价格是 0 时显示免费。它也说不保证显示，操作系统的取值里没有浏览器。

**IndexNow** 是主动通知搜索引擎「这些网址改了」的办法。[名单](https://www.indexnow.org/faq)里有必应、Naver、Seznam、Yandex、Yep 和亚马逊，通知一家，别家也收到。名单里没有谷歌和百度。它要在网站上放一个写着密钥的文件，[可以不放在域名的根下](https://www.indexnow.org/documentation)，这时只能通知和密钥同一个目录以下的网址，正好合我们的子路径。[Seznam](https://o-seznam.cz/napoveda/vyhledavani/seznambot/protokol-indexnow/) 和 [Naver](https://searchadvisor.naver.com/guide/indexnow-about) 都写明，通知了不保证收录。

**在站长工具里登记网站。** 我们在 github.io 的子路径下，各家不一样：

- 谷歌可以[登记子路径](https://support.google.com/webmasters/answer/34592)。
- 必应可以[从 Search Console 导入](https://blogs.bing.com/webmaster/september-2019/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools)。子路径能不能导入没有查到。
- Naver [只能登记整个域名](https://searchadvisor.naver.com/guide/seo-basic-intro)，写明不收子路径。
- Yandex 的[验证文件](https://yandex.com/support/webmaster/en/service/rights)要放在域名根下，或把标签写进域名的首页。
- Seznam 要在域名根下的 `robots.txt` 里写站点地图。

所以后三家要么有域名根下的文件，要么只靠 IndexNow。

## 没有核实的事

- 没有用谷歌的富媒体搜索结果测试和 Schema 标记校验器试过，它们要联网提交网页。发布以后各查一页。
- 没有查本项目的域名根下现在有没有 `robots.txt`。
- 必应的帮助页面靠脚本显示，直接取不到正文。表里关于它的几条，来自它的博客原文，或搜索结果对帮助页的摘要，后一种在表里注明了。
- 百度、Naver、Seznam 对 `hreflang` 的规定没有找到。百度对规范网址和 `noindex` 的规定也没有找到。
- 百度的爬虫现在能不能访问 github.io 没有查，只看到 2019 年的一篇博客说不能。
- TanStack Start、prerender-crawler、vike-solid 和 SolidStart 没有试，写的是它们的说明、登记的条件和代码。
- 没有试 Takumi、Unlighthouse、@seomator/seo-audit 和 seo-crawl-audit，写的只是它们自己的说明和登记处里的数据。
