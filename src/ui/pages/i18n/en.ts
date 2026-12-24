// 对应 [AboutScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AboutScene.java#TXT)。
// 对应 [AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#TXT,TXT_EXIT,TXT_STAY)。
// 对应 [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#TXT_TITLE)。
// 对应 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#TXT_DESCENDING,TXT_ASCENDING,TXT_LOADING,TXT_RESURRECTING,TXT_RETURNING,TXT_FALLING,ERR_FILE_NOT_FOUND,ERR_GENERIC)。
// 对应 [RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#TXT_TITLE,TXT_NO_GAMES,TXT_TOTAL,TXT_NO_INFO)。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#TXT_UNLOCK,TXT_LOAD,TXT_NEW,TXT_ERASE,TXT_DPTH_LVL,TXT_REALLY,TXT_WARNING,TXT_YES,TXT_NO,TXT_WIN_THE_GAME)。
// 对应 [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create)。
// 对应 [TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#TXT_PLAY,TXT_HIGHSCORES,TXT_BADGES,TXT_ABOUT)。
// 出处写 own 的几条是本项目自己写的文字。

export const en = {
  AboutScene: {
    title: 'About',
    text: "Code & graphics: Watabou\nMusic: Cube_Code\n\nThis game is inspired by Brian Walker's Brogue. Try it on Windows, Mac OS or Linux - it's awesome! ;)\n\nPlease visit official website for additional info:",
    portedFrom: 'Ported from {game}',
    edition:
      "This edition is a from-scratch TypeScript rewrite of Pixel Dungeon, released under GPLv3. The graphics are from Watabou's Pixel Dungeon (GPLv3), packed into one image and converted to WebP.",
    translations:
      'Translations are taken from Shattered Pixel Dungeon, Easier Sprouted PD and Remixed Dungeon, with changes and additions.',
  },
  AmuletScene: {
    amulet: 'Amulet of Yendor',
    text: 'You finally hold it in your hands, the Amulet of Yendor. Using its power you can take over the world or bring peace and prosperity to people or whatever. Anyway, your life will change forever and this game will end here. Or you can stay a mere mortal a little longer.',
    exit: "Let's call it a day",
    stay: "I'm not done yet",
  },
  BadgesScene: {
    title: 'Your Badges',
    locked: 'Locked badge',
  },
  ExitButton: {
    back: 'Back',
  },
  InterlevelScene: {
    descending: 'Descending...',
    ascending: 'Ascending...',
    loading: 'Loading...',
    resurrecting: 'Resurrecting...',
    returning: 'Returning...',
    falling: 'Falling...',
    fileNotFound: 'File not found. For some reason.',
    error: 'Something went wrong...',
  },
  RankingsScene: {
    title: 'Top Rankings',
    noGames: 'No games have been played yet.',
    total: 'Games played: ',
    noInfo: 'No additional information',
    unreadable: "Couldn't read the rankings.",
  },
  StartScene: {
    selectHero: 'Select Your Hero',
    challenges: 'Challenges',
    unlock: 'To unlock this character class, slay the 3rd boss with any other class',
    load: 'Load Game',
    newGame: 'New Game',
    erase: 'Erase current game',
    depthLevel: 'Depth: {depth}, level: {level}',
    really: 'Do you really want to start new game?',
    warning: 'Your current game progress will be erased.',
    yes: 'Yes, start new game',
    no: 'No, return to main menu',
    winTheGame: 'To unlock "Challenges", win the game with any character class.',
    damagedSave:
      "This class's saved game can't be read. A copy of it will be kept when you start a new game.",
  },
  SurfaceScene: {
    pet: 'Pet',
    gameOver: 'Game Over',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Play',
    rankings: 'Rankings',
    badges: 'Badges',
    about: 'About',
    settings: 'Settings',
    exit: 'Exit Game',
    stay: 'Stay',
    leaveAnyway: 'Leave anyway',
  },
} as const;
