// 打法页页首的说明。正文在 *.en.md 和 *.zh-Hans.md。

export const en = {
  intro:
    '“Rules” lists what the game rules do. “Advice” is this wiki’s own suggestion, worked out from those rules; each one gives its reason with a link to where the fact is written.',
  newcomer: 'New to the screen? Read {screen} and {controls} first.',
  spoilerBosses: 'This page shows how each boss behaves and how to fight it.',
  spoilerRegions: 'This page shows the dangers, quests and bosses of each region.',
  boss: 'Boss',
  immune: 'Immune',
  resists: 'Resists',
  effect: {
    Paralysis: 'paralysis',
    Terror: 'terror',
    Sleep: 'lullaby',
    Poison: 'poison',
    Burning: 'fire',
    ToxicGas: 'toxic gas',
  },
} as const;
