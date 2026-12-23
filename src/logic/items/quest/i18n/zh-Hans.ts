// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: '尸尘',
    info: '这团尸尘看起来和普通灰尘球差不多，但你能感觉到里面潜伏着一股恶意的魔力……最好尽快脱手。',
  },
  DarkGold: {
    name: '暗金矿',
    info: '这种金属名中的暗并非源于其色泽(它看起来和普通黄金一样)，而是因为它会在阳光下熔化，令其在地表上毫无用处。',
  },
  DriedRose: {
    name: '干枯玫瑰',
    info: '这支玫瑰很久之前就枯萎了，但不知道为什么花瓣还保存得很好。',
  },
  DwarfToken: {
    name: '矮人徽记',
    info: '很多矮人和他们的造物都携带着这种小块金属，理由不详。兴许它是装饰物或什么身份识别牌。矮人都挺奇怪的。',
  },
  PhantomFish: {
    name: '幻影鱼',
    invisible: '你看到自己的手隐形了！',
    info: '你几乎看不见半空中的这条透明小鱼。到了水里，它就完全看不见了。',
  },
  Pickaxe: {
    noVein: '附近没有可供采掘的暗金矿脉。',
    name: '镐子',
    info: '这确实是件巨大又可靠的掘石工具。应该也能当武器用。',
  },
  RatSkull: {
    name: '巨大的老鼠头骨',
    info: '它是件不错的战利品，只是挂在墙上也太难闻了。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
