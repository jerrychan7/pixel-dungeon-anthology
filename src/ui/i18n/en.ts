// 对应 [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#AC_DRINK)。
// 对应 [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#AC_DROP,AC_THROW)。
// 对应 [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#AC_END)。
// 对应 [ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#AC_APPLY)。
// 对应 [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#AC_EQUIP)。
// 对应 [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#AC_UNEQUIP)。
// 对应 [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#AC_SHATTER)。
// 对应 [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#AC_SET)。
// 对应 [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#AC_RETURN)。
// 对应 [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#AC_READ)。
// 对应 [Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#AC_LIGHT)。
// 对应 [HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#AC_SPECIAL)。
// 对应 [MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#AC_SPECIAL)。
// 对应 [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#AC_SPECIAL)。
// 对应 [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#AC_SPECIAL)。
// 对应 [Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#AC_OPEN)。
// 对应 [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#AC_EAT)。
// 对应 [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#AC_MINE)。
// 对应 [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#AC_ZAP)。
// 对应 [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#AC_DISENCHANT)。
// 对应 [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#AC_REFORGE)。
// 对应 [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#AC_PLANT)。
// About、Language 和 App 下的几条是本项目自己写的。
// 1.9.2a 新增的句子见 [Wand.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/Wand.java#AC_MERGE)。

export const en = {
  ActionLabel: {
    drink: 'DRINK',
    drop: 'DROP',
    throw: 'THROW',
    endTheGame: 'END THE GAME',
    apply: 'APPLY',
    equip: 'EQUIP',
    unequip: 'UNEQUIP',
    shatter: 'SHATTER',
    set: 'SET',
    return: 'RETURN',
    read: 'READ',
    light: 'LIGHT',
    spectralBlades: 'SPECTRAL BLADES',
    moltenEarth: 'MOLTEN EARTH',
    smokeBomb: 'SMOKE BOMB',
    heroicLeap: 'HEROIC LEAP',
    open: 'OPEN',
    eat: 'EAT',
    mine: 'MINE',
    zap: 'ZAP',
    merge: 'MERGE',
    disenchant: 'DISENCHANT',
    reforge: 'REFORGE',
    plant: 'PLANT',
  },
  About: {
    sourceCode: 'Source code of this edition',
    licenses: 'Licenses',
  },
  Language: {
    loadFailed: "Couldn't load {name}. Showing English.",
    retry: 'Retry',
    retrying: 'Retrying…',
    connectionFailed: "Couldn't load {name}. Check your connection.",
    refresh: 'The game has been updated. Please refresh the page.',
    close: 'Close',
  },
  App: {
    newVersion: 'A new version is ready.',
    update: 'Update',
    pageTitle: 'Pixel Dungeon Anthology: Web Edition',
    readingSaves: 'Reading saved games...',
    loadingImages: 'Loading images',
    imageProgress: 'Image loading progress',
    retry: 'Retry',
    slow: 'This is taking a long time. You can keep waiting, or refresh the page.',
    saveFailed: "The game couldn't be saved. If you close the page now, you will lose progress.",
    saveFull:
      "Couldn't save: browser storage is full. Free up some space. Do not clear this site's data, or your saves will be lost.",
    close: 'Close',
    pageFailed: 'The page failed to load. Check your connection and try again.',
    newerSave:
      'This save was written by a newer version of the game. Refresh to get the latest version. Your save has not been changed. If you still see this after refreshing, try again later.',
    refresh: 'Refresh',
  },
  Failure: {
    openSavesDetail: "The browser couldn't open the saved-game database.",
    saveSlowDetail: 'Saving the game is taking too long.',
    seeConsole: 'The details are in the browser console.',
    startFailed: 'The game failed to start. Please refresh the page.',
    unsupported: "This browser can't run the game.",
    unsupportedDetail:
      'The browser lacks features that saving needs (navigator.locks and IndexedDB). This happens when the browser is too old, or when the game is opened from an http address on a local network: use https or localhost.',
    tooOldDetail: 'This browser is too old. Please update it or use another browser.',
    readSaves: "Couldn't read the saved games.",
    openElsewhere: 'The game is already open in another tab. Close that one, then press Retry.',
    images: "Couldn't load the images. If retrying doesn't help, please refresh the page.",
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
