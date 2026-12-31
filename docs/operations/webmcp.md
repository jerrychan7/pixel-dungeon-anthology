# 让 AI 玩游戏或验证游戏

游戏页给 AI 提供四个工具：`look`（读现状）、`act`（做）、`wiki`（查规则）、`run`（执行一段 JavaScript）。返回的是短文字，全程不需要截图。浏览器里的 WebMCP（网页向智能体提供工具的浏览器接口）和页面函数 `window.pdAgent` 用的是同一份实现。内部怎么工作见[让 AI 读局面和下命令](../architecture/agent.md)；不开浏览器的玩法见[在命令行里玩游戏](play-cli.md)。

## 半页上手

按[开发指南](../../DEV.md#开发)启动开发服务器，打开测试局（不读写真实存档）：

```text
http://127.0.0.1:5173/original/?webmcp=trial&seed=3
```

有 WebMCP 的客户端直接调用工具。没有的话，在页面里执行脚本：

```js
const api = window.pdAgent;
await api.text.look();                 // 在标题页上返回 rev 和各职业的存档
await api.text.act({ rev: 123, do: ['new warrior'] });   // rev 换成上一步返回的
await api.text.act({ rev: 124, do: ['explore'] });
await api.text.look({ view: 'map' });
```

记住五件事：

1. `act` 要带上一次返回里的 `rev`。局面被别人改过时它回 `rejected: stale`，并给出新的 `rev`。
2. 一条命令会一直做到出现意外为止，返回里的 `stop:` 说明为什么停。
3. 敌人用返回里的字母指代（`attack a`），物品用 `look bag` 里的编号指代（`use 4 EAT`）。
4. 游戏标签页不用一直在前台，切到后台以后 `act` 和 `run` 照常执行。
5. 玩家可以随时点「暂停」，之后 `act` 和 `run` 不能用，直到玩家解除暂停。

在命令行里开局、探索一次，返回长这样（种子 3，中文；页面上的返回是同一种写法）：

```text
rev 2 depth 1 at 8,4 hp 20/20 str 11 lv 1 xp 0/10 gold 0 keys 0
stop: new, steps 11, turns 11
new: a; b
enemies: a 啮齿小鼠 @6,3 100% d2 clear asleep; b 啮齿小鼠 @8,1 100% d3 clear asleep
items: 金币 x59 @6,2; 坟墓 @8,2; 坟墓 @4,2
exits: path @6,3 NW 2 steps; path @12,13 SE 9 steps; door @18,11 SE 13 steps
```

固定的部分（命令、停下原因、`hp` 之类）是英文，名字和日志随界面语言。`d2` 是距离 2，`clear` 是现在扔东西或施法打得到，`asleep` 是睡着。`exits` 是还能往没探过处走的地方。

返回里的 `seen:` 是执行期间看得见的角色头顶飘过的数字和「闪避」，例如 `seen: you -2`；`log:` 是这次执行期间的游戏日志，相同的行合并成 `×N`。

## `look`：读现状

不耗回合，暂停时照常可用。参数都可以不写，默认看状态。

| 调用 | 返回 |
|---|---|
| `look()` | 状态行、敌人、气体、物品、楼梯和门、出口、没回答的问题 |
| `look({ view: 'map' })` | 字符地图，默认画当前房间和隔一道门的地方 |
| `look({ view: 'nearest', only: 'water' })` | 最近的最多 3 处和走过去的步数 |
| `look({ view: 'at', x: 6, y: 3 })` | 一格上的地形、角色、物品 |
| `look({ view: 'bag' })` | 身上和各包的物品、编号、可用动作（默认动作排第一） |
| `look({ view: 'item', item: 3 })` | 一件物品的说明 |
| `look({ view: 'journal' })` | 记事 |
| `look({ view: 'catalogue' })` | 药水和卷轴里认出了哪些 |

地图的参数：`range: '0'` 只画当前房间，`'N'` 最多穿过 N 道门，`'all'` 全部已知；`steps: N` 改为画走 N 步以内的地方，适合没有门的楼层；`only` 只标一类（`water`、`flammable`、`door`、`item`、`trap`、`unexplored`），`nearest` 用同一组取值。地图上两行是列号（十位、个位），行首是 y。常用符号写在工具说明里（[tools.ts](../../src/agent/tools.ts#TOOLS)），少见的符号只在这次地图里出现时附在末尾的 `also:` 行。

不在地牢里（标题页、选职业页等）时，任何参数都返回现在是哪一页和各职业的存档：层数和等级、`no save`、`damaged save`（读不出来）或 `locked`。存档还没打开时（例如页面停在「已在另一个标签页打开」）写 `not readable yet`。`catalogue` 列药水和卷轴里认出的和还没认出的名字；`journal` 列游戏记事里记下的地点和层数。

`look` 给的内容以玩家通过正常操作能知道的为限：没去过的地方、暗门、没发现的陷阱、看不见的怪、未鉴定物品的真名都没有。离开视野的物品写成 `old:`，是上次看见时的样子。这种记忆从 AI 第一次调用时才开始记，刷新页面、回菜单再进、开新局后清空；敌人的字母和物品编号也一样。

## `act`：下命令

`act({ rev, do })`，`do` 是 1 到 8 条命令字符串，按顺序执行。除了 `target dead` 和命令正常做完，任何停下都不再执行后面的命令。

| 命令 | 作用 |
|---|---|
| `new 职业 [replace]` | 开新局，职业是 `warrior`、`mage`、`rogue`、`huntress`。只能是第一条 |
| `continue 职业` | 读档。只能是第一条 |
| `go X Y` | 走到这一格，照游戏里点这一格的规则做：捡、开箱、解锁、买、交谈、上下楼、攻击 |
| `explore` | 走向没探过的地方，顺手捡普通物品 |
| `explore X Y` | 走向 `exits` 行里的这个坐标接着探，有几条路时停下 |
| `rest` | 休息到生命满 |
| `wait [N]` | 原地等 N 回合，不写是 1 |
| `search` | 搜身边一圈 |
| `search walls` | 沿墙走着搜，发现新的门就停；墙都搜过还没发现回 `searched` |
| `attack a [xN]` | 近身打敌人 a，`xN` 限次数 |
| `attack a with 编号 [xN]` | 原地用投掷物或法杖打，默认一次。默认动作不是投掷或施法的物品要用 `use` |
| `use 编号 [动作] [X Y]` | 喝、吃、读、装备、扔到地上等；不写动作用默认动作 |
| `target X Y` | 回答「选一个格子」 |
| `choose N [M]` | 回答对话选项或选物品，`0` 是不选；铁匠重铸给两个编号 |

动作名是 `look bag` 方括号里的英文。游戏在问问题时（返回里有 `question`），只能先用 `choose` 或 `target` 回答。没有选项的窗口（告示牌之类）自动关掉，文字放进 `log`。

### 停下条件和 `until`

每条命令后面可以写 `until 条件`，例如 `rest until dist<3`、`attack a until hp<8`。条件只在由不成立变成成立时停：开始时已经血少、已经中毒，不会让命令一步都走不了。

| 条件 | 什么时候停 |
|---|---|
| `hp<N`、`hp<N%` | 生命低于这个值 |
| `new` | 出现开始时不在场的敌人，或睡着的敌人醒来 |
| `dist<N` | 有敌人的距离小于 N；`attack` 里只看打的那个 |
| `hurt` | 被打中；或开始时没有在持续掉血，却掉了血 |
| `status` | 新出现一个坏的状态（只是饿了不算，饿到掉血才算） |
| `lost>N`、`lost>N%` | 这条命令里累计掉的生命超过 N（百分比按开始时的生命算） |

默认条件：

| 命令 | 默认 |
|---|---|
| `go`、`explore`、`rest`、`wait`、`search walls` | `hp<30%`、`new`、`hurt`、`status` |
| `attack` | `hp<30%`、`new`、`lost>50%` |
| 其余 | 无 |

写出的条件是在默认条件上追加的：

- `until hp<10`：`hp<10` 代替默认的 `hp<30%`，其余默认仍在。
- `until only hp<5`：只用写出的。
- `until none`：不设条件。

有一条不受 `until` 控制：`go`、`explore`、`search walls`、`attack` 途中出现新敌人一定停，因为走路本来就会被游戏打断。

另外，视野里有醒着的敌人时，带 `new` 条件的 `explore` 和 `search walls` 不走，回 `enemies`。要照走就写 `until only ...` 或 `until none` 去掉 `new`。去掉条件以后英雄可能一路挨打到死。

### 其他停下原因

| `stop:` | 意思 |
|---|---|
| `target dead`、`gone`、`no ammo`、`blocked` | 打死了；敌人不见了；没有弹药或次数；被挡住（`blocked by b` 说出挡路的敌人） |
| `item`、`stairs found`、`fork`、`explored`、`enemies` | `explore`：箱子、待售品或拿不下的东西；发现下楼口；有几条路要选；探完了；有醒着的敌人 |
| `found`、`searched` | `search walls`：发现了门；墙搜完没发现 |
| `hidden` | 页面在后台，游戏画面又已经停掉、推进不了（例如游戏出错停住了） |
| `no path`、`no effect`、`loop` | 没有路；点了什么都没变；在原地打转 |
| `question`、`level`、`dead`、`ended` | 要回答问题；换层了（附地图）；死了；通关或回到地面 |
| `invalid` | 批量里后面某条命令在当时不能做 |
| `limit` | 到了上限：一条命令 60 步或 100 回合（`rest` 1000 回合，`search walls` 200 步、300 回合），或一次调用超过 30 秒。步数和回合数在两次点击之间检查，一次点击走得远时会超过。再发一次即可接着做 |
| `paused`、`human`、`aborted` | 玩家暂停；玩家自己操作了；调用方取消了 |

开始前就不能做的回 `rejected:`：`stale`（`rev` 过期）、`paused`、`busy`（另一个 `act` 或 `run` 在执行、正在换层，或玩家开着游戏菜单、挑战、设置、语言列表）、`invalid`（命令写错或现在不能做，后面附原因）。

## `wiki`：查规则

`wiki()` 列页面；`wiki({ q: '治疗药剂' })` 按名字、英文名或别名查；`q` 也可以写页面名或 `页面#小节`。一次最多 2000 字符，末尾有 `more: part N` 时用 `wiki({ q, part: N })` 取下一段。它讲任何一局都成立的规则，不告诉你这一局里哪瓶药是什么；讲界面操作的页面不给。

内容来自游戏自带的 wiki，离线缓存里没有它，断网时查不到没取过的内容。开发服务器第一次要现生成，可能先回 `the wiki is still being generated`，隔一会儿再查。

## `run`：一次调用里写循环和判断

`run({ code })` 把 `code` 当作一个异步函数的函数体执行，里面只有 `look(args)`、`act(commands)`、`wiki(args)` 和 `console`。三个函数返回结构化数据，`act` 只传命令数组，`rev` 自动接续。

```js
await window.pdAgent.text.run({ code: `
  let r = await act(['explore']);
  while (r.stop?.reason === 'new' && r.enemies.length) {
    r = await act(['attack ' + r.enemies[0].id, 'explore']);
  }
  return { depth: r.status.depth, hp: r.status.hp, stop: r.stop };
` });
```

限制：代码在隔离环境里，读不到页面、存档，也不能访问网络；最长 60 秒；最多 50 条命令，一次 `act` 最多 8 条；返回值和 `console` 输出合计最多 4000 字符；同时只能有一个 `run`。玩家暂停、玩家操作、离开地牢时整段立刻终止（脚本自己用 `new`、`continue` 换局不算）；通关或走到地面时以 `ended` 终止。页面切到后台不终止。

已知限制：

- 脚本超时或卡住、隔离环境不得不重建时，重建后几毫秒内发起的下一次调用可能拿不到返回值，再调一次即可。
- 脚本一次发出特别大的消息时，页面会卡一下，然后整段终止。

## 页面在后台

切到别的标签页或最小化以后浏览器不给画面帧，`act` 和 `run` 执行期间游戏自己推进（不画画面），换层、开新局、读档也能走完。推进过的 `act` 结束时存一次档。没有调用在执行时游戏不动。没用过 AI 的玩家切到后台，行为和原来一样。

只有游戏画面已经停掉、推进不了时才回 `hidden`。

## 和真人一起操作

- 玩家开着游戏菜单、挑战、设置或里面的语言列表时，`act` 回 `busy`（`the player has a menu open`），窗口不会被收掉；正在跑的 `run` 随即终止。`look` 照常。
- AI 正在操作时玩家点地图，那一下只让 AI 停下（回 `human`），英雄要走过去得再点一次。
- 暂停、中止只取消 AI 发起的动作，玩家自己点出来的走路和休息继续。

## 暂停和开关

- **暂停按钮什么时候出现**：AI 在这一局里真的动过游戏以后（`act` 走了回合或点了格子，或者一个 `run` 没出错地跑完），地牢里出现「暂停」按钮，本局一直留着。只看（`look`、`wiki`）和开新局、读档本身不算。
- **暂停**：点了立刻中断正在执行的 `act` 或 `run`，之后它们回 `paused`，`look` 和 `wiki` 照常。按钮变成「继续」，它只认真人点击。暂停状态长期保留，换局、刷新页面后仍然暂停；刷新后按钮要等 AI 下一次调用才出现。
- **在没有暂停按钮的页面上解除暂停**：标题页等处把设置里的开关关掉再打开，暂停随之清掉。这时 `act`、`run` 返回的说明里写着让玩家这样做。
- **开关**：设置窗口里的「让浏览器里的 AI 查看和操作游戏」默认开，普通局不用先去打开，也没有提示框。关掉以后长期有效：四个工具注销，`window.pdAgent` 移除，正在执行的 `act` 和 `run` 终止；之前存下引用的脚本再调用会抛错 `the player turned AI access off`。重新打开后立刻可用。在别的标签页改开关或暂停，这一页跟着变。
- 开着时，AI 第一次调用以前游戏不为它做任何事：不记东西，没有每帧工作，画面上没有变化。

开关和暂停防的是通过工具和页面函数操作的 AI。能在页面里执行脚本的程序可以直接点设置里的开关，关掉再打开就清掉了暂停；能操控鼠标的同样可以。

## 对真实存档的影响

普通局里 AI 玩的就是玩家的存档：花掉金币、用掉物品、死亡删档，都和手玩一样。

- `new 职业` 遇到已有存档会拒绝，写 `new 职业 replace` 才开新局。**原来的存档直接覆盖，不留备份，找不回来。**
- 读不出来的存档同样要写 `replace`；游戏会先把坏文件另存一份再开新局。
- 游戏在问问题时不能 `new`、`continue`，先回答。
- 在地牢里执行 `new`、`continue`，先照「返回主菜单」的办法存下当前这局，再开另一局。
- 开新局用设置里已选的挑战，跳过开场介绍。没解锁的职业开不了。

## 测试局和种子

网址带 `?webmcp=trial` 是测试局：存档和设置只在内存里，刷新就没了，不碰玩家的数据，页面上标着「临时测试局」。再加 `&seed=N`（非负整数，最多 9 位），刷新页面以后照同样的步骤开出同一局，用来复现问题；普通局不看它。种子只在页面载入时用一次：同一页面里连开两局，地图不同，复现要先刷新。

布置场面（改生命、给物品、放怪、换层、揭开地图）只有命令行能做，见[在命令行里玩游戏](play-cli.md)。页面上没有这些命令。

## Chrome 怎样启用 WebMCP

页面函数 `window.pdAgent` 不需要浏览器支持 WebMCP。要让工具注册出去，浏览器得提供 `window.toolManager` 或 `document.modelContext`，页面得是安全上下文（`https`，或本机的 `localhost`、`127.0.0.1`）并且不在 iframe 里。

在 Chrome 里打开 `chrome://flags/#enable-webmcp-testing`（列表里叫 WebMCP for testing）并重启，或者用 `--enable-features=WebMCP` 启动。这样启动的 Chrome 159 提供的是 `document.modelContext`。浏览器接口还在变，版本差异见[接入 WebMCP 的技术调研](../research/technical/webmcp.md)。

**在 DevTools 里看工具**：打开 Application → WebMCP，面板列出当前注册的工具（Available tools），以及历次调用的名字、状态、传入和返回。要确认工具确实注册上了，也可以在控制台运行 `(await document.modelContext.getTools()).map((t) => t.name)`。

**冒烟脚本**：先开开发服务器或打包产物的预览，然后运行

```sh
node scripts/check-webmcp.ts 'http://127.0.0.1:5173/original/?webmcp=trial'
```

[脚本](../../scripts/check-webmcp.ts)用本机装好的 Chrome 开一个独立的临时窗口，检查四个工具能列出、能调用、页面失去焦点后仍在，查完关掉。

## 页面函数 `window.pdAgent`

| 函数 | 返回 |
|---|---|
| `look(args)`、`act({ rev, do }, { signal })`、`wiki(args)`、`run({ code }, { signal })` | 返回 Promise，兑现为结构化数据 |
| `text.look`、`text.act`、`text.wiki`、`text.run` | 同样的参数，返回 Promise，兑现为短文字，和 WebMCP 工具的结果一样 |

定义见 [page-api.ts](../../src/ui/agent/page-api.ts#PageApi)，数据的形状见 [types.ts](../../src/agent/types.ts#ActResult,LookResult,RunResult,WikiResult)。页面刚载入时它可能还没挂上，等出现再用。
