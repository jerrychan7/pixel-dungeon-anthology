// 打法页页首的说明。正文在 *.en.md 和 *.zh-Hans.md。

import type { Draft } from '../core/draft-format';

export const draft = {
  intro: {
    en: '“[Rules]” lists what the game rules do. “[Advice]” is this wiki’s own suggestion, worked out from those rules; each one gives its reason with a link to where the fact is written.',
    'zh-Hans':
      '【规则】下面是游戏规则本身的做法；【建议】是本 wiki 按这些规则推出的打法，每条都写着理由，理由链到记着这条事实的地方。',
  },
  newcomer: {
    en: 'New to the screen? Read {screen} and {controls} first.',
    'zh-Hans': '不熟悉界面，先看{screen}和{controls}。',
  },
  spoilerBosses: {
    en: 'This page shows how each boss behaves and how to fight it.',
    'zh-Hans': '这一页写明了各个首领的行动和打法。',
  },
  spoilerRegions: {
    en: 'This page shows the dangers, quests and bosses of each region.',
    'zh-Hans': '这一页写明了各个区域的危险、任务和首领。',
  },
  boss: { en: 'Boss', 'zh-Hans': '首领' },
  immune: { en: 'Immune', 'zh-Hans': '免疫' },
  resists: { en: 'Resists', 'zh-Hans': '抵抗' },
  'effect.Paralysis': { en: 'paralysis', 'zh-Hans': '麻痹' },
  'effect.Terror': { en: 'terror', 'zh-Hans': '恐惧' },
  'effect.Sleep': { en: 'lullaby', 'zh-Hans': '催眠' },
  'effect.Poison': { en: 'poison', 'zh-Hans': '中毒' },
  'effect.Burning': { en: 'fire', 'zh-Hans': '燃烧' },
  'effect.ToxicGas': { en: 'toxic gas', 'zh-Hans': '毒气' },
} satisfies Draft;
