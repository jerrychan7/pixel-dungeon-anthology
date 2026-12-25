// 徽章页和挑战页（排行榜得分写在挑战页末尾）。取数在 collect.ts，页面在 badges.tsx、challenges.tsx。

import { defineCategory } from '../core/category';
import { BadgesPage } from './badges';
import { ChallengesPage } from './challenges';
import { collect } from './collect';
import { draft } from './draft';
import { sites } from './sites';

export const badges = defineCategory({
  name: 'badges',
  pages: ['badges', 'challenges'],
  implemented: true,
  spoilers: { badges: 'spoilerBadges', challenges: 'spoilerChallenges' },
  draft,
  sites,
  collect,
  render: (page, data) => (page === 'badges' ? BadgesPage({ data }) : ChallengesPage({ data })),
});
