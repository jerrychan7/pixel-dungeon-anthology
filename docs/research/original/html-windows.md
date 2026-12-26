# 网页版的窗口调研

本文覆盖原版 `windows` 包的全部窗口、`Chrome`，和窗口用到的界面件：窗口外框、按钮、勾选框、滚动列表、物品格、图标标题、强调文字、徽章列表。它们都改成 HTML，归[界面](../../architecture/boundaries.md#界面)。页面、工具栏、状态栏、日志，以及逻辑要给界面哪些查询，见[网页版的页面和地牢界面调研](html-ui.md)。

窗口按钮里的规则已经写在[写在窗口和场景里的规则](rules-in-windows-and-scenes.md)，本文只写显示什么、数据从哪来、点了调用什么、什么时候关。界面和逻辑怎样来往见[两边各实现什么](logic-to-view-calls.md#两边各实现什么)。

原版的尺寸都按缩放之前的像素写。窗口的宽高和列表的行高照原版，见[窗口的大小](#窗口的大小)；窗口里面的文字换行、按钮宽度、滚动交给 CSS，不照搬坐标计算。

## 窗口的共同行为

### 外框和关闭

- 窗口由三层组成：盖住整个屏幕的点击区、半透明的影子、外框图。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#Window,width,height,blocker,shadow,chrome,resize) 大小先由内容定，再套上外框的边距，整体居中。标题文字统一用黄色。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#TITLE_COLOR)
- 影子只在外框四周 16 个原版像素内，屏幕的其余部分不变暗。[ShadowBox.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/ShadowBox.java#ShadowBox,SIZE,boxRect) 影子铺在整个外框底下，四边各多 16，所以外框图最外圈透明的地方也是暗的。透明度横向、纵向分别变化再相乘，整体乘 0.5：从影子边往里 8 处是 0，外框边上是一半，再往里外框长度的四分之一处到最大。带标签页的窗口，影子只按外框的大小，不含标签。[WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#resize) 网页版用 `.pd-window::before` 画这个影子，`dialog::backdrop` 保持透明，只用来挡住点击。
- 点外框以外的地方等于按返回键。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#L56-L66) 外框以内没有按钮的地方，点了没有反应。
- 窗口打开时登记按键监听，关掉时取消。收到任何键都拦住下面的窗口和页面，所以几层窗口叠着时只有最上面的收到。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#onSignal,destroy)
- `hide` 直接关掉；返回键走 `onBackPressed`，默认就是 `hide`；菜单键默认没有作用。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#hide,onBackPressed,onMenuPressed)
- 外框的图有九种，都取自同一张图，切成九宫格：中间拉伸，四角不变形。[Chrome.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Chrome.java#Chrome,Type,TOAST,TOAST_TR,WINDOW,BUTTON,TAG,SCROLL,TAB_SET,TAB_SELECTED,TAB_UNSELECTED,get) 对应 CSS 的 `border-image`。`TOAST` 没有地方使用。

### 窗口的大小

原版每个窗口调用 `Window.resize` 给出内容区的宽高，外框的边另外加上。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#resize) 网页版的外框宽高写的是连边在内的长度，所以比原版的数大左右、上下两条边（各 7）。数值写在 `src/ui/windows/windows.css` 开头，每个窗口内容里的 `WindowSize` 标出按哪一个窗口定；背包的宽在 `src/ui/windows/bag-layout.ts`。

- **横竖屏。** 原版按 `PixelDungeon.landscape()` 在两套尺寸里选的有日志簿、图鉴、背包、消息窗口、带标题的说明窗口和任务对话，别的窗口只有一套。网页版按页面是不是宽大于高选。
- **固定宽高。** 日志簿、图鉴、排行榜里的一局高度固定：内容少时窗口也这么高，空的日志簿也是；内容多时在里面滚动。[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WndJournal,WIDTH,HEIGHT_P,HEIGHT_L) [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#WndCatalogus,WIDTH_P,HEIGHT_P,WIDTH_L,HEIGHT_L) [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#WIDTH,HEIGHT) 日志簿和图鉴一行高 `ITEM_HEIGHT`，行之间不留空。[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#ITEM_HEIGHT) [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ITEM_HEIGHT)
- **固定宽、高跟着内容。** 菜单、设置、挑战、英雄、物品、查看地形和植物、各种带按钮的对话、任务对话、带标题的说明。宽是各自的 `WIDTH`（或 `WIDTH_P`、`WIDTH_L`）。
- **宽跟着内容，有上限。** 消息窗口、徽章说明、职业窗口：原版量出文字实际占的宽度再定窗口，`WIDTH` 只是换行的宽度。[WndMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndMessage.java#WndMessage,WIDTH_P,WIDTH_L,MARGIN) [WndBadge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBadge.java#WndBadge,WIDTH,MARGIN) [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#WIDTH)
- **故事窗口**的宽也跟着文字走，原版的文字都长到换行，网页版固定写它的最宽值；原版高度最多 180，网页版跟着文字长高，译文长时不裁掉字。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#WndStory,WIDTH,MARGIN)

和原版有意不同的地方：

- 屏幕放不下时外框缩到屏幕那么大，里面滚动。原版会超出屏幕，例如 320×568 的手机上默认倍数只有 128 宽。
- 译文放不下时加宽：标签页按 `fit-content.ts`，挑战窗口加宽到每个名字一行放得下。语言列表按窗口宽度排能放下的列数，放不下的名字换行。
- 译文折行时日志簿、图鉴的行更高，固定高的窗口里滚动的那一块相应变短。
- 语言列表和开源许可是网页版才有的，宽度另定。语言列表的窗口宽 180，和首页的语言窗口一样。

### 窗口开着时世界不停

开着窗口时画面照常更新，回合照常推进，见[世界停住的几个例外](logic-to-view-calls.md#世界停住的几个例外)。但是**窗口的内容在打开时算一次，以后不变**：英雄窗口里的生命、背包里的物品、怪物窗口里的血条，都是打开那一刻的样子。只有窗口自己的按钮会改内容，例如勾选框、标签页、铁匠窗口的两个格子。网页版照样在打开时向逻辑取一次数据，不跟着刷新。

### 带标签页的窗口

- `WndTabbed` 在外框下方加一排标签。选中的标签自己不能再点，别的变暗。[WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#WndTabbed,tabs,selected:35-35,add,select:54-56,select:58-70,resize,tabHeight,onClick:108-110)
- 标签分两种：只有底图的 `Tab`，和带文字的 `LabeledTab`。点标签有声音。[WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#Tab,CUT,selected:116-116,bg,layout:121-129,select:131-145,onClick:148-151,LabeledTab,btLabel,createChildren,layout:175-183,select:186-189)
- 英雄窗口和职业窗口的两页按较高、较宽的那一页定大小，换页时窗口不变。[WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#WndHero) [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#WndClass)

## 界面件

| 原版 | 做什么 | 网页版 |
|---|---|---|
| [RedButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/RedButton.java#RedButton,bg,text:32-32,icon:33-33,createChildren,layout,onTouchDown,onTouchUp,enable,text:87-91,textColor,icon:97-106,reqWidth,reqHeight) | 普通按钮，可以带图标。按下变亮并有声音，不能点时文字变淡 | `<button>`，用 `disabled` |
| [CheckBox.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/CheckBox.java#CheckBox,checked:24-24,layout,checked:47-49,checked:51-56,onClick) | 勾选框，右边一个勾选图 | `<input type="checkbox">` |
| [SimpleButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/SimpleButton.java#SimpleButton,image,createChildren,layout,onClick:64-64) | 只有一张图的按钮，只有提示条的关闭按钮用它 | `<button>` 里放图 |
| [ScrollPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ScrollPane.java#ScrollPane,THUMB_COLOR,THUMB_ALPHA,controller,content:35-35,thumb,minX,minY,maxX,maxY,destroy,scrollTo,createChildren,layout,content:99-101,onClick:103-104,TouchController,dragThreshold,dragging,lastPos,onClick:116-128,onDrag) | 能拖动的列表，内容放不下时显示滑块；拖动超过一定距离就不算点击 | `overflow: auto`，交给浏览器 |
| [HighlightedText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HighlightedText.java#HighlightedText,normal,highlighted,nColor,hColor,layout,text,setColor) | 两层同样的文字叠在一起，各显示一部分，做出两种颜色 | 一段文字，强调的部分放进 `<em>` |
| [IconTitle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/IconTitle.java#IconTitle,FONT_SIZE,GAP,imIcon,tfLabel,health:38-38,healthLvl,createChildren,layout,icon,label:101-103,label:105-108,color,health:114-117) | 左边图标、右边标题，标题下可以带一条血条或耐久条 | 一个组件，参数是图标、文字、颜色、比例 |
| [HealthBar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthBar.java#HealthBar,COLOR_BG,COLOR_LVL,HEIGHT,hpBg,hpLvl,level:33-33,createChildren,layout,level:58-61) | 红底绿条 | 一个 `<div>`，宽度按百分比 |

引擎的界面基类也不移植。`Component` 管位置和大小，CSS 代替它。[Component.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Component.java#Component,x,y,width:26-26,height:27-27,setPos,setSize,setRect,inside,fill,left,right,centerX,top,bottom,centerY,width:92-94,height:96-98,createChildren,layout) 引擎自己的 `CheckBox` 没有地方使用。[CheckBox.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/CheckBox.java#CheckBox,checked:22-22,checked:24-26,checked:28-33,updateState,onClick,onChange)

**长按。** `Button` 按住满一秒算长按：处理了长按就不再算点击，并震动 50 毫秒（网页版在浏览器支持 `navigator.vibrate` 时照做，鼠标右键和键盘的长按不震动）；没有处理的，松开时仍算点击。[Button.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Button.java#Button,longClick,hotArea,pressed,pressTime,processed,createChildren,update,onTouchDown:81-81,onTouchUp:82-82,onClick:83-83,onLongClick,layout) 有长按的只有等待、背包、快捷栏三种按钮，和背包窗口里的物品格。HTML 没有长按事件，要自己用指针事件和定时器做一个，几处共用。

**强调文字。** 文字里用一对下划线括起来的部分显示成黄色，下划线自己不显示。[Highlighter.java](/pd.ignore/original/PD-classes/com/watabou/utils/Highlighter.java#Highlighter,HIGHLIGHTER,STRIPPER,text,mask,inverted,isHighlighted) 遮罩按去掉空格和换行以后的字数算，是因为位图文字不画空格；换成 HTML 以后只要按正则切开。用它的有任务对话、专精的说明、怪物说明、出错窗口。别的窗口用普通文字，那些文字里没有成对的下划线，所以网页版可以一律支持强调。

### 物品格 ItemSlot

图标加三个角的文字，背包、快捷栏、铁匠窗口、排行榜、捡东西的按钮都用它。[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#ItemSlot,DEGRADED,UPGRADED,WARNING,ENABLED,DISABLED,icon,topLeft,topRight,bottomRight,TXT_STRENGTH,TXT_TYPICAL_STR,TXT_LEVEL,TXT_CURSED,createChildren,layout)

| 位置 | 内容 |
|---|---|
| 左上 | 物品的 `status()`，例如数量、充能 |
| 右上 | 只有护甲和武器有：需要的力量。等级已知，或者是投掷武器时写准确值，英雄力量不够就变红；否则写一般情况下的值加问号，橙色 |
| 右下 | 看得出的等级不是 0，或者已知被诅咒时才有。等级已知写等级，正的绿色、坏了橙色、负的红色；不知道等级时写空字符串 |

[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#item) 不能点时整格变淡。[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#enable) 捡东西的按钮只显示左上角。[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#showParams)

`CHEST`、`LOCKED_CHEST`、`TOMB`、`SKELETON` 是四个假物品，只为了给捡东西的按钮提供图。[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#CHEST,LOCKED_CHEST,TOMB,SKELETON) 网页版不造假物品，直接传图的编号。

### 图标 Icons

一张图里切出的界面图标，枚举常量各对应一块；另有按职业取图标的方法。[Icons.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Icons.java#Icons,SKULL,BUSY,COMPASS,PREFS,WARNING,TARGET,WATA,WARRIOR,MAGE,ROGUE,HUNTRESS,CLOSE,DEPTH,SLEEP,ALERT,SUPPORT,SUPPORTED,BACKPACK,SEED_POUCH,SCROLL_HOLDER,WAND_HOLSTER,KEYRING,CHECKED,UNCHECKED,EXIT,CHALLENGE_OFF,CHALLENGE_ON,RESUME,get:55-57,get:59-148,get:150-163) `SLEEP` 和 `ALERT` 画在怪物头上，归画面。`SUPPORT`、`SUPPORTED` 没有地方使用。切图的坐标是内容数据，画面和界面都要用，放 `src/content/`。HTML 里用背景图加偏移来显示，放大时设 `image-rendering: pixelated`。

## 逻辑提问时打开的窗口

逻辑用 `ask` 提问，界面按问题的种类打开窗口，见[请玩家选的问题和回答](logic-to-view-calls.md#请玩家选的问题和回答)。

| 问题 | 原版的窗口 |
|---|---|
| `cell` | 不是窗口，是屏幕下方的提示条，见[选格子的提示](html-ui.md#选格子的提示) |
| `item` | [`WndBag`](#背包-wndbag) |
| `reforge` | [`WndBlacksmith`](#铁匠-wndblacksmith) |
| `dialog` | [下面一节](#合用一个组件的-dialog)的全部 |

共同的规则：

- 点选项、关窗口都只回答一次，回答以后界面自己收起窗口。原版有的先关再执行、有的先执行再关，见[窗口关掉和执行规则谁先谁后](rules-in-windows-and-scenes.md#窗口关掉和执行规则谁先谁后)。网页版一律**先收起窗口，再调用 `answer`**：回答途中逻辑会接着提新的问题，先收起，新窗口才不会被误关。
- 收到 `withdraw` 时按编号收起那一个窗口，不回答，不管它是不是在最上面。
- `closable` 是假时，点外面和返回键都没有反应。
- 问题按收到的先后叠放。卖东西时下面是选物品的窗口、上面是交易窗口。

### 合用一个组件的 dialog

图标、标题、正文、一列按钮，下面这些都是它：

| 窗口 | 图标和标题 | 选项 | 特别的地方 |
|---|---|---|---|
| `WndQuest` [WndQuest.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndQuest.java#WndQuest,WIDTH_P,WIDTH_L,BTN_HEIGHT,GAP,onSelect) | 任务角色的图和名字 | 没有，或者若干个 | 正文支持强调 |
| `WndSadGhost` [WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#WndSadGhost,TXT_WEAPON,TXT_ARMOR,ghost,questItem,onSelect) | 幽灵 | 武器、护甲 | |
| `WndWandmaker` [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#WndWandmaker,TXT_MESSAGE,TXT_BATTLE,TXT_NON_BATTLE,TXT_FARAWELL,wandmaker,questItem,onSelect) | 法杖匠 | 两种法杖 | |
| `WndImp` [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp,TXT_MESSAGE,TXT_REWARD,WIDTH,BTN_HEIGHT,GAP,takeReward) | 矮人徽记 | 拿戒指 | |
| `WndChooseWay` [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WndChooseWay,WIDTH,BTN_HEIGHT,GAP,createCommonStuff) | 精通之书 | 一个或两个专精，加「以后再说」 | 两个专精的按钮并排；「以后再说」和关窗口一样 |
| `WndResurrect` [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect,TXT_MESSAGE,TXT_YES,TXT_NO,WIDTH,BTN_HEIGHT,GAP,instance,causeOfDeath,destroy,onBackPressed) | 重生十字章 | 是、否 | 不能关。转到后台或回主菜单时由逻辑 `withdraw` |
| `WndTradeItem` 的两种 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem,GAP,WIDTH,BTN_HEIGHT,TXT_SALE,TXT_BUY,TXT_SELL,TXT_SELL_1,TXT_SELL_ALL,TXT_CANCEL,TXT_SOLD,TXT_BOUGHT,owner,hide,createDescription,sell,sellOne,price,buy) | 物品 | 买；卖一件、全卖；算了 | 标题按等级变色，用 `titleTone`；金币不够时「买」不能点 |
| `WndBalance`（配重石） [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#WndBalance,TXT_CHOICE,TXT_SPEED,TXT_ACCURACY,TXT_CANCEL,WIDTH,MARGIN,BUTTON_WIDTH,BUTTON_HEIGHT,onSelect) | 那件武器的图和名字 | 求快、求准，加「算了」 | 武器现在是哪种配重，就没有哪一项 |
| `WndOptions` [WndOptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndOptions.java#WndOptions,WIDTH,MARGIN,BUTTON_HEIGHT,onSelect) | 没有图标，只有标题 | 若干个 | |
| `WndMessage` [WndMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndMessage.java#WndMessage,WIDTH_P,WIDTH_L,MARGIN) | 都没有 | 没有 | 告示牌、不能离开的提示 |

- 标题是空字符串时不留标题的位置。
- 按钮默认一行一个，两个专精并排只是原版的排版，网页版可以按宽度自动换行。
- `WndTitledMessage` 是只有图标、标题、正文的窗口，也用同一个组件。[WndTitledMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTitledMessage.java#WndTitledMessage,WIDTH_P,WIDTH_L,GAP) 出错窗口 `WndError` 继承它，图标和标题固定。[WndError.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndError.java#WndError,TXT_TITLE) 这两个由界面自己打开，不经过 `ask`。

### 铁匠 WndBlacksmith

- 标题是铁匠的图和名字（问题里只带图，名字由界面写 `Troll blacksmith`），下面一段话、两个物品格、一个重铸按钮。[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith,BTN_SIZE,GAP,BTN_GAP,WIDTH,btnPressed,btnItem1,btnItem2,btnReforge,TXT_PROMPT,TXT_SELECT,TXT_REFORGE) 物品格是一个带外框的 `ItemSlot`。[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#ItemButton,bg,slot,item:132-132,createChildren,onClick:159-159,layout,item:172-174)
- 点物品格，界面自己打开背包，范围是 `upgradeable`，不经过 `ask`；选好以后填进格子。没选就关掉时格子不变。[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#itemSelector)
- 两格都有以后调用 `GameQueries.verifyReforge`：返回原因就再弹一个消息窗口，按钮不能点；返回 `null` 就能点。
- 点重铸，先收起窗口，再用两件物品回答，和别的窗口一样。按钮只在 `verifyReforge` 返回 `null` 时能点，所以回答一定合格；逻辑仍然再检查一次，不合格时问题保留，窗口栈把窗口放回原处，见[两边各实现什么](logic-to-view-calls.md#两边各实现什么)。

## 背包 WndBag

三种情况打开它：[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#WndBag)

| 情况 | 有没有监听器 | 点一件物品 |
|---|---|---|
| 逻辑问选哪件物品 | 有 | 收起，`answer(编号, { item })` |
| 快捷栏、铁匠要选物品，界面自己打开 | 有 | 收起，把物品交给打开它的地方 |
| 背包按钮、菜单键、使用袋子 | 没有 | 上面再叠一个物品窗口 |

[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#Listener,onSelect,listener,mode,title,WndBag,onClick:413-424)

- **标题**：给了就用给的，没给就用包的名字。
- **格子**：一行四格，横屏六格。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#COLS_P,COLS_L,SLOT_SIZE,SLOT_MARGIN,TAB_WIDTH,TITLE_HEIGHT,nCols,nRows,count,col,row) 先是四件装备，没穿的放一个占位图；然后是包里的物品，再用空格补满这个包的容量；背包的最后一格是金币。看小包时，装备自己占一行。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#placeItems,placeItem)
- **占位格**是名字为 `null` 的假物品，总是不能选。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#Placeholder,isIdentified,isEquipped) 网页版单独画占位格，不造假物品。
- **金币格**：可以点，点开物品窗口，显示金币的说明，没有动作按钮。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#actions,info) 除范围是全部以外都不能选。标题和说明从 `bags()` 来（查询还没有这一项）。
- **底色**：穿着的亮一些；已知被诅咒的偏红；没鉴定的偏紫；金币没有底色。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#ItemButton,NORMAL,EQUIPPED,NBARS,item:313-313,bg,durability,createChildren,layout:339-351,item:354-400)
- **耐久**：包的主人活着、物品能升级、等级已知时（物品窗口的耐久条不看死活），左下角画三个小方块，绿的个数是耐久比例乘三、四舍五入，其余红色。
- **能不能选**：每格调用 `GameQueries.isSelectable`，条件见[选物品的窗口](rules-in-windows-and-scenes.md#选物品的窗口)。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#Mode,ALL,UNIDENTIFED,UPGRADEABLE,QUICKSLOT,FOR_SALE,WEAPON,ARMOR,ENCHANTABLE,WAND,SEED)
- **标签页**：背包、种子袋、卷轴筒、法杖套、钥匙圈，身上有的才出现，次序固定。标签上是包的图标。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#BagTab,icon:237-237,bag,select,layout:257-269,icon:271-283,tabHeight) 点标签换一个包，原版把窗口关掉重开，但**不算取消选择**。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onClick:225-228) 网页版直接换内容，不关窗口。
- **先打开哪个包**：由界面决定，见[选物品的窗口](rules-in-windows-and-scenes.md#选物品的窗口)。工具栏的背包按钮固定打开背包（主包），只有菜单键接着打开上次看的包。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#createChildren:98-101) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#onMenuPressed)上次的范围和上次的包在界面里记着，刷新页面就没了，和原版重开程序一样。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#lastMode,lastBag:90-90,lastBag:139-151,seedPouch)
- **关掉**：有监听器时先通知没有选，再关。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onBackPressed) 菜单键只在没有监听器时关窗口。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onMenuPressed)
- **长按**：没有监听器、物品有默认动作时，放进第一格快捷栏并关窗口，调用 `setQuickslot(1, …)`。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onLongClick) 按下时变亮、有声音。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onTouchDown,onTouchUp)

「使用袋子」是物品的动作，原版在规则代码里直接打开窗口，网页版由逻辑发 `bagOpened` 事件，界面收到后打开背包窗口，先显示事件给的那个包，没有监听器。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#execute) 从物品窗口里使用时，次序是先收起两个窗口、调用 `useItem`，事件在这次调用里发出。

## 对物品做动作 WndItem

- 图标、名字、说明；等级已知时名字变色；能升级并且等级已知时，标题下有耐久条。[WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem,BUTTON_WIDTH,BUTTON_HEIGHT,GAP,WIDTH)
- 英雄活着、又是从背包打开的，才有动作按钮，从左到右排，排不下就换行。按钮上的字就是 `actions` 给的动作名。默认动作的字是黄色。
- 点动作：网页版先收起物品窗口和背包窗口，再调用 `useItem(编号, 动作名)`。原版先执行再关，但执行途中可能打开新的窗口，网页版的次序不能反过来。规则不读这两个窗口开没开，所以结果相同。
- 从排行榜打开的只能看，没有按钮，见[排行榜的一条记录](#排行榜的一条记录-wndranking)。

## 只显示内容的窗口

这些由界面自己打开，关掉就算了，不通知逻辑。打开之前，如果逻辑正在问格子，先用 `null` 回答它。

### 查看一格时打开的窗口

按哪种次序决定打开哪一个，见[工具栏和几个按钮](rules-in-windows-and-scenes.md#工具栏和几个按钮)。

- `WndInfoCell`：地砖的图、名字、说明，再加上这一格每种气体的说明，一条一行；都是空的时写「这里什么也没有」。[WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell,GAP,WIDTH,TXT_NOTHING) 水的 16 种编号都当成 `WATER`，坑的边缘都当成 `CHASM`。水的图取自当前关卡的水面贴图，其余取自地砖贴图。
- `WndInfoMob`：标题是怪物的图、名字、血条和状态图标；正文是说明，空一行，再写它现在的状态，例如睡着。[WndInfoMob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoMob.java#WndInfoMob,desc,MobTitle,GAP,image,name,health,buffs,layout)
- 物品堆和卖的东西的标题颜色由 `describeCell` 的 `titleTone` 给。
- `WndInfoItem`：有两个入口。[WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#WndInfoItem,GAP,WIDTH,fillFields)
  - 给物品堆：普通的堆和卖的东西显示最上面那件；箱子、坟墓、遗骸只说是什么，不透露里面有什么；水晶箱会说出里面那件的名字。[WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#WndInfoItem,TXT_CHEST,TXT_LOCKED_CHEST,TXT_CRYSTAL_CHEST,TXT_TOMB,TXT_SKELETON,TXT_WONT_KNOW,TXT_NEED_KEY,TXT_INSIDE,TXT_OWNER,TXT_REMAINS) 宝箱怪显示成普通箱子。
  - 给一件物品：图鉴用。[WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#WndInfoItem)
  - 两个入口的标题颜色不一样。坏了而等级是正的：给物品堆时橙色，给物品时红色。坏了而等级是 0 的：给物品堆时不变色，给物品时红色。
- `WndInfoPlant`：植物的图、名字、说明。[WndInfoPlant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoPlant.java#WndInfoPlant,GAP,WIDTH)
- 正在出售的东西用交易窗口的样子，但没有按钮。
- 没去过的格子是一句话的消息窗口。
- 英雄自己是下面的英雄窗口。

### 英雄 WndHero

- 两页。[WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#WndHero,TXT_STATS,TXT_BUFFS,WIDTH,TAB_WIDTH,stats,buffs,icons,film)
- 第一页：等级和职业名（全部大写），图鉴、日志簿两个按钮，力量、生命、经验，捡到的金币总数、最深层数。[WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#StatsTab,TXT_EXP,TXT_STR,TXT_HEALTH,TXT_GOLD,TXT_DEPTH,TXT_TITLE,TXT_CATALOGUS,TXT_JOURNAL,GAP:99-99,pos:101-101,statSlot:149-162,statSlot:164-166,height:168-170) 力量用 `STR()`，算上虚弱。金币是累计捡到的，不是现在有的。
- 第二页：每种状态一行，大图标加名字，没有图标的不列。[WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#BuffsTab,GAP:175-175,pos:177-177,buffSlot,height:205-207)
- 点图鉴或日志簿，先关自己，再打开那个窗口。

### 图鉴 WndCatalogus

- 药水、卷轴两页，记住上次看的是哪一页。[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#WndCatalogus,WIDTH_P,HEIGHT_P,WIDTH_L,HEIGHT_L,ITEM_HEIGHT,TAB_WIDTH,TXT_POTIONS,TXT_SCROLLS,TXT_TITLE,txtTitle,list,items,showPotions) 标题的格式文字里没有占位符，所以两页的标题都是 `Catalogus`。
- 已经认识的在前，图和名字；不认识的在后，用问号图、灰字，但**写的是真名**。[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#updateList,ListItem,item,identified,sprite,label,createChildren,layout) 原版给每一项现造一件物品来取图和名字。
- 点已经认识的，打开它的说明；不认识的点了没有反应。[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#onClick:190-197,L73-L83)
- 列表的次序来自 `getKnown`、`getUnknown` 的遍历次序，原版不固定，网页版按登记的次序。

### 日志簿 WndJournal

每条记录一行：发现了什么、在第几层；当前这一层的是黄色。[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WndJournal,WIDTH,HEIGHT_P,HEIGHT_L,ITEM_HEIGHT,TXT_TITLE,txtTitle,list,ListItem,feature,depth,icon,createChildren,layout) 原版打开时直接给 `Journal.records` 排序，之后存档也是这个次序。网页版让查询返回排好的副本，不改原来的列表：排序是稳定的，深度相同的先后不变，所以每次看到的结果都一样。

### 徽章 WndBadge 和 BadgesList

- `WndBadge`：放大的图标和一句说明，居中，图标上闪一下星光。[WndBadge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBadge.java#WndBadge,WIDTH,MARGIN)
- `BadgesList`：可以滚动的列表，每行小图标加说明，点一行打开 `WndBadge`。[BadgesList.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BadgesList.java#BadgesList,items,layout:53-65,onClick:68-75,ListItem,HEIGHT,badge,icon,label,createChildren,layout:104-110,onClick:112-120) 只有排行榜用，列的是那一局的徽章。

### 职业 WndClass

选职业页点已经选中的职业时打开。[WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#WndClass,TXT_MASTERY,WIDTH,TAB_WIDTH,cl,tabPerks,tabMastery,RankingTab,page,select)

- 第一页是职业的特点，每条前面一个点。[WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#PerksTab,MARGIN:94-94,GAP,DOT,height:99-99,width:100-100) 用 `<ul>`。
- 解锁了这个职业的专精徽章才有第二页，内容是两个专精的说明。[WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#MasteryTab,MARGIN:146-146,height:148-148,width:149-149)

### 故事 WndStory

- 羊皮纸外框，深色字，点哪里都关。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#WndStory,WIDTH,MARGIN,bgR,bgG,bgB,tf,delay) 外框里另有一个点击区盖住整个外框，外面是窗口共同的点击区。
- 进入新一章时打开的故事先隐藏 0.6 秒再出现，等画面淡入；介绍页的没有这段延迟。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#update) 隐藏时已经盖住了屏幕，这时点一下，窗口没出现就关掉了。
- 五章的编号和文字是内容数据，放 `src/content/`。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#ID_SEWERS,ID_PRISON,ID_CAVES,ID_METROPOLIS,ID_HALLS,CHAPTERS,L47-L75) 收到 `story` 事件时打开；看过没有由逻辑记。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#showChapter)
- 介绍页用同一个窗口，见[介绍页](html-ui.md#介绍页-introscene)。

## 菜单和设置

### 菜单 WndGame

由右上角的菜单按钮或返回键打开。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame,WIDTH,BTN_HEIGHT,GAP,pos,addButton,addButtons)

| 按钮 | 什么时候有 | 网页版做什么 |
|---|---|---|
| 设置 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_SETTINGS) | 总有 | 关自己，打开设置 |
| 挑战 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_CHALLEGES) | 这一局开了挑战 | 关自己，打开只读的挑战窗口 |
| 开新局（按钮带这一局职业的图标） [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_START) | 英雄死了 | 把这一局的挑战存进设置，`closeLevel()`，去过场页，`startGame(同一个职业, 挑战, true)` |
| 排行榜 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_RANKINGS) | 英雄死了 | `closeLevel()`，去排行榜页 |
| 主菜单 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_MENU) | 总有 | `save()`，`closeLevel()`，去标题页，次序不能反 |
| 退出 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_EXIT) | 总有 | 网页不能关自己的标签页，去掉这个按钮 |
| 回到游戏 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_RETURN) | 总有 | 关自己 |

「开新局」的职业：原版沿用选职业页选过的 `curClass`，它总是和这一局的职业相同，网页版直接用这一局的职业。

### 设置 WndSettings

游戏里和标题页打开的内容不同。[WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#WndSettings,WIDTH,BTN_HEIGHT,GAP,btnZoomOut,btnZoomIn)

| 项 | 在哪 | 网页版 |
|---|---|---|
| 缩放：减、默认、加 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_ZOOM_IN,TXT_ZOOM_OUT,TXT_ZOOM_DEFAULT,zoom,updateEnabled) | 游戏里 | 调用画面的 `setZoom`；到上下限时按钮不能点；存的是和默认值的差 |
| 放大界面 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_SCALE_UP) | 标题页 | 改界面的缩放倍数，不用重开页面 |
| 沉浸模式 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_IMMERSIVE) | 标题页 | 改成全屏，用浏览器的全屏接口；浏览器不支持时不显示 |
| 音乐、音效 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_MUSIC,TXT_SOUND) | 都有 | 平台服务的开关，马上生效 |
| 亮度 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_BRIGHTNESS) | 游戏里 | 画面的 `setBrightness` |
| 第二格快捷栏 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_QUICKSLOT) | 游戏里 | `showSecondQuickslot`，不进设置 |
| 换横竖屏 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_SWITCH_PORT,TXT_SWITCH_LAND,orientationText) | 标题页 | 不移植，按窗口形状自动排版 |

勾选框和普通按钮一样，按下时放一次点击声。[CheckBox.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/CheckBox.java#onClick) 音效这一项改完设置以后又放一次，所以打开时只听到后一次，关掉时只听到按下那一次。

### 挑战 WndChallenges

一列勾选框，每项对应一位。[WndChallenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChallenges.java#WndChallenges,WIDTH,TTL_HEIGHT,BTN_HEIGHT,GAP,TITLE,editable,boxes) 只读时不能改。能改时，关窗口才合成一个数存进设置。[WndChallenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChallenges.java#onBackPressed) 在游戏里和排行榜里打开的都是只读。

## 排行榜的一条记录 WndRanking

- 打开时先显示转圈的图标，另开一个线程读那一局的文件，读完再显示内容；读不出来就关掉，弹出错窗口。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#WndRanking,TXT_ERROR,TXT_STATS,TXT_ITEMS,TXT_BADGES,WIDTH,HEIGHT,TAB_WIDTH,thread,error,busy,update,createControls) 网页版读写是同步的，不需要转圈。
- **第一页**：头像、等级和职业、挑战按钮（开了才有），力量、生命上限、时长、最深层数、杀敌、金币、吃的、炼的药、用掉的十字章。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#RankingTab,page,select,StatsTab,GAP,TXT_TITLE,TXT_CHALLENGES,TXT_HEALTH,TXT_STR,TXT_DURATION,TXT_DEPTH,TXT_ENEMIES,TXT_GOLD,TXT_FOOD,TXT_ALCHEMY,TXT_ANKHS,statSlot) 这里的力量是字段，不算虚弱；时长截断成整数，不是数字时写 0。
- **第二页**：四件装备里有的，加快捷栏里的两件，每件一行，图和名字（不带等级和数量，用 `plainName`），图后面的格子和背包一样按诅咒、未鉴定变底色，名字太长用省略号。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#ItemsTab,count,pos,addItem,LabelledItemButton,name,createChildren:385-390,layout:393-410) 装备有四件、快捷栏也有两件时，最后两件并排成两个小格，不写名字。快捷栏里的物品只有还在身上才算。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#getQuickslot) 点一件打开只读的物品窗口。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#ItemButton,SIZE,item,slot,bg,createChildren:340-349,layout:352-359,onTouchDown,onTouchUp,onClick:372-374)
- **第三页**：那一局的徽章列表。[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#BadgesTab)

读那一局会盖掉 `Dungeon` 里的内容，见[别的小处](rules-in-windows-and-scenes.md#别的小处)。排行榜页在地牢之外，这时没有正在玩的一局，盖掉没有影响。

## 原版没有的 wiki 链接

物品、怪物、植物、地形几种窗口的标题右端，菜单窗口里，有原版没有的「Wiki」链接，在新标签页打开内置 wiki。指到哪里、什么情况下不放，见[游戏到 wiki 的链接](../../architecture/wiki.md#游戏到-wiki-的链接)。标题右端的链接不抢打开窗口时的焦点：有动作按钮时焦点在第一个动作按钮上，没有时在窗口标题上。

## 网页版放在哪里、怎么拆

都放 `src/ui/`，一个窗口一个文件，文件名用原版类名：

| 位置 | 内容 |
|---|---|
| `src/ui/widgets/` | 外框、标签页、按钮、长按、物品格、图标、图标标题、强调文字、比例条 |
| `src/ui/windows/` | 各个窗口。`dialog` 合用一个 `WndDialog.tsx`，文件头写明对应哪几个 Java 文件 |
| `src/ui/windows/window-stack.ts` | 现在开着哪些窗口、谁在最上面；接收 `ask` 和 `withdraw`；按键只交给最上面的 |

- 外框用 HTML 的 `<dialog>` 和 `showModal()`：焦点留在窗口里、下面的内容不能点、后开的在上面，都由浏览器做。浏览器自己按 `Esc` 关窗口的行为要拦掉：处理 `cancel` 事件时调用 `preventDefault()`，关窗口统一由 `Keys.event` 的返回键触发，见[按键](input.md#按键)。安卓的返回手势先换成 `Esc`，见[安卓的返回手势和返回键](input.md#安卓的返回手势和返回键)。
- 点外框外面：点击落在 `<dialog>` 自己身上、而不是里面的内容上，就当成返回键。
- 窗口组件只收普通数据和回调，不 import `@logic` 里带状态的类。向逻辑取数据只在 `window-stack.ts` 和打开窗口的地方做，这样组件可以单独测试。

## 容易写错的地方

- 先收起窗口，再调用 `answer` 或 `useItem`。反过来，逻辑接着提的问题会被一起关掉。
- `withdraw` 可能收起不在最上面的窗口。
- 窗口内容是打开时的快照，不能写成跟着逻辑变的信号。
- 换背包标签页不能回答 `null`。
- 动作名要原样传回去，显示时改大小写或翻译都不能影响传的值。
- 物品格右上角：投掷武器的等级未知时也写准确的力量。[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#L135-L135)
- 耐久方块的个数是四舍五入，再夹在 0 到 3 之间。
- 菜单回主菜单先 `save()` 再 `closeLevel()`。

## 原版的行为问题

照原版写，要改的话单独提交：

- 坏了的物品，标题颜色在不同窗口不一致，见[查看一格时打开的窗口](#查看一格时打开的窗口)。
- 图鉴里不认识的药水、卷轴写出了真名。
- 故事窗口出现之前点一下就没了。
- 图鉴的标题本来想写出是哪一页，格式文字漏了占位符。
