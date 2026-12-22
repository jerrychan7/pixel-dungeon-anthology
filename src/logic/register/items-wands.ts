// 登记 items.wands 包里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Charger, Wand } from '@logic/items/wands/Wand';
import { WandOfAmok } from '@logic/items/wands/WandOfAmok';
import { WandOfAvalanche } from '@logic/items/wands/WandOfAvalanche';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Sheep, WandOfFlock } from '@logic/items/wands/WandOfFlock';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { WandOfPoison } from '@logic/items/wands/WandOfPoison';
import { WandOfReach } from '@logic/items/wands/WandOfReach';
import { WandOfRegrowth } from '@logic/items/wands/WandOfRegrowth';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { WandOfTeleportation } from '@logic/items/wands/WandOfTeleportation';

export const itemsWands = {
  classes: () => ({ Wand, WandOfBlink }),
  stored: () => [
    { id: 'items.wands.WandOfTeleportation', restorable: true, cl: WandOfTeleportation },
    { id: 'items.wands.WandOfSlowness', restorable: true, cl: WandOfSlowness },
    { id: 'items.wands.WandOfFirebolt', restorable: true, cl: WandOfFirebolt },
    { id: 'items.wands.WandOfPoison', restorable: true, cl: WandOfPoison },
    { id: 'items.wands.WandOfRegrowth', restorable: true, cl: WandOfRegrowth },
    { id: 'items.wands.WandOfBlink', restorable: true, cl: WandOfBlink },
    { id: 'items.wands.WandOfLightning', restorable: true, cl: WandOfLightning },
    { id: 'items.wands.WandOfAmok', restorable: true, cl: WandOfAmok },
    { id: 'items.wands.WandOfReach', restorable: true, cl: WandOfReach },
    { id: 'items.wands.WandOfFlock', restorable: true, cl: WandOfFlock },
    { id: 'items.wands.WandOfDisintegration', restorable: true, cl: WandOfDisintegration },
    { id: 'items.wands.WandOfAvalanche', restorable: true, cl: WandOfAvalanche },
    { id: 'items.wands.WandOfMagicMissile', restorable: true, cl: WandOfMagicMissile },
    { id: 'items.wands.WandOfFlock.Sheep', restorable: true, cl: Sheep },
    { id: 'items.wands.Wand.Charger', restorable: false, cl: Charger },
  ],
  // 次序和原版 Wand 的类表相同。魔弹法杖不参加外观分配，不在里面。
  register: () => {
    Wand.register([
      WandOfTeleportation,
      WandOfSlowness,
      WandOfFirebolt,
      WandOfPoison,
      WandOfRegrowth,
      WandOfBlink,
      WandOfLightning,
      WandOfAmok,
      WandOfReach,
      WandOfFlock,
      WandOfDisintegration,
      WandOfAvalanche,
    ]);
  },
} satisfies PackageClasses;
