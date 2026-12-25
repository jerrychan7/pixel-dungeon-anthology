// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer)。
// 对应 [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#TXT_SELECT_ITEM)。
// 出处写 own 的几条是本项目自己写的文字。

export const en = {
  Toolbar: {
    examinePrompt: 'Select a cell to examine',
    label: 'Toolbar',
    wait: 'Wait',
    search: 'Search',
    examine: 'Examine',
    inventory: 'Inventory',
  },
  QuickSlot: {
    selectItem: 'Select an item for the quickslot',
    empty: 'Empty quickslot',
  },
  AttackIndicator: {
    attack: 'Attack {name}',
  },
  Banner: {
    gameOver: 'Game over',
    bossSlain: 'Boss slain',
  },
  BusyIndicator: {
    busy: 'Busy',
  },
  DangerIndicator: {
    visibleEnemies: { one: '{count} visible enemy', other: '{count} visible enemies' },
  },
  LootIndicator: {
    pickUp: 'Pick up',
  },
  ResumeButton: {
    resume: 'Resume',
  },
  StatusPane: {
    hero: 'Hero',
    health: 'Health',
    menu: 'Menu',
  },
  Toast: {
    close: 'Close',
  },
} as const;
