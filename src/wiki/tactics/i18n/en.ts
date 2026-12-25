// 打法页页首的说明和两种栏的名字。正文在 *.<语言>.md。

export const en = {
  intro:
    '“{rules}” lists what the game rules do. “{advice}” is this wiki’s own suggestion, worked out from those rules; each one gives its reason with a link to where the fact is written.',
  rules: 'Rules',
  advice: 'Advice',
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
