// 登记这个包的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { HuntressArmor } from '@logic/items/armor/HuntressArmor';
import { LeatherArmor } from '@logic/items/armor/LeatherArmor';
import { MageArmor } from '@logic/items/armor/MageArmor';
import { MailArmor } from '@logic/items/armor/MailArmor';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { RogueArmor } from '@logic/items/armor/RogueArmor';
import { ScaleArmor } from '@logic/items/armor/ScaleArmor';
import { WarriorArmor } from '@logic/items/armor/WarriorArmor';

export const itemsArmor = {
  classes: () => ({}),
  stored: () => [
    { id: 'items.armor.ClothArmor', restorable: true, cl: ClothArmor },
    { id: 'items.armor.HuntressArmor', restorable: true, cl: HuntressArmor },
    { id: 'items.armor.LeatherArmor', restorable: true, cl: LeatherArmor },
    { id: 'items.armor.MageArmor', restorable: true, cl: MageArmor },
    { id: 'items.armor.MailArmor', restorable: true, cl: MailArmor },
    { id: 'items.armor.PlateArmor', restorable: true, cl: PlateArmor },
    { id: 'items.armor.RogueArmor', restorable: true, cl: RogueArmor },
    { id: 'items.armor.ScaleArmor', restorable: true, cl: ScaleArmor },
    { id: 'items.armor.WarriorArmor', restorable: true, cl: WarriorArmor },
  ],
  register: () => {
    ClassArmor.register({
      WARRIOR: WarriorArmor,
      MAGE: MageArmor,
      ROGUE: RogueArmor,
      HUNTRESS: HuntressArmor,
    });
  },
} satisfies PackageClasses;
