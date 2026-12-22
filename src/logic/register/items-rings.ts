// 登记 items.rings 包里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Ring } from '@logic/items/rings/Ring';
import { Accuracy, RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { Detection, RingOfDetection } from '@logic/items/rings/RingOfDetection';
import { Resistance, RingOfElements } from '@logic/items/rings/RingOfElements';
import { Evasion, RingOfEvasion } from '@logic/items/rings/RingOfEvasion';
import { Haggling, RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { Haste, RingOfHaste } from '@logic/items/rings/RingOfHaste';
import { Herbalism, RingOfHerbalism } from '@logic/items/rings/RingOfHerbalism';
import { Rejuvenation, RingOfMending } from '@logic/items/rings/RingOfMending';
import { Power, RingOfPower } from '@logic/items/rings/RingOfPower';
import { Satiety, RingOfSatiety } from '@logic/items/rings/RingOfSatiety';
import { RingShadows, RingOfShadows } from '@logic/items/rings/RingOfShadows';
import { Thorns, RingOfThorns } from '@logic/items/rings/RingOfThorns';

export const itemsRings = {
  classes: () => ({
    Haggling,
    Herbalism,
    Power,
    Resistance,
    Ring,
    RingOfHaggler,
    RingOfThorns,
  }),
  stored: () => [
    { id: 'items.rings.RingOfMending', restorable: true, cl: RingOfMending },
    { id: 'items.rings.RingOfDetection', restorable: true, cl: RingOfDetection },
    { id: 'items.rings.RingOfShadows', restorable: true, cl: RingOfShadows },
    { id: 'items.rings.RingOfPower', restorable: true, cl: RingOfPower },
    { id: 'items.rings.RingOfHerbalism', restorable: true, cl: RingOfHerbalism },
    { id: 'items.rings.RingOfAccuracy', restorable: true, cl: RingOfAccuracy },
    { id: 'items.rings.RingOfEvasion', restorable: true, cl: RingOfEvasion },
    { id: 'items.rings.RingOfSatiety', restorable: true, cl: RingOfSatiety },
    { id: 'items.rings.RingOfHaste', restorable: true, cl: RingOfHaste },
    { id: 'items.rings.RingOfHaggler', restorable: true, cl: RingOfHaggler },
    { id: 'items.rings.RingOfElements', restorable: true, cl: RingOfElements },
    { id: 'items.rings.RingOfThorns', restorable: true, cl: RingOfThorns },
    // 效果要由戴着的戒指重新造，读档时不恢复。
    { id: 'items.rings.RingOfMending.Rejuvenation', restorable: false, cl: Rejuvenation },
    { id: 'items.rings.RingOfDetection.Detection', restorable: false, cl: Detection },
    { id: 'items.rings.RingOfShadows.Shadows', restorable: false, cl: RingShadows },
    { id: 'items.rings.RingOfPower.Power', restorable: false, cl: Power },
    { id: 'items.rings.RingOfHerbalism.Herbalism', restorable: false, cl: Herbalism },
    { id: 'items.rings.RingOfAccuracy.Accuracy', restorable: false, cl: Accuracy },
    { id: 'items.rings.RingOfEvasion.Evasion', restorable: false, cl: Evasion },
    { id: 'items.rings.RingOfSatiety.Satiety', restorable: false, cl: Satiety },
    { id: 'items.rings.RingOfHaste.Haste', restorable: false, cl: Haste },
    { id: 'items.rings.RingOfHaggler.Haggling', restorable: false, cl: Haggling },
    { id: 'items.rings.RingOfElements.Resistance', restorable: false, cl: Resistance },
    { id: 'items.rings.RingOfThorns.Thorns', restorable: false, cl: Thorns },
  ],
  // 次序和原版 Ring 的类表相同。
  register: () => {
    Ring.register([
      RingOfMending,
      RingOfDetection,
      RingOfShadows,
      RingOfPower,
      RingOfHerbalism,
      RingOfAccuracy,
      RingOfEvasion,
      RingOfSatiety,
      RingOfHaste,
      RingOfHaggler,
      RingOfElements,
      RingOfThorns,
    ]);
  },
} satisfies PackageClasses;
