// Беларуская。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 be.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} загубства',
  },
  Fire: {
    name: '{item} полымя',
  },
  Horror: {
    name: '{item} кашмару',
  },
  Instability: {
    name: '{item} хаосу',
  },
  Leech: {
    name: '{item} вампірызму',
  },
  Luck: {
    name: '{item} поспеху',
  },
  Paralysis: {
    name: '{item} ашаламлення',
  },
  Poison: {
    name: '{item} атруты',
  },
  Shock: {
    name: '{item} маланак',
  },
  Slowness: {
    name: '{item} холаду',
  },
  Tempering: {
    name: '{item} загартоўкі',
  },
} satisfies Translation<typeof en, 'be'>;
