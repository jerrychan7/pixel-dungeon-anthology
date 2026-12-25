// 第三页（窗口和菜单）的句子，中文和英文。新写的。

import type { Draft } from '../core/draft-format';

export const windowsDraft = {
  // 窗口页
  'windows.intro': {
    en: 'What the numbers in the backpack mean, and what each window and menu holds.',
    'zh-Hans': '背包里的数字是什么意思，各个窗口和菜单里有什么。',
  },
  'head.bag': { en: 'Backpack', 'zh-Hans': '背包' },
  'bag.text': {
    en: 'The first four places are weapon, armor and two rings; empty ones show their shape. The last place is your gold. Pouches, holders and key rings you own add tabs.',
    'zh-Hans':
      '前四格是武器、护甲和两枚戒指，空着时画着样子。最后一格是金币。身上有种子包、卷轴筒、法杖套、钥匙环时，多出对应的标签。',
    rules: { files: ['ui/windows/bag-layout.ts', 'ui/windows/WndBag.tsx'], digest: 'ea3c035ea0fc' },
  },
  'bag.hold': {
    en: 'Hold an item that can go in the quickslot to put it in the first slot; the backpack closes.',
    'zh-Hans': '按住能放进快捷栏的物品，它放进第一格快捷栏，背包关掉。',
    rules: { files: ['ui/game-session.ts', 'logic/items/bag-mode.ts'], digest: 'c63f1c29ccda' },
  },
  'head.itemSlot': { en: 'Numbers and colours on an item', 'zh-Hans': '物品格上的数字和颜色' },
  'slot.alt': {
    en: 'An item with a number at each of four places.',
    'zh-Hans': '一个物品格，四处各标一个编号。',
  },
  'slot.quantity': {
    en: 'Quantity; charges left and most charges of a wand (a question mark when unknown); how full the dew vial is; the floor a key is for.',
    'zh-Hans': '数量；法杖剩下的和最多的充能（不知道时写问号）；露水瓶装了多少；钥匙是哪一层的。',
    rules: {
      files: [
        'logic/queries/item-view.ts',
        'logic/items/wands/Wand.ts',
        'logic/items/keys/Key.ts',
        'logic/items/DewVial.ts',
      ],
      digest: '6a440f2b010a',
    },
  },
  'slot.strength': {
    en: 'Strength needed by a weapon or armor. After a colon it is exact, and red when you are too weak; in orange with a question mark it is only usual for that kind.',
    'zh-Hans':
      '武器和护甲要的力量。冒号加数字是准确的，力量不够时变红；橙色的数字加问号是还没鉴定，只是这一种通常要的值。',
    rules: { files: ['logic/queries/item-view.ts'], digest: 'fb67d3760438' },
  },
  'slot.level': {
    en: 'Upgrade level: green above zero, red below, orange when broken. Nothing at zero, unless it is known to be cursed.',
    'zh-Hans': '强化等级。正的绿色，负的红色，坏了的橙色，是零时不写，已知有诅咒的除外。',
    rules: { files: ['logic/queries/item-view.ts'], digest: 'fb67d3760438' },
  },
  'slot.durability': {
    en: 'Three small squares show durability: fewer green ones means more worn. Not drawn while the level is unknown.',
    'zh-Hans': '三个小方块是耐久，绿的越少越旧。不知道等级时不画。',
    rules: {
      files: ['ui/widgets/ItemSlot.tsx', 'logic/queries/item-view.ts'],
      digest: 'e4ab5a968f34',
    },
  },
  'slot.equipped': {
    en: 'Lighter background: you are wearing it.',
    'zh-Hans': '底色亮一些：穿戴着。',
    rules: { files: ['ui/widgets/widgets.css'], digest: '81bcd77aa848' },
  },
  'slot.unidentified': {
    en: 'Purple: not identified.',
    'zh-Hans': '紫色：没鉴定。',
    rules: {
      files: ['ui/widgets/widgets.css', 'logic/queries/item-view.ts'],
      digest: '9823e8348793',
    },
  },
  'slot.cursed': {
    en: 'Red: known to be cursed.',
    'zh-Hans': '红色：已经知道有诅咒。',
    rules: {
      files: ['ui/widgets/widgets.css', 'logic/queries/item-view.ts'],
      digest: '9823e8348793',
    },
  },
  'slot.faded': {
    en: 'Faded icon and numbers: it cannot be chosen now.',
    'zh-Hans': '图标和数字变淡：现在不能选它。',
    rules: { files: ['ui/widgets/widgets.css', 'ui/windows/WndBag.tsx'], digest: '7678da725044' },
  },
  'head.item': { en: 'Item window', 'zh-Hans': '物品窗口' },
  'item.text': {
    en: 'The name has the colour of the upgrade level and the bar under it is durability. The buttons are what you can do; the yellow one is what the quickslot does with it.',
    'zh-Hans':
      '名字的颜色和强化等级的颜色同一个意思，名字下面的条是耐久。下面的按钮是能做的事，黄字的那个就是点快捷栏时做的事。',
    rules: { files: ['ui/windows/WndItem.tsx'], digest: '287f3f518a29' },
  },
  'hero.text': {
    en: 'Strength, health, experience, gold collected and deepest floor; a second page lists your status effects. From here you open {catalogue} and {journal}.',
    'zh-Hans':
      '力量、生命、经验的数字，捡过的金币和到过的最深层数；第二页列出身上的状态。从这里打开“{catalogue}”和“{journal}”。',
    rules: {
      files: ['ui/windows/WndHero.tsx', 'ui/windows/info-layout.ts'],
      digest: '29731f65aeba',
    },
  },
  'catalogue.text': {
    en: 'All potions and scrolls. Known ones show their look and open when tapped; ones you carry show the quantity and can be used from here. Unknown ones show a question mark with their name and cannot be opened.',
    'zh-Hans':
      '全部药剂和卷轴。认识的画着样子，点了能看；身上有的写着数量，点开能直接用。不认识的图标是问号，也写着名字，点不开。',
    rules: {
      files: ['ui/windows/WndCatalogus.tsx', 'logic/queries/windows.ts'],
      digest: '0bf78762fad7',
    },
  },
  'catalogue.busy': {
    en: 'While your hero is busy, the action buttons opened from here do nothing.',
    'zh-Hans': '英雄正在行动时，从这里打开的动作按钮点了没有反应。',
    rules: { files: ['ui/info-windows.ts'], digest: 'b1b0575d6004' },
  },
  'journal.text': {
    en: 'Which floor the wells, alchemy pots, gardens, statues, sacrificial fires and quest givers you have found are on; the current floor is highlighted. An entry goes away once it is used up or finished. Shops are not listed.',
    'zh-Hans':
      '找到过的井、炼金锅、花园、雕像、献祭之火和任务角色在第几层，现在这一层的标成黄色。用掉或办完以后，那一条就没有了。商店不记。',
    rules: { files: ['ui/windows/WndJournal.tsx', 'logic/Journal.ts'], digest: 'e850f751a492' },
  },
  'examine.text': {
    en: 'A monster shows its description, health, effects and what it is doing now. Your own hero opens the hero window. Elsewhere you read about the item, plant or ground. Out of sight only the ground is told, and unvisited places are unknown.',
    'zh-Hans':
      '怪物写着说明、血量、身上的状态和它现在在做什么。点自己打开英雄窗口。别处是物品、植物或地形的说明。现在看不见的地方只说地形，没去过的地方说不知道。',
    rules: {
      files: ['logic/queries/describe-cell.ts', 'ui/info-windows.ts', 'ui/windows/WndInfoMob.tsx'],
      digest: '07d348100978',
    },
  },
  'head.wikiLink': { en: 'Wiki button in windows', 'zh-Hans': '窗口里的 Wiki 按钮' },
  'wikiLink.text': {
    en: 'Windows about an item, a monster, a plant or some kinds of ground, including what you open from the catalogue, have a small grey Wiki button at the right end of the title line when the Wiki covers the thing. It opens that entry in a new tab; your game stays where it is.',
    'zh-Hans':
      '讲物品、怪物、植物和一部分地形的窗口（图鉴里点开的说明也算），Wiki 里有对应内容时，标题这一行的右端有一个灰色的小 Wiki 按钮。它在新标签页打开那一条，正在玩的这一局留在原处。',
    rules: {
      files: ['ui/widgets/IconTitle.tsx', 'ui/widgets/WikiLink.tsx', 'logic/queries/subject.ts'],
      digest: '86cb3426e41a',
    },
  },
  'wikiLink.unknown': {
    en: 'For a potion, scroll, wand or ring you have not identified, it only opens the page for that kind. Chests, graves, remains, and traps or doors you have not found have no button. The shop’s buy and sell windows have none either; examining goods on sale does show one.',
    'zh-Hans':
      '没认出种类的药剂、卷轴、法杖、戒指，只打开这一类的那一页。箱子、坟墓、遗骨、还没发现的陷阱和门没有这个按钮。商店买卖的窗口也没有；用检视看货物时有。',
    rules: {
      files: ['logic/queries/subject.ts', 'logic/queries/describe-cell.ts'],
      digest: '6d7a181c6f2a',
    },
  },
  'head.gameMenu': { en: 'Game menu', 'zh-Hans': '游戏菜单' },
  'menu.settings': {
    en: 'Opens the settings.',
    'zh-Hans': '打开设置。',
    rules: { files: ['ui/windows/WndGame.tsx'], digest: '8948b97b2c05' },
  },
  'menu.challenges': {
    en: 'Shows the challenges of this game; only there when some are on.',
    'zh-Hans': '查看这一局的挑战，开了挑战时才有。',
    rules: { files: ['ui/windows/WndGame.tsx'], digest: '8948b97b2c05' },
  },
  'menu.wiki': {
    en: 'Opens this Wiki in a new tab.',
    'zh-Hans': '在新标签页打开这个 Wiki。',
    rules: { files: ['ui/windows/WndGame.tsx', 'ui/widgets/WikiLink.tsx'], digest: '7d608ec1ad91' },
  },
  'menu.start': {
    en: 'Starts a new game; only after your hero has died.',
    'zh-Hans': '重新开一局，英雄死了以后才有。',
    rules: { files: ['ui/windows/WndGame.tsx'], digest: '8948b97b2c05' },
  },
  'menu.rankings': {
    en: 'Opens the rankings; only after your hero has died.',
    'zh-Hans': '看排行榜，英雄死了以后才有。',
    rules: { files: ['ui/windows/WndGame.tsx'], digest: '8948b97b2c05' },
  },
  'menu.mainMenu': {
    en: 'Leaves to the title page. The game is saved.',
    'zh-Hans': '回标题页，这一局会存下来。',
    rules: { files: ['ui/windows/WndGame.tsx', 'ui/game-session.ts'], digest: '9056b202d4a1' },
  },
  'menu.return': {
    en: 'Closes the menu.',
    'zh-Hans': '关掉菜单，继续玩。',
    rules: { files: ['ui/windows/WndGame.tsx'], digest: '8948b97b2c05' },
  },
  'head.settings': { en: 'Settings', 'zh-Hans': '设置' },
  'settings.inGame': { en: 'Inside the game:', 'zh-Hans': '游戏里的设置：' },
  'settings.title': { en: 'On the title page:', 'zh-Hans': '标题页的设置：' },
  'set.zoomOut': {
    en: 'Makes the map smaller.',
    'zh-Hans': '地图缩小一级。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.defaultZoom': {
    en: 'Back to the usual size.',
    'zh-Hans': '回到默认大小。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.zoomIn': {
    en: 'Makes the map larger.',
    'zh-Hans': '地图放大一级。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.scaleUp': {
    en: 'Draws the interface one size larger.',
    'zh-Hans': '界面放大一级。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.immersive': {
    en: 'Full screen. Not listed when the browser cannot do it.',
    'zh-Hans': '全屏。浏览器不支持时没有这一项。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.music': {
    en: 'Music on or off.',
    'zh-Hans': '音乐开关。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.sound': {
    en: 'Sound effects on or off.',
    'zh-Hans': '音效开关。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.brightness': {
    en: 'Makes the dungeon brighter.',
    'zh-Hans': '让地牢亮一些。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.quickslot': {
    en: 'Shows the second quickslot.',
    'zh-Hans': '显示第二格快捷栏。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'set.language': {
    en: 'Changes the language of the game.',
    'zh-Hans': '换游戏的语言。',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'head.title': { en: 'Title page', 'zh-Hans': '标题页' },
  'title.text': {
    en: 'Four entries: {play}, {rankings}, {badges} and {about}. {settings}, the language button and a {wiki} button that opens this Wiki in a new tab share one upper corner, and the arrow in the other goes back to the site’s home page.',
    'zh-Hans':
      '四个入口：{play}、{rankings}、{badges}、{about}。一个上角是{settings}按钮、语言按钮和在新标签页打开 Wiki 的 {wiki} 按钮，另一个上角的箭头回网站首页。',
    rules: { files: ['ui/pages/TitleScene.tsx', 'ui/pages/TitleExit.tsx'], digest: 'fe836f5ad3eb' },
  },
  'head.chooseHero': { en: 'Choosing a hero', 'zh-Hans': '选英雄' },
  'choose.text': {
    en: 'Tap a class to select it and tap it again to read about it. Each class has its own saved game, and starting a new one deletes it. The challenges button works once you have won a game. Some classes have to be unlocked first. The first time you start a new game, a story is shown on a black page; close it to enter the dungeon.',
    'zh-Hans':
      '点一下选中一个职业，再点一下看它的特点。每个职业各有一份存档，开新游戏会删掉它现在的进度。挑战按钮要通关以后才能用。有的职业要先解锁。第一次开新游戏时，先在黑底上看一段故事，关掉它进地牢。',
    rules: {
      files: ['ui/pages/StartScene.tsx', 'ui/pages/start-state.ts', 'ui/pages/IntroScene.tsx'],
      digest: 'e4b4ab974c6d',
    },
  },
  'head.rankings': { en: 'Rankings', 'zh-Hans': '排行榜' },
  'rankings.text': {
    en: 'The best games by score, one line each, with a glow behind the latest. Tap a line for its numbers, equipment and the badges earned in it.',
    'zh-Hans': '按得分列出最好的几局，最近一局后面有光芒。点开看那一局的数据、装备和得到的徽章。',
    rules: {
      files: ['ui/pages/RankingsScene.tsx', 'ui/windows/WndRanking.tsx', 'logic/Rankings.ts'],
      digest: 'be92f9febf13',
    },
  },
  'head.badges': { en: 'Badges', 'zh-Hans': '徽章' },
  'badges.text': {
    en: 'Badges you have come first; tap one to read how you got it. The others are greyed out and cannot be opened.',
    'zh-Hans': '得到的徽章排在前面，点开看说明。没得到的是灰的，点不开。',
    rules: { files: ['ui/pages/BadgesScene.tsx'], digest: '3cc12f5ce1e9' },
  },
  'pages.back': {
    en: 'On these pages the arrow in the corner goes back, and so does Esc. On the title page Esc only closes windows.',
    'zh-Hans': '这几页角上的箭头是返回，按 Esc 也一样。标题页上按 Esc 只关窗口。',
    rules: {
      files: ['ui/pages/ExitButton.tsx', 'ui/pages/page-frame.ts', 'ui/pages/TitleScene.tsx'],
      digest: 'ba0f6d9d5787',
    },
  },
  'button.symbol': { en: '{symbol} ({name})', 'zh-Hans': '{symbol}（{name}）' },
  see: { en: 'More: {page}', 'zh-Hans': '另见：{page}' },
} satisfies Draft;
