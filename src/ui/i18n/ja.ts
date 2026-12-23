// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: '飲み干す',
    drop: '落とす',
    throw: '投げる',
    endTheGame: 'ゲームをクリアする',
    apply: '適応する',
    equip: '装備する',
    unequip: '装備を外す',
    shatter: '割る',
    set: '設定する',
    return: '戻る',
    read: '詠唱する',
    light: '点火する',
    spectralBlades: 'スペクトルブレード',
    moltenEarth: '大地の怒り',
    smokeBomb: 'スモークボム',
    heroicLeap: '英雄の跳躍',
    open: '開ける',
    eat: '食べる',
    mine: '掘る',
    zap: '放つ',
    disenchant: '魔法を解く',
    reforge: '鍛え直す',
    plant: '植える',
  },
} satisfies Translation<typeof en, 'ja'>;
