// 对应 [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#TXT_TITLE,TXT_POTIONS,TXT_SCROLLS)。
// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#TXT_CATALOGUS,TXT_STATS,TXT_BUFFS,TXT_JOURNAL,TXT_STR,TXT_HEALTH,TXT_EXP,TXT_GOLD,TXT_DEPTH)。
// 对应 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#TXT_PROMPT,TXT_SELECT,TXT_REFORGE)。
// 对应 [WndChallenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChallenges.java#TITLE)。
// 对应 [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#TXT_MASTERY)。
// 对应 [WndError.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndError.java#TXT_TITLE)。
// 对应 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_SETTINGS,TXT_CHALLEGES,TXT_START,TXT_RANKINGS,TXT_MENU,TXT_RETURN)。
// 对应 [WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#TXT_TITLE)。
// 对应 [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#TXT_STATS,TXT_ITEMS,TXT_BADGES,TXT_TITLE,TXT_CHALLENGES,TXT_STR,TXT_HEALTH,TXT_DURATION,TXT_DEPTH,TXT_ENEMIES,TXT_GOLD,TXT_FOOD,TXT_ALCHEMY,TXT_ANKHS,TXT_ERROR)。
// 对应 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_ZOOM_DEFAULT,TXT_SCALE_UP,TXT_IMMERSIVE,TXT_BRIGHTNESS,TXT_QUICKSLOT,TXT_MUSIC,TXT_SOUND)。
// 出处写 own 的几条是本项目自己写的文字。

export const en = {
  Language: {
    label: 'Language',
    saveFailed: "Couldn't save the game, so the language wasn't changed.",
    unreviewed: 'Partly not reviewed by a native speaker',
    cancel: 'Cancel',
    keep: "Don't change language",
    reload: 'Refresh page',
  },
  WndItem: {
    durability: 'Durability',
  },
  WndHero: {
    catalogus: 'Catalogus',
    hero: 'Hero',
    stats: 'Stats',
    buffs: 'Buffs',
    journal: 'Journal',
    strength: 'Strength',
    health: 'Health',
    experience: 'Experience',
    goldCollected: 'Gold Collected',
    maximumDepth: 'Maximum Depth',
  },
  WndCatalogus: {
    title: 'Catalogus',
    potions: 'Potions',
    scrolls: 'Scrolls',
  },
  BadgesList: {
    title: 'Badges',
  },
  WndBag: {
    bags: 'Bags',
    backpack: 'Backpack',
    noWeapon: 'no weapon',
    noArmor: 'no armor',
    noRing: 'no ring',
  },
  WndBlacksmith: {
    name: 'Troll blacksmith',
    prompt:
      "Ok, a deal is a deal, dat's what I can do for you: I can reforge 2 items and turn them into one of a better quality.",
    select: 'Select an item to reforge',
    firstItem: 'first item',
    secondItem: 'second item',
    reforge: 'Reforge them',
  },
  WndChallenges: {
    title: 'Challenges',
  },
  WndClass: {
    mastery: 'Mastery',
  },
  WndError: {
    title: 'ERROR',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Settings',
    challenges: 'Challenges',
    start: 'Start New Game',
    rankings: 'Rankings',
    mainMenu: 'Main Menu',
    return: 'Return to Game',
  },
  WndJournal: {
    title: 'Journal',
  },
  WndStory: {
    label: 'Story',
  },
  WndRanking: {
    label: 'Ranking',
    stats: 'Stats',
    items: 'Items',
    badges: 'Badges',
    levelTitle: 'Level {level} {className}',
    challenges: 'Challenges',
    strength: 'Strength',
    health: 'Health',
    gameDuration: 'Game Duration',
    maximumDepth: 'Maximum Depth',
    mobsKilled: 'Mobs Killed',
    goldCollected: 'Gold Collected',
    foodEaten: 'Food Eaten',
    potionsCooked: 'Potions Cooked',
    ankhsUsed: 'Ankhs Used',
    error: 'Unable to load additional information',
  },
  WndSettings: {
    label: 'Settings',
    zoomOut: 'Zoom out',
    defaultZoom: 'Default Zoom',
    zoomIn: 'Zoom in',
    scaleUp: 'Scale up UI',
    immersive: 'Immersive mode',
    brightness: 'Brightness',
    quickslot: 'Second quickslot',
    music: 'Music',
    sound: 'Sound FX',
    agent: 'Let AI in your browser see and play the game',
  },
  WndLicenses: {
    originalGame: 'Original game',
    translations: 'Translations',
    languageIcon: 'Language button icon',
    fonts: 'Fonts',
    libraries: 'Libraries',
    fullRecord: 'Full license record',
    loading: 'Loading…',
    loadFailed: "Couldn't load the license text.",
    openFile: 'Open the file',
  },
} as const;
