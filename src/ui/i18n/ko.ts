// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: '마신다',
    drop: '떨어트린다',
    throw: '던진다',
    endTheGame: '게임을 끝낸다',
    apply: '적용',
    equip: '착용한다',
    unequip: '해제한다',
    shatter: '깨트린다',
    set: '위치 지정',
    return: '귀환하기',
    read: '읽는다',
    light: '불을 붙인다',
    spectralBlades: '귀검',
    moltenEarth: '용암 분출',
    smokeBomb: '연막탄',
    heroicLeap: '영웅의 도약',
    open: '열기',
    eat: '먹는다',
    mine: '광산',
    zap: '발사한다',
    disenchant: '마법 분해',
    reforge: '재주조',
    plant: '심는다',
  },
} satisfies Translation<typeof en, 'ko'>;
