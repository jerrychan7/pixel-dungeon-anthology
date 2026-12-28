## 两种目的地窗口为什么不能合成一个传送动作

### 日记页、奖品与首次进入

[日记](items/teleporter/OtilukesJournal#L57-L61,L76-L94)在物品上保存返回深度、有效时的位置和两组布尔数组：`rooms` 决定能点哪些页，`firsts` 决定是否首次；读档直接用读回的数组。[加入页](items/teleporter/OtilukesJournal#L394-L414)消耗页并把对应两位都置真。[动作列表](items/teleporter/OtilukesJournal#L96-L114)在深度小于 26、没有宠物跟随且非首领层时提供阅读；[执行](items/teleporter/OtilukesJournal#L117-L130,L335-L343)另查首领层，阻止时耗时并警告，否则传原数组和日记本身，随后仍可落入非添加动作的父类处理。

[WndOtiluke 的页数、按钮宽高、间距和横屏列起点](windows/WndOtiluke#L31-L44)用于[按页取 `s0` 至 `s21`、放置提问文字](windows/WndOtiluke#L46-L77)。[竖屏两列、横屏四列](windows/WndOtiluke#L79-L121,L171-L193)，横屏说明仍限竖屏整窗宽；每页先造按钮并定位，只有对应位为真才加入，空页留洞，最后[按第 22 个按钮底部定高](windows/WndOtiluke#L515-L540)，不是按可见数量。以下用零基页号。

1. [第 0 页](windows/WndOtiluke#L79-L98)、[5 至 20 页](windows/WndOtiluke#L195-L214,L255-L274,L495-L514)及[末页](windows/WndOtiluke#L515-L534)直接把当前深度和英雄格写进原日记，传原首次位给 `port`，返回后非测试局才清首次位；末页此时还清开放位。普通直接传送按钮不先调用关闭。
2. [1 至 4 页](windows/WndOtiluke#L99-L193)非首次同上；首次走 [getPrize](windows/WndOtiluke#L624-L663)，先关页窗再问，返回不改变位也不回到页窗。首项按页给毛巾、眼镜、自动药水或口哨，后三种显式鉴定，其他编号的已鉴定食物兜底在四个入口用不到；在英雄格调用掉落并触发掉落动画，之后清首次位，不设置返回点、不调用传送。次项记录返回点，按点击时首次位传送后清位；两个明确选择都不受 `playtest` 保护。
3. [port](windows/WndOtiluke#L544-L566)先让英雄花 `TIME_TO_USE`，再依次卸下存在的时间冻结、漂浮、隐身，额外驱散隐身并清计数；对怪物快照销毁玫瑰幽灵，避免遍历时移除漏项。[按页设模式，另记当下深度、位置、页和首次值并请求换场](windows/WndOtiluke#L568-L621)，没有默认模式；[请求仅登记场景并置重置标志](../watabou/noosa/Game#L244-L247)，不是立刻读档，所以之后清位不改变已传出的布尔值。

[换层按模式分派](scenes/InterlevelScene#L203-L251)，两路都校正行动时间、保存、最终在入口换层，但不是所有目的地都检查宠物：

- [0 至 7 页走日记](windows/WndOtiluke#L568-L571)，[日记换层](scenes/InterlevelScene#L508-L539)仅 0、5 检查宠物（另写的 8 在这里到不了）；这两页非首次分别尝试读 50、55 层，抛异常才改为新建。其余情况[新建](Dungeon#L525-L578)，0 至 5 深度为 50 加页号，6、7 改到 68、69，建图前写 `Level.first`。
- [8 至 21 页](windows/WndOtiluke#L572-L614)经模式换成[传送分支编号](scenes/InterlevelScene#L203-L241,L248-L250)，[都检查宠物并新建](scenes/InterlevelScene#L452-L506)。8–12 分别去田野、战场、鱼关、宝库和大厅首领，13、14 走分支 12、13 的盗贼与骷髅首领，15、16 才是分支 10、11 的螃蟹和天狗，17–20 回到分支 1–4 的墓穴、堡垒、深渊、虫患，21 去 Zot。不能直接把页号当分支号。[宠物检查](scenes/InterlevelScene#L541-L564)取首只，找到且非落坑时把类型、等级、击杀、生命、经验、冷却存给英雄，销毁原宠并标跟随，否则用有宠标志与原跟随位相与。

返回不是重开页窗：[日记按深度、跟随状态与正的返回深度提供返回](items/teleporter/OtilukesJournal#L99-L109)，[执行会按所在层处理物品和部分页的开放位](items/teleporter/OtilukesJournal#L132-L147,L192-L214,L284-L302)，[清状态、处理钥匙与宠物，传回原坐标，请求 RETURN 后重置日记返回深度](items/teleporter/OtilukesJournal#L305-L333)，[保存现层、读原层并以原格切入](scenes/InterlevelScene#L398-L406)。

### 信标只借用上楼

[信标](items/artifacts/LloydsBeacon#L85-L110)也在深度小于 26、非首领、未跟宠时列出普通传送，执行时不传日记。[WndOtiluke2](windows/WndOtiluke2#L16-L24)在[静态提示下摆六列四行](windows/WndOtiluke2#L26-L50,L128-L146,L224-L242,L320-L338,L400-L420)，列距按起点算，末按钮决定全高。1–23 仅当最深层严格大于按钮号才加入；[24 也只要求大于 23](windows/WndOtiluke2#L388-L420)。点 `n` 先[尝试保存](windows/WndOtiluke2#L36-L50,L404-L418)，仅吞掉 `IOException`，再把深度写成 `n+1` 并请求 `ASCEND`，不调用日记清状态和耗时逻辑。[保存](Dungeon#L1027-L1043)在英雄存活时校时、写游戏和关卡、更新进度，若不满足且有复活窗则关窗并处理真正死亡。[上楼](scenes/InterlevelScene#L380-L396)此处输入 2–25，校时后减一读对应层，落在出口，不走特殊高层分支。

不要把按钮内吞错推广到换层：[换层线程另存异常](scenes/InterlevelScene#L253-L269)，[更新](scenes/InterlevelScene#L295-L329)成功淡出后进入游戏；静止阶段文件未找到与其他读写异常分别弹错，返回转开始场景，其他异常包装抛出，等待时间整数部分到 10 也有超时异常。

## 分页怎样把内容和按钮对上

[WndTabbed](windows/WndTabbed#L16-L19)在[分页边框](windows/WndTabbed#L21-L23)内维护有序按钮列表和所选对象引用。[加页签](windows/WndTabbed#L25-L36)首个从负左边框加一开始，以后接前一个右缘，纵坐标为内容高；先调页签的取消选中方法，再加入父容器和列表，返回原对象。[下标选择](windows/WndTabbed#L38-L40)先取列表对象；[对象选择](windows/WndTabbed#L42-L54)遇同一引用无操作，否则按列表顺序只通知旧项取消、新项选中，最后才写窗口引用。所以从后向前切换会先选新项再取消旧项；传列表外对象仍会记引用，却没有对应按钮点亮。

[resize](windows/WndTabbed#L56-L83)调整边框和居中的相机，相机高度用上边距加内容高加[可覆盖的页签高](windows/WndTabbed#L123-L125)，阴影仍按边框；移除页签、复制列表、清空再按原序加入，逐个重置按钮却不清窗口所选引用。[layoutTabs](windows/WndTabbed#L85-L121)另行调用：可用宽是内容加水平边距减两端突起，零项返回、一项仅设满宽，多项从 0 到 3 试间距，扣除全部间隔后能整除项数即取最先成功者，否则总宽减一重试，最后等宽定位。

[Tab 的布尔选中状态和背景](windows/WndTabbed#L131-L137)与窗口的对象引用不同。[切换](windows/WndTabbed#L150-L163)时选中则不活动，移除旧背景，换相应九宫格图放到背面再[随按钮布局](windows/WndTabbed#L139-L148)；[点击先播音再把自身交给外窗](windows/WndTabbed#L165-L169)，[默认外窗按对象选择](windows/WndTabbed#L127-L129)。[LabeledTab 与文字字段](windows/WndTabbed#L172-L174)靠[创建子件](windows/WndTabbed#L183-L189)先备好标签，[构造时写文字](windows/WndTabbed#L176-L181)，[按宽和基线居中对齐，未选中上移](windows/WndTabbed#L191-L200)，[父类切换后再调透明度](windows/WndTabbed#L202-L206)。

- [职业](windows/WndClass#L51-L70)、[排行](windows/WndRanking#L96-L115)、[英雄](windows/WndHero#L125-L164)布局后选首项，回调同步内容可见和活动；[设置](windows/WndSettings#L56-L82)与[简易设置](windows/WndEasySettings#L41-L76)只在选中时记末次下标，重新打开按它选。[图鉴](windows/WndCatalogus#L71-L94)先备份药水页标志，两个回调分别按正值和反值重写并更新列表，加页触发的取消也会执行，最后用备份决定选哪页。
- [背包](windows/WndBag#L121-L129)跳过空袋，直接用袋对象身份设置单个按钮，而不是写窗口引用；[图标页签](windows/WndBag#L244-L278)用父类的 `CUT` 限制未选中图标位置，改变透明度。[点另一袋](windows/WndBag#L233-L242)关闭原窗，保留监听、筛选模式和标题重开，页签高度也低于默认。

## 网页版放在哪里、怎么拆

以下为移植方案。窗口都放 `src/ui/windows/`，使用网页元素、样式和界面自己的窗口栈；文字键、章节映射和图标资料放 `src/content/`，界面向 `src/platform/` 取偏好、音效和帧时间，向 `src/render/` 请求地牢里的掉落表现与选格操作。规则只依赖内容和自己声明的通知、选择、存读接口，由界面在启动时接线，不反向导入窗口、场景或平台。

| 界面文件与上游对应 | 调用约定和移出的规则 |
|---|---|
| `messages.ts` 合并 `WndList`、`WndMessage`、`WndTitledMessage` | 分开提供字符串数组、纯消息、图标标题和现成标题组件四个入口，返回可关闭窗口；不把[怪物血条与状态](windows/WndInfoMob#L39-L54)降为字符串。 |
| `WndOptions.ts`、`WndTabbed.ts` 各保留一份，后者含两个内部类 | `choose(title, message, labels, onSelect, allowBack)` 不同步返回下标；关闭与回答分开，禁止返回时外点也不弹栈。规则侧保留捕获对象和恢复动作，界面侧保留页签子类回调、父窗口引用及选中对象；显式创建标签再赋值，避免子类字段初始化覆盖父构造期创建的文字。 |
| `WndStory.ts` | `src/logic/chapters.ts` 据模式、深度、已读集合和内容编号发 `showStory(text, delay)`，同步挂入后才登记，集合随本局存取。界面用帧更新显隐，不挂墙钟定时器；序幕传零延迟和关闭后换场回调，不经过集合。 |
| `item-notices.ts` 合并 `WndDewDrawInfo`、`WndOtilukeMessage`；`WndDewVial.ts` 单列 | 说明只需标题图和消息，不回写道具。快捷窗接收展示资料与格号；模式写偏好，`src/logic/items/DewVial.ts` 经注入的偏好读取接口在执行时判定。改绑让界面回传物品或空，非空才调用逻辑快捷栏并刷新。 |
| `WndPetHaste.ts` | `src/logic/items/rings/RingOfHaste.ts` 发确认请求，闭包保留原宠物与戒指，继续父装备流程；肯定回答同步写值、发日志，界面再销毁窗口，不套用先关后答。 |
| `WndOtiluke.ts`、`WndOtiluke2.ts` 分开 | `src/logic/items/teleporter/` 的日记逻辑发可见页和选择回调，保留原物品，点击读取首次位；领取分支通知界面关闭页窗再问。`src/logic/items/artifacts/` 的信标逻辑提供可选楼层和回调。二者分别向 `src/logic/` 的换层逻辑提交模式及必要参数；借注入服务按序存读，界面只安排过场及错误提示。排队切换不能在请求点同步保存日记，信标却要等原层保存尝试结束才改深度。 |

选择只暂停依赖答案的步骤，不统一暂停回合或自动推进；本组窗口不另抽随机数，物品生成、掉落和建层由原规则处理。界面栈要区分直接添加、先取消选格再添加、关闭后再添加，区分销毁和用户主动返回。

## 容易写错的地方与验证

1. 加入[章节](windows/WndStory#L110-L135)后尚未显字即保存、关闭再读档，确认不再弹；再传不存在编号，映射缺失要像 Java 空引用一样跳过，不能把 `undefined` 当正文。另用两帧跨过零，确认只显一次。
2. 令[最深层](windows/WndOtiluke2#L388-L420)分别为 23 和 24，后者 23、24 同时出现；模拟保存抛读写异常后点 24，应仍从临时深度 25 读 24 的出口。若日记只有末页开放，切换方向后仍在最后一行；[日记数组](items/teleporter/OtilukesJournal#L60-L61,L87-L94)新建须填 `false`，短数组读到越界应报错而非静默隐藏。测试局[首次谜题](windows/WndOtiluke#L624-L663)选领取、传送和返回应分别落物清位、携旧值换层并清位、不清位。
3. [宠物速度](actors/mobs/pets/PET#L153-L168)分别传 12 和 −1，核对保存值仍为 12 而速度只按 10 算，负值减速且[卸戒](items/rings/RingOfHaste#L59-L69)不因该值自动清零。不要以无符号等级替代。
4. [分页](windows/WndTabbed#L38-L54,L56-L83,L85-L121)以五项、可用宽 101 验证：间距 0–3 均不能平分，缩至 100 后取 0、每项 20。选中后重新改尺寸再选同一引用，按钮仍被重加时取消，不能擅自恢复；越界下标应像列表取值一样失败，不能变成空选择。负的相机居中差值按 Java 整数除法向零截断，不用向下取整。
