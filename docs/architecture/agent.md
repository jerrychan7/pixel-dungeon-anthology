# 让 AI 读局面和下命令：代码怎么分层、一次 act 怎样执行

这一套做的事：收一条短命令，替玩家一步步操作到出现意外为止，返回发生了什么。怎么用见[让 AI 玩游戏或验证游戏](../operations/webmcp.md)，哪个目录可以 import 哪个见[架构骨架](boundaries.md#srcagent让-ai-读局面和下命令)。

## 代码分几层

```mermaid
flowchart TD
  W["WebMCP 工具（webmcp.ts）"] --> P["页面函数 window.pdAgent（page-api.ts）"]
  P --> B["浏览器接入（bridge.ts、port.ts）"]
  CLI["scripts/play"] --> A
  B --> A["src/agent：解析、执行、记忆、写成文字"]
  A -->|读| K["GameQueries.known 等查询"]
  A -->|Port 接口| B
  B -->|GameInput| L["规则代码"]
  K --> L
```

- `src/agent/` 不用 `window`、`document` 和计时器。它要外面做的事（操作游戏、推进一帧、回答问题、换局、看时间、是否暂停、页面在后台时是否推进不了）写在 [Port](../../src/agent/types.ts#Port) 接口里。浏览器和命令行各实现一份，测试用假实现。
- [createAgent](../../src/agent/index.ts#createAgent) 是入口：开始前检查（暂停、`rev`、参数）、收日志和提问、拼返回值。它返回的全是能写成 JSON 的数据；文字只是一种写法，见 [formatAct](../../src/agent/format.ts#formatAct)。
- 浏览器接入在 `src/ui/agent/`。[createAgentHost](../../src/ui/agent/bridge.ts#createAgentHost) 让整个页面只有一个 Agent，进出地牢时换掉它背后的地牢画面。页面函数和工具从标题页起就在；普通局和测试局一样：Agent 到第一次调用 `look`、`act`、`run` 才造出来，在那以前界面拿着的 `GameInput` 原样，没有每帧开销；造出来时补上还没回答的问题和正在进行的换层。开关记在设置里，[host.ts](../../src/ui/agent/host.ts#agentHost) 听它的变化：关掉时注销工具、撤掉页面函数、终止正在执行的调用、丢掉 Agent。
- 工具的名字、说明和参数只写在 [tools.ts](../../src/agent/tools.ts#TOOLS)；[registerTools](../../src/ui/agent/webmcp.ts#registerTools) 按浏览器有哪个入口注册。失去焦点、按键、换层都不注销。

接 AI 的代码出错时不能停掉玩家的游戏：`notify`、`ask`、`withdraw`、`frame` 自己接住错误，并关掉工具。

## 哪些代码什么时候载入

不用 AI 的玩家首屏不该下载命令执行和脚本沙箱，所以代码分成几批：

- **首屏主脚本**：工具定义（[tools.ts](../../src/agent/tools.ts#TOOLS)）、注册工具、页面函数的外壳、地牢画面和 AI 之间的接线（`bridge.ts`、`port.ts`）。
- **第一次调用 `look`、`act`、`run` 时**：[runtime.ts](../../src/ui/agent/runtime.ts) 引出的命令执行、返回的文字、`run` 的执行和开局前的检查。所以页面函数的 `look` 也是异步的。
- **用到时**：沙箱（[sandbox.ts](../../src/ui/agent/sandbox.ts)）和读 wiki 的代码（[read-wiki.ts](../../src/ui/agent/read-wiki.ts)）。浏览器支持 WebMCP 时，沙箱在注册 `run` 时就载入。开关要能马上扔掉沙箱的 iframe，又不能为此静态引用沙箱，经 [sandbox-handle.ts](../../src/ui/agent/sandbox-handle.ts) 转一下。

[这条测试](../../src/ui/agent/lazy-imports.test.ts)从游戏页入口沿静态 import 走一遍，走到了后两批的代码就失败。

## 一次 `act` 怎样执行

```mermaid
sequenceDiagram
  participant C as 调用方
  participant S as createAgent
  participant E as execute、RunSteps
  participant G as 游戏（经 Port）
  C->>S: act({ rev, do })
  S->>S: 检查暂停、能否推进、rev、命令写法
  loop 每条命令
    S->>E: perform
    loop 直到这条命令做完或要停
      E->>G: 点格子、用物品、休息、搜索
      loop 直到游戏又等玩家
        E->>G: step（推进一帧）
        E->>E: 看提问、换层、死亡、停下条件、外部打断
      end
    end
  end
  S-->>C: 状态、stop、log、敌人、物品、出口、提问
```

命令的解析在 [parseCommand](../../src/agent/parse.ts#parseCommand)，分派在 [execute](../../src/agent/execute.ts#execute)，逐帧推进在 [RunSteps](../../src/agent/run-steps.ts#RunSteps)。操作用的是和界面点击相同的 `GameInput`，规则代码不知道是谁在玩。`GameInput` 默认界面只交来合法的东西，所以能不能选、有没有这个动作、对话能不能取消，由 `src/agent/` 在交给游戏之前查（[answerOf](../../src/agent/answers.ts#answerOf)）。

## 页面在后台时谁推进

页面在后台时浏览器不给画面帧。有 `act` 在等下一帧时，[浏览器的 Port](../../src/ui/agent/port.ts#createBrowserPort) 用 `MessageChannel` 让出主线程，页面还没回到前台就自己走一帧（换场景、更新，不画），见 [advanceHidden](../../src/platform/game-host.ts#advanceHidden)。没有调用在等时一帧都不走。过场页原本要等淡入淡出，这一页被 AI 调用过 `act` 以后，页面在后台时跳过这些等待（[unlessBackground](../../src/ui/agent/background.ts#unlessBackground)）。后台推进过的 `act` 结束时存一次档。`hidden` 只表示画面已经停掉、推进不了。

## 谁负责停下

分成两件事。

**一次点击里走多远，归游戏。** 点一个远处的格子，英雄一帧走一步，走到了，或者游戏自己打断（发现新敌人、受到某些状态、受伤等），就回到等玩家操作。这和真人点击完全一样，AI 层不另写一套判断。

**要不要接着点，归 AI 层。** `go` 没走到就再点；`explore` 挑下一个目标；`rest` 再发一次休息。每帧还看一遍停下条件和外部原因（暂停、真人操作、后台推进不了、超时），成立时用 `GameInput.cancel` 让英雄收住，收住后再看一次有没有死亡、提问、换层，按实际情况报。

停下条件的判断在 [watch](../../src/agent/conditions.ts#watch)，默认值在 [defaultConditions](../../src/agent/conditions.ts#defaultConditions)。条件只在由不成立变成成立时触发。新敌人只在轮到玩家时判断，和游戏打断走路的时机一致；睡着的怪醒来游戏不打断，所以每帧看。

## 玩家和 AI 同时操作

- 界面拿着的 `GameInput` 在造出 Agent 以后会记下真人操作（[watchHuman](../../src/ui/agent/port.ts#watchHuman)），AI 走没套这一层的那份。AI 正在操作时真人点地图，那一下先让 AI 停下，英雄要再点一次才走。
- [浏览器的 Port](../../src/ui/agent/port.ts#createBrowserPort) 记着英雄现在做的事是不是 AI 发起的，只取消 AI 发起的动作。
- 游戏菜单、挑战、设置、语言列表开着时 `act` 回 `busy` 并终止脚本，这些窗口不被 AI 收掉，玩家总能走到开关。返回前先让出一小会儿，不看结果接着调用的脚本不会占住页面。
- 别的标签页改了开关或暂停，[host.ts](../../src/ui/agent/host.ts#agentHost) 听 `storage` 事件跟着变。

## 读局面只经 `known()`

[known](../../src/logic/queries/known.ts#known) 返回玩家此刻能知道的东西。「给 AI 什么、不给什么」只在这一个文件里决定，`src/agent/` 读地图和角色不走别的路。

现有的界面查询不能直接给 AI：界面只显示玩家点到、看到的部分，而程序可以对每一格都查一遍。所以暗门在 `known()` 里就是墙，没发现的陷阱就是地面，看不见的角色、视野外物品的增减、箱子里的东西、未鉴定物品的真名都不出现。同一种子的两局只改这些，返回内容应当完全一样，[成对测试](../../src/logic/queries/known-pairs.test.ts)守着这一点。角色的内部编号 `ref` 只用来盯住同一只怪，写给 AI 的是字母。

「上次看见时的物品」不在 `known()` 里，由 [Memory](../../src/agent/memory.ts#Memory) 按层记。背包、提问、图鉴、记事、查看一格经 `GameQueries` 的另外几个查询，只给对应窗口里看得到的内容。

这只限制工具主动给出什么，不是防作弊：能读页面内存的脚本照样能读到全部。

## 哪些信息从日志和飘字来

状态行和敌人列表是某一刻的样子，中间发生过什么要靠另两个来源：

- **日志**：`createAgent` 听 `GLog.update`，只收 `act` 执行期间的行，和玩家在文字日志里看到的是同一批。飘字已经表达过的打中、打空几句去掉。
- **飘字**：游戏发的 `text` 事件，只记发出那一刻画面上看得见的角色（[charSeen](../../src/logic/queries/known.ts#charSeen)）。返回里写在 `seen:` 一行：掉血、回血的数字和躲开。

游戏发的其他事件（移动、声音等）可能涉及视野外，不转给 AI；只从中记下执行要用的几件事：离开这一层、角色死掉、英雄出手和被打中的次数。

## `run` 怎样隔离

```mermaid
flowchart LR
  H["游戏页"] -->|消息| F["隐藏 iframe<br>sandbox=allow-scripts"]
  F -->|消息| W["Worker：执行 AI 的代码"]
  W -->|"调用 look、act、wiki"| F --> H
```

代码来自模型，不能让它在游戏页里直接执行。[runCode](../../src/ui/agent/sandbox.ts#runCode) 这样做：

- iframe 不给 `allow-same-origin`，来源是空的，碰不到游戏页的对象和存储；页面内容里的安全策略禁止一切网络连接。
- 代码放进这个 iframe 开的 Worker。死循环不会卡住游戏页，超时直接终止 Worker。
- Worker 和代码同在一个全局环境，里面的限制信不得：消息条数和长度在 iframe 里拦，参数大小、命令条数、输出长度在游戏页查。Worker 发来的一切当作不可信数据。
- 代码只能经消息调用 `look`、`act`、`wiki`，走的是和工具调用同一套参数校验。

iframe 整个页面只建一个，在注册 `run` 以前就载入好：Chrome 在一次 WebMCP 工具调用期间载入跨源页面，会让这次调用以 `Cannot return tool results after a cross-origin navigation` 报错。所以它不回应终止、不得不扔掉时，这次结束后马上重建；重建后几毫秒内发起的调用仍可能碰上。开关关掉时删掉它。

## `wiki` 的内容从哪里来

[createWikiSource](../../src/ui/agent/read-wiki.ts#createWikiSource) 取打包好的搜索数据和页面 HTML，按当前语言抽出文字；查找、分段的规则在 [findWiki、answerPage](../../src/agent/wiki-text.ts#findWiki,answerPage)，不依赖浏览器。它不读这一局，所以页面还没接上时也能查。离线缓存里没有 wiki。
