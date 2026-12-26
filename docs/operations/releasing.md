# 检查、发布和回退

网页版部署在 GitHub Pages：<https://jerrychan7.github.io/pixel-dungeon-anthology/>。流程定义在 `.github/`：[ci.yml](../../.github/workflows/ci.yml)、[deploy.yml](../../.github/workflows/deploy.yml)，两者都调用同一份 [checks.yml](../../.github/workflows/checks.yml)。

## 分支

- 只有 `main` 一条长期分支。
- 别的分支是短分支，合入 `main` 以后就删掉。
- 小改动变基到 `main` 上再快进合入。大改动合入时保留合并提交。
- 发布靠标签，不设发布分支。

## 什么时候跑什么

| 事件 | 完整检查 | 部署 |
|---|---|---|
| 推送 `main` | 跑 | 不部署 |
| 开 PR（Pull Request，合并请求）、往 PR 推送 | 跑 | 不部署 |
| 推送别的分支（没有开 PR） | 不跑 | 不部署 |
| 推送标签 `v*` | 跑 | 检查通过才部署 |
| 手动运行 `deploy`，填一个标签 | 跑 | 检查通过才部署 |

同一分支连续推送，只保留最新的一次检查，之前没跑完的取消。

`deploy` 整个流程（核对标签、检查、部署）一次只跑一个，已经开始的不取消。等着的最多一个：这时又来一个，原来等着的那个被取消，换成新来的。连续推几个标签或者同时手动运行时，中间的可能不会部署，需要的话再手动运行一次。

完整检查分成几个同时跑的任务：类型、lint、格式；Node 里跑的测试；界面测试；界面扫描；打包并检查产物放在子目录下能不能用。三个跑测试的任务合起来覆盖本机 `pnpm test` 的测试项目，但有的用例看机器，在 CI 上会跳过：

- [wiki 含剧透页面的测试](../../scripts/wiki/spoiler.test.ts)要开浏览器，Node 测试的任务里整组跳过，界面测试的任务单独跑它。
- [test-lock.test.ts](../../scripts/test-lock.test.ts) 里有一个中断信号的用例只在 macOS 上跑。
- [atlas.test.ts](../../scripts/lib/generated-assets/atlas.test.ts) 里拿 `cwebp` 编出的字节做对比的用例，没装 `cwebp` 或者两边的版本对不上时跳过。

`sharp` 装不上时相关用例本来会跳过，CI 在准备环境时就报错。

## 版本号

版本号就是发布用的标签去掉开头的 `v`，只表示本项目自己发布到了哪一版，写成三段数字，例如 `0.1.0`：

| 这次发布里有什么 | 改哪一段 | 例子 |
|---|---|---|
| 只修了错 | 末位加一 | `0.1.0` → `0.1.1` |
| 加了功能，或者加了一款游戏 | 中间位加一，末位归零 | `0.1.1` → `0.2.0` |
| 改了存档格式 | 中间位至少加一，并在发布说明里写明 | `0.2.0` → `0.3.0` |

