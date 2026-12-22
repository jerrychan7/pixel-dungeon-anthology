// 登记这个包的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { BattleAxe } from '@logic/items/weapon/melee/BattleAxe';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Glaive } from '@logic/items/weapon/melee/Glaive';
import { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import { Longsword } from '@logic/items/weapon/melee/Longsword';
import { Mace } from '@logic/items/weapon/melee/Mace';
import { Quarterstaff } from '@logic/items/weapon/melee/Quarterstaff';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Spear } from '@logic/items/weapon/melee/Spear';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { WarHammer } from '@logic/items/weapon/melee/WarHammer';

export const itemsWeaponMelee = {
  classes: () => ({ Knuckles }),
  stored: () => [
    { id: 'items.weapon.melee.BattleAxe', restorable: true, cl: BattleAxe },
    { id: 'items.weapon.melee.Dagger', restorable: true, cl: Dagger },
    { id: 'items.weapon.melee.Glaive', restorable: true, cl: Glaive },
    { id: 'items.weapon.melee.Knuckles', restorable: true, cl: Knuckles },
    { id: 'items.weapon.melee.Longsword', restorable: true, cl: Longsword },
    { id: 'items.weapon.melee.Mace', restorable: true, cl: Mace },
    { id: 'items.weapon.melee.Quarterstaff', restorable: true, cl: Quarterstaff },
    { id: 'items.weapon.melee.ShortSword', restorable: true, cl: ShortSword },
    { id: 'items.weapon.melee.Spear', restorable: true, cl: Spear },
    { id: 'items.weapon.melee.Sword', restorable: true, cl: Sword },
    { id: 'items.weapon.melee.WarHammer', restorable: true, cl: WarHammer },
  ],
  register: () => {},
} satisfies PackageClasses;
