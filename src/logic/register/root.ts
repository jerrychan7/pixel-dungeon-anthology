// 登记 根包 里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { JournalRecord } from '@logic/Journal';
import { RankingsRecord } from '@logic/Rankings';

export const root = {
  classes: () => ({}),
  stored: () => [
    { id: 'Journal.Record', restorable: true, cl: JournalRecord },
    { id: 'Rankings.Record', restorable: true, cl: RankingsRecord },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
