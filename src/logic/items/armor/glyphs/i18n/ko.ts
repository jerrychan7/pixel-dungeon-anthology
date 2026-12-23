// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '애정의 {item}',
  },
  AntiEntropy: {
    name: '반 엔트로피의 {item}',
  },
  AutoRepair: {
    name: '자동 수리의 {item}',
  },
  Bounce: {
    name: '탄력의 {item}',
  },
  Displacement: {
    name: '변위의 {item}',
  },
  Entanglement: {
    name: '속박의 {item}',
  },
  Metabolism: {
    name: '신진대사의 {item}',
  },
  Multiplicity: {
    name: '다중성의 {item}',
  },
  Potential: {
    name: '전위의 {item}',
  },
  Stench: {
    name: '악취의 {item}',
  },
  Viscosity: {
    name: '점성의 {item}',
    status: '{damage}의 피해 지연',
    deferred: '지연된 피해 ({damage})',
    killed: '점성의 상형문자가 당신을 죽였습니다...',
  },
} satisfies Translation<typeof en, 'ko'>;
