// 登记 items.quest 包 里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { CorpseDust } from '@logic/items/quest/CorpseDust';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { DriedRose } from '@logic/items/quest/DriedRose';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { PhantomFish } from '@logic/items/quest/PhantomFish';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { RatSkull } from '@logic/items/quest/RatSkull';

export const itemsQuest = {
  classes: () => ({}),
  stored: () => [
    { id: 'items.quest.CorpseDust', restorable: true, cl: CorpseDust },
    { id: 'items.quest.DarkGold', restorable: true, cl: DarkGold },
    { id: 'items.quest.DriedRose', restorable: true, cl: DriedRose },
    { id: 'items.quest.DwarfToken', restorable: true, cl: DwarfToken },
    { id: 'items.quest.PhantomFish', restorable: true, cl: PhantomFish },
    { id: 'items.quest.Pickaxe', restorable: true, cl: Pickaxe },
    { id: 'items.quest.RatSkull', restorable: true, cl: RatSkull },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
