// 对应 [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#AC_DRINK)。
// 对应 [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#AC_DROP,AC_THROW)。
// About 和 Language 下的几条是本项目自己写的。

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
} as const;
