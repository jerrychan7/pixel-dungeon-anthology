// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: '飲用',
    drop: '放下',
    throw: '扔出',
    endTheGame: '結束遊戲',
    apply: '添上',
    equip: '裝備',
    unequip: '取下',
    shatter: '擊碎',
    set: '設置',
    return: '返回',
    read: '閱讀',
    light: '點燃',
    spectralBlades: '靈能之刃',
    moltenEarth: '熔融之土',
    smokeBomb: '煙霧爆彈',
    heroicLeap: '英勇跳躍',
    open: '打開',
    eat: '食用',
    mine: '挖礦',
    zap: '釋放',
    disenchant: '褪魔',
    reforge: '重鑄',
    plant: '種植',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
