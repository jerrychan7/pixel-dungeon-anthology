// 打法页页首的说明。正文在 *.en.md 和 *.zh-Hans.md。

import type { Draft } from '../core/draft-format';

export const draft = {
  intro: {
    en: '“[Rules]” lists what the game rules do. “[Advice]” is this wiki’s own suggestion, worked out from those rules; each one gives its reason with a link to where the fact is written.',
    'zh-Hans':
      '【规则】下面是游戏规则本身的做法；【建议】是本 wiki 按这些规则推出的打法，每条都写着理由，理由链到记着这条事实的地方。',
  },
} satisfies Draft;
