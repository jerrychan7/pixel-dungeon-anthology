// 登记 items.keys 包里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { GoldenKey } from '@logic/items/keys/GoldenKey';
import { IronKey } from '@logic/items/keys/IronKey';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';

export const itemsKeys = {
  classes: () => ({}),
  stored: () => [
    { id: 'items.keys.GoldenKey', restorable: true, cl: GoldenKey },
    { id: 'items.keys.IronKey', restorable: true, cl: IronKey },
    { id: 'items.keys.SkeletonKey', restorable: true, cl: SkeletonKey },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
