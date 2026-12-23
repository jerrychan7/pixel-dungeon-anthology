// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: '屍骨灰燼',
    info: '在外觀上這團屍塵和普通灰塵球差不多。而您卻能夠感受到其中潛伏著一股充滿惡意的魔力。盡快脫手為上策。',
  },
  DarkGold: {
    name: '暗金礦',
    info: '這種金屬名字中的暗並非源於其色澤(它看起來跟普通的黃金一樣)，而是因為它會在陽光下熔化，使其在地表上毫無用處。',
  },
  DriedRose: {
    name: '乾枯玫瑰',
  },
  DwarfToken: {
    name: '矮人徽記',
    info: '很多矮人和他們的造物都攜帶著這種小塊金屬，理由不詳。可能是裝飾品或什麼身份識別證。 矮人都挺奇怪的。',
  },
  Pickaxe: {
    noVein: '您周圍沒有暗金脈可挖',
    name: '礦鎬',
  },
  RatSkull: {
    name: '巨大老鼠頭骨',
    info: '這看起來是個很好的戰利品，但掛在牆上也太難聞了。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
