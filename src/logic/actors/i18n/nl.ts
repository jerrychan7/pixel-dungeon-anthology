// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'monster',
    youMissed: '{enemy}: je aanval is {verb}',
    smbMissed:
      '{enemy}: aanval van {attacker} {verb} !werkwoordsvorm past niet in de Engelse zinsvolgorde',
    outOfParalysis: '{name}: de pijn verbreekt de verlamming',
    hit: '{attacker} raakte {defender}',
    kill: '{name} heeft je gedood...',
    defeat: '{attacker} versloeg {defender}',
    dodged: 'ontweken',
    poisoned: 'vergiftigd',
    amok: 'razend',
    slowed: 'vertraagd',
    mind: 'geest',
    vision: 'visie',
    paralysed: 'verlamd',
    frightened: 'verschrikt',
    rooted: 'geworteld',
    crippled: 'kreupel',
    bleeding: 'bloedend',
    dizzy: 'duizelig',
    invisible: 'onzichtbaar',
  },
} satisfies Translation<typeof en, 'nl'>;
