// 对应 [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#AC_DRINK)。
// 对应 [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#AC_DROP,AC_THROW)。
// 出处写 own 的几条是本项目自己写的文字。

export const en = {
  ActionLabel: {
    drink: 'DRINK',
    drop: 'DROP',
    throw: 'THROW',
  },
  About: {
    sourceCode: 'Source code of this edition',
    licenses: 'Licenses',
  },
  Language: {
    loadFailed: "Couldn't load {name}. Showing English.",
    retry: 'Retry',
    retrying: 'Retrying…',
    stillFailed: "Still couldn't load {name}. Check your connection.",
    refresh: 'The game has been updated. Please refresh the page.',
    close: 'Close',
  },
  App: {
    pageTitle: 'Pixel Dungeon Anthology: Web Edition',
    readingSaves: 'Reading saved games...',
    loadingImages: 'Loading images',
    imageProgress: 'Image loading progress',
    retry: 'Retry',
    slow: 'This is taking a long time. You can keep waiting, or refresh the page.',
    saveFailed: "The game couldn't be saved. If you close the page now, you will lose progress.",
  },
  Failure: {
    openSavesDetail: "The browser couldn't open the saved-game database.",
    saveSlowDetail: 'Saving the game is taking too long.',
    seeConsole: 'The details are in the browser console.',
    startFailed: 'The game failed to start. Please refresh the page.',
    unsupported: "This browser can't run the game.",
    unsupportedDetail:
      'The browser lacks features that saving needs (navigator.locks and IndexedDB). This happens when the browser is too old, or when the game is opened from an http address on a local network: use https or localhost.',
    readSaves: "Couldn't read the saved games.",
    openElsewhere: 'The game is already open in another tab. Close that one, then press Retry.',
    images: "Couldn't load the images.",
    imagesDetail: 'Images that failed to load: {count} ({names}).',
    crashed: 'Something went wrong in the game. Please refresh the page.',
    screen: 'Something went wrong on the screen. Please refresh the page.',
    screenStart: "Couldn't start the screen.",
    webgl2:
      "This browser can't open WebGL2, so the dungeon can't be drawn. Use a newer browser, or turn on hardware acceleration in the browser settings.",
    endRun: 'Something went wrong while ending this run. Please refresh the page.',
    listSeparator: ', ',
  },
} as const;
