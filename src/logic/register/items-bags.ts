// 登记 items.bags 包里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Bag } from '@logic/items/bags/Bag';
import { Keyring } from '@logic/items/bags/Keyring';
import { ScrollHolder } from '@logic/items/bags/ScrollHolder';
import { SeedPouch } from '@logic/items/bags/SeedPouch';
import { WandHolster } from '@logic/items/bags/WandHolster';

export const itemsBags = {
  classes: () => ({ ScrollHolder, SeedPouch, WandHolster }),
  stored: () => [
    { id: 'items.bags.Bag', restorable: true, cl: Bag },
    { id: 'items.bags.Keyring', restorable: true, cl: Keyring },
    { id: 'items.bags.ScrollHolder', restorable: true, cl: ScrollHolder },
    { id: 'items.bags.SeedPouch', restorable: true, cl: SeedPouch },
    { id: 'items.bags.WandHolster', restorable: true, cl: WandHolster },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
