// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: '무리',
    youMissed: '당신의 공격: {enemy} {verb}',
    smbMissed: '{attacker}의 공격: {enemy} {verb}',
    outOfParalysis: '고통이 {name}을(를) 마비로부터 벗어나게 했습니다',
    hit: '{attacker}이(가) {defender}을(를) 때렸습니다.',
    kill: '{name}에 의해 죽었습니다...',
    defeat: '{attacker}이(가) {defender}을(를) 죽였습니다.',
    dodged: '회피',
    poisoned: '중독',
    amok: '광란',
    slowed: '감속',
    mind: '마음',
    vision: '비전',
    paralysed: '마비',
    frightened: '공포',
    rooted: '속박',
    crippled: '불구',
    bleeding: '출혈',
    dizzy: '현기증',
    invisible: '투명화',
  },
} satisfies Translation<typeof en, 'ko'>;
