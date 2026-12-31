# wiki 里讲游戏界面的几页怎么做

状态：三页、图和下面列的检查都做完了；说明还没有由另一个代理逐条核对，还没有迁进词条。wiki 本身的设计见[内置 wiki 怎么做](wiki.md)，写法见[写 wiki 的一个分类](../operations/writing-wiki.md)。

这几页告诉读者屏幕上每样东西是什么、点了会怎样。读者玩的是我们的网页版，用触摸、鼠标或键盘，所以写我们的游戏实际怎样做，不写安卓原版怎样做。

想着两种读者写：

- 第一次玩、拿着手机的人。他从头看到尾，要知道怎样走、怎样打、每个按钮是什么。
- 玩到一半，想知道某个图标是什么的人。他不知道图标叫什么，所以不能只靠按名字搜索。

## 结论

- 放三页：地牢画面、操作、窗口和菜单。首页上单独成一组，排在最前面。
- 第一页开头是一张标了编号的地牢画面，说明写在图下面的编号列表里。接着是一张列出全部图标的表，点图标到说明，给不知道名字的读者用。
- 图用脚本从真的游戏里截，存进版本库，测试核对它没有过时。小图标从游戏下载的那张大图上切，不放原版的 PNG。大图是全部原版图片拼成的一张 WebP，见[图片拼成的大图](tech-stack.md#图片拼成的大图)。
- 按键、颜色、时长和界面用词从代码里取。句子写明依据的文件，文件改了检查失败，和 wiki 现在的办法一样。

## 界面上有什么

下面各表是写页面时的依据。「和原版」一列：「同」是指和安卓原版一样，「网页版」是指原版没有或者做法不同。原版的做法见[页面和地牢界面的调研](../research/original/html-ui.md)、[窗口的调研](../research/original/html-windows.md)和[地牢画面的调研](../research/original/game-scene.md)。

### 容易写错的事

- 状态图标、生命条、消息都不是按钮。点它们等于点它们底下的地图，英雄会走过去。
- 窗口开着时游戏不停。英雄走远路时打开窗口，他接着走，甚至会下楼；窗口里的内容是打开那一刻的样子。
- 伤害数字的颜色说的是挨打以后还剩多少生命，不是这一下有多重。
- 「继续」按钮只在游戏打断了英雄时出现，例如走路时看见新的敌人。玩家自己点一下停住的，不出现。
- 指南针从画面的中心指向出口，不是从英雄指过去。拖动地图以后方向会变。
- 快捷栏自动瞄准的是看得见的敌人里第一个打得到的，不一定是最近的。上次的目标还打得到时先用它。
- 感叹号不一定表示怪物看见了你，被声音叫来时也有。
- 怪物跟丢了英雄没有标记，要用「检视」看它现在在做什么。

### 状态栏

| 部分 | 是什么，点了怎样 | 代码 | 和原版 |
|---|---|---|---|
| 头像 | 英雄现在的样子，随护甲变。生命低于四分之一时变红、滴血，死了变暗。点了打开英雄窗口；英雄不在画面里时，画面先移到他身上 | [StatusPane.tsx](/src/ui/hud/StatusPane.tsx#StatusPane)、[hud-data.ts](/src/ui/hud/hud-data.ts#portrait,avatarFrame) | 同 |
| 指南针 | 头像边上的小箭头，指向下楼的出口。看见过出口，或者读探地卷轴知道以后才出现 | [Compass.tsx](/src/ui/hud/Compass.tsx#Compass)、[hud-data.ts](/src/ui/hud/hud-data.ts#compassAngle) | 同 |
| 等级 | 头像右下角的数字 | [StatusPane.tsx](/src/ui/hud/StatusPane.tsx#StatusPane) | 同 |
| 经验条 | 屏幕最上边的细线，满了升级 | 同上 | 同 |
| 生命条 | 头像右边的红条。没有数字，数字在英雄窗口里 | 同上 | 同 |
| 状态图标 | 身上的状态，不显示还剩多久。名字在英雄窗口的「状态」一页 | [BuffIndicator.tsx](/src/ui/hud/BuffIndicator.tsx#BuffIndicator)、[BuffIcon.ts](/src/content/BuffIcon.ts#BuffIcon) | 同 |
| 层数 | 楼梯图标左边的数字，现在是第几层 | [StatusPane.tsx](/src/ui/hud/StatusPane.tsx#StatusPane) | 同 |
| 钥匙 | 钥匙图标左边的数字，身上有几把这一层的铁钥匙。别的钥匙不算，要在背包里看 | [hud.ts](/src/logic/queries/hud.ts#hud) | 同 |
| 菜单 | 设置、回主菜单、继续；开了挑战时多一项查看挑战；死了以后多出重新开局和排行榜 | [WndGame.tsx](/src/ui/windows/WndGame.tsx#WndGame) | 没有退出游戏一项 |
| 转动的圆点 | 在头像下面。英雄正在做事，工具栏变暗不能点 | [BusyIndicator.tsx](/src/ui/hud/BusyIndicator.tsx#BusyIndicator) | 同 |

### 右边的按钮

它们只在有用的时候出现，出现或内容变化时闪一下白。前三个从上往下排，没出现的不占位置。

| 按钮 | 什么时候出现，点了怎样 | 代码 | 和原版 |
|---|---|---|---|
| 红底骷髅和数字 | 看得见的敌人有几个，睡着的也算。每点一次换下一个敌人：画面移过去，它头上出现血条。点到已经有血条的那个，血条去掉 | [DangerIndicator.tsx](/src/ui/hud/DangerIndicator.tsx#DangerIndicator)、[hud-state.ts](/src/ui/hud/hud-state.ts#createHud) | 同 |
| 蓝底物品 | 脚下有东西，点了捡起或打开。箱子、坟墓、遗骸只画外面的样子，水晶箱画里面的东西 | [LootIndicator.tsx](/src/ui/hud/LootIndicator.tsx#LootIndicator)、[hud.ts](/src/logic/queries/hud.ts#hud) | 同 |
| 灰底箭头 | 接着做刚才被打断的事 | [ResumeButton.tsx](/src/ui/hud/ResumeButton.tsx#ResumeButton) | 英雄正在行动时点了没有用，原版能让他多动一次 |
| 红底怪物，在工具栏上面 | 攻击画着的那个怪物，它就在英雄旁边。几个怪物都在旁边时随机挑一个，打过谁就认准谁 | [AttackIndicator.tsx](/src/ui/hud/AttackIndicator.tsx#AttackIndicator)、[hud-data.ts](/src/ui/hud/hud-data.ts#pickTarget) | 同 |

### 工具栏

| 按钮 | 点一下 | 按住 | 代码 | 和原版 |
|---|---|---|---|---|
| 时钟，等待 | 原地过一回合 | 一直休息，到生命满了、饿坏了、挨打或者看见新的敌人为止。点地图或按 Esc 也停。休息时头上有「Zz」 | [Hero.ts](/src/logic/actors/hero/Hero.ts#rest) | 同 |
| 放大镜，搜索 | 搜身边的一圈，找出暗门、陷阱和藏着的东西，一定找得到；搜过的格子闪一下蓝色。范围随探测之戒变 | 没有作用 | [HeroSearch.ts](/src/logic/actors/hero/HeroSearch.ts#search) | 同 |
| 问号，检视 | 再点地图上的一格，看那里是什么，看一次就结束。不花回合 | 没有作用 | [cell-selection.ts](/src/ui/cell-selection.ts#createCellSelection)、[describe-cell.ts](/src/logic/queries/describe-cell.ts#describeCell) | 同 |
| 背包 | 打开背包 | 打开图鉴 | [Toolbar.tsx](/src/ui/hud/Toolbar.tsx#Toolbar) | 同 |
| 快捷栏 | 用放在里面的物品；空着或用完时，点了选一件放进去 | 换一件 | [QuickSlot.tsx](/src/ui/hud/QuickSlot.tsx#QuickSlot) | 同 |

- 金币数在变化以后盖在背包按钮上，两秒后消失。[GoldIndicator.tsx](/src/ui/hud/GoldIndicator.tsx#GoldIndicator) 捡起的东西飞进背包按钮。[PickedUpItem.tsx](/src/ui/hud/PickedUpItem.tsx#PickedUpItem)
- 快捷栏有两格。第一格在最边上；第二格在它里侧，要在游戏里的设置打开。开着但一直空着时，回主菜单或刷新页面以后再继续，它又没了，要重新打开；放了东西就还在。
- 放进去的物品只能换，不能清空。只有带默认动作的物品能放。[bag-mode.ts](/src/logic/items/bag-mode.ts#isSelectable)
- 投掷武器和法杖放在快捷栏里时：点一下开始瞄准，有打得到的敌人时格子和敌人身上都出现准星；再点一下就扔出去或施放；也可以自己点地图上的一格。没有打得到的敌人时没有准星，要自己点一格。点提示条上的叉或按 Esc 放弃。[QuickSlot.ts](/src/logic/QuickSlot.ts#QuickSlot)
- 死了以后工具栏里只有背包能点。

### 消息、提示条和横幅

| 部分 | 是什么 | 代码 | 和原版 |
|---|---|---|---|
| 消息 | 工具栏上面的几行字，新的把旧的顶掉，没有办法往回翻 | [GameLog.tsx](/src/ui/hud/GameLog.tsx#GameLog)、[log-lines.ts](/src/ui/hud/log-lines.ts#MAX_LINES) | 同 |
| 提示条 | 要点一格时出现，写着选什么，右边的叉是取消 | [Toast.tsx](/src/ui/hud/Toast.tsx#Toast) | 同 |
| 首领被击败、游戏结束的横幅，徽章 | 不挡点击。前两张是英文的图 | [Banner.tsx](/src/ui/hud/Banner.tsx#Banner)、[BadgeBanner.tsx](/src/ui/hud/BadgeBanner.tsx#BadgeBanner) | 同 |
| 横幅下面的重新开局按钮 | 用同一个职业和同样的挑战开新局 | [Hud.tsx](/src/ui/hud/Hud.tsx#Hud) | 网页版 |
| 存档没有写成、语言没有载到、有新版本的提示 | 地牢里在状态栏下面，别的页面在底部。有新版本只在标题页说 | [BottomNotices.tsx](/src/ui/BottomNotices.tsx#BottomNotices) | 网页版 |

### 地图上的标记

| 标记 | 意思 | 代码 | 和原版 |
|---|---|---|---|
| 头上的「Zz」 | 怪物睡着。英雄休息时头上也有 | [MobSprite.ts](/src/render/sprites/MobSprite.ts#MobSprite)、[HeroSprite.ts](/src/render/sprites/HeroSprite.ts#HeroSprite) | 同 |
| 头上的「!」 | 怪物刚发现英雄，或者被声音叫来。轮到它行动时消失 | [Mob.ts](/src/logic/actors/mobs/Mob.ts#notice,beckon) | 同 |
| 头上的血条 | 绿色是剩下的生命。近战打中它、朝它扔东西或用法杖、用敌人按钮点到它以后出现，一次只有一个 | [HealthIndicator.ts](/src/render/HealthIndicator.ts#HealthIndicator) | 同 |
| 黄色准星 | 快捷栏正在瞄准它 | [handle-event.ts](/src/render/scenes/handle-event.ts#handleEvent) | 同 |
| 蓝色方块 | 刚搜过的格子 | [CheckedCell.ts](/src/render/effects/CheckedCell.ts#CheckedCell) | 同 |
| 全黑 | 没去过，也不知道有什么 | [FogOfWar.ts](/src/render/FogOfWar.ts#FogOfWar) | 同 |
| 变暗 | 去过，但是现在看不见。那里有没有怪物不显示 | 同上 | 同 |
| 变暗并且发蓝 | 没去过，读探地卷轴知道的 | 同上 | 同 |

只有「Zz」和「!」两种头顶标记，见[精灵和特效的调研](../research/original/sprites-and-effects.md#通用特效)。

### 飘字和消息的颜色

头上飘起的字：

| 颜色 | 出现在什么上 |
|---|---|
| 白 | 等待时的省略号、搜索 |
| 绿 | 回复生命、得到经验、升级、好的状态 |
| 黄 | 躲开或挡住、得到金币 |
| 橙 | 挨打以后剩下的生命超过一半时的伤害，英雄和怪物都一样；粘稠刻印推迟的伤害 |
| 红 | 挨打以后剩下的生命不超过一半时的伤害，坏的状态，发狂或不再害怕的怪物，软泥怪蓄力 |

规则在 [Char.ts](/src/logic/actors/Char.ts#damage)，颜色在 [CharSprite.ts](/src/render/sprites/CharSprite.ts#CharSprite)，和原版相同。

消息也是这五种颜色：白是普通的事，绿是好事，橙是警告，红是坏事，黄是要留意的事。种类在 [GLog.ts](/src/logic/GLog.ts#GLog)。

### 怎样操作

| 想做什么 | 触摸 | 鼠标 | 键盘 | 代码 |
|---|---|---|---|---|
| 走路、攻击、捡东西、开门 | 点那一格 | 左键点那一格 | 不能。只能用工具栏和右边的按钮 | [CellSelector.ts](/src/render/scenes/CellSelector.ts#CellSelector) |
| 移动画面 | 一根手指拖 | 按住左键拖 | 不能 | 同上 |
| 缩放地图 | 两根手指 | 在游戏里的设置点加减 | 同左 | 同上、[WndSettings.tsx](/src/ui/windows/WndSettings.tsx#WndSettings) |
| 长按按钮 | 按住一秒 | 按住一秒，或者右键点 | 焦点在按钮上时 Shift 加 Enter | [interface-values.ts](/src/content/interface-values.ts#LONG_PRESS_MS)、[key-action.ts](/src/ui/widgets/key-action.ts#keyAction) |
| 停下正在做的事 | 点地图任何地方 | 同左 | Esc | [cell-selection.ts](/src/ui/cell-selection.ts#createCellSelection) |
| 关窗口 | 点窗口外面 | 同左 | Esc | [window-stack.ts](/src/ui/windows/window-stack.ts#WindowStack) |
| 打开菜单 | 菜单按钮 | 同左 | 没有事可取消时按 Esc | [game-session.ts](/src/ui/game-session.ts#createSession) |
| 打开背包 | 背包按钮 | 同左 | 键盘上的菜单键，打开的是上次看的那个包；再按一次关掉 | 同上 |
| 换到别的按钮 | | | Tab 和 Shift 加 Tab，Enter 或空格点下去；标签页用左右方向键、Home、End | [tab-keys.ts](/src/ui/widgets/tab-keys.ts#nextTab) |

- 安卓上的返回手势和返回键等于 Esc，要看浏览器支不支持，见[安卓的返回手势和返回键](../research/original/input.md#安卓的返回手势和返回键)。iPhone 上滑动返回会离开网页。
- 右键、Shift 加 Enter、Tab 是网页版才有的，其余和原版相同。
- 有长按的只有等待、背包、快捷栏三种按钮，和背包里的物品。
- 拖动或缩放以后画面不再跟着英雄，他走一步就跟回来。

点地图上的一格，英雄做什么按下面的次序定，第一条符合的算（[HeroActions.ts](/src/logic/actors/hero/HeroActions.ts#handle)，和原版相同）：

1. 炼金锅：走过去煮种子。
2. 看得见的角色：怪物就过去打，任务角色和店主就过去说话。
3. 看得见的物品：走过去捡起、买下或打开，脚下的也一样。
4. 上锁的门：走过去开锁。
5. 楼梯：走过去上楼或下楼，不再问。
6. 别的地方：走过去。没去过也不知道的地方走不到，点了不动。

英雄正在行动时，点哪里都只是停下。

### 背包和物品格

[ItemSlot.tsx](/src/ui/widgets/ItemSlot.tsx#ItemSlot) 画格子，[item-view.ts](/src/logic/queries/item-view.ts#viewOf) 决定写什么，和原版相同。

| 位置 | 内容 |
|---|---|
| 左上角 | 数量；法杖是剩下的和最多的充能，不知道剩几次时写问号；露水瓶是装了多少；钥匙是第几层的 |
| 右上角 | 武器和护甲要的力量。冒号加数字是准确的，力量不够时变红；橙色的数字加问号是没鉴定的，只是这一种的通常值 |
| 右下角 | 强化等级。正的绿色，负的红色，坏了的橙色；是零时不写 |
| 左下角三个小方块 | 耐久，绿的越少越旧。不知道等级时不画 |
| 格子的底色 | 亮一些是穿着的；紫色是没鉴定；红色是已知有诅咒 |
| 整格变淡 | 现在不能选它 |

- 前四格是武器、护甲和两枚戒指，空着时画着样子。最后一格是金币。[bag-layout.ts](/src/ui/windows/bag-layout.ts#bagSlots)
- 身上有种子包、卷轴筒、法杖套、钥匙环时，下面多出标签，点了换到那个包。
- 点物品打开物品窗口：名字的颜色和强化等级的颜色同一个意思，名字下面的条是耐久；下面的按钮是能做的事，字是黄色的那个和点快捷栏一样。[WndItem.tsx](/src/ui/windows/WndItem.tsx#WndItem)
- 按住能放进快捷栏的物品，它放进第一格，背包关掉。[game-session.ts](/src/ui/game-session.ts#createSession)

### 别的窗口

| 窗口 | 内容 | 代码 | 和原版 |
|---|---|---|---|
| 英雄 | 力量、生命、经验的数字，捡过多少金币，到过第几层；第二页是身上的状态和名字。从这里打开图鉴和日志 | [WndHero.tsx](/src/ui/windows/WndHero.tsx#WndHero) | 同 |
| 图鉴 | 全部药剂和卷轴。认识的画着样子，能点开；身上有的写着数量，点开能直接用；不认识的画问号，但是写着名字 | [WndCatalogus.tsx](/src/ui/windows/WndCatalogus.tsx#WndCatalogus)、[windows.ts](/src/logic/queries/windows.ts#catalogue) | 英雄正在行动时动作按钮没有反应 |
| 日志 | 记着井、炼金锅、花园、雕像、献祭之火和任务角色在第几层，现在这一层的是黄色。商店不记 | [WndJournal.tsx](/src/ui/windows/WndJournal.tsx#WndJournal) | 同 |
| 检视怪物 | 说明、血条、它身上的状态，最后一句是它现在在睡觉、游荡、追杀、逃跑还是平和 | [WndInfoMob.tsx](/src/ui/windows/WndInfoMob.tsx#WndInfoMob)、[AiState.ts](/src/logic/actors/mobs/AiState.ts#Sleeping,Wandering) | 同 |
| 检视别的 | 英雄自己是英雄窗口；物品、植物、地形是说明；现在看不见的地方只说地形；没去过的地方说不知道 | [describe-cell.ts](/src/logic/queries/describe-cell.ts#describeCell) | 同 |
| 游戏里的设置 | 缩放、音乐、音效、亮度、第二快捷栏、让 AI 查看和操作游戏的开关、语言 | [WndSettings.tsx](/src/ui/windows/WndSettings.tsx#WndSettings) | AI 开关和语言是网页版的 |
| 标题页的设置 | 放大界面、全屏、音乐、音效、让 AI 查看和操作游戏的开关、语言。浏览器不支持全屏时没有那一项 | 同上 | 没有横竖屏按钮，按窗口形状自动排 |

买卖、领奖、铁匠、选专精、复活这些问话的窗口写着自己要做什么，不逐个说明。它们的规则归角色和机制的页面。

### 地牢以外的页面

| 页面 | 要说的 | 代码 | 和原版 |
|---|---|---|---|
| 标题页 | 四个入口；左上角是设置和语言，右上角回网站首页 | [TitleScene.tsx](/src/ui/pages/TitleScene.tsx#TitleScene) | 语言按钮是网页版的；右上角原版是退出程序 |
| 选英雄 | 点一下选中，再点一下看这个职业的特点。每个职业各有一份存档；开新游戏会删掉这个职业现在的进度。中间的菱形是挑战，通关以后才能用；女猎手要先打败第三个首领 | [StartScene.tsx](/src/ui/pages/StartScene.tsx#StartScene) | 同 |
| 排行榜 | 每局一行，最近一局后面有光芒；点开看数据、装备和那一局得到的徽章 | [RankingsScene.tsx](/src/ui/pages/RankingsScene.tsx#RankingsScene)、[WndRanking.tsx](/src/ui/windows/WndRanking.tsx#WndRanking) | 同 |
| 徽章 | 得到的在前面，点开看说明；没得到的是灰的，点不开 | [BadgesScene.tsx](/src/ui/pages/BadgesScene.tsx#BadgesScene) | 同 |

右上角的箭头在这几页都是返回，按 Esc 也一样；标题页上按 Esc 只关窗口。

从右往左的语言里整个界面左右翻过来，地图不翻。图和文字里说「左上角」「右边」时要按语言换，见[图怎样做](#图怎样做)。

### 游戏里没有的

读者会去找，找不到会以为是自己不会用，所以在第二页末尾写一小段：

- 首领没有单独的血条，和别的怪物一样在头上。
- 状态不显示还剩几回合。
- 键盘不能让英雄走路，也没有给搜索、等待这些按钮配字母键。滚轮不能缩放地图。不支持手柄。
- 鼠标停在按钮上没有提示。
- 消息不能往回翻。

## 放几页

| 办法 | 好处 | 代价 |
|---|---|---|
| 一页 | 页内查找一次就够 | 手机上很长；查一个图标和学怎样操作混在一起 |
| **三页** | 每页回答一个问题：这是什么、怎样做、窗口里写的是什么 | 要在页之间互相链接 |
| 每个部分一页 | 地址清楚 | 每页只有一两句话，和 wiki 别的页的办法不同 |

选三页。地址照机制说明的样子分一层，页面名和锚点发布以后不改。

首页加一组「界面和操作」，排在「物品」前面；「全部页面」里也排在最前面。三页的次序就是下面的次序，每页末尾链到下一页。

### 第一页：地牢画面，`interface/screen/`

1. 标了编号的图和编号列表。每一条是名字、小图标、一两句说明。
2. 按图标找（锚点 `icons`）：一张网格，列出玩家会看到而又没有写名字的全部图标，点了到说明。身上的状态链到[状态页](wiki.md#有哪些页面)的条目，其余链到本页和第三页。
3. 地图上的标记（`marks`）。
4. 飘字的颜色（`numbers`）和消息的颜色（`message-colors`），每种颜色给一个例子，例子的字用真的颜色。

编号列表的锚点：`hero`、`compass`、`level`、`experience`、`health`、`status-icons`、`depth`、`keys`、`menu`、`enemies`、`pickup`、`resume`、`attack`、`messages`、`wait`、`search`、`examine`、`backpack`、`second-quickslot`、`quickslot`。不在图里的几样写在列表后面：`busy`、`prompt`、`gold`、`banners`。

标记的锚点：`asleep`、`alert`、`target-health`、`crosshair`、`searched`、`fog`。

### 第二页：操作，`interface/controls/`

1. 点地图会怎样（`tap`）。
2. 触摸、鼠标、键盘各怎样做（`gestures`、`mouse`、`keyboard`）。手机上一种一张小表，不用四列的大表。
3. 用快捷栏扔东西和用法杖（`aiming`）。
4. 停下、休息、接着走（`stopping`）。
5. 拖动和缩放（`camera`）。
6. 这个游戏没有的（`not-available`）。

### 第三页：窗口和菜单，`interface/windows/`

1. 背包（`bag`）和物品格上的数字、颜色（`item-slot`）。物品格画一个放大的例子，四个角各标一个编号，图标从大图上切，数字用页面文字写。
2. 物品窗口（`item`）、英雄（`hero-window`）、图鉴（`catalogue`）、日志（`journal`）、检视（`examine-window`）。
3. 菜单（`game-menu`）、设置（`settings`），每个选项一句话。
4. 标题页（`title`）、选英雄（`choose-hero`）、排行榜（`rankings`）、徽章（`badges`）。

### 不写进来的

- 打法和建议，在[已定的范围](wiki.md#范围和已定的事)之外。
- 别的页已经有的规则：每种状态的效果、力量不够会怎样、鉴定、饥饿。这里只说图标和数字是什么意思，再链过去。
- 对话的内容、故事、关于页、许可。
- 和安卓原版的对比。上面各表里的「和原版」只给写页面和核对的人看。
- 启动失败、浏览器太旧这类出错页面，它们自己写着怎样办。

### 搜索

小标题带锚点就能搜到。编号列表和标记列表里的几条不是小标题，`<li>` 写上 `data-find` 也进搜索数据，名字取里面的 `<bdi>`。各页自己的名字也进搜索数据，排在同名的小标题前面。读者会用别的词的，登记在 [aliases.ts](/src/wiki/core/aliases.ts#TOPIC_WORDS)：长按、右键、快捷键、准星、感叹号、血条、瞄准、小地图、箭头、放大。

## 图怎样做

### 比较

| 办法 | 好处 | 代价 |
|---|---|---|
| 打包时开浏览器现截 | 图总是最新 | 打包要装浏览器，变慢，开发服务器上也要等 |
| **脚本从真的游戏里截，图存进版本库，测试核对** | 图就是真的界面，打包不变；改了界面忘记重截时测试失败 | 版本库里多两张小图；改界面的人要重跑一次脚本 |
| 用大图的图块在网页里拼 | 不用另下载图 | 状态栏的拉伸、按钮的染色、数字的字体、从右往左的翻转都要另写一遍，和游戏的样式各有一份 |
| 打包时用 Node 画 | 不用浏览器，图总是最新 | 同上 |
| 手工截图 | 不用写代码 | 过时了没有人知道，换一个人截出来不一样 |

**选第二种。** 界面的位置和样子写在游戏的组件和样式表里，只有真的跑起来才是对的；另写一遍就多了一份要核对的东西。

### 怎样截

脚本 [interface-picture.ts](/scripts/wiki/interface-picture.ts) 自己开一个开发服务器，用 Playwright 在一个全新的浏览器环境里打开游戏，和现有的界面检查用同一个浏览器。平时玩的存档和设置它碰不到。重截用 `node scripts/wiki/interface-picture.ts`。

- 窗口取游戏竖屏允许的最小宽高，屏幕密度取一。这时游戏的默认倍数正好是一，一个原版像素就是图里的一个像素，图最小而且不模糊。最小宽高在 [default-zoom.ts](/src/shared/default-zoom.ts#MIN_WIDTH_P,MIN_HEIGHT_P)。
- 场面由 [interface-scene.ts](/src/ui/testing/interface-scene.ts#stageScene,interruptScene) 摆：开新局，把整层换成一间手写的小房间，放上一只相邻的怪物、一只睡着的怪物、脚下的物品、一个状态、两格快捷栏，存档，刷新页面再继续；读档以后再记上被打断的动作、让怪物头上出现血条。走一遍存档和读档，画面是按新的一层建出来的。
- 图里不留文字：消息不画，飘字和闪白放完以后才截。所以不用每种语言一张，只要从左往右（英语界面）和从右往左（阿拉伯语界面）各一张。
- 截图的同时从页面上量出每个部分的位置，和图一起存。编号放在哪一边写在 [parts.ts](/src/wiki/interface/parts.ts#PARTS)，不手写坐标。图的上面和下面各留一条空白，状态栏最上面一排和工具栏的编号放在那里，不盖住它们指的东西。
- 图存成无损 WebP：`src/wiki/interface/screen-ltr.webp`、`screen-rtl.webp`，位置存在同一目录的 `screen.json`。脚本用项目的编码器和 cwebp 最强的参数各编一次，取解出来和截图逐像素相同而且最小的。打包时改成 `assets/wiki-` 开头带哈希的名字，照 wiki 别的文件处理。

小图标和这张图无关：时钟、放大镜、骷髅、「Zz」这些从大图上切，和 wiki 别的页用同一个切图办法，坐标读 [Icons.ts](/src/content/Icons.ts#Icons) 和大图的坐标表 [atlas.ts](/src/shared/atlas.ts)。

### 页面上怎样排

- 图用 `<img>`，按整数倍放大。手机上两倍，320 像素宽的屏幕也放得下。编号是叠在图上的小方块。
- 说明是图下面的 `<ol>`，编号由列表自己给，和图上的一一对应。译文长短不影响图。
- 每条说明前面再放一次小图标，手机上往下读时不用翻回去对。
- 正文够宽时图放大三倍，和列表左右并排，图在滚动时停住。
- 点列表里或图上的编号，或者点图上的那个部分，说明、两边的编号和图上的部分一起亮起来；点别处取消。另一边不在屏幕里时才滚过去。没有脚本时只跳到说明。元素比看得见的部分长时（血条末尾是透明的），在 `parts.ts` 里用 `length` 写看得见的长度。
- 读屏软件：图的替代文字只说这是哪个画面、说明在下面的列表里；图上的编号对读屏软件隐藏，也不进 Tab 次序。列表已经说全了。
- 从右往左的语言换用另一张图，位置也用那一张的。文字里不写「左」「右」，写「挨着头像」「工具栏最边上」；一定要写方向时，中英文草稿写成占位符，按语言的方向填。
- 打印时照样有图。没有脚本时没有差别。

### 怎样知道图过时了

1. 界面测试 [wiki-picture.ui.test.tsx](/src/ui/testing/wiki-picture.ui.test.tsx) 把同一个场面摆出来，重新量每个部分的位置，和 `screen.json` 比，差了就失败，并说明要重跑哪条命令。它和现有的界面测试一起在 CI 上跑。
2. `src/ui/hud/` 下的每个组件文件，要么在 [parts.ts](/src/wiki/interface/parts.ts#HUD_COMPONENTS) 里写着是编号列表的哪几条，要么写明为什么没有。新加一个按钮而没有写说明时失败。
3. 图依据的文件（[picture.ts](/src/wiki/interface/picture.ts#PICTURE_INPUTS) 列着：状态栏、工具栏、标签的组件和样式，场面的代码，外框、状态栏、工具栏、图标几张原版图片）的内容摘要和图存在一起。摘要变了检查失败，重跑脚本，看过图以后换上新摘要。
4. 每张图有大小上限，写在 [built.ts](/scripts/wiki/built.ts) 里别的上限旁边。

不在 CI 上逐个像素比：地图里的水面和怪物在动，不同版本的浏览器画出来的字也可能不同。脚本加 `--check` 时在本机比状态栏、按钮和工具栏那几块。

打包后的检查如果规定 wiki 不带图片，要把这两张列为例外。

## 说明怎样和代码保持一致

| 哪种事实 | 怎样取 | 怎样发现过时 |
|---|---|---|
| 按钮和窗口的名字 | 用游戏自己的词条，页面上的词和玩家看到的一样 | 词条改了页面跟着改 |
| 图标 | 用 `Icons`、`BuffIcon` 和物品的图编号从大图上切 | 图标表和状态图标表里的每一项要么在「按图标找」里，要么写明为什么不列 |
| 按键 | 手写句子，依据 [browser-input.ts](/src/platform/browser-input.ts) | 文件改了检查失败 |
| 时长、行数、倍数上限、搜索花的回合 | 读代码里的常量，填进句子的占位符。句子里照旧不写数字 | 同上 |
| 颜色 | 飘字读代码里的五个颜色，消息和物品格读样式表里的变量，例子的字直接用它 | 变量改名或没有了，生成失败 |
| 设置有哪些项，菜单有哪些项 | 手写列表（[menus.ts](/src/wiki/interface/menus.ts#GAME_MENU,SETTINGS_IN_GAME,SETTINGS_TITLE)） | [界面测试](/src/ui/testing/wiki-menus.ui.test.tsx)打开真的窗口，把按钮和勾选框的名字和列表比 |
| 每种操作的结果 | 手写句子，行的编号在 [operations.ts](/src/wiki/interface/operations.ts#OPERATIONS) | [浏览器里的检查](/src/ui/testing/wiki-operations.browser.test.tsx)打开整个应用，每一行照它写的做法做一次：触摸、鼠标、键盘。有编号没有用例时失败 |
| 其余的句子 | 照[写 wiki 的一个分类](../operations/writing-wiki.md#页面和文字)写词条，`rules` 里列依据的文件，可以是 `ui/`、`render/` 下的 | 文件改了检查失败，看过句子再换摘要 |

现在 wiki 的代码不能引用 `src/ui/`，[架构骨架](boundaries.md#目录骨架)里也这样写。建议放宽成下面这样，其余照旧：

- 允许引用 `src/ui/` 各目录的 `i18n/`，里面只有文字。
- 五个飘字颜色、长按的时长、工具栏和菜单按钮在图上的位置、搜索花的回合，现在写在带画面或界面代码的文件里。先用一次不改变行为的提交，把它们移到 `src/content/` 的表里，游戏和 wiki 读同一份。
- 样式表当文本读，只取有名字的变量。

## 怎样分工

| 次序 | 做什么 | 等什么 |
|---|---|---|
| 1 | 把上面几个常量移到数据表，不改变行为 | 无 |
| 2 | 截图脚本、两张图、位置和图的测试 | 1；wiki 改用大图切图 |
| 3 | 新分类 `src/wiki/interface/`：三页的草稿和渲染、按图标找、首页的一组、搜索的别的叫法 | 1、2 |
| 4 | 操作表的浏览器测试，设置和菜单的核对 | 3 |
| 5 | 另一个代理对着真的游戏逐条核对说明 | 3 |
| 6 | 和别的草稿一起迁进 `i18n/`，译成其余语言 | 5 |

## 要请使用者决定的事

1. **放三页还是一页。** 建议三页，理由见[放几页](#放几页)。
2. **跟不跟第一次公开发布一起发。** wiki 的范围原来定好不再加内容。建议不挡发布：做完了就一起发，没做完就发布以后再加。页面名和锚点先定下来，后加不影响别的页。
3. **wiki 能不能有两张自己的图。** 已经定下 wiki 不下载原版 PNG，只用游戏的那张大图。这两张是游戏画面的截图，大图里没有。建议允许，每位读者只下载其中一张。不允许时改用大图的图块在网页里拼，要另写一份界面的排法，样子也会有出入。
4. **先做哪些语言。** 和 wiki 别的新写文字一样：定稿时先写中文和英文，现在已经译成全部 26 种语言。
5. **要不要写「游戏里没有的」那一小段。** 建议写，桌面玩家会先试滚轮和方向键。
6. **桌面操作要不要补。** 滚轮缩放、方向键走路、给工具栏配按键，原版都没有。这几页只写现在有的。建议把滚轮缩放单独立一项：设置里已经有缩放，只差接上滚轮，桌面玩家也最可能先试它。键盘走路要定的事多，以后再说。
7. **游戏里的 wiki 链接指到哪里。** 游戏菜单和标题页本来就计划加到 wiki 的链接。建议指到 wiki 首页，「界面和操作」在那里排第一；在新标签页打开，不离开这一局。

## 核对时发现的游戏问题

都没有改。改掉一条就从这里删掉一条，并核对说明里有没有提到它。

- 死了以后「继续」按钮如果还在，看上去照样能点，点了没有反应。原版也留着它。
- 状态很多、屏幕又窄时，图标排到菜单按钮底下，再多就出了屏幕。原版也这样。

图鉴写出不认识的药剂和卷轴的真名，「不，返回主菜单」其实只关窗口，这两条是原版的问题，已经记在[原版行为的问题汇总](../research/original/original-behavior-issues.md#只影响显示文字声音或很难碰到的)。

## 没有核对的

- 真的手机。触摸、长按、双指缩放是在桌面 Chrome 里用模拟的触摸核对的；安卓的返回手势、iPhone 的滑动返回和长按时的震动没有试。
- Safari 和 Firefox。
- 买卖、铁匠、专精、复活、护身符页和结局页没有打开看，按代码和调研写。这几页的说明不依赖它们。
- 截图脚本只试过一次性的写法：同一个场面截几次，状态栏、按钮和工具栏逐像素相同，只有地图里会动的地方不同。没有在 Linux 上试。
