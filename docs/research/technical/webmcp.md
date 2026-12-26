# 在地牢界面接入 WebMCP

**把浏览器工具接到玩家已经在用的界面上。** 客户端用 `observe` 取当前可见信息，拿这次观察的版本调用 `wait_once`，网页经过授权检查，走一次等待按钮的短按回调。客户端等网页确认游戏重新允许输入，再观察一次。真人可以只授权读取，让助手解释局面；在隔离的测试局里，也可以让智能体按这个步骤循环操作。决策由客户端做，游戏仍由原来的帧循环推进。

资料核对日期：2026-12-27。Web Model Context Protocol（WebMCP）让网页向智能体提供工具。下文链接指向已有源码和外部资料；新增模块、工具、伪代码、调用结果和验收步骤均为接入建议，**项目尚未实现，未实测互通**。

## 接到哪里，什么时候启用？

现有入口是[地牢页 DungeonPage](../../../src/ui/pages/DungeonPage.tsx#DungeonPage)。页面挂载后调用 [startGame](../../../src/ui/game-view.ts#startGame)，把返回的停止函数交给组件清理。[startDungeon](../../../src/ui/game-view.ts#startDungeon)持有这一局的 `session`、经 `guardedLogic` 包装的查询与输入、每层重新建立的状态栏和工具栏（下称 HUD），也知道当前是否换层或冻结。**建议在这里组装工具，不在首页、wiki、规则类或每个按钮里注册。**

建议在 `src/ui/webmcp/` 新增三个模块，由 `startDungeon` 注入窄接口，不把 `GameInput` 或整局对象挂到 `window`：

| 建议模块 | 职责 | 从现有代码取什么 |
|---|---|---|
| `observation.ts` | 帧结束时复制允许返回的字段，生成不可改写的快照；查询工具只读快照 | [createHud](../../../src/ui/hud/hud-state.ts#createHud) 的 `view()`、`aim()`，以及 [createSession](../../../src/ui/game-session.ts#createSession) 的 `stack.top`、`subscribePrompt`。邻格外观需另从画面提供，拿不到就不报 |
| `actions.ts` | 管本局授权、过期、确认、请求去重及一条在途动作；保存动作受理和完成的证据 | 注入读当前 `queries.hud().ready`、检查可操作状态、调用当前 `hud.wait()` 的函数；每帧及离场通知它检查结果 |
| `chrome.ts` | 用下文的协议版本注册、注销和处理取消，校验参数、转换返回值；不持有游戏对象 | 只接收上述模块提供的动作和读取函数。地牢页另加授权、确认和停止控件，权限不写入存档 |

**生命周期接线建议：**

1. `onSession` 仅表示已有会话。[建立场景和更新帧](../../../src/ui/game-view.ts#startDungeon:197-249)时，`ui.onHud` 也不代表已经轮到玩家。`hud.frame(...)` 之后只记下就绪状态；[镜头随后才更新](../../../src/render/scene-loop.ts#update:71-80)，[绘制还可能跳过](../../../src/platform/Game.ts#onDrawFrame)。建议给 [SceneLoop.draw](../../../src/render/scene-loop.ts#draw:97-105) 加一个通用的可选回调，只在 `endFrame()` 成功后通知界面。复核仍是同层、可输入、已授权，再发布快照。首次发布时启用工具。不要保存上一层的 `hud` 引用。[切换语言](../../../src/ui/game-view.ts#startDungeon:322-339)也会再发 `onHud`，只刷新文案和版本，不重复注册。
2. [事件与问题分发](../../../src/ui/game-view.ts#startDungeon:279-320)时只记录中断，不在 `notify`、`ask`、`withdraw` 回调里重入输入。见 `leave` 就先撤权，不等下一帧 `onTravel`；新层重新授权。`halted`、`frozen`、`stopped` 任一成立就不受理。弹窗和选格如何处理见下文。
3. 把同步撤权和注销接进 [stopUi 所在的清理过程](../../../src/ui/game-view.ts#startDungeon:341-369)，在 `session.reset()` 前执行。另覆盖 [runGame 帧错误回调](../../../src/ui/game-view.ts#startGame:436-445)和 [pagehide](../../../src/platform/leave-page.ts#L17-L55)。只切标签时可能仅有[暂停帧循环的 visibilitychange](../../../src/platform/game-host.ts#L129-L145)，工具还需单独监听，变成 `hidden` 就同步调用 `stop()`。清理可重复执行，释放订阅和计时器，页面恢复后默认关闭。注册失败只关闭工具，游戏自身抛错仍走原有[报错路径](../../../src/ui/game-view.ts#guardedLogic)。

## 哪一套接口能给谁用？

[WebML 社区组草案](https://webmachinelearning.github.io/webmcp/)不是 W3C 标准，也不在标准轨道上。尤其不能把新草案的注册样例和旧版扩展的发现样例拼在一起：

| 证据 | 网页怎样提供工具 | 客户端怎样调用 |
|---|---|---|
| [12 月 24 日草案源码](https://github.com/webmachinelearning/webmcp/blob/33c77fa7c2a20c1fec95dfae0eb287041d5b7980/index.bs) | 安全上下文中 `window.toolManager.registerTool`；要给浏览器智能体看，在 `naturalLanguageProperties` 下写 `description`、`inputSchema` 和 `outputSchema`，名称与 `execute` 在外层 | 构造 `new ToolSource(window)`，读 `tools`，监听 `change`，对匹配的 `Tool` 调 `execute(input)`。这是草案，不据此推断浏览器已经实现 |
| [Chrome 命令式接口文档](https://developer.chrome.com/docs/ai/webmcp/imperative-api)和下述示例扩展 | `await document.modelContext.registerTool(tool)`，名称、描述、输入模式、执行函数在同一层；文档把输出模式列为 Chrome 159 起可选 | `await document.modelContext.getTools()`，监听 `toolchange` 后重新列举；用返回的工具对象和参数对象调用 `executeTool(tool, input)`，不是传名称或字符串化的参数 |

[Chrome 变更记录](https://developer.chrome.com/docs/ai/webmcp/updates)还记载了早期 `navigator.modelContext` 在 150 弃用、152 移除，151 起注册返回 Promise。[Chrome Status](https://chromestatus.com/feature/5117755740913664)列出的 162 是提案目标；[状态数据](https://chromestatus.com/api/v0/features/5117755740913664)还记录了延长来源试用至桌面版 166 的请求，不是恢复 `navigator` 入口。两者都不能当作默认可用的证明。[Mozilla 的立场](https://github.com/mozilla/standards-positions/issues/1412)和 [WebKit 的立场](https://github.com/WebKit/standards-positions/issues/670)也不能证明 Firefox 或 Safari 已支持；Edge、移动端及嵌入环境均需分别验证。

**建议只选一对版本试验。** 先选有现成消费者的 Chrome 文档版与下述扩展，分别检查网页可注册、客户端可列举和执行、取消可生效。只有新草案接口时不冒充旧版，不双重注册；注册拒绝、客户端不兼容或缺功能都保留原游戏，不加载第三方兼容脚本。把协议相关代码留在界面一侧，遵守[架构边界](../../architecture/boundaries.md)。[声明式接口](https://developer.chrome.com/docs/ai/webmcp/declarative-api)给标准表单加标注，不能替游戏判断当前是走路还是选目标，没必要另造隐藏表单。

## Chrome 注册和撤销伪代码

每次授权创建一个新的 `session`（下例指工具授权，不是游戏的 `Session`）。先保存同步停止函数，不必等异步注册结束才能撤权。`session.run` 负责下文的动作规则，`valid` 在网页内独立检查参数，不假定浏览器会替游戏拒绝非法输入。

```js
function attach(session) {
  const mc = document.modelContext;
  const lifetime = new AbortController();
  let enabled = false;
  function stop() {
    if (lifetime.signal.aborted) return;
    enabled = false;
    session.revoke(); // 使快照和确认失效，停止等待，绝不再提交输入
    lifetime.abort(); // 注销这一批工具，包括部分注册成功的情况
  }
  async function register() {
    if (!isSecureContext || window !== window.top || typeof mc?.registerTool !== 'function') {
      stop();
      return;
    }
    const id = { type: 'string', pattern: '^[A-Za-z0-9_-]{1,64}$' };
    const tools = [['observe', '读取玩家当前可见的状态', {}]];
    if (session.canAct) tools.push(['wait_once', '短按一次等待，可能受伤或死亡', { revision: id, requestId: id }]);
    for (const [name, description, properties] of tools) {
      if (lifetime.signal.aborted) return;
      const inputSchema = { type: 'object', properties, required: Object.keys(properties), additionalProperties: false };
      await mc.registerTool({
        name, description, inputSchema,
        annotations: { readOnlyHint: name === 'observe', consequentialHint: name === 'wait_once' },
        async execute(args, { signal }) {
          if (!enabled || !session.active() || signal.aborted) return { status: 'denied' };
          if (!valid(args, inputSchema)) return { status: 'invalid' };
          const result = await session.run(name, args, signal, lifetime.signal);
          if (!enabled || !session.active() || signal.aborted) {
            // run 内部在调用输入之前同步标记；不把执行过的动作报成未执行。
            return { status: result.mayHaveSubmitted ? 'unknown' : 'denied' };
          }
          return result.publicReply;
        },
      }, { signal: lifetime.signal });
    }
    enabled = !lifetime.signal.aborted && session.active();
    if (!enabled) stop();
  }
  void register().catch(stop);
  return stop;
}
```

约定 `session.active()` 同时检查授权对象仍是当前那一个、未撤回且未过期。到期或切换模式主动调用 `stop`，不要只等下一次请求；旧注册结束前不重用同名工具。`session.run` 必须在每次异步等待后重新验证，并在异常时结束等待、清掉确认和锁，只向客户端返回约定的状态，不返回堆栈。按 [Chrome 命令式接口](https://developer.chrome.com/docs/ai/webmcp/imperative-api)，153 起注销不打断在途执行，执行回调的 `signal` 与注册的 `lifetime.signal` 要分别处理。

## 客户端怎样发现和调用？

[Chrome 指南](https://developer.chrome.com/docs/ai/webmcp)列出从 149 开始的来源试用和本地 `chrome://flags/#enable-webmcp-testing` 开关，开启后要重启。它要求先访问网页才能发现工具。WebMCP 不是远程 Model Context Protocol（MCP，模型上下文协议）服务器；只会连接标准 MCP 服务的桌面客户端不能凭游戏网址直接调用。若必须支持它，需要另有人维护能访问目标标签页的客户端或桥接程序，负责授权、选页、转发和断线，不能只改静态页面。

### 不用模型，直接验证浏览器接口

按[开发指南](../../../DEV.md#开发)用 Node.js 26 以上，在游戏仓库运行 `pnpm install`，设 `PD_LAN=off` 以免向局域网开放，再运行 `pnpm dev`（PowerShell：`$env:PD_LAN='off'; pnpm dev`）。用独立 Chrome 配置开启上述测试开关，打开开发服务器实际地址下的 `/original/`（默认 `http://127.0.0.1:5173/original/`），进入可丢弃的新局。以下步骤要求已经按提议接入；未实现时不应发现这两个工具。

有 [Chrome DevTools 的 WebMCP 面板](https://developer.chrome.com/docs/devtools/application/webmcp)时，在 **Application → WebMCP → Available Tools** 检查授权前后工具列表。选 `observe` 手动测试，点 **Run tool**，复制返回的版本到 `wait_once` 的 `revision`，填新 `requestId` 并执行，在游戏页确认后检查结果。这条路径不需要模型密钥或扩展。

在游戏页顶层开发者控制台运行下列代码。先确认 `window.isSecureContext` 为真且 `mc` 有三个方法；没有则核实版本和开关，不用模拟对象替代真浏览器验收。在游戏页授权一次操作并等按钮可用，再运行第二段。测试信任的是当前页面，不将这段控制台代码作为正式客户端。

```js
const mc = document.modelContext;
const list = async () => (await mc.getTools()).filter(t => (t.source ?? t.window) === window && t.origin === location.origin);
const show = async () => console.table((await list()).map(t => ({ name: t.name, schema: t.inputSchema })));
mc.addEventListener('toolchange', show);
await show();
```

```js
const call = async (name, args, options = {}) => {
  const tool = (await list()).find(t => t.name === name);
  if (!tool) throw new Error('工具未注册或已撤销');
  return mc.executeTool(tool, args, options);
};
const before = await call('observe', {});
console.log(before);
if (before?.state === 'ready') {
  const result = await call('wait_once', { revision: before.revision, requestId: crypto.randomUUID() });
  console.log(result); // 等待期间由玩家在游戏页确认
  if (result?.status === 'settled') console.log(await call('observe', {}));
}
```

`source` 与早期 `window` 字段的兼容判断见[示例扩展实现](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/content.ts#L155-L161)。保留只读权限直到最后一次读取，动作额度用尽后不接受新的写请求。撤权后再 `await show()`，确认工具消失；结束时用 `mc.removeEventListener('toolchange', show)` 清掉监听。若客户端收到 `null`、异常或断线，不能推定没有执行。

需要从常规 MCP 客户端调试时，可按[官方说明](https://developer.chrome.com/docs/devtools/application/webmcp)让客户端用 `npx chrome-devtools-mcp@latest --categoryExperimentalWebmcp` 启动 Chrome DevTools MCP，在它控制的独立浏览器中打开游戏并授权。按[工具参考](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md#webmcp)用 `list_pages` 确认游戏页编号，再依次发 `list_webmcp_tools({pageId: 1})` 和 `execute_webmcp_tool({pageId: 1, toolName: 'observe', input: '{}'})`，把 1 换成实际编号。这里的 `input` 是 JSON 字符串，与网页内 `executeTool` 的对象参数不同。记录实际包版本，复测时固定版本。这个调试客户端还具有其他浏览器控制权限，不是向普通玩家分发的最小权限客户端。

### 用扩展验证智能体调用

按 [GoogleChromeLabs 示例扩展说明](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/README.md)和[内容脚本](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/content.ts)，可按以下步骤验证：

1. 在游戏仓库外取上述提交 `f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7`。按[扩展清单](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/manifest.json)选 Chrome 157.0.8083.0 以上，开启 WebMCP 测试开关；它申请所有网址权限，只在独立配置试。扩展不是正式支持的 Google 产品，也不是 Chrome 内置 Gemini。
2. 在扩展目录复制 `.env.example` 为 `.env`，按[配置样例](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/.env.example)选 `MODEL` 和本地服务所需密钥，设 `WEBMCP_LOG_REDACT_BODIES=1`。用 Node.js 22.18 以上运行 `npm install`、`npm run server`，另开终端在同目录运行 `npm run build`。Chrome 的 `chrome://extensions` 打开开发者模式，加载已解压的 `dist/`，打开侧栏。先用[官方示例](https://googlechromelabs.github.io/webmcp-tools/demos/pizza-maker/)确认能发现和调用，再打开本地游戏。
3. 在游戏页允许操作一次，要求侧栏「调用 `observe`，就绪才用它的版本和新请求号调用一次 `wait_once`，收到 `settled` 再观察，否则停下」。分别处理扩展与游戏的确认，对照[内容脚本的查找和执行](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/content.ts#L94-L98)、实际返回和屏幕，不只看模型回答。撤权后重新列举应看不到工具，用旧工具对象发起的新请求也应失败。

扩展默认经本地 Node 服务连接模型，提示和结果可能外发，服务还能[记录正文](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/server/server.ts#L64-L68)；可另选满足条件的设备端 Prompt API。示例会[截断超过 8,000 个 JavaScript 字符串代码单元的结果](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/sidepanel/services/toolResults.ts#L18-L28)，一次请求[在 10 轮后询问、100 轮停止](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/sidepanel/services/toolRoundLimits.ts#L19)，一轮可含多次调用。必须测截断和并发，不能把这当成连续代玩的保证。

### 发布到静态站点

[项目用 GitHub Pages 发布](../../operations/releasing.md)。网页注册只需浏览器端代码，不要求架设游戏后端，也不要把模型密钥打进网页。若确有公开试用需求，先核实[试用登记](https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241)仍有效且接口匹配；按[来源试用说明](https://developer.chrome.com/docs/web-platform/origin-trials)可把令牌放在游戏入口 HTML 的 `head` 中，用 `meta http-equiv="origin-trial"`，不依赖自定义响应头。来源是 `https://jerrychan7.github.io`，项目路径不是隔离边界。公开实验宜另用独立来源，令牌到期也必须能正常手玩。

## 游戏能告诉助手什么？

**源码事实。** [GameQueries](../../../src/logic/GameQueries.ts)既有英雄和敌人查询，也有存档查询，不能整个导出。[格子说明](../../../src/logic/queries/describe-cell.ts#L23-L103)除了显示文字，还含地砖编号、链接目标、生命比例及气体描述。[物品视图](../../../src/logic/queries/item-view.ts#L15-L42)区分显示名、未知等级和已知诅咒。[迷雾](../../../src/render/scenes/GameScene.ts#L249)用当前视野、去过和测绘过三组信息，[怪物显示](../../../src/render/scenes/sprite-registry.ts#L24-L30)另看当前位置与移除状态。能查到、地图记得、玩家眼前能看见不是一回事。

例如，[已探索但不在视野内的格子仍能返回地形](../../../src/logic/queries/describe-cell.ts#L159-L172)，而[地形说明会查当前气体](../../../src/logic/queries/describe-cell.ts#L65-L80)。逐格扫描会超出屏幕所见。反过来，[宝箱怪和普通箱用同一段说明](../../../src/logic/queries/describe-cell.ts#L105-L110)，[物品标记和耐久](../../../src/logic/queries/item-view.ts#L73-L103)也取决于玩家已经知道什么。

**两种试验都要先授权。** 用临时配置和测试局，默认关闭。先说明数据可能外发和记录，再由玩家在页内选择本局只读或限次操作，常显权限和停止按钮。只在顶层注册，不跨来源共享。Chrome 文档版的 `tools` 权限策略默认 `self`，同源脚本及有权限的扩展仍可能调用；`readOnlyHint` 和客户端确认不是游戏授权，更不能据此识别特定模型。读取前及异步返回前都重查本局授权，撤权后在途请求不再返回局面。

**建议。** `observe({})` 只在游戏前台、画面稳定且未被窗口遮住时返回简短的当前显示信息。最小实现从 `hud.view()` 只取 `hp`、`ht`，精度和[状态栏的无障碍属性](../../../src/ui/hud/StatusPane.tsx#L57-L71)一致，不要展开整个 [HudView](../../../src/logic/queries/hud.ts#HudView)，它还含出口坐标。若扩展到邻格，由画面增加一个只返回屏幕内实际绘制对象的查询，逐项检查视野、相机裁切、遮挡和当前外观，再转换为英雄相对位置，如 `"nearby":[{"dx":1,"dy":0,"shown":"宝箱"}]`。分不清的只描述外观，不查怪物真名或倒推精确血量。没接这个查询就省略字段，不用空数组冒充附近无人。窗口、瞄准、过渡中只回需要等待或交还玩家，不读窗口后面的地图。

- 暗门、隐藏陷阱只按外观说，不能因看得见地砖就给真实类型；不返回视野外的新位置、隐藏堆、箱内物品、未鉴定真名、随机种子、存档、内部编号或完整事件流。以后读背包也只读已打开窗口里显示的字段，不按内部类名排序。
- 不给「安全可走」「一定能命中」等由隐藏状态推导的选项。工具列表、条数、错误原因及版本变化也可能泄密。两局画面和可见历史一致，只有暗门或物品真名不同，读取和拒绝结果应相同；版本不随不可见事件递增。真实行动揭示的新信息才可以进入下一次观察。
- 这是限制工具主动披露，不是防作弊。能读网页内存或改脚本的人仍可绕过。按 [Chrome 安全建议](https://developer.chrome.com/docs/ai/webmcp/secure-tools)把返回文字视为数据，不拼入指令或工具描述，不转发自由文本日志。告知玩家数据可能交给扩展、模型和日志系统，撤回不能收回已发送的内容。

## 如何确认一次动作真的完成？

以下示例假设授权至少两次，最后一行专门测试旧版本被拒。箭头右侧是网页返回给客户端的对象。`revision` 是网页发的当前观察版本，`requestId` 由客户端为一次意图生成；都不是授权凭证。`accepted` 是网页执行期间的内部状态，同一条工具调用等待结算，只返回一次。

```text
observe({}) → {"state":"ready","revision":"r7","hp":"8/12"}
wait_once({"revision":"r7","requestId":"a1"}) → {"status":"settled","requestId":"a1","revision":"r8"}
observe({}) → {"state":"ready","revision":"r8","hp":"7/12"}
wait_once({"revision":"r7","requestId":"a2"}) → {"status":"stale"}
```

`ready` 表示当前游戏可输入，不代表有写权限。只读调用不弹确认；有效的写请求占用动作位置后，给玩家显示「短按一次等待，可能受伤或死亡」，只在游戏页接受本次确认。确认绑定本次授权、版本、动作、请求号和期限。无人干预的模式也要事先由玩家在隔离局限定动作种类、次数和有效期；扩展若另行要求确认，不绕过。客户端只在 `settled` 后重新观察、检查版本并重新决策；观察版本变了就丢弃原计划。到目标、预算耗尽、版本不符或出现不确定结果时停止。

### 从调用方判定受理和结算

[工具栏](../../../src/ui/hud/Toolbar.tsx#Toolbar)把短按和长按分开，[Hud 的回调](../../../src/ui/hud/Hud.tsx#L115-L123)分别接到 [createHud 的 wait 和 rest](../../../src/ui/hud/hud-state.ts#createHud:222-230)。`hud.wait()` 调 `input.rest(false)`，而 [GameInput.rest](../../../src/logic/GameInput.ts#L320-L325) 返回 `void`，[canOperate](../../../src/logic/GameInput.ts#canOperate,isBlocked) 不成立时静默忽略。建议按下面四种情况判断，不改游戏规则：

| 状态 | 调用方可以观察到的证据 | 处理 |
|---|---|---|
| 未受理 | 提交前检查失败；或在同一局、无其他输入的同一段同步代码内，调用前后直接读 `queries.hud().ready` 都为真 | 前者按原因回 `denied`、`busy`、`invalid` 或 `stale`，后者回 `not_accepted`，均不宣称等待成功 |
| 已受理 | 同步调用前为真，调用结束立即变假。[Hero.rest](../../../src/logic/actors/hero/Hero.ts#rest,spendAndNext,busy) 先退出就绪，[Actor.next](../../../src/logic/actors/Actor.ts#next) 只释放当前行动者，不推进下一帧 | 记 `accepted`，保持动作锁，等待帧通知。这是据短按等待路径推断的判据，不套用到别的动作 |
| 结算完 | 已记受理，随后 `hud.frame` 返回时英雄存活、恢复就绪；该帧绘制成功后复核同层、仍授权、界面允许下一次输入且无弹窗、瞄准或切场景 | 产生新版本，即使生命值没变也返回 `settled`。指再次可输入，不承诺所有装饰动画都停了 |
| 结果未知 | 调用中抛错、受理证据不完整、提交后超时或失去联系 | 能回就回 `unknown`，禁止继续写或重发。不能回、只收到取消或撤权时客户端也按未知处理，交真人核实，不回滚 |

这里直接读的是[实时的英雄就绪值](../../../src/logic/queries/hud.ts#L98-L104)，不是 HUD 缓存。[每帧的更新顺序](../../../src/ui/hud/hud-state.ts#createHud:120-159)说明下一帧结束时可能已经再次就绪，只在帧末观察会漏掉受理。反之，[麻痹或继续休息会继续耗时，heroTurn 早于重新就绪](../../../src/logic/actors/hero/Hero.ts#act:378-412)，不能靠一帧、固定延时或一次 `heroTurn` 断定结算。

### 并发、弹窗和真人接管

1. 限制字段、长度、调用频率和每次授权的总次数。有在途写请求就回 `busy`，不排队。空闲时先检查本次授权内已用的请求号，同号同参数只回 `duplicate`，同号异参回 `invalid`；再检查版本和权限。有效写请求占用唯一的动作位置，覆盖等待确认和结算全过程。观察在忙时只给 `{"state":"busy"}`。
2. 确认后关闭确认控件，重新检查授权、截止时间、两个取消信号、当前版本、前台、存活、正常帧、无其他窗口和提示、[toolsEnabled](../../../src/ui/hud/hud-data.ts#toolsEnabled) 的 `actions`、实时就绪。版本绑定授权、局、层和可见界面。同步消耗版本与一次额度、执行 `hud.wait()`、记录受理证据，中间不能 `await`。有新版本才允许再操作。
3. 示例的 `r7` 只是简写，实际版本用独立的 `crypto.randomUUID()`，不用游戏随机数；刷新、换层、重新授权后不重用。只比较允许披露的字段和可见输入状态来更新版本，不照搬 [HUD 内部比较](../../../src/ui/hud/hud-state.ts#L135-L158)或对整局做哈希。动作结算单独更新版本。
4. 在真人按键、触摸和界面按钮事件进入游戏前使工具授权失效，包括还没从[输入队列](../../../src/platform/input-queue.ts#queueTouch,queueKey,processInput)取出的事件；授权和确认控件单独处理，不冒充游戏输入。常显的停止按钮随时可撤权。提交前撤权或取消不得执行；提交后只停止等待和后续动作，不模拟游戏 `cancel()`。若有操作尚未结算，不因取消而允许工具重入。
5. [窗口栈和格子选择](../../../src/ui/game-session.ts#createSession:286-294)分别处理问题；[订阅提示](../../../src/ui/cell-selection.ts#createCellSelection:47-53)能知道正在查看或选格。遇到这些状态或复活、交易等新问题，冻结自动操作，仍有权限时只回 `{"status":"interrupted"}` 或观察的 `{"state":"needs_player"}`，由真人处理后重新授权。死亡终止循环；换层或退出撤权，不返回下一局内容。不能通过关闭窗口来强行恢复就绪。
6. 操作试验使用独立来源、临时浏览器配置、单标签页和可丢弃的新局。不开放存档、排行榜、徽章、退出或重开接口。[列出榜单](../../../src/logic/queries/records.ts#rankings)和[从排行榜打开一局详情](../../../src/logic/GameInput.ts#openRanking)不同，后者会覆盖当前局的内存数据。

## 怎样扩展到移动、物品和交互？

[界面接收点击](../../../src/ui/game-session.ts#L420-L432)先看窗口，再区分选格、查看和普通点击。[英雄选择动作](../../../src/logic/actors/hero/HeroActions.ts#L324-L380)会根据目标改成攻击、交谈、购买、开锁、上下楼等。[GameInput](../../../src/logic/GameInput.ts#L117-L174)在换层和首次推进前有阻挡，英雄没准备好时普通点格甚至会打断行动；[游戏画面](../../../src/render/scenes/GameScene.ts#L369-L375)逐帧交还动画等待并推进逻辑。函数返回不代表已耗一回合、抵达目的地或可以再点。[整局测试](../../../src/logic/whole-run.test.ts#L13-L28)也说明一次点击可能持续很多回合。

以下每种工具还需要独立授权、版本、请求号和各自的受理证据。没有相应状态检查就不注册。

- `tap_neighbor({dx:1,dy:0,…})` 表示点右邻格，不保证移动。只接受观察中已显示的相邻格，两个偏移均为 −1 到 1 的整数且不能同时为零，在本层按行列检查边界，防止跨行。预览的是玩家可见目标和「点格」的含义，不预报隐藏后果。正常模式走 `session.cell`；用角色位置变化、可见攻击或新问题确认结果，不能证明就停。交谈和交易不合成一个操作。
- `open_bag` 调 `session.openBag()`，以背包成为顶层窗口为成功。仅对这个背包和由本次选择打开的详情窗口放开专门的观察和选择，其他窗口仍停。按显示顺序给可见物品发临时编号，`choose_item` 打开详情后给可用按钮另发编号。`use_item` 走[背包原有回调](../../../src/ui/game-session.ts#createSession:314-345)，先关详情、再关背包，都成功才调用输入。每步重查窗口、物品和可用按钮，窗口改变就丢弃编号；不接收任意动作字符串或[内部物品引用](../../../src/logic/item-refs.ts#itemRef,itemOf)。关窗不是使用成功，要看新的可见状态或后续问题。
- 选目标、答复对话也要分步。给[当前问题](../../../src/ui/game-session.ts#createSession:376-401)的可见选项发仅本次有效的编号。指定格子走当前选格模式的 `session.cell`，对话复用该窗口的 `resolve`，不猜 `QuestionId` 或把提示文字当命令。新问题出现就停止旧动作，重新观察；涉及消耗、购买或不可逆选择时保留真人逐项确认。

## 怎样验收？

建议给三个新模块写同目录单元测试，模拟注册拒绝、在途撤销和正常帧；另在 `app` 项目写从应用入口进入地牢的 `*.browser.test.tsx`，新增控件按[界面测试约定](../../conventions/ui-testing.md)登记扫描或说明排除理由。按[项目脚本](../../../package.json)运行 `pnpm run test:node`、`pnpm run test:ui`，确认浏览器测试实际执行。模拟接口通过不算浏览器互通，再在独立配置运行上述控制台和扩展步骤。固定浏览器、扩展提交、模型和语言，只记录调用名、状态、耗时、返回长度与人工纠正，不记录存档或完整提示。

1. **先验证客户端。** 比较开关关闭、无注册权限、正常注册、撤权、刷新和离场。既要能真实发现、调用和移除，也要保证缺接口或失败时真人照常玩。若只能在开发者控制台直调、依赖不受控桥接或页面必须交出密钥，停止接入。
2. **再验证读取。** 最小实现对照同帧生命值和能否输入；反复观察不改变随机序列、回合、物品或存档。用暗门、隐藏陷阱、视野外有无气体或敌人、普通箱与宝箱怪、未知药水、窗口遮挡等成对样例，比较披露字段、版本变化时机和旧版本拒绝行为，不比较随机版本字面值。实现邻格后才核对方位和对象，加一例邻格为空、远处有[能远程攻击的术士](../../../src/logic/actors/mobs/Warlock.ts#L53-L67)，不能据邻格断言安全。文字摘要和工具使用相同字段与精度，截图单列。泄露一次就停。
3. **最后验证动作。** 用同一初态和随机序列对比真人按一次等待与工具调用，检查事件次序、生命、位置、回合和下一次输入时机。模拟未接受、麻痹、双调用、重复号、确认期间真人点击、陈旧版本、弹窗、后台、取消和响应丢失；重复生效、越权、污染真实记录或无法可靠停止，任一出现就撤掉写工具。没有可证明的动作完成信号，就留在只读。
4. **回归单独做。** [固定种子测试](../../../src/logic/original-baseline.test.ts#L1-L4)用[固定玩法脚本](../../../src/logic/testing/baseline-script.ts)比较网页版结果是否变化，不能证明与 Java 一致；[整局测试](../../../src/logic/whole-run.test.ts#L13-L44)能改属性、开地图、挪怪，不能拿来证明助手公平。[界面测试](../../conventions/ui-testing.md)继续覆盖实际交互。模型偶然发现的问题先化成能重复的输入与断言，不依赖模型胜率或在线服务判定回归。

### 容易误判的验收用例

在测试中包住 `hud.wait` 计数，分别控制调用前后实时就绪、下一帧更新和绘制通知。每行独立从新授权开始，不把计数器暴露给网页工具。

| 操作 | 应观察到的结果 |
|---|---|
| 等待回调正常返回但就绪保持真；另测真变假后暂不推进帧 | 前者一次调用、`not_accepted`；后者一次调用、仍在等待，不能先报成功 |
| 已受理，下一帧恢复就绪但绘制抛错；另测麻痹持续多帧 | 前者不发快照、不报 `settled`；后者等到真正可输入且绘制成功才完成 |
| 授予两次，第一条确认中发另一号；第一条完成后再发原号原参数、新号旧版本 | 依次得到 `busy`、`duplicate`、`stale`，合计只调用一次 |
| 仅切标签再返回，重新授权后把旧参数交给新工具 | 不等 `pagehide` 就撤权，回来没有自动重开；新授权拒绝旧版本，零调用，不扣额度 |
| 确认前取消；另测执行后、下一帧前取消 | 前者零调用，后者一次；后者只允许未知或调用被中止，不能再次提交或提前释放下一次输入 |

手动验证取消时，在前述控制台环境中重新授权，新建 `const ac = new AbortController()`，用 `const {revision} = await call('observe', {})` 取得新版本，再执行 `const pending = call('wait_once', {revision, requestId: crypto.randomUUID()}, {signal: ac.signal})`。不要先 `await`；等确认框出现后执行 `ac.abort()`，再检查 `await pending` 的结果或异常与游戏状态。提交后、下一帧前的精确时机用测试控制，不靠手速。
