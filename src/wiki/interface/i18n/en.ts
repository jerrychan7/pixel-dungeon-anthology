// 讲界面的几页的句子。新写的。

export const en = {
  // 图的说明和小标题
  screen: {
    intro: 'What each thing on the screen is, and what tapping it does.',
    alt: 'The dungeon screen with numbered parts. The list below explains each number.',
  },
  head: {
    parts: 'The parts of the screen',
    more: 'Shown only sometimes',
    icons: 'Find by icon',
    marks: 'Marks on the map',
    numbers: 'Colours of floating text',
    messageColors: 'Colours of messages',
    tap: 'Tapping the map',
    gestures: 'Touch',
    mouse: 'Mouse',
    keyboard: 'Keyboard',
    aiming: 'Throwing and zapping from the quickslot',
    stopping: 'Stopping, resting and carrying on',
    camera: 'Moving and zooming the view',
    notAvailable: 'Not in this game',
    bag: 'Backpack',
    itemSlot: 'Numbers and colours on an item',
    item: 'Item window',
    wikiLink: 'Wiki button in windows',
    gameMenu: 'Game menu',
    settings: 'Settings',
    title: 'Title page',
    chooseHero: 'Choosing a hero',
    rankings: 'Rankings',
    badges: 'Badges',
  },
  next: {
    controls: 'Next: {page}',
  },
  // 名字
  name: {
    // 名字
    hero: 'Portrait',
    compass: 'Compass',
    level: 'Level',
    experience: 'Experience bar',
    statusIcons: 'Status icons',
    depth: 'Floor number',
    keys: 'Keys',
    menu: 'Menu',
    enemies: 'Visible enemies',
    pickup: 'Pick up',
    resume: 'Resume',
    attack: 'Attack',
    messages: 'Messages',
    wait: 'Wait',
    search: 'Search',
    examine: 'Examine',
    backpack: 'Backpack',
    secondQuickslot: 'Second quickslot',
    quickslot: 'Quickslot',
    busy: 'Busy',
    prompt: 'Prompt bar',
    cancel: 'Cancel',
    gold: 'Gold',
    banners: 'Banners and notices',
    crosshair: 'Crosshair',
    asleep: 'Asleep',
    alert: 'Noticed you',
    targetHealth: 'Health bar over a head',
    searched: 'Searched tile',
    fog: 'Dark and dimmed tiles',
    'tab-backpack': 'Backpack tab',
    'tab-seeds': 'Seed pouch tab',
    'tab-scrolls': 'Scroll holder tab',
    'tab-wands': 'Wand holster tab',
    'tab-keys': 'Key ring tab',
    'journal-depth': 'Floor in the journal',
    'title-settings': 'Settings on the title page',
    exit: 'Back or leave',
    'challenges-off': 'Challenges, none on',
    'challenges-on': 'Challenges, some on',
    starving: 'Starving',
  },
  // 编号列表
  part: {
    // 编号列表
    hero: 'Your hero as they look now; it changes with armor. It turns red and drips when health is very low. Tap it to open the hero window.',
    compass:
      'Points from the middle of the view towards the stairs down. It appears once you have seen them or a scroll of magic mapping has revealed them.',
    level: "Your hero's level.",
    experience: 'The thin line along the top. When it is full you gain a level.',
    health: 'Your health. It has no number; the hero window has one.',
    statusIcons:
      'What is affecting your hero now. It does not show how long is left. The names are on the {tab} page of the hero window.',
    depth: 'The floor you are on.',
    keys: 'How many iron keys for this floor you carry. Other keys are not counted here; look in the backpack.',
    menu: 'Opens the game menu.',
    enemies:
      'How many enemies you can see, sleeping ones too. Each tap moves the view to the next one and puts a health bar over it; tapping when it already has the bar removes the bar.',
    pickup: 'Something is under your feet. Tap to pick it up or open it.',
    resume:
      'Appears when the game stopped your hero, for example because a new enemy came into view. Tap to carry on. Stopping by your own tap does not show it.',
    attack:
      'Attacks the monster shown, which is next to your hero. With several next to you one is picked at random; it stays until it leaves your side or you hit another.',
    messages:
      'What just happened. New lines push old ones out, and you cannot scroll back. The picture shows no message.',
    wait: 'Tap to let one turn pass. Hold to rest until your health is full, you are starving, you are hurt or a new enemy comes into view.',
    search: {
      one: 'Searches around your hero for hidden doors, traps and objects. What is in range and in view is always found. It takes at least {n} turn.',
      other:
        'Searches around your hero for hidden doors, traps and objects. What is in range and in view is always found. It takes at least {n} turns.',
    },
    examine: 'Tap it, then a tile, to read what is there. It takes no turn.',
    backpack: 'Tap to open the backpack. Hold to open the catalogue of potions and scrolls.',
    secondQuickslot:
      'Turn it on in the settings inside the game. If it stays empty, it is off again after you leave the game and continue.',
    quickslot:
      'Uses the item in it. When it is empty or used up, tapping lets you choose one. Hold to change it.',
    busy: 'Turning dots under the portrait mean your hero is busy; the toolbar is dimmed and does not respond.',
    prompt: 'Appears when you need to pick a tile, and says what for. The cross cancels.',
    gold: 'When your gold changes, the amount shows over the backpack button for a moment. Things you pick up fly into that button.',
    banners:
      'Large banners mark a defeated boss and the end of the game, and a button under the last one starts again. A banner also appears when you earn a badge. A failed save is reported under the status bar.',
  },
  // 地图上的标记
  mark: {
    // 地图上的标记
    asleep: 'Over a monster: it is asleep. Over your hero: resting.',
    alert:
      'The monster has just noticed something: it saw your hero or was drawn by a noise. It goes when the monster takes its turn.',
    targetHealth:
      'Green is the health left. It appears on the monster you hit up close, threw or zapped at, or picked with the enemy button. Only one monster has it at a time.',
    crosshair: 'The quickslot is aiming at this monster.',
    searched: 'Tiles you have just searched flash blue.',
    fog: 'Black: not visited and unknown. Dimmed: visited but out of sight, and monsters there are not shown. Dimmed and bluish: not visited, but revealed by a scroll of magic mapping.',
    noLost:
      'There is no mark for a monster that has lost track of you. Use {button} to see what it is doing.',
  },
  // 颜色
  numbers: {
    // 颜色
    intro: 'Text that rises over a head:',
  },
  floating: {
    default: 'White: waiting and searching.',
    positive: 'Green: healing, experience, a new level and good effects.',
    neutral: 'Yellow: a dodged or blocked attack, and gold picked up.',
    warning:
      'Orange: damage that leaves more than half of the health. The colour tells what is left, not how hard the hit was.',
    negative: 'Red: damage that leaves half of the health or less, and bad effects.',
  },
  log: {
    info: 'White: an ordinary event.',
    positive: 'Green: something good.',
    warning: 'Orange: a warning.',
    negative: 'Red: something bad.',
    highlight: 'Yellow: something to take note of.',
  },
  // 操作页
  controls: {
    // 操作页
    intro: 'How to do things by touch, with a mouse and with a keyboard.',
  },
  tap: {
    intro: 'Tap or click a tile. The first line that fits decides what your hero does:',
    pot: 'An alchemy pot: choose a seed to cook as soon as you can see it; otherwise walk towards it first.',
    char: 'A character you can see: attack a monster, or walk over and talk to a quest giver or shopkeeper.',
    heap: 'An item you can see: walk there and pick it up, buy it or open it, even if it is under your feet.',
    door: 'A locked door: walk there and unlock it.',
    stairs:
      'Stairs: walk there and go up or down, with no further question. The way up on the first floor only lets you out when you carry the amulet.',
    else: 'Anything else: walk there. Black, unknown tiles cannot be reached. A chasm next to you first asks whether you want to jump.',
    busy: 'While your hero is already doing something, a tap anywhere only stops them.',
  },
  col: {
    want: 'To',
    how: 'Do this',
  },
  want: {
    walk: 'Walk, attack, pick up, open',
    pan: 'Move the view',
    zoom: 'Zoom the map',
    hold: 'Long press a button',
    stop: 'Stop what your hero is doing',
    close: 'Close a window',
    menu: 'Open the menu',
    bag: 'Open the backpack',
    focus: 'Move between buttons',
  },
  how: {
    tapCell: 'Tap the tile',
    clickCell: 'Click the tile',
    noKeys: 'Not possible; only the toolbar and side buttons work',
    dragFinger: 'Drag with one finger',
    dragMouse: 'Drag with the button held',
    pinch: 'Pinch with two fingers',
    zoomButtons: 'Use the zoom buttons in the settings',
    holdFinger: { one: 'Hold for {n} second', other: 'Hold for {n} seconds' },
    holdMouse: {
      one: 'Hold for {n} second, or right click',
      other: 'Hold for {n} seconds, or right click',
    },
    shiftEnter: 'With the button focused, press Shift and Enter',
    tapAnywhere: 'Tap anywhere on the map',
    clickAnywhere: 'Click anywhere on the map',
    esc: 'Press Esc',
    tapOutside: 'Tap outside it',
    clickOutside: 'Click outside it',
    menuButton: 'Tap the menu button',
    clickMenuButton: 'Click the menu button',
    escMenu: 'Press Esc when there is nothing to cancel',
    bagButton: 'Tap the backpack button',
    clickBagButton: 'Click the backpack button',
    menuKey:
      'Press the context menu key; it opens the bag you looked at last, and pressing it again closes it',
    tab: 'Tab and Shift with Tab; Enter or Space presses. In tabs, use the arrow keys, Home and End',
  },
  android:
    'The Android back gesture or button works like Esc where the browser supports it. On an iPhone, swiping back leaves the page.',
  closableWhere:
    'A few questions need an answer: tapping outside or pressing Esc does not close them.',
  longPressWhere:
    'Only the wait, backpack and quickslot buttons and items in the backpack have a long press.',
  aiming: {
    first:
      'With a thrown weapon or a wand in the quickslot, tap it once to aim. If a visible enemy can be hit, a crosshair appears on the slot and on that enemy.',
    second:
      'Tap the slot again to throw or zap at it, or tap a tile yourself. Without a crosshair you have to pick a tile.',
    which:
      'The last target is kept while it can still be hit; otherwise it is the first enemy that can be hit, not always the nearest.',
    cancel: 'The cross on the prompt bar, or Esc, gives up.',
  },
  stopping: {
    text: 'Your hero stops on their own when a new enemy comes into view; the {button} button then carries on. A tap or Esc stops them too.',
    rest: 'Hold {button} to rest. A “Zz” shows over your hero meanwhile.',
    windows:
      'The game does not pause while a window is open. A hero walking a long way keeps going, even down the stairs, and the window shows things as they were when it opened.',
  },
  camera: {
    text: 'After you drag, or zoom with two fingers, the view stops following your hero; one step makes it follow again. The map can be zoomed with two fingers or with the buttons in the settings.',
  },
  no: {
    bossBar: 'Bosses have no health bar of their own; theirs is over the head like any monster.',
    turns: 'Status effects do not show how many turns are left.',
    minimap: 'There is no minimap; drag the view to look around.',
    keys: 'The keyboard cannot walk your hero, and no letter keys are bound to search or wait. The mouse wheel does not zoom. Gamepads are not supported.',
    tooltips: 'Hovering over a button shows no tooltip.',
    scrollback: 'Old messages cannot be scrolled back to.',
  },
  // 窗口页
  windows: {
    // 窗口页
    intro: 'What the numbers in the backpack mean, and what each window and menu holds.',
  },
  bag: {
    text: 'The first four places are weapon, armor and two rings; empty ones show their shape. The last place is your gold. Pouches, holders and key rings you own add tabs.',
    hold: 'Hold an item that can go in the quickslot to put it in the first slot; the backpack closes.',
  },
  slot: {
    alt: 'An item with a number at each of four places.',
    quantity:
      'Quantity; charges left and most charges of a wand (a question mark when unknown); how full the dew vial is; the floor a key is for.',
    strength:
      'Strength needed by a weapon or armor. After a colon it is exact, and red when you are too weak; in orange with a question mark it is only usual for that kind.',
    level:
      'Upgrade level: green above zero, red below, orange when broken. Nothing at zero, unless it is known to be cursed.',
    durability:
      'Three small squares show durability: fewer green ones means more worn. Not drawn while the level is unknown.',
    equipped: 'Lighter background: you are wearing it.',
    unidentified: 'Purple: not identified.',
    cursed: 'Red: known to be cursed.',
    faded: 'Faded icon and numbers: it cannot be chosen now.',
  },
  item: {
    text: 'The name has the colour of the upgrade level and the bar under it is durability. The buttons are what you can do; the yellow one is what the quickslot does with it.',
  },
  hero: {
    text: 'Strength, health, experience, gold collected and deepest floor; a second page lists your status effects. From here you open {catalogue} and {journal}.',
  },
  catalogue: {
    text: 'All potions and scrolls. Known ones show their look and open when tapped; ones you carry show the quantity and can be used from here. Unknown ones show a question mark with their name and cannot be opened.',
    busy: 'While your hero is busy, the action buttons opened from here do nothing.',
  },
  journal: {
    text: 'Which floor the wells, alchemy pots, gardens, statues, sacrificial fires and quest givers you have found are on; the current floor is highlighted. An entry goes away once it is used up or finished. Shops are not listed.',
  },
  examine: {
    text: 'A monster shows its description, health, effects and what it is doing now. Your own hero opens the hero window. Elsewhere you read about the item, plant or ground. Out of sight only the ground is told, and unvisited places are unknown.',
  },
  wikiLink: {
    text: 'Windows about an item, a monster, a plant or some kinds of ground, including what you open from the catalogue, have a small grey Wiki button at the right end of the title line when the Wiki covers the thing. It opens that entry in a new tab; your game stays where it is.',
    unknown:
      'For a potion, scroll, wand or ring you have not identified, it only opens the page for that kind. Chests, graves, remains, and traps or doors you have not found have no button. The shop’s buy and sell windows have none either; examining goods on sale does show one.',
  },
  menu: {
    settings: 'Opens the settings.',
    challenges: 'Shows the challenges of this game; only there when some are on.',
    wiki: 'Opens this Wiki in a new tab.',
    start: 'Starts a new game; only after your hero has died.',
    rankings: 'Opens the rankings; only after your hero has died.',
    mainMenu: 'Leaves to the title page. The game is saved.',
    return: 'Closes the menu.',
  },
  settings: {
    inGame: 'Inside the game:',
    title: 'On the title page:',
  },
  set: {
    zoomOut: 'Makes the map smaller.',
    defaultZoom: 'Back to the usual size.',
    zoomIn: 'Makes the map larger.',
    scaleUp: 'Draws the interface one size larger.',
    immersive: 'Full screen. Not listed when the browser cannot do it.',
    music: 'Music on or off.',
    sound: 'Sound effects on or off.',
    brightness: 'Makes the dungeon brighter.',
    quickslot: 'Shows the second quickslot.',
    language: 'Changes the language of the game.',
    agent: 'Whether an AI in your browser may see and play the game. On unless you turn it off.',
  },
  title: {
    text: 'Four entries: {play}, {rankings}, {badges} and {about}. {settings}, the language button and a {wiki} button that opens this Wiki in a new tab share one upper corner, and the arrow in the other goes back to the site’s home page.',
  },
  choose: {
    text: 'Tap a class to select it and tap it again to read about it. Each class has its own saved game, and starting a new one deletes it. The challenges button works once you have won a game. Some classes have to be unlocked first. The first time you start a new game, a story is shown on a black page; close it to enter the dungeon.',
  },
  rankings: {
    text: 'The best games by score, one line each, with a glow behind the latest. Tap a line for its numbers, equipment and the badges earned in it.',
  },
  badges: {
    text: 'Badges you have come first; tap one to read how you got it. The others are greyed out and cannot be opened.',
  },
  pages: {
    back: 'On these pages the arrow in the corner goes back, and so does Esc. On the title page Esc only closes windows.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'More: {page}',
} as const;