新代码不能再正确读出旧存档时，还要把 `SAVE_FORMAT_VERSION` 加一并写好转换步骤，见[格式版本号](../research/original/dungeon-and-badges.md#格式版本号)。只加了一项、旧存档缺这一项也能读对时不用加。

同一次发布里有好几种改动时，只要其中有一种要动中间位，就动中间位。

移植自原版的哪一版不写进版本号，显示在页面上：标题页角上是 `v 0.1.0 (PD 1.9.2a)`，括号里是游戏的简称和原版版本；关于页另有一句「移植自 Pixel Dungeon 1.9.2a」。原版版本号取自 `upstream.lock.json` 里 `original/pixel-dungeon` 的 `ported`，游戏的名字和简称在 [game-info.ts](../../src/content/game-info.ts)。

官方没有公开 1.9.2a 的源码。钉住的原版源码（同一条里的 `version` 和 `commit`）仍是 1.9.1；1.9.2a 相对 1.9.1 的改动取自 [upstream/](../../upstream/Pixel_Dungeon-1.9.2a.apk) 里官方安装包的字节码，第三方的 pixel-dungeon-gdx 只作参考。细节见[调研文档](../research/original/version-1-9-2a.md#来源和可信程度)。

标签仍是 `v<版本号>`，不带原版版本。

## 发布一个版本

1. 要发布的提交已经推送到 `main`，它的 CI 通过了。
2. 在这个提交上打标签 `v<版本号>`，推送标签：`git tag v0.1.0 && git push origin v0.1.0`。版本号怎样定见[版本号](#版本号)。

不用改任何文件：首页、标题页和存档里记的版本号都在打包时从标签得出，做法在 [project-version.ts](../../scripts/lib/project-version.ts)。没有标签的包（开发服务器、本地预览、平时的 CI）显示 `dev-` 加提交号。`package.json` 的 `version` 一直是 `0.0.0`，没有用处。

标签不是 `v数字.数字.数字`，或者指向的提交不在 `main` 上时，部署流程直接失败。

发布版的关于页源码链接和产物里的许可记录 `licenses/README.txt` 指向这个标签，标签由打包时的环境变量 `VITE_SOURCE_REF` 传入。已经发布过的标签不要删掉，也不要改指别的提交，页面上的链接要靠它找到对应的源码。产物里要一起给出的许可文件见[许可记录](../licenses.md#发布网页时要一起给出什么)。

打包时还会读产物里的每一个 HTML 文件和 `sitemap.xml`，查给搜索引擎看的标签和页面结构，有问题时打包失败，见 [wiki 的搜索引擎优化](../architecture/wiki-seo.md#每次打包都查什么)。

## 让搜索引擎收录

发布前可以手工跑一次 agentic-seo-check 当复查，打包过不过不取决于它：用固定的版本，设 `DO_NOT_TRACK=1` 关掉它的统计，不用它的 `share` 命令。它不认子路径，做法和它的其他限制见[调研](../research/technical/seo-libraries.md#检查)。

下面这些只有使用者能做：

1. **第一次发布前定下网址。** 现在是 github.io 的子路径。用自己的域名，就能放 `robots.txt`、在谷歌显示网站名、在 Naver 和 Yandex 登记。以后换了，搜索引擎要重新认一遍；玩家的存档存在浏览器里，跟着网址走，换了域名就看不到旧存档。所以最好先定。
2. 不用自己的域名时，要不要建一个和 github.io 域名同名的仓库。它能放 `robots.txt`，写上站点地图的网址，Seznam 只认这个办法。
3. 发布以后在 Search Console 登记子路径，证明网站是自己的，提交站点地图。验证用的文件由使用者下载，放进 `public/`。它给的 `google` 加一串十六进制字符的 `.html` 文件不是页面，打包时的检查放过它。
4. 在必应的站长工具里登记，可以从 Search Console 导入。
5. 在谷歌的[富媒体搜索结果测试](https://search.google.com/test/rich-results)里各查一个普通页和一个含剧透的页。打包时的检查替代不了谷歌自己怎么读。
6. 以后要不要用 IndexNow：它会在每次发布后把网址发给外面的几家公司。

## 回退

在仓库的 Actions 页面选 `deploy`，点 Run workflow，分支选 `main`，填要退回去的标签。或者用命令行：`gh workflow run deploy.yml -f tag=v0.1.0`。

这样运行时，流程定义用的是所选分支上的，代码、依赖版本、Node 版本和 `.github/actions/setup` 用的是标签上的。`checks.yml` 改成依赖某个新脚本以后，没有这个脚本的旧标签会检查失败。

回退和发布一样，完整检查通过才部署，没有跳过检查的选项。检查要按 `upstream.lock.json` 取上游源码：缓存里没有、某个上游仓库又下线或者删掉了钉住的提交时，检查失败，回退也就做不成。

部署任务失败时可以在那次运行的页面上重跑，打包产物保留 30 天。

回退只换页面文件。玩家浏览器里的存档不会跟着退回去。

退到的版本比玩家的存档旧（`SAVE_FORMAT_VERSION` 更小）时，带检查的版本不读也不写这份存档，只显示要玩家刷新的窗口，这些玩家要等重新发布新版本以后才能接着玩，见[格式版本号](../research/original/dungeon-and-badges.md#格式版本号)。所以加过格式版本号的发布，能重新发布修好的版本时优先这样做，少用回退。退到加这项检查以前的版本时没有任何保护：旧代码照旧格式读新格式的存档，再存就写坏了。

退到还没有 service worker 的标签时，打包产物里没有 `sw.js`。部署流程这时补一份只删缓存、注销自己的（[checks.yml](../../.github/workflows/checks.yml) 的打包任务）。玩家浏览器里装过的 service worker 在下一次联网打开时换成它。换掉以前，它仍然可能给出缓存里退回之前的那一版：断网打不到服务器时，和服务器超过 4 秒没应答时。这两种情况下回退对这个玩家还没有生效。

只把文件删掉而不补这一份的话，浏览器查更新拿到 404，装过的 service worker 会一直留着。用别的办法部署旧版本时要自己补。

## 重新部署以后还开着旧页面的玩家

装了 service worker 的玩家有旧文件的缓存，怎样换到新版见[断网也能玩](../architecture/tech-stack.md#断网也能玩)。下面说的是没有缓存的情况。

重新部署以后，带哈希的旧文件不在了，浏览器缓存里的旧游戏页还指着它们。入口脚本取不到时页面自动重新载入一次；还是取不到、又没有缓存可用时显示提示和重试按钮（点了重试，上面几步从头走一遍），网址上的参数不变。做法在 [original/index.html](../../original/index.html) 里。

## 撤掉 service worker

不能直接删掉 `sw.js`：浏览器查更新时拿到 404，原来装的那个会一直留着。

1. 把 [offline.ts](../../src/shared/offline.ts) 的 `OFFLINE_ENABLED` 改成 `false`，提交，照上面发布一个版本。
2. 这一版的 `sw.js` 只删掉本项目的缓存并注销自己，页面不再注册它。开着的页面不会被刷新，存档不受影响。
3. 这样的版本要一直发布下去：很久没打开过的玩家，下次打开时还要靠这个 `sw.js` 才能清掉旧的。所以撤掉以后不要删掉打包插件，`sw.js` 这个文件名也不要改。

`check:subpath` 按开关查：关掉时只查页面不注册、装过的 service worker 换成这一版 `sw.js` 以后清掉缓存并注销。CI 的打包任务每次都先关掉开关打包查一遍，再打正式的包。

要恢复时把 `OFFLINE_ENABLED` 改回 `true` 再发布。

## CI 和本机有什么不同

- Node 的版本钉在 [.node-version](../../.node-version)，pnpm 的版本钉在 `package.json` 的 `packageManager`。
- 界面测试用和 `playwright` 版本对应的 Chromium（`PD_TEST_BROWSER=bundled`，见[界面测试](../conventions/ui-testing.md#在哪里跑)）。系统字体和 macOS 不一样，界面扫描里用到系统字体的地方结果可能不同。
- `CI=true` 时测试脚本不排队。
- `pd.ignore/` 不进版本库。静态检查和 Node 测试两个任务用 [fetch-upstream.ts](../../scripts/fetch-upstream.ts) 按 [upstream.lock.json](../../upstream.lock.json) 取回钉住的提交并建 codegraph 索引，结果按锁定内容缓存。每个仓库只取钉住的那一个提交，没有历史。取不到时任务失败。

## 子目录

打包产物里的路径都是相对的，放在任何目录下都能用。网站根是合集首页，原版游戏在它下面的 `original/`，见[页面和部署根](../architecture/tech-stack.md#页面和部署根)。`pnpm run build` 以后运行 `pnpm run check:subpath`，它把 `dist/` 放在 `/pixel-dungeon-anthology/` 下用无头 Chrome 打开，查首页不下载游戏、不带斜杠的地址、游戏的标题页、图标和 manifest、许可文件、各语言文件、换语言、进地牢和声音请求，以及拿到旧游戏页时的处理，见 [check-subpath.ts](../../scripts/check-subpath.ts)。同一条命令接着查 service worker：打开过一次游戏后断网首页和游戏能不能开、发布新版本以后开着的页面和下次打开各是哪一版、撤掉以后是不是清理干净，见 [check-offline.ts](../../scripts/check-offline.ts)。部署上去的就是通过了这项检查的那一份产物。

wiki 的页面是打包时生成的，死链接、缺的页内锚点和标题字体里缺的字让打包失败。`check:subpath` 另用 [built.ts](../../scripts/wiki/built.ts) 查打包产物里的 wiki：页面齐不齐、链接、地址、大小和离线清单；用 [subpath.ts](../../scripts/wiki/subpath.ts) 在浏览器里直接打开一页、搜索、换语言、回首页；首页的 wiki 按钮和玩过游戏以后缓存里没有 wiki 的文件也在里面。

GitHub Pages 不能自定义响应头，页面不能依赖自定义的响应头。

## 换域名

网站的完整网址只写在 [project-url.ts](../../src/shared/project-url.ts) 的 `SITE_URL`。首页、游戏页、404 页面、manifest 和 wiki 的页面里的网址都从它来。别的文件写了域名时 [site-address.test.ts](../../scripts/lib/site-address.test.ts) 失败，`check:subpath` 另查打包产物。

浏览器里的存档、设置和徽章属于旧网址，在新网址上看不到。设了自定义域名以后旧的 github.io 网址预计会转到新域名，玩家就打不开旧网址上的页面了（GitHub 的文档没有写这一点，换之前要实测）。所以转移存档的办法（例如导出和导入）要在换域名之前做好并发布，让玩家先有时间导出。

按下面的顺序做：

1. 仓库所有者在域名服务商处添加指向 `jerrychan7.github.io` 的记录：子域名用 `CNAME`，顶级域名用 `ALIAS`、`ANAME` 或 GitHub 文档列出的 `A`、`AAAA` 记录。建议先按 GitHub 的说明验证域名归属。
2. 把 `SITE_URL` 改成新网址，以 `/` 结尾，提交后发布一个版本。
3. 仓库所有者在 GitHub 的 Settings → Pages → Custom domain 填新域名，证书签好以后勾选 Enforce HTTPS。这一步只有仓库所有者能做。第 2 步和这一步之间页面里写的网址和实际网址不一致，两步要接着做。
4. 不用在仓库里放 `CNAME` 文件：这里用 GitHub Actions 部署，[GitHub 的文档](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)写明这种部署方式忽略它。
5. 在各搜索引擎的站长工具（例如 Google Search Console、Bing Webmaster Tools）登记新域名，提交站点地图 `sitemap.xml`；旧网址登记过的，在那里报告搬家。
6. 改掉文档和 README 里写的旧网址。

网站放在域名根下时页面里的相对地址照样能用。`check:subpath` 仍然把产物放在 `/pixel-dungeon-anthology/` 子目录下查。

## GitHub 上要设置的

- 仓库是公开的。
- Settings → Pages → Build and deployment 的 Source 选 GitHub Actions。
- Settings → Environments → `github-pages` → Deployment branches and tags：允许分支 `main`（手动运行用）和标签 `v*`（推送标签用）。只允许默认分支时，推送标签触发的部署会被拒绝。
- Settings → Actions → General：允许使用 [setup](../../.github/actions/setup/action.yml) 里的 `pnpm/action-setup`。
