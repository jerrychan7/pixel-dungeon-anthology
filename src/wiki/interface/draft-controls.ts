// 第二页（操作）的句子，中文和英文。新写的。

import type { Draft } from '../core/draft-format';

export const controlsDraft = {
  // 操作页
  'controls.intro': {
    en: 'How to do things by touch, with a mouse and with a keyboard.',
    'zh-Hans': '用触摸、鼠标和键盘各怎样操作。',
  },
  'head.tap': { en: 'Tapping the map', 'zh-Hans': '点地图会怎样' },
  'tap.intro': {
    en: 'Tap or click a cell. The first line that fits decides what your hero does:',
    'zh-Hans': '点地图上的一格，按下面第一条符合的做：',
    rules: { files: ['logic/actors/hero/HeroActions.ts'], digest: 'c796bcedcde5' },
  },
  'tap.pot': {
    en: 'An alchemy pot: choose a seed to cook as soon as you can see it; otherwise walk towards it first.',
    'zh-Hans': '炼金锅：看得见就直接选种子来煮，不用走到旁边；看不见时先走过去。',
    rules: { files: ['logic/actors/hero/HeroActions.ts'], digest: 'c796bcedcde5' },
  },
  'tap.char': {
    en: 'A character you can see: attack a monster, or walk over and talk to a quest giver or shopkeeper.',
    'zh-Hans': '看得见的角色：怪物就过去打，任务角色和店主就过去说话。',
    rules: { files: ['logic/actors/hero/HeroActions.ts'], digest: 'c796bcedcde5' },
  },
  'tap.heap': {
    en: 'An item you can see: walk there and pick it up, buy it or open it, even if it is under your feet.',
    'zh-Hans': '看得见的物品：走过去捡起、买下或打开，脚下的也一样。',
    rules: { files: ['logic/actors/hero/HeroActions.ts'], digest: 'c796bcedcde5' },
  },
  'tap.door': {
    en: 'A locked door: walk there and unlock it.',
    'zh-Hans': '上锁的门：走过去开锁。',
    rules: { files: ['logic/actors/hero/HeroActions.ts'], digest: 'c796bcedcde5' },
  },
  'tap.stairs': {
    en: 'Stairs: walk there and go up or down, with no further question. The way up on the first floor only lets you out when you carry the amulet.',
    'zh-Hans': '楼梯：走过去上楼或下楼，不再问。地牢第一层的上楼口要带着护符才能出去。',
    rules: { files: ['logic/actors/hero/HeroActions.ts'], digest: 'c796bcedcde5' },
  },
  'tap.else': {
    en: 'Anything else: walk there. Black, unknown cells cannot be reached. A chasm next to you first asks whether you want to jump.',
    'zh-Hans': '别的地方：走过去。还不知道的黑格子走不到，点了不动。身边的深渊会先问要不要跳。',
    rules: {
      files: ['logic/actors/hero/HeroActions.ts', 'logic/actors/hero/Hero.ts'],
      digest: '5ee5fcf803cd',
    },
  },
  'tap.busy': {
    en: 'While your hero is already doing something, a tap anywhere only stops them.',
    'zh-Hans': '英雄正在行动时，点哪里都只是停下。',
    rules: { files: ['logic/GameInput.ts'], digest: '0d6dc1f5c6cb' },
  },
  'head.gestures': { en: 'Touch', 'zh-Hans': '触摸' },
  'head.mouse': { en: 'Mouse', 'zh-Hans': '鼠标' },
  'head.keyboard': { en: 'Keyboard', 'zh-Hans': '键盘' },
  'col.want': { en: 'To', 'zh-Hans': '想做什么' },
  'col.how': { en: 'Do this', 'zh-Hans': '怎样做' },
  'want.walk': { en: 'Walk, attack, pick up, open', 'zh-Hans': '走路、攻击、捡起、开门' },
  'want.pan': { en: 'Move the view', 'zh-Hans': '移动画面' },
  'want.zoom': { en: 'Zoom the map', 'zh-Hans': '缩放地图' },
  'want.hold': { en: 'Long press a button', 'zh-Hans': '长按按钮' },
  'want.stop': { en: 'Stop what your hero is doing', 'zh-Hans': '停下正在做的事' },
  'want.close': { en: 'Close a window', 'zh-Hans': '关窗口' },
  'want.menu': { en: 'Open the menu', 'zh-Hans': '打开菜单' },
  'want.bag': { en: 'Open the backpack', 'zh-Hans': '打开背包' },
  'want.focus': { en: 'Move between buttons', 'zh-Hans': '换到别的按钮' },
  'how.tapCell': {
    en: 'Tap the cell',
    'zh-Hans': '点那一格',
    rules: { files: ['render/scenes/CellSelector.ts'], digest: 'c18b1a6f4196' },
  },
  'how.clickCell': {
    en: 'Click the cell',
    'zh-Hans': '左键点那一格',
    rules: { files: ['render/scenes/CellSelector.ts'], digest: 'c18b1a6f4196' },
  },
  'how.noKeys': {
    en: 'Not possible; only the toolbar and side buttons work',
    'zh-Hans': '不能，只能用工具栏和画面边上的按钮',
    rules: { files: ['ui/game-session.ts', 'platform/browser-input.ts'], digest: 'de919ddc7d69' },
  },
  'how.dragFinger': {
    en: 'Drag with one finger',
    'zh-Hans': '一根手指拖',
    rules: { files: ['render/scenes/CellSelector.ts'], digest: 'c18b1a6f4196' },
  },
  'how.dragMouse': {
    en: 'Drag with the button held',
    'zh-Hans': '按住左键拖',
    rules: { files: ['render/scenes/CellSelector.ts'], digest: 'c18b1a6f4196' },
  },
  'how.pinch': {
    en: 'Pinch with two fingers',
    'zh-Hans': '两根手指张开或捏合',
    rules: { files: ['render/scenes/CellSelector.ts'], digest: 'c18b1a6f4196' },
  },
  'how.zoomButtons': {
    en: 'Use the zoom buttons in the settings',
    'zh-Hans': '在设置里点缩放按钮',
    rules: { files: ['ui/windows/WndSettings.tsx'], digest: '76e40c4a3d92' },
  },
  'how.holdFinger': {
    en: { one: 'Hold for {n} second', other: 'Hold for {n} seconds' },
    'zh-Hans': '按住 {n} 秒',
    rules: {
      files: ['content/interface-values.ts', 'ui/widgets/long-press.ts'],
      digest: 'e2a6bf5ad91d',
    },
  },
  'how.holdMouse': {
    en: {
      one: 'Hold for {n} second, or right click',
      other: 'Hold for {n} seconds, or right click',
    },
    'zh-Hans': '按住 {n} 秒，或者右键点',
    rules: {
      files: ['content/interface-values.ts', 'ui/widgets/press-handlers.ts'],
      digest: '01eb84c3f8ee',
    },
  },
  'how.shiftEnter': {
    en: 'With the button focused, press Shift and Enter',
    'zh-Hans': '焦点在按钮上时按 Shift 加 Enter',
    rules: { files: ['ui/widgets/key-action.ts'], digest: '7255a2fb6363' },
  },
  'how.tapAnywhere': {
    en: 'Tap anywhere on the map',
    'zh-Hans': '点地图任何地方',
    rules: { files: ['logic/GameInput.ts'], digest: '0d6dc1f5c6cb' },
  },
  'how.clickAnywhere': {
    en: 'Click anywhere on the map',
    'zh-Hans': '点地图任何地方',
    rules: { files: ['logic/GameInput.ts'], digest: '0d6dc1f5c6cb' },
  },
  'how.esc': {
    en: 'Press Esc',
    'zh-Hans': '按 Esc',
    rules: { files: ['platform/browser-input.ts', 'ui/game-session.ts'], digest: 'de919ddc7d69' },
  },
  'how.tapOutside': {
    en: 'Tap outside it',
    'zh-Hans': '点窗口外面',
    rules: { files: ['ui/windows/WindowHost.tsx'], digest: 'be8b273fc92f' },
  },
  'how.clickOutside': {
    en: 'Click outside it',
    'zh-Hans': '点窗口外面',
    rules: { files: ['ui/windows/WindowHost.tsx'], digest: 'be8b273fc92f' },
  },
  'how.menuButton': {
    en: 'Tap the menu button',
    'zh-Hans': '点菜单按钮',
    rules: { files: ['ui/hud/StatusPane.tsx'], digest: 'f9297c6088eb' },
  },
  'how.clickMenuButton': {
    en: 'Click the menu button',
    'zh-Hans': '点菜单按钮',
    rules: { files: ['ui/hud/StatusPane.tsx'], digest: 'f9297c6088eb' },
  },
  'how.escMenu': {
    en: 'Press Esc when there is nothing to cancel',
    'zh-Hans': '没有事可取消时按 Esc',
    rules: { files: ['ui/game-session.ts', 'ui/cell-selection.ts'], digest: 'dce30c0a0b02' },
  },
  'how.bagButton': {
    en: 'Tap the backpack button',
    'zh-Hans': '点背包按钮',
    rules: { files: ['ui/hud/Toolbar.tsx'], digest: '6956cad30d9e' },
  },
  'how.clickBagButton': {
    en: 'Click the backpack button',
    'zh-Hans': '点背包按钮',
    rules: { files: ['ui/hud/Toolbar.tsx'], digest: '6956cad30d9e' },
  },
  'how.menuKey': {
    en: 'Press the context menu key; it opens the bag you looked at last, and pressing it again closes it',
    'zh-Hans': '按键盘上的菜单键，打开上次看的那个包，再按一次关掉',
    rules: { files: ['platform/browser-input.ts', 'ui/game-session.ts'], digest: 'de919ddc7d69' },
  },
  'how.tab': {
    en: 'Tab and Shift with Tab; Enter or Space presses. In tabs, use the arrow keys, Home and End',
    'zh-Hans': 'Tab 和 Shift 加 Tab 换按钮，Enter 或空格按下；标签页里用左右方向键、Home、End',
    rules: { files: ['ui/widgets/tab-keys.ts'], digest: '9492152dd93e' },
  },
  android: {
    en: 'The Android back gesture or button works like Esc where the browser supports it. On an iPhone, swiping back leaves the page.',
    'zh-Hans': '浏览器支持时，安卓的返回手势和返回键等于 Esc。iPhone 上滑动返回会离开网页。',
    rules: { files: ['platform/browser-input.ts', 'ui/back-gesture.ts'], digest: 'f9fafd27f134' },
  },
  closableWhere: {
    en: 'A few questions need an answer: tapping outside or pressing Esc does not close them.',
    'zh-Hans': '少数问话的窗口必须选一个答案，点外面和按 Esc 关不掉。',
    rules: {
      files: ['logic/actors/hero/HeroDeath.ts', 'logic/items/scrolls/InventoryScroll.ts'],
      digest: '2989fd402c5c',
    },
  },
  longPressWhere: {
    en: 'Only the wait, backpack and quickslot buttons and items in the backpack have a long press.',
    'zh-Hans': '有长按的只有等待、背包、快捷栏按钮和背包里的物品。',
    rules: {
      files: ['ui/hud/Toolbar.tsx', 'ui/hud/QuickSlot.tsx', 'ui/windows/WndBag.tsx'],
      digest: '7475edcb1321',
    },
  },
  'head.aiming': {
    en: 'Throwing and zapping from the quickslot',
    'zh-Hans': '用快捷栏扔东西和用法杖',
  },
  'aiming.first': {
    en: 'With a thrown weapon or a wand in the quickslot, tap it once to aim. If a visible enemy can be hit, a crosshair appears on the slot and on that enemy.',
    'zh-Hans':
      '快捷栏里放着投掷武器或法杖时，点一下开始瞄准。有打得到的敌人时，格子和敌人身上出现准星。',
    rules: { files: ['logic/QuickSlot.ts', 'ui/hud/QuickSlot.tsx'], digest: 'dab2034ec427' },
  },
  'aiming.second': {
    en: 'Tap the slot again to throw or zap at it, or tap a cell yourself. Without a crosshair you have to pick a cell.',
    'zh-Hans': '再点一下格子就扔出去或施放，也可以自己点地图上的一格。没有准星时要自己点一格。',
    rules: { files: ['logic/GameInput.ts', 'logic/QuickSlot.ts'], digest: 'a9760a45bc9a' },
  },
  'aiming.which': {
    en: 'The last target is kept while it can still be hit; otherwise it is the first enemy that can be hit, not always the nearest.',
    'zh-Hans': '上次的目标还打得到时接着用它，否则挑第一个打得到的敌人，不一定是最近的。',
    rules: { files: ['logic/QuickSlot.ts'], digest: 'b6c463fadd1f' },
  },
  'aiming.cancel': {
    en: 'The cross on the prompt bar, or Esc, gives up.',
    'zh-Hans': '点提示条上的叉或按 Esc 放弃。',
    rules: { files: ['ui/cell-selection.ts', 'ui/hud/Toast.tsx'], digest: '54d817384f29' },
  },
  'head.stopping': { en: 'Stopping, resting and carrying on', 'zh-Hans': '停下、休息、接着走' },
  'stopping.text': {
    en: 'Your hero stops on their own when a new enemy comes into view; the {button} button then carries on. A tap or Esc stops them too.',
    'zh-Hans':
      '看见新的敌人时英雄会自己停下，这时点“{button}”接着走。点地图或按 Esc 也能让英雄停下。',
    rules: { files: ['logic/actors/hero/Hero.ts', 'logic/GameInput.ts'], digest: '2331417fc6d6' },
  },
  'stopping.rest': {
    en: 'Hold {button} to rest. A “Zz” shows over your hero meanwhile.',
    'zh-Hans': '按住“{button}”休息，这时英雄头上有“Zz”。',
    rules: {
      files: ['logic/actors/hero/Hero.ts', 'render/sprites/HeroSprite.ts'],
      digest: '2fc1426eaccf',
    },
  },
  'stopping.windows': {
    en: 'The game does not pause while a window is open. A hero walking a long way keeps going, even down the stairs, and the window shows things as they were when it opened.',
    'zh-Hans':
      '窗口开着时游戏不停。走远路时打开窗口，英雄接着走，甚至会下楼；窗口里的内容是打开那一刻的样子。',
    rules: { files: ['ui/game-session.ts', 'ui/info-windows.ts'], digest: '16808f055556' },
  },
  'head.camera': { en: 'Moving and zooming the view', 'zh-Hans': '拖动和缩放' },
  'camera.text': {
    en: 'After you drag, or zoom with two fingers, the view stops following your hero; one step makes it follow again. The map can be zoomed with two fingers or with the buttons in the settings.',
    'zh-Hans':
      '拖动或用手指缩放以后画面不再跟着英雄，走一步就跟回来。缩放用两根手指，或者在设置里点按钮。',
    rules: {
      files: ['render/scenes/CellSelector.ts', 'ui/windows/WndSettings.tsx'],
      digest: '12d1f8c448f7',
    },
  },
  'head.notAvailable': { en: 'Not in this game', 'zh-Hans': '这个游戏没有的' },
  'no.bossBar': {
    en: 'Bosses have no health bar of their own; theirs is over the head like any monster.',
    'zh-Hans': '首领没有单独的血条，和别的怪物一样在头上。',
    rules: { files: ['render/HealthIndicator.ts', 'ui/hud/Hud.tsx'], digest: 'cdd18cb7b981' },
  },
  'no.turns': {
    en: 'Status effects do not show how many turns are left.',
    'zh-Hans': '状态不显示还剩几回合。',
    rules: { files: ['ui/hud/BuffIndicator.tsx'], digest: 'acac11b9b997' },
  },
  'no.minimap': {
    en: 'There is no minimap; drag the view to look around.',
    'zh-Hans': '没有小地图，要拖动画面看。',
    rules: { files: ['ui/hud/Hud.tsx'], digest: 'f0fcaf1c1ef5' },
  },
  'no.keys': {
    en: 'The keyboard cannot walk your hero, and no letter keys are bound to search or wait. The mouse wheel does not zoom. Gamepads are not supported.',
    'zh-Hans': '键盘不能让英雄走路，搜索、等待这些按钮没有配字母键。滚轮不能缩放地图。不支持手柄。',
    rules: { files: ['platform/browser-input.ts', 'ui/game-session.ts'], digest: 'de919ddc7d69' },
  },
  'no.tooltips': {
    en: 'Hovering over a button shows no tooltip.',
    'zh-Hans': '鼠标停在按钮上没有提示。',
    rules: { files: ['ui/hud/Toolbar.tsx'], digest: '6956cad30d9e' },
  },
  'no.scrollback': {
    en: 'Old messages cannot be scrolled back to.',
    'zh-Hans': '消息不能往回翻。',
    rules: { files: ['ui/hud/GameLog.tsx'], digest: '1ea2b63a34b4' },
  },
} satisfies Draft;
