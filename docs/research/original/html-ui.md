# 网页版的页面和地牢界面调研

本文覆盖两部分：地牢画布上面那一层 HTML（工具栏、快捷栏、状态栏、日志、各种指示器、提示条、横幅），和地牢以外的九个页面。最后列出逻辑要给界面哪些查询。窗口和窗口用的界面件见[网页版的窗口调研](html-windows.md)。

画布里的东西，和画面给界面的入口，见[地牢画面的调研](game-scene.md#给-html-界面用的入口)。藏在这些类里的规则见[写在窗口和场景里的规则](rules-in-windows-and-scenes.md)，这里只链接。

## 地牢界面怎样更新

原版的界面件每帧自己去读英雄和关卡，和上次记下的值比较，变了才重画。网页版换成：

1. 每帧 `GameInput.process()` 返回以后，界面调用一次 `GameQueries.hud()`，拿到一份普通数据。
2. 把它放进 Solid 的 store，只有真正变了的字段才引起重画。
3. 只有事件才有的内容（快捷栏、状态图标、瞄准、捡起、横幅）由 `notify` 触发，触发以后再调用对应的查询。

不直接读 `Dungeon.hero` 的字段：界面只能调逻辑对外公开的方法，见[哪部分可以 import 哪部分](../../architecture/boundaries.md#哪部分可以-import-哪部分)。每帧读一份小数据的开销不大，而且不会漏掉没有发事件的变化，例如中毒扣血。

位置是原版 `GameScene.create` 摆的：状态栏在最上面，工具栏在最下面，攻击按钮在工具栏右上方，日志从工具栏往上长、右边让开攻击按钮，忙碌标记在状态栏下面靠左。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#log,busy,toolbar,L208-L236) 网页版用绝对定位的几个 `<div>` 盖在画布上；空白的地方设 `pointer-events: none`，点击才能落到画布上。

状态图标和快捷栏另外在建界面时各读一次，不能只等事件：进层时不一定会发 `heroBuffsChanged` 和 `quickslotChanged`。`showSecondQuickslot` 不发事件，调用它的地方之后要自己重读 `quickslots()`。原版的这两个部件建出来时就读一次。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primary:54-57,secondary:59-62) [BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#layout)

## 状态栏 StatusPane

[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#StatusPane,createChildren:69-131,layout:134-159,update)

| 部分 | 内容 | 数据 |
|---|---|---|
| 头像 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#shield,avatar,blood,lastTier) | 按职业和护甲阶数换图。生命是 0 时变暗；低于四分之一时变红，并且滴血 | `hud()` |
| 生命条 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#hp) | 宽度是生命的比例 | `hud()` |
| 经验条 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#exp) | 横贯整个屏幕宽 | `hud()` |
| 等级 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#lastLvl,level) | 升级时放一圈星星，刚打开时不放 | `hud()` |
| 层数、钥匙 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#depth,lastKeys,keys) | 层数在打开时定下；钥匙是本层的铁钥匙数 | `hud()` |
| 状态图标 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#buffs) | 见[下面](#状态图标-buffindicator) | `heroBuffs()` |
| 指南针 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#compass) | 见[下面](#指南针-compass) | |
| 右边一列标签 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#danger,loot,resume,tagDanger,tagLoot,tagResume,layoutTags) | 危险、捡东西、继续，从上往下排，没出现的不占位置 | |
| 菜单按钮 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#btnMenu,MenuButton,image,createChildren:256-261,layout:264-269,onTouchDown,onTouchUp,onClick:283-285) | 打开[菜单](html-windows.md#菜单-wndgame) | |

- 点头像：英雄不在镜头里就先移过去，用画面的 `focusHeroIfHidden()`，再打开英雄窗口。[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#L74-L83) 不要求英雄准备好。
- 打开状态栏时数一遍铁钥匙，这是规则，已经归进入一层的结算，见[到达以后的结算](rules-in-windows-and-scenes.md#到达以后的结算)。
- 滴血和升级的星星用 CSS 动画代替，不另开画布，在 [status-particles.tsx](/src/ui/hud/status-particles.tsx)。血滴的大小、颜色、下落、淡入和出现的间隔照原版 [BloodParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/BloodParticle.java#BloodParticle,reset,update)，星星的个数、速度、下落、大小和透明度照原版 [Speck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Speck.java#reset,update)。和原版的差别：
  - 原版每滴血从头像里随机一个不透明的像素出来，网页版轮流从固定的 8 个点出来。
  - 浏览器开了「减少动态效果」时，不画血滴和星星，见[减少动态效果](#减少动态效果)。
- 低于四分之一时头像是固定的一层红（`0xcc0000`，40%），生命条和经验条用原版的 `hp_bar.png`、`exp_bar.png` 横向拉伸。[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#update,hp,exp)

### 减少动态效果

原版没有这个设置。浏览器开了「减少动态效果」时，地牢界面里停掉这些：

- 低血量的血滴和升级的星星不画。
- 忙碌图标不转，仍然显示。
- 物品的发光不闪，固定在一半的颜色上。
- 徽章横幅上的星光不画。

下面这些只出现一下，用来告诉玩家发生了什么，仍然保留：消失的状态图标放大淡出、标签出现时闪一下白、金币数淡出、捡起的物品飞向背包按钮、首领死亡和游戏结束的横幅、徽章横幅。

### 状态图标 BuffIndicator

- 32 种图标的编号，`NONE` 表示不显示。[BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#BuffIndicator,NONE,MIND_VISION,LEVITATION,FIRE,POISON,PARALYSIS,HUNGER,STARVATION,SLOW,OOZE,AMOK,TERROR,ROOTS,INVISIBLE,SHADOWS,WEAKNESS,FROST,BLINDNESS,COMBO,FURY,HEALING,ARMOR,HEART,LIGHT,CRIPPLE,BARKSKIN,IMMUNITY,BLEEDING,MARK,DEFERRED,VERTIGO,RAGE,SACRIFICE) 编号归内容数据，规则类的 `icon()` 要返回它。
- 一排小图标，按身上状态的次序。[BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#SIZE,texture,film,icons,ch,BuffIndicator,createChildren,layout) 消失的图标原地放大并淡出。两个状态用同一个图标时会画两个，但按编号只记一个，去掉其中一个不放淡出动画。
- 收到 `heroBuffsChanged` 才更新，不是每帧读。[BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#heroInstance,destroy,refreshHero) 怪物窗口里也用它，打开时画一次。

### 指南针 Compass

指向出口，出口那一格去过或画出来以后才出现，出现以后不再隐藏。[Compass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Compass.java#Compass,RAD_2_G,RADIUS,cell,cellCenter,lastScroll,update) 方向从镜头中心算到出口，镜头动了才重算。镜头中心用画面的 `cameraCenter()`，出口和是否知道由 `hud()` 给。

### 标签 Tag

四个按钮共用的底：给定颜色，出现或内容变化时先变白再退回原色。[Tag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Tag.java#Tag,r,g,b,bg,lightness,createChildren,layout,flash,update) 用 CSS 动画，每次闪都要重新开始放。原版给整张外框染色，网页版在启动切图时按三种标签色把外框染好（[chrome-patches.ts](/src/ui/widgets/chrome-patches.ts)）。

| 标签 | 什么时候出现 | 点了做什么 |
|---|---|---|
| 危险 [DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#DangerIndicator,COLOR,number,icon,lastNumber,createChildren,layout,placeNumber,update) | 英雄活着，看得见的敌人多于 0。显示个数，个数变了就闪 | 依次轮到下一个敌人；它已经是血条的目标就取消目标，否则设成目标；镜头停止跟随并移过去 [DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#enemyIndex,onClick) |
| 捡东西 [LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#LootIndicator,slot,lastItem,lastQuantity,createChildren,layout,update) | 脚下有不是隐藏的物品堆。英雄没准备好时保持原样，但变淡不能点 | `tapCell(英雄自己的格子)` |
| 继续 [ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#ResumeButton,icon,createChildren,layout,update) | 有被打断的动作 | `resume()` [ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#onClick) |
| 攻击 [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#AttackIndicator,ENABLED,DISABLED,instance,sprite,createChildren,layout,updateImage,visible) | 有相邻的目标 | `tapCell(目标的格子)` [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#onClick) |

- 危险标签的镜头和血条用画面的 `focusOnChar`、`setTargetChar`、`targetChar`。轮到第几个由界面记，敌人变少了也不从头数，所以取的时候要对个数取余。
- 捡东西：箱子、宝箱怪、上锁的箱子、坟墓、遗骸只显示外面的样子；**水晶箱显示的是里面的东西**。物品或数量变了就闪。

**攻击按钮的目标**由界面挑，[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#lastTarget,candidates,checkEnemies) 规则见[工具栏和几个按钮](rules-in-windows-and-scenes.md#工具栏和几个按钮)。

1. 收到 `heroTurn`：取 `adjacentEnemies()`。原来的目标还在里面就不变；不在就用**界面自己的随机数**挑一个，换图并闪；没有就隐藏。这时才变成可以点。
2. 收到 `target`，`by` 是 `attack`：目标改成事件里的角色，换图。[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#target,updateState)
3. 英雄没准备好就变淡不能点，死了就隐藏。[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#update,enabled,enable) 重新准备好时要等下一次 `heroTurn` 才能点。

目标跨楼层保留在静态字段里。角色编号在同一次页面运行里不重复，所以网页版可以直接保留编号，下一次 `heroTurn` 自然会换掉。

## 工具栏 Toolbar

[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#Toolbar,btnWait,btnSearch,btnInfo,btnInventory,btnQuick1,btnQuick2,instance,createChildren:71-126,layout:129-140,Tool,BGCOLOR,base,createChildren:247-252,layout:255-260,onTouchDown,onTouchUp,enable:276-285)

| 按钮 | 点 | 长按 |
|---|---|---|
| 等待 | `rest(false)` | `rest(true)` |
| 搜索 | `search()` | |
| 查看 | 开始[查看](#查看一格) | |
| 背包 | 打开[背包](html-windows.md#背包-wndbag)，范围是全部 | 打开[图鉴](html-windows.md#图鉴-wndcatalogus) |
| 快捷栏两格 | 见[快捷栏](#快捷栏) | 选物品 |

- 英雄没准备好时全部变暗不能点，死了以后只有背包能点。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#lastEnabled,update:143-159)
- 第二格不一定显示。显示时背包按钮往左让。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#secondQuickslot:167-169,secondQuickslot:171-176) 显不显示的规则见[两边各实现什么](logic-to-view-calls.md#两边各实现什么)。
- 捡起物品时，物品的图从左上方飞进背包按钮并缩小，0.2 秒。连着捡时后一件顶掉前一件。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#pickedUp,pickup,PickedUpItem,DISTANCE,DURATION,dstX,dstY,left,reset,update:358-374) 由 `pickedUp` 事件触发，用 CSS 动画。
- 金币数在变化后显示两秒，后一秒淡出，叠在背包按钮上。[GoldIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GoldIndicator.java#GoldIndicator,TIME,lastValue,tf,time,createChildren,layout,update) 数字水平居中，贴着按钮的底边。每次建地牢界面时上次的值从 0 开始，所以有金币时一进来就显示一次。

### 点到的格子给谁

画面把点到的格子一律交给界面的 `onCell`，点在地图外时是 -1。界面按下面的次序决定用途：

| 现在的状态 | 做什么 | 格子是 -1 时 |
|---|---|---|
| 正在查看，英雄准备好了 | 结束查看，打开对应的窗口 | 结束查看，不打开窗口 |
| 正在查看，英雄没准备好（休息、走长路、已死） | 结束查看，`cancel()`，不打开窗口 | 同左 |
| 逻辑正在问格子 | 收起提示条，`answer(编号, { cell })` | 收起提示条，`answer(编号, null)` |
| 都不是 | `tapCell(格子)` | `cancel()` |

「正在查看」和「逻辑正在问格子」不会同时成立，因为开始其中一个就会结束另一个。

查看途中英雄没准备好时，返回键和提示条的关闭按钮同样结束查看并调用 `cancel()`。原版把 `enabled` 设为英雄有没有准备好，为假时点一格走的是 `GameScene.cancel()`。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#select) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update,cancel)

### 查看一格

1. 如果逻辑正在问格子，先用 `null` 回答。
2. 界面记下「正在查看」，显示提示条。提示条盖在日志、攻击按钮和工具栏上面。提示条的上沿固定在屏幕底往上 60 个原版像素处，不挤开日志和攻击按钮。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#prompt:433-434)这个状态只在界面里，画面和逻辑都不知道。
3. 收到格子以后调用 `GameQueries.describeCell(格子)`，按结果打开窗口。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer,onSelect,prompt)
4. 收到任何 `ask`，或者英雄的 `idle` 事件，就结束查看，收起提示条。

### 快捷栏

[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#QuickSlot,TXT_SELECT_ITEM,primary:39-39,secondary:40-40,itemInSlot,slot,crossB,createChildren,layout) 外面的工具按钮只提供底图和位置。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#QuickslotTool,slot,createChildren:302-307,layout:310-313,enable:316-319)

- 钥匙的 `status()` 末尾是字符 `\u007F`，原版的位图字体把它画成一个图形。界面显示前换成[由原版字体图生成的字体](../../architecture/tech-stack.md#界面文字用的字体)里的 `\uE000`。
- 里面是一个物品格。物品能用（有数量，并且在身上）时，点它调用 `tapQuickslot`；空的、用完的、不在身上的，点了打开选物品的窗口，范围是 `quickslot`，选好以后调用 `setQuickslot`。长按总是打开选物品的窗口。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#onClick:125-127,onLongClick:130-133,onSelect,L81-L103) 用完的格子变淡，但点击会落到外面那层按钮上，所以仍然有反应。
- 按下能用的格子时只把物品图标提白（`lightness(0.7)`），三个角的文字不变。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#createChildren)
- 能不能用除了在 `quickslotChanged` 时更新，英雄每次从没准备好变成准备好时也要重读：原版这时给每个工具按钮调用 `enable`，快捷栏跟着重算。只靠事件的话，事件发出时装备可能还没放到位。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#update,enable:316-319)
- 工具按钮和快捷栏的底框不能点时盖一层 `0x7B8073`、70%。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#BGCOLOR,enable:276-285)
- 工具栏不能点时两格都不能点。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#enable,enableSlot)
- 内容在 `quickslotChanged` 时更新。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primary:54-57,secondary:59-62,item,refresh)
- 瞄准时格子上叠一个准星，由 `aim` 事件开关；目标身上的准星由画布画。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#crossM,targeting,cancel)
- 找目标、存取、整理都归逻辑，见[快捷栏](rules-in-windows-and-scenes.md#快捷栏)。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#lastTarget,primaryValue,secondaryValue,select,useTargeting,target,QUICKSLOT1,QUICKSLOT2,save:258-272,save:274-281,restore:283-302,restore:304-311,compress,destroy)

## 日志 GameLog

[GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#GameLog,MAX_LINES,PUNCTUATION,lastEntry,lastColor,entries,recreateLines,layout,destroy) 监听 `GLog.update`，种类和文本分开给，见[文字日志调研](log-and-text.md)。每条消息：[GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#onSignal)

1. 首字母大写；结尾不是标点或空格就补一个句点。
2. 颜色按种类取，和飘字的五种颜色相同，强调用的是中性的那种。
3. 上一段还没断开、颜色相同、不到三行，就接在它后面，用空格隔开；否则另起一段。
4. 总行数超过三行，就从最旧的一段开始整段去掉。

- 英雄准备好、没有麻痹的每一帧都断开，所以每个回合的消息另起一段。[GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#newLine) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update) 网页版在每帧 `hud()` 以后做。
- 监听者只在地牢界面存在时登记，要在 `enterLevel()` 之前登记好，进层的几条消息在那里面发出。
- 段落跨楼层保留，开新局和读档时清空。[GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#Entry,text,color,wipe)
- 行数取决于宽度和字体。HTML 里要量：渲染以后用元素高度除以行高。字体是[由原版字体图生成的字体](../../architecture/tech-stack.md#界面文字用的字体)，一般在启动时载好，量到的就是实际的行数。字体超时以后才载到时，已经在屏幕上的段落按系统字体数的行数不会马上重算，可能超过三行，到下一条消息进来时按新字体重新数。

## 选格子的提示

收到 `cell` 问题，或者界面开始查看时，在屏幕下方显示一条带关闭按钮的文字。[Toast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toast.java#Toast,MARGIN_HOR,MARGIN_VER,bg,close,text:33-33,createChildren,layout,text:78-81,onClose) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#prompt)

- 同时只有一条，新的顶掉旧的。
- 点关闭：正在查看就结束查看；逻辑在问就调用 `GameInput.cancel()`。原版的关闭按钮走的也是「取消」，会先看英雄有没有正在做的动作，见[点格子和取消](rules-in-windows-and-scenes.md#点格子和取消)。
- 界面自己回答以后收起提示；收到 `withdraw` 也收起。

## 忙碌标记和横幅

- 忙碌标记：英雄活着但没准备好时，左上角一个转圈的图标。[BusyIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BusyIndicator.java#BusyIndicator,update) 数据来自 `hud()`。
- 首领被击败、游戏结束的横幅：从一种颜色淡入，停一段时间，再淡出。游戏结束的横幅不淡出。[Banner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Banner.java#Banner,State,FADE_IN,STATIC,FADE_OUT,state,time,color,fadeTime,showTime,show:47-56,show:58-60,update) 由 `bossSlain`、`gameOver` 触发，声音一起放。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#showBanner,gameOver,bossSlain) 横幅不挡点击。
- 横幅的图从一张图里切，标题页和选职业页的标题也在里面。[BannerSprites.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BannerSprites.java#BannerSprites,Type,PIXEL_DUNGEON,BOSS_SLAIN,GAME_OVER,SELECT_YOUR_HERO,PIXEL_DUNGEON_SIGNS,get)
- 得到徽章：图标从很大缩小并淡入，停一秒，淡出，有声音，停住时闪一下星光。后一个顶掉前一个。[BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#BadgeBanner,State,FADE_IN,STATIC,FADE_OUT,state,DEFAULT_SCALE,FADE_IN_TIME,STATIC_TIME,FADE_OUT_TIME,index,time,atlas,current,update,kill,show,image) 由 `badge` 事件触发，在地牢和结局页都可能出现，所以放在页面的外层，不属于某一页。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#showBadge)
- 窗口用 `showModal()`，进浏览器的顶层，普通元素不管 `z-index` 多大都会被它盖住，原版的横幅和徽章却显示在已经开着的窗口上面。所以每个横幅出现时各放进一个新的 `popover="manual"` 外层并调用 `showPopover()`；之后打开的窗口盖住它，和原版后加进场景的画在上面一样。
- 星光在图标的哪一点上，按图标编号查表。[BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#highlight) 徽章页和徽章窗口也用这张表。它是内容数据。

## 按键

地牢里没有窗口开着时：返回键先 `cancel()`，返回假就打开菜单；正在查看时先结束查看。菜单键在英雄准备好时打开背包。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#onBackPressed,onMenuPressed) 有窗口时按键都归窗口。

## 离开和存档由谁调用

- 收到 `leave` 只记下来，下一帧开头、处理触摸之前，由界面调用 `closeLevel()`，再停掉每帧的循环并销毁画面。去向是 `surface` 时，`closeLevel()` 之前先调用 `reachSurface()`。
- 调用 `closeLevel()` 的同时，界面收起全部窗口和提示条，结束「正在查看」，去掉快捷栏的准星，都不回答任何问题。英雄走向楼梯时可以开着英雄窗口换层，留下的窗口会带进下一层；原版换场景时这些东西随场景一起销毁。
- 切到后台时的 `save()` 由画面的 `GameScene.pause` 调用，界面不再调一次。界面只在从菜单回主菜单时调用 `save()`。
- 开新局和读档要用的 `startGame`、`loadGame` 由过场页调用。

## 地牢以外的页面

页面之间怎样切换，由 `src/ui/` 里一个信号记着现在是哪一页。原版有两种切换：菜单类页面之间直接换，其余从黑色淡入一秒。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#noFade,fadeIn:252-258) [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#switchNoFade) 网页版用 CSS 做淡入：和原版一样在整个窗口上盖一层黑色，一秒里变透明。页面本身的透明度不动，页面里的加法混合在淡入期间才能照常加到拱门上。哪次换页要淡入由 `src/ui/pages/navigation.ts` 的 `fadesIn` 决定。介绍页是例外：它的故事窗口是模态对话框，黑色盖层盖不到，改成让窗口自己从透明变出来。系统开了「减少动态效果」时不淡入。

共用的装饰：

- 背景是两层拱门图案，慢慢往上滚，前面一层快一倍，位置跨页面保留；结局页往反方向滚。[Archs.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Archs.java#Archs,SCROLL_SPEED,arcsBg,arcsFg,offsB,offsF,reversed,createChildren,layout,update) 用平铺的背景图加 CSS 动画，放在页面外层，换页时不重建，位置自然接得上。
- 右上角的退出按钮：在标题页退出程序，在别的页回标题页。[ExitButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ExitButton.java#ExitButton,image,createChildren,layout,onTouchDown,onTouchUp,onClick) 网页版里它在标题页回网站首页：先等存档写完（见 [TitleExit.tsx](/src/ui/pages/TitleExit.tsx)），写不成时问玩家留下还是仍然离开。
- 光芒（关于页、护身符页、排行榜最近一局）用 CSS 画的旋转图案代替，形状近似就行。

| 页面 | 音乐 | 返回键 |
|---|---|---|
| 标题 | 主题曲 | 不做事。原版是退出程序 |
| 选职业、关于 | 接着放 | 回标题 |
| 排行榜、徽章 | 主题曲 | 回标题 |
| 介绍 | 接着放 | 关故事窗口，等于继续 |
| 过场 | 接着放，见正文 | 没有作用 |
| 护身符 | 接着放 | 等于选留下 |
| 结局 | 欢快的曲子 | 没有作用 |

### 标题页 TitleScene

- 标题图、会明暗变化的符号、两支火把、四个大按钮（开始、排行榜、徽章、关于）、版本号、左上角的设置按钮。[TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#TitleScene,TXT_PLAY,TXT_HIGHSCORES,TXT_BADGES,TXT_ABOUT,create,placeTorch,DashboardItem,SIZE,IMAGE_SIZE,image,label,createChildren,layout,onTouchDown,onTouchUp) 设置按钮打开标题页那一版[设置](html-windows.md#设置-wndsettings)。[PrefsButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/PrefsButton.java#PrefsButton,image,createChildren,layout,onTouchDown,onTouchUp,onClick)
- 语言按钮后面到内置 wiki 首页的链接是原版没有的，见[游戏到 wiki 的链接](../../architecture/wiki.md#游戏到-wiki-的链接)。
- 四个按钮横屏排一行，竖屏排两行两列。
- 火把是画布上的粒子效果，归画面的 `Fireball`。网页版用一块只盖住标题图周围的小画布，经画图接口画，底是黑色，用 `mix-blend-mode: plus-lighter` 加到页面上；离开标题页时停掉。系统开了减少动态效果，或者画布画不起来时，显示静止的图。光晕、火焰、火星和它们的参数见 [Fireball.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Fireball.java#createChildren,layout,update,draw)。
- 数据只有版本号。

### 选职业页 StartScene

规则见[选职业页](rules-in-windows-and-scenes.md#选职业页)。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#StartScene,BUTTON_HEIGHT,GAP,WIDTH_P,HEIGHT_P,WIDTH_L,HEIGHT_L,shields,buttonX,buttonY,btnLoad,btnNewGame,huntressUnlocked,unlock,curClass,create,destroy)

- **四个职业的头像**：选中的亮，别的暗；切换时旧的慢慢变暗。解锁了专精的，名字颜色不同。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#ClassShield,MIN_BRIGHTNESS,BASIC_NORMAL,BASIC_HIGHLIGHTED,MASTERY_NORMAL,MASTERY_HIGHLIGHTED,WIDTH,HEIGHT,SCALE,cl,avatar,name,emitter,brightness,normal,highlighted,createChildren:411-423,layout:426-435,update,highlight,updateBrightness) **按下时**就切换，不等松开，还会冒一阵光。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onTouchDown:438-445) 再按已经选中的打开[职业窗口](html-windows.md#职业-wndclass)。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#updateClass)
- **两个按钮**：没有存档时只有「新游戏」，占满一行；有存档时是「继续」和「新游戏」，下面各有一行小字：层数和等级，开了挑战的颜色不同；以及「会删掉现在的进度」。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#TXT_LOAD,TXT_NEW,TXT_ERASE,TXT_DPTH_LVL,GameButton,SECONDARY_COLOR_N,SECONDARY_COLOR_H,secondary:323-323,createChildren:332-337,layout:340-351,secondary:353-358)
- **没解锁的女猎手**：两个按钮都不出现，换成一句怎样解锁。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#TXT_UNLOCK)
- **挑战按钮**：图标表示有没有开；没有胜利徽章时变淡，点了说明怎样解锁；有就打开[挑战窗口](html-windows.md#挑战-wndchallenges)，关掉以后换图标。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#TXT_WIN_THE_GAME,ChallengeButton,image,createChildren:490-496,layout:499-505,onClick:508-520,onTouchDown:523-525)
- **新游戏**：有存档就先确认。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#TXT_REALLY,TXT_WARNING,TXT_YES,TXT_NO) 确认以后，第一次玩去介绍页，否则去过场页，由过场页调用 `startGame(职业, 设置里的挑战, false)`。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#startNewGame) 「否」只关窗口，虽然文字写的是回主菜单。
- **继续**：去过场页，调用 `loadGame(职业)`。
- 返回键回标题页。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onBackPressed:314-316)
- 数据：`savedGame(职业)`、`isBadgeUnlocked`、`classInfo(职业)`；上次玩的职业、挑战、看没看过介绍来自设置。

### 介绍页 IntroScene

黑底，只有一个故事窗口，关掉就去过场页开新局。[IntroScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/IntroScene.java#IntroScene,TEXT,create) 文字是内容数据。

### 过场页 InterlevelScene

规则见[换层](rules-in-windows-and-scenes.md#换层)，界面这边的步骤见[离开和进入一层](logic-to-view-calls.md#离开和进入一层)。

- 屏幕中间一句话，按换层的方式选。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#InterlevelScene,TXT_DESCENDING,TXT_ASCENDING,TXT_LOADING,TXT_RESURRECTING,TXT_RETURNING,TXT_FALLING,message,create) 网页版由界面按 `leave` 的去向，或者自己要做的是开局还是读档来选。
- 文字用 0.3 秒淡入，等另一个线程做完，再用 0.3 秒淡出，然后进地牢。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#TIME_TO_FADE,Phase,FADE_IN,STATIC,FADE_OUT,phase,timeLeft,thread,update) 网页版的换层是同步的，会占住页面一小会儿，所以次序是：显示文字，等淡入放完并且浏览器画出一帧，调用 `changeLevel()` 等三个方法之一，载入图片，淡出，建地牢画面。
- 读档，或者到的是第一层时，淡出的同时把音乐关小，因为地牢要换曲子。
- 出错时弹出错窗口，关掉以后去选职业页。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#ERR_FILE_NOT_FOUND,ERR_GENERIC,error) 两种文字分别是文件不存在和别的错误；网页版分不出来时用后一种就行。控制台里要写出完整的错误。
- 返回键没有作用。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#onBackPressed:297-299)
- 其余成员是规则，归逻辑。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#Mode,DESCEND,ASCEND,CONTINUE,RESURRECT,RETURN,FALL,NONE,mode,returnDepth,returnPos,noStory,fallIntoPit,descend,fall,ascend,returnTo,restore,resurrect)

### 排行榜页 RankingsScene

- 标题，每局一行：名次、墓碑或护身符的图、死因或胜利的文字、职业图标。胜利的行颜色不同，最近一局后面有光芒。[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#RankingsScene,DEFAULT_COLOR,TXT_TITLE,ROW_HEIGHT_L,ROW_HEIGHT_P,MAX_ROW_WIDTH,GAP:54-54,archs,create,Record,GAP:151-151,TEXT_WIN,TEXT_LOSE,FLARE_WIN,FLARE_LOSE,rec,shield,flare,position,desc,classIcon,createChildren,layout)
- 局数达到榜的上限时，下面写胜局数和总局数；一局都没有时写一句话。[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#TXT_TOTAL,TXT_NO_GAMES)
- 点一行：有文件就打开[那一局](html-windows.md#排行榜的一条记录-wndranking)，没有就弹出错窗口。[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#TXT_NO_INFO,onClick)
- 返回键回标题页。[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#onBackPressed)
- 数据：`rankings()`；打开一局调用 `openRanking(文件名)`。

### 徽章页 BadgesScene

- 一个方阵，先放得到的徽章，其余放锁着的图，行数、列数按屏幕算。[BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#BadgesScene,TXT_TITLE,create,BadgeButton,badge,icon,layout) 用 CSS grid。
- 得到的徽章随机闪星光，平均每十秒一次。[BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#update) 锁着的按钮 `active` 是假，不更新，所以不闪。
- 点一个打开[徽章窗口](html-windows.md#徽章-wndbadge-和-badgeslist)。[BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#onClick) 返回键回标题页，离开时保存徽章。[BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#onBackPressed,destroy)
- 数据：`badges('global')`。
- 重新读徽章的回调没有人调用，不移植，见 [Dungeon 和 Badges 调研](dungeon-and-badges.md#画面和界面的调用)。[BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#L100-L107) [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#L232-L239)

### 关于页 AboutScene

作者和灵感来源的文字、一个官网链接、图标和光芒。[AboutScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AboutScene.java#AboutScene,TXT,LNK,create,onBackPressed) 链接用 `<a target="_blank" rel="noopener">`。

### 护身符页 AmuletScene

- 护身符的图、光芒、隔一段时间闪一下的星星；第一次捡到时还有一段话。[AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#AmuletScene,WIDTH,BTN_HEIGHT,SMALL_GAP,LARGE_GAP,TXT,noText,amulet,create,timer,update) 有没有这段话由 `leave` 事件的 `noText` 给。
- 选结束：`endWithAmulet()`，再去标题页或排行榜页；选留下，或者按返回键：去过场页，`loadGame(职业)`。[AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#TXT_EXIT,TXT_STAY,onBackPressed) 规则见[护身符页和结局页](rules-in-windows-and-scenes.md#护身符页和结局页)。
- `leave` 事件的 `noText` 是真时，选结束以后去标题页，否则去排行榜页。
- `endWithAmulet()` 在 `closeLevel()` 之后调用，这一步新得到的徽章照样发 `badge` 事件。界面只放徽章声，不显示横幅：原版把横幅加在马上被换掉的护身符页上，玩家只听得到声音。
- 数据：现在这一局的职业。

### 结局页 SurfaceScene

- 一个带框的小窗，里面是天空、星星、云、随风摆的草、英雄和宠物；点整片天空的任何地方宠物都会跳。[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#SurfaceScene,FRAME_WIDTH,FRAME_HEIGHT,FRAME_MARGIN_TOP,FRAME_MARGIN_X,BUTTON_HEIGHT,SKY_WIDTH,SKY_HEIGHT,NSTARS,NCLOUDS,viewport,create) 白天和夜里样子不同，由夜间标记决定，星星只有夜里有。
- 下面一个「Game Over」按钮，回标题页。返回键没有作用。[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#onBackPressed)
- 进来时给走出地牢的徽章，第一次得到时这一页上有横幅和声音；离开时保存徽章。网页版由 `reachSurface()` 做，见[缺的方法](#gamequeries-还缺哪些查询)。[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#destroy)

**建议：小窗里的画归画面，用一张单独的小画布；外框、按钮、页面归界面。** 里面的东西是：渐变的天空，[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#Sky,day,night,texture,verticesBuffer,draw) 飘动的云，[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#Cloud,lastIndex,update:290-297) 英雄的头像，[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#Avatar,WIDTH:302-302,HEIGHT:303-303) 逐帧动画的宠物，[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#Pet,idle,jump:314-314,jump:332-334,onComplete) 每帧随机摆动、带斜切的草。[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#GrassPatch,WIDTH:346-346,HEIGHT:347-347,tx,ty,a,angle,forward,update:370-379,updateMatrix)

- 理由：这些全是精灵、逐帧动画和每帧更新的随机运动，画布的场景树里已经有现成的类；用 CSS 写要另做一套，而且草的摆动是随机的，写不成固定的关键帧。
- 代价：场景树要多支持斜切，它只有这里用。画布的主循环也要能在地牢以外启动。
- 接口很小：建的时候给职业和是不是夜里，点击时调用一个方法让宠物跳，离开时销毁。

## GameQueries 还缺哪些查询

现在只有 `isSelectable` 和 `verifyReforge`。下面都返回普通数据的副本，不改变规则的状态，也不取随机数。名字可以再调整。

```ts
interface ItemView {
  readonly ref: ItemRef;
  readonly look: ItemLook;
  readonly name: string;              // toString()，带等级和数量
  readonly plainName: string;         // name()，不带等级和数量，排行榜第二页用，类型定义在 `src/logic/queries/item-view.ts`
  readonly topLeft: string | null;    // status()
  readonly strength: { readonly text: string; readonly tone: 'normal' | 'degraded' | 'warning' } | null;
  readonly level: { readonly text: string; readonly tone: 'upgraded' | 'warning' | 'degraded' } | null;
  readonly equipped: boolean;
  readonly mark: 'cursed' | 'unidentified' | null;    // 背包格子的底色
  readonly durability: number | null; // 0 到 1，能升级并且等级已知才有，不看英雄死活
  readonly hasDefaultAction: boolean;
}
interface ItemDetails {
  readonly item: ItemView;
  readonly titleTone: 'normal' | 'degraded' | 'upgraded' | 'broken';
  readonly info: string;
  readonly actions: readonly string[];  // 英雄死了就是空的
  readonly defaultAction: string | null;
}
```

| 查询 | 给谁用 | 内容 |
|---|---|---|
| `hud()` | 状态栏、工具栏、标签、日志，每帧 | 生命、上限、经验、升级要的经验、等级、职业、护甲阶数、层数、本层铁钥匙、现在的金币；活着吗、准备好了吗、麻痹了吗；看得见几个敌人；有没有被打断的动作；英雄的格子；脚下的物品堆显示什么；出口的格子和是否知道 |
| `heroBuffs()` | 状态图标、英雄窗口 | 每种状态的图标编号和名字，不含没有图标的 |
| `adjacentEnemies()` | 攻击按钮 | 看得见又相邻的敌人：角色编号、外观、格子，按 `visibleEnemies` 的次序 |
| `visibleEnemy(第几个)` | 危险标签 | 角色编号，按个数取余；没有时返回 `null` |
| `quickslots()` | 快捷栏 | 两格各自的 `ItemView`、能不能用；第二格显不显示 |
| `bags()` | 背包窗口 | 四件装备；身上的每个包：种类、名字、容量、里面的 `ItemView`；金币 |
| `itemDetails(编号)` | 物品窗口 | `ItemDetails`；编号失效时返回 `null` |
| `describeCell(格子)` | 查看 | 卖的东西另带价格（`trade.ts` 的 `buyPrice`）；按[查看一格的次序](rules-in-windows-and-scenes.md#工具栏和几个按钮)判断好，返回一种：不知道、地形、英雄、怪物、物品堆、卖的东西、植物，各带图、标题、正文；物品堆和卖的东西另带标题颜色 `titleTone`；怪物另带血的比例和状态图标 |
| `heroSheet()` | 英雄窗口 | 等级、职业名、力量、生命、经验、累计金币、最深层数 |
| `catalogue('potions' 或 'scrolls')` | 图鉴 | 每种：认识吗、图、名字、说明 |
| `journal()` | 日志簿 | 排好的副本：文字、层数、是不是当前层 |
| `currentGame()` | 菜单、护身符页、结局页 | 职业、挑战、活着吗、是不是夜里 |
| `savedGame(职业)` | 选职业页 | 层数、等级、有没有开挑战；没有存档时是 `null` |
| `classInfo(职业)` | 选职业页、职业窗口 | 名字、特点、专精徽章解锁了没有、专精的说明 |
| `isBadgeUnlocked(徽章)`、`badges('global' 或 'local')` | 选职业页、徽章页 | |
| `rankings()` | 排行榜页 | 记录列表、最近一局的位置、局数、胜局数、要不要显示总计 |

有几样数据逻辑里已经有现成的来源，查询只做转换：`GamesInProgress.check`、`Rankings.load` 和 `Rankings.records`、`Badges.filtered` 和 `Badges.isUnlocked`。文字日志不走查询和 `notify`，界面在 `GLog.update` 上登记监听者。

有几处要注意：

- `hud()` 里「脚下的物品堆」要和原版一样，不隐藏水晶箱里的东西。没有物品堆，或者是隐藏的，给 `null`。
- 耐久条在两处的条件不同：背包格子还要求英雄活着，物品窗口不要求。`durability` 不看死活，背包窗口用 `currentGame().alive` 另外判断。
- `bags()` 另给金币格点开以后的标题和说明（查询还没有这一项）。
- `catalogue` 要给每一种造一个对象来取图和名字，造对象不能有副作用。
- `savedGame` 和 `rankings` 第一次调用时可能要读文件，读的结果会记下来，不影响规则。
- `ItemView` 会给物品发编号，发编号也不影响规则。

`GameInput` 还缺两个会改变状态的方法：

| 方法 | 做什么 |
|---|---|
| `openRanking(文件名)` | 用不完整读取把那一局读进来，再返回要显示的内容：统计、装备和快捷栏里还在身上的物品编号（点开一个时用 `itemDetails(编号)` 取内容）、那一局的徽章。读不出来时抛错。它会盖掉 `Dungeon`，所以不是查询 |
| `reachSurface()` | 给走出地牢的徽章。收到去向是 `surface` 的 `leave` 以后，下一帧开头先调用它，再调用 `closeLevel()`。次序反过来，`badge` 事件发不出来，横幅就没了；`closeLevel()` 会保存徽章 |

## 设置要存哪些

由平台服务存取，原版的键和默认值见 [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#KEY_SCALE_UP,KEY_MUSIC,KEY_SOUND_FX,KEY_ZOOM,KEY_LAST_CLASS,KEY_CHALLENGES,KEY_INTRO,KEY_BRIGHTNESS) [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#scaleUp:281-283,zoom:289-291,music:298-300,soundFx:307-309,brightness:318-320,lastClass:334-336,challenges:342-344,intro:350-352)

- 要的：放大界面、音乐、音效、缩放、亮度、上次的职业、挑战、看没看过介绍。上次的职业存职业名，不存序号。
- 不要的：横竖屏、沉浸模式（浏览器要求每次由玩家点一下才能进全屏，存了也没用）、捐赠和应用商店的两项。
- 进入地牢时把职业存成上次的职业，由界面在建地牢画面时做。

原版这一层怎样写：`Preferences` 是包着安卓设置存储的单例，按类型读写，每次写都立刻落盘。[Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#Preferences,prefs,get,getInt,getBoolean,getString,put) `PixelDungeon` 给每个设置项配一对读写方法，写的方法顺带让它生效，例如开关音乐。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon,scaleUp:276-279,music:293-296,soundFx:302-305,lastClass:330-332,intro:346-348) 网页版由平台服务的一个设置对象代替，生效的动作由改设置的界面调用。

不要的几项在原版的位置：横竖屏 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#landscape:211-216) [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#KEY_LANDSCAPE)；沉浸模式，窗口重新得到焦点时会再设一次 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#immersiveModeChanged,immerse,updateImmersiveMode,immersed,onWindowFocusChanged) [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#KEY_IMMERSIVE)；捐赠和应用商店 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#donated) [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#KEY_GOOGLE_PLAY,KEY_DONATED)。

## 网页版放在哪里、怎么拆

| 位置 | 内容 |
|---|---|
| `src/ui/pages/` | 九个页面，文件名用原版类名；现在是哪一页的信号；页面外层（背景、徽章横幅） |
| `src/ui/hud/` | 状态栏、工具栏、快捷栏、日志、标签、提示条、忙碌标记、横幅 |
| `src/ui/game-session.ts` | 建画面、接 `notify` 和 `ask`、分配点到的格子、每帧读 `hud()`、处理 `leave`、按次序换层 |
| `src/ui/widgets/`、`src/ui/windows/` | 见[网页版的窗口调研](html-windows.md#网页版放在哪里怎么拆) |
| `src/content/` | 图标切图、状态图标编号、章节文字、介绍和护身符的文字、徽章星光的位置 |

`game-session.ts` 是唯一知道 `GameInput`、`GameQueries`、画面和窗口怎样配合的地方。页面和界面件只收数据和回调。

## 可以并行移植的小组

先做第 0 组，其余互不依赖：各组的窗口、页面和界面件只收数据、只发回调，不自己打开别的窗口、不调用 `GameInput`；打开哪个窗口、回调接到哪里，由第 10 组接。用到的查询还没有时，先对着写好的类型和假数据做。

| 组 | 内容 | 依赖 |
|---|---|---|
| 0 | `widgets/`、`window-stack.ts`、查询的类型、`src/content/` 的几张表 | 无 |
| 1 | `WndDialog`、`WndStory`、`WndBadge`、`BadgesList`、`WndError` | 0 |
| 2 | `WndBag`、`WndItem`、`WndBlacksmith` | 0 |
| 3 | `WndHero`、`WndCatalogus`、`WndJournal`、`WndInfoCell` 等四个说明窗口 | 0 |
| 4 | `WndGame`、`WndSettings`、`WndChallenges`、`WndClass` | 0、设置的存取 |
| 5 | 状态栏、标签、指南针、状态图标、忙碌标记 | 0、画面的入口 |
| 6 | 工具栏、快捷栏、金币、捡起动画、提示条、查看 | 0、画面的入口 |
| 7 | 日志、横幅 | 0 |
| 8 | 标题、关于、徽章、介绍、护身符页 | 0 |
| 9 | 选职业页、排行榜页、`WndRanking` | 0 |
| 10 | `game-session.ts`、过场页，把各组的回调接到窗口和逻辑上 | 逻辑的换层、画面的场景、1 到 9 组 |
| 11 | 结局页和它的小画布 | 画布的主循环 |

逻辑那边的 `GameQueries` 归它自己的作者写，可以和这些组同时做。

## 容易写错的地方

- `notify` 和 `ask` 要在建地牢画面之前接好：画面在最后调用 `enterLevel()`，它会马上发事件、提问题。
- `notify`、`ask`、`withdraw` 执行期间不能调用 `GameInput`。界面在这时只改自己的状态。
- 切到后台的存档由画面调用，界面不再调用一次。
- 日志另起一段的时机是英雄准备好，不是每条消息。
- 攻击按钮挑目标用界面自己的随机数，不能用逻辑的，否则固定种子的结果会变。
- 状态图标只在事件来时更新，消失的动画要和上一次的列表比较。
- 选职业在按下时就生效，不是松开时。
- 每次进地牢，金币的上次的值从 0 开始。

## 原版行为的问题

照原版写，要改的话单独提交：

- 脚下的水晶箱，捡东西的按钮直接显示里面的物品。
- 选职业页「否」的文字写的是回主菜单，实际只关窗口。
- 两个状态共用一个图标时，去掉其中一个没有消失的动画。

## 还没定的事

1. **选职业页和徽章页离开时要不要保存徽章。** 原版都保存。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#destroy) [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#destroy) 这两页不产生新的徽章，建议不保存。
