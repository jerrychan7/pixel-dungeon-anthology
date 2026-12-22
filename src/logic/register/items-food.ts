// 登记 items.food 包里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { ChargrilledMeat } from '@logic/items/food/ChargrilledMeat';
import { Food } from '@logic/items/food/Food';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { OverpricedRation } from '@logic/items/food/OverpricedRation';
import { Pasty } from '@logic/items/food/Pasty';

export const itemsFood = {
  classes: () => ({ MysteryMeat }),
  stored: () => [
    { id: 'items.food.ChargrilledMeat', restorable: true, cl: ChargrilledMeat },
    { id: 'items.food.Food', restorable: true, cl: Food },
    { id: 'items.food.FrozenCarpaccio', restorable: true, cl: FrozenCarpaccio },
    { id: 'items.food.MysteryMeat', restorable: true, cl: MysteryMeat },
    { id: 'items.food.OverpricedRation', restorable: true, cl: OverpricedRation },
    { id: 'items.food.Pasty', restorable: true, cl: Pasty },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
