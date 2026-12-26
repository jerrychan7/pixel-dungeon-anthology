# 移植 ESPD 前，原版值得接 WebMCP 吗？

**不建议让 ESPD 等它，也不建议现在给公开站点加代玩。** 如果有愿意试用的玩家和指定客户端，可以先在本地验证一个问题：不看截图，助手能不能准确复述生命值和屏幕上可见的邻格对象，又不说出玩家不知道的事？只做读取；如果只是想防止移植改坏原版，优先补确定性的测试。

资料核对日期：2026-12-27。以下把 Web Model Context Protocol（WebMCP，网页向智能体提供工具的接口）的草案、浏览器文档、客户端代码和本项目源码分开说明。**没有实测**浏览器、扩展、模型或线上站点的互通性。本文是技术调研，工具名、权限、试验和取舍均为未定的提议，不是已实现的功能或排期。

## 要解决的是三个不同的问题

| 目的 | 结构化工具比现有办法多做了什么 | 不足与建议 |
|---|---|---|
| 真人玩，助手解释局面 | 不必从地砖和血条截图猜相对位置，能把已显示的状态交给助手解释 | 只问物品规则，用内置 wiki；只需朗读，直接给界面加可访问的文字摘要，没必要传给模型。先比较助手读摘要与读工具结果的差别 |
| AI（人工智能）自主玩 | 可以据同一份观察反复决定、行动、再观察，不必猜点击坐标 | 浏览器不会提供策略、循环、长期记忆和经费。只会等一回合不等于能玩；还缺移动、战斗、物品、选目标、回答问题、换层和终局。先在隔离的测试局验证一个动作，不承诺无人值守通关 |
| 回归验证 | 能测客户端是否发现工具、读到正确字段、发出正确输入 | 不能替代规则对照，也绕过了指针命中、遮挡和布局。固定脚本测规则，浏览器测真人输入，只有要交付 WebMCP 时才值得增加协议测试 |

