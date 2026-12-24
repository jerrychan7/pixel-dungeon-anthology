// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '음침한 {item}',
  },
  Fire: {
    name: '불타는 {item}',
  },
  Horror: {
    name: '섬뜩한 {item}',
  },
  Instability: {
    name: '불안정한 {item}',
  },
  Leech: {
    name: '흡혈의 {item}',
  },
  Luck: {
    name: '행운의 {item}',
  },
  Paralysis: {
    name: '기절시키는 {item}',
  },
  Poison: {
    name: '맹독의 {item}',
  },
  Shock: {
    name: '짜릿한 {item}',
  },
  Slowness: {
    name: '차가운 {item}',
  },
  Tempering: {
    name: '단련된 {item}',
  },
} satisfies Translation<typeof en, 'ko'>;
