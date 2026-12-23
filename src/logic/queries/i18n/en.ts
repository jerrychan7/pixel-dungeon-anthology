// 对应 [WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#TXT_CRYSTAL_CHEST,TXT_INSIDE)。
// 对应 [WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#TXT_CHEST,TXT_LOCKED_CHEST,TXT_TOMB,TXT_SKELETON,TXT_WONT_KNOW,TXT_NEED_KEY,TXT_OWNER,TXT_REMAINS)。
// 对应 [WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#TXT_NOTHING)。
// 对应 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#TXT_SALE)。
// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#TXT_TITLE)。
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer)。

export const en = {
  describeCell: {
    crystalChest: 'Crystal chest',
    inside: 'You can see {item} inside, but to open the chest you need a golden key.',
    unknown: "You don't know what is there.",
    nothing: 'There is nothing here.',
    sale: 'FOR SALE: {item} - {price}g',
    chest: 'Chest',
    lockedChest: 'Locked chest',
    tomb: 'Tomb',
    skeleton: 'Skeletal remains',
    wontKnow: "You won't know what's inside until you open it!",
    owner:
      'This ancient tomb may contain something useful, but its owner will most certainly object to checking.',
    remains:
      "This is all that's left from one of your predecessors. Maybe it's worth checking for any valuables.",
    needKey:
      "You won't know what's inside until you open it! But to open it you need a golden key.",
    mobStatus: '{status}.',
  },
  heroSheet: { title: 'Level {level} {className}' },
} as const;