ESPD 并不只是换一套名字。[变体调研](../shared/variants.md#espd)指出地图尺寸随关卡变化，还有宠物、神器和不同关卡。把原版固定宽度的格号、敌我分类、物品动作写进公共接口，第二个游戏就得重审。可复用的是授权、失效和客户端测试办法；每个游戏各自解释玩家看到了什么、允许做什么。等两个游戏有共同用例再决定哪些字段共享，不把未审定的[功能对照](../../drafts/original-vs-espd.md)当作承诺。

## 哪一套接口能给谁用？

[WebML 社区组草案](https://webmachinelearning.github.io/webmcp/)不是 W3C 标准，也不在标准轨道上。尤其不能把新草案的注册样例和旧版扩展的发现样例拼在一起：

| 证据 | 网页怎样提供工具 | 客户端怎样调用 |
|---|---|---|
| [12 月 24 日草案源码](https://github.com/webmachinelearning/webmcp/blob/33c77fa7c2a20c1fec95dfae0eb287041d5b7980/index.bs) | 安全上下文中 `window.toolManager.registerTool`；要给浏览器智能体看，在 `naturalLanguageProperties` 下写 `description`、`inputSchema` 和 `outputSchema`，名称与 `execute` 在外层 | 构造 `new ToolSource(window)`，读 `tools`，监听 `change`，对匹配的 `Tool` 调 `execute(input)`。这是草案，不据此推断浏览器已经实现 |
| [Chrome 命令式接口文档](https://developer.chrome.com/docs/ai/webmcp/imperative-api)和下述示例扩展 | `await document.modelContext.registerTool(tool)`，名称、描述、输入模式、执行函数在同一层；文档把输出模式列为 Chrome 159 起可选 | `await document.modelContext.getTools()`，监听 `toolchange` 后重新列举；用返回的工具对象和参数对象调用 `executeTool(tool, input)`，不是传名称或字符串化的参数 |

[Chrome 变更记录](https://developer.chrome.com/docs/ai/webmcp/updates)还记载了早期 `navigator.modelContext` 在 150 弃用、152 移除，151 起注册返回 Promise。[Chrome Status](https://chromestatus.com/feature/5117755740913664)列出的 162 是提案目标；[状态数据](https://chromestatus.com/api/v0/features/5117755740913664)还记录了延长来源试用至桌面版 166 的请求，不是恢复 `navigator` 入口。两者都不能当作默认可用的证明。[Mozilla 的立场](https://github.com/mozilla/standards-positions/issues/1412)和 [WebKit 的立场](https://github.com/WebKit/standards-positions/issues/670)也不能证明 Firefox 或 Safari 已支持；Edge、移动端及嵌入环境均需分别验证。

**建议只选一对版本试验。** 先选有现成消费者的 Chrome 文档版与下述扩展，分别检查网页可注册、客户端可列举和执行、取消可生效。只有新草案接口时不冒充旧版，不双重注册；注册拒绝、客户端不兼容或缺功能都保留原游戏，不加载第三方兼容脚本。把协议相关代码留在界面一侧，遵守[架构边界](../../architecture/boundaries.md)。[声明式接口](https://developer.chrome.com/docs/ai/webmcp/declarative-api)给标准表单加标注，不能替游戏判断当前是走路还是选目标，没必要另造隐藏表单。

### 真实客户端和静态托管

[Chrome 指南](https://developer.chrome.com/docs/ai/webmcp)列出从 149 开始的来源试用和本地 `chrome://flags/#enable-webmcp-testing` 开关，开启后要重启。它要求先访问网页才能发现工具。WebMCP 不是远程 Model Context Protocol（MCP，模型上下文协议）服务器；只会连接标准 MCP 服务的桌面客户端不能凭游戏网址直接调用。若必须支持它，需要另有人维护能访问目标标签页的客户端或桥接程序，负责授权、选页、转发和断线，不能只改静态页面。

按 [GoogleChromeLabs 示例扩展说明](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/README.md)和[内容脚本](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/content.ts)，可按以下步骤验证，而不是只在控制台直接调用游戏函数：

1. 用独立浏览器配置，按扩展要求选 Chrome 157 以上并开测试开关。先用[官方示例](https://googlechromelabs.github.io/webmcp-tools/demos/pizza-maker/)确认扩展能发现和调用工具，再打开本地游戏。扩展不是正式支持的 Google 产品，也不是 Chrome 内置 Gemini。
2. 在游戏页主动允许读取，检查扩展侧栏能列出约定的工具。问「只用 `observe` 告诉我生命值和邻格对象」，对照[内容脚本的查找和执行](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/content.ts#L94-L98)、实际返回和屏幕，而不是仅凭模型回答判断。撤权后重新列举应看不到工具，用旧工具对象发起的新请求也应失败。
3. 扩展默认经本地 Node 服务连接模型，提示和结果可能外发，服务还能[记录正文](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/server/server.ts#L64-L68)；可另选满足条件的设备端 Prompt API。示例会[截断超过 8,000 个 JavaScript 字符串代码单元的结果](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/sidepanel/services/toolResults.ts#L18-L28)，一次请求[在 10 轮后询问、100 轮停止](https://github.com/GoogleChromeLabs/webmcp-extension/blob/f66f8ec2a3d0262dd5a89561ce7e6f24042f39d7/extension/sidepanel/services/toolRoundLimits.ts#L19)，一轮可含多次调用。必须测截断和并发，不能把这当成连续代玩的保证。

[项目用 GitHub Pages 发布](../../operations/releasing.md)。网页注册只需浏览器端代码，不要求架设游戏后端，也不要把模型密钥打进网页。若确有公开试用需求，先核实[试用登记](https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241)仍有效且接口匹配；按[来源试用说明](https://developer.chrome.com/docs/web-platform/origin-trials)可把令牌放在游戏入口 HTML 的 `head` 中，用 `meta http-equiv="origin-trial"`，不依赖自定义响应头。来源是 `https://jerrychan7.github.io`，项目路径不是隔离边界。公开实验宜另用独立来源，令牌到期也必须能正常手玩。

## 游戏能告诉助手什么？

**源码事实。** [GameQueries](../../../src/logic/GameQueries.ts)既有英雄和敌人查询，也有存档查询，不能整个导出。[格子说明](../../../src/logic/queries/describe-cell.ts#L23-L103)除了显示文字，还含地砖编号、链接目标、生命比例及气体描述。[物品视图](../../../src/logic/queries/item-view.ts#L15-L42)区分显示名、未知等级和已知诅咒。[迷雾](../../../src/render/scenes/GameScene.ts#L249)用当前视野、去过和测绘过三组信息，[怪物显示](../../../src/render/scenes/sprite-registry.ts#L24-L30)另看当前位置与移除状态。能查到、地图记得、玩家眼前能看见不是一回事。

例如，[已探索但不在视野内的格子仍能返回地形](../../../src/logic/queries/describe-cell.ts#L159-L172)，而[地形说明会查当前气体](../../../src/logic/queries/describe-cell.ts#L65-L80)。逐格扫描会超出屏幕所见。反过来，[宝箱怪和普通箱用同一段说明](../../../src/logic/queries/describe-cell.ts#L105-L110)，[物品标记和耐久](../../../src/logic/queries/item-view.ts#L73-L103)也取决于玩家已经知道什么。

**两种试验都要先授权。** 用临时配置和测试局，默认关闭。先说明数据可能外发和记录，再由玩家在页内选择本局只读或限次操作，常显权限和停止按钮。只在顶层注册，不跨来源共享。Chrome 文档版的 `tools` 权限策略默认 `self`，同源脚本及有权限的扩展仍可能调用；`readOnlyHint` 和客户端确认不是游戏授权，更不能据此识别特定模型。读取前及异步返回前都重查本局授权，撤权后在途请求不再返回局面。

**建议。** `observe({})` 只在游戏前台、画面稳定且未被窗口遮住时返回简短的当前显示信息。例如 `{"state":"ready","revision":"r7","hp":"8/12","nearby":[{"dx":1,"dy":0,"shown":"宝箱"}]}` 是示意，不是实测。生命值取[状态栏的无障碍属性](../../../src/ui/hud/StatusPane.tsx#L57-L71)，图形血条本身只画比例。以英雄为中心，只列屏幕内确实显示的邻格，用当前语言和界面精度；分不清的只描述外观，不查怪物真名或倒推精确血量。没有可靠显示依据就省略，不提供任意坐标查询。窗口、瞄准、过渡中只回需要等待或交还玩家，不读窗口后面的地图。

- 暗门、隐藏陷阱只按外观说，不能因看得见地砖就给真实类型；不返回视野外的新位置、隐藏堆、箱内物品、未鉴定真名、随机种子、存档、内部编号或完整事件流。以后读背包也只读已打开窗口里显示的字段，不按内部类名排序。
- 不给「安全可走」「一定能命中」等由隐藏状态推导的选项。工具列表、条数、错误原因及版本变化也可能泄密。两局画面和可见历史一致，只有暗门或物品真名不同，读取和拒绝结果应相同；版本不随不可见事件递增。真实行动揭示的新信息才可以进入下一次观察。
- 这是限制工具主动披露，不是防作弊。能读网页内存或改脚本的人仍可绕过。按 [Chrome 安全建议](https://developer.chrome.com/docs/ai/webmcp/secure-tools)把返回文字视为数据，不拼入指令或工具描述，不转发自由文本日志。告知玩家数据可能交给扩展、模型和日志系统，撤回不能收回已发送的内容。

## 如果允许行动，为什么不能直接导出点格子？

[界面接收点击](../../../src/ui/game-session.ts#L420-L432)先看窗口，再区分选格、查看和普通点击。[英雄选择动作](../../../src/logic/actors/hero/HeroActions.ts#L324-L380)会根据目标改成攻击、交谈、购买、开锁、上下楼等。[GameInput](../../../src/logic/GameInput.ts#L117-L174)在换层和首次推进前有阻挡，英雄没准备好时普通点格甚至会打断行动；[游戏画面](../../../src/render/scenes/GameScene.ts#L369-L375)逐帧交还动画等待并推进逻辑。函数返回不代表已耗一回合、抵达目的地或可以再点。[整局测试](../../../src/logic/whole-run.test.ts#L13-L28)也说明一次点击可能持续很多回合。

**若只读试验有价值，再考虑以下独立试验：**

1. 只在独立来源、临时浏览器配置和可丢弃的新局，单标签页运行。不要接触真人存档、排行榜和徽章；不能隔离就不开放动作。[列出榜单](../../../src/logic/queries/records.ts#L92-L108)和[从排行榜打开一局详情](../../../src/logic/GameInput.ts#L244-L249)不同，后者会载入该局，覆盖当前局的内存数据。
2. 唯一写操作先试 `wait_once({revision,requestId})`，走[界面等待按钮](../../../src/ui/hud/hud-state.ts#L222-L230)的 `rest(false)`，不是持续休息。等待也可能致死，先逐次显示动作并由真人确认；无人干预只能另行授权有限次数及期限。禁用物品、交易、复活选择、退出、删档和自动回答。以后若试相邻点击，仍走界面的 `cell`，不要直接调英雄方法或自行驱动帧循环。
3. 参数只收约定字段，限制类型、长度和频率。只准一个动作在途，多余请求直接拒绝，不排队。确认后、调用前同步重查本局权限、有效期、当前界面、英雄就绪、等待和问题、观察版本；先占用本次版本再提交。版本绑定本局、本层及这一轮可输入的状态，画面看似没变也不能复用。相同请求号不能执行两次，同号不同参数拒绝。玩家输入优先，立即使待确认动作失效并停止后续调用。
4. 确认后还要检查[等待按钮可短按](../../../src/ui/hud/Toolbar.tsx#L76-L82)。[底层输入可能静默忽略](../../../src/logic/GameInput.ts#L320-L325)；应验证[英雄先退出就绪，再重新允许输入或被中断](../../../src/logic/actors/hero/Hero.ts#L372-L448)。麻痹可能继续耗时，`heroTurn` 也早于就绪；一次短按不保证只过一回合。等正常帧循环到下一次允许输入、弹窗、死亡或离场，再按权限报告。若不能确认是否执行，报告未知并停止，要求重新观察，不自动重试。
5. 按 Chrome 文档版，注册选项的 `signal` 用于注销，153 起注销不打断在途调用；另监听执行回调第二参数里的 `signal`。撤权、超时、切后台、换局和离场还要由游戏自己使旧授权失效。提交前取消不得执行，提交后取消只停止等待和后续输入，不回滚、不模拟游戏的 `cancel()`，不把未结算的局面重新开放给助手。

## 怎么决定继续还是停？

建议先固定浏览器、扩展提交、模型和语言，记录每次实际工具调用、耗时、返回长度与人工纠正，不记录存档或完整提示。按下面的次序验证，前一项失败就不扩大范围。

1. **先验证客户端。** 比较开关关闭、无注册权限、正常注册、撤权、刷新和离场。既要能真实发现、调用和移除，也要保证缺接口或失败时真人照常玩。若只能在开发者控制台直调、依赖不受控桥接或页面必须交出密钥，停止接入。
2. **再验证读取。** 固定暗门、隐藏陷阱、视野外有无气体或敌人、普通箱与宝箱怪、未知药水、窗口遮挡等成对样例，对照同帧界面与返回；反复观察不改变随机序列、回合、物品或存档。加一例邻格为空、远处有[能远程攻击的术士](../../../src/logic/actors/mobs/Warlock.ts#L53-L67)，不能据邻格断言安全。让文字摘要和工具用相同字段与精度，截图单列，核对生命、方位、对象的错误数及等待成本。泄露一次就停；若不比文字摘要更准或更省事，就只做摘要。
3. **最后验证动作。** 用同一初态和随机序列对比真人按一次等待与工具调用，检查事件次序、生命、位置、回合和下一次输入时机。模拟未接受、麻痹、双调用、重复号、确认期间真人点击、陈旧版本、弹窗、后台、取消和响应丢失；重复生效、越权、污染真实记录或无法可靠停止，任一出现就撤掉写工具。没有可证明的动作完成信号，就留在只读。
4. **回归单独做。** [固定种子测试](../../../src/logic/original-baseline.test.ts#L1-L4)用[固定玩法脚本](../../../src/logic/testing/baseline-script.ts)比较网页版结果是否变化，不能证明与 Java 一致；[整局测试](../../../src/logic/whole-run.test.ts#L13-L44)能改属性、开地图、挪怪，不能拿来证明助手公平。[界面测试](../../conventions/ui-testing.md)继续覆盖实际交互。模型偶然发现的问题先化成能重复的输入与断言，不把模型胜率或在线服务写成移植的必过条件。
