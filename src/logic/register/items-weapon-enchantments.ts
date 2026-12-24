// 登记这个包的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { Fire } from '@logic/items/weapon/enchantments/Fire';
import { Horror } from '@logic/items/weapon/enchantments/Horror';
import { Instability } from '@logic/items/weapon/enchantments/Instability';
import { Leech } from '@logic/items/weapon/enchantments/Leech';
import { Luck } from '@logic/items/weapon/enchantments/Luck';
import { Paralysis } from '@logic/items/weapon/enchantments/Paralysis';
import { Poison } from '@logic/items/weapon/enchantments/Poison';
import { Shock } from '@logic/items/weapon/enchantments/Shock';
import { Slowness } from '@logic/items/weapon/enchantments/Slowness';
import { Tempering } from '@logic/items/weapon/enchantments/Tempering';

export const itemsWeaponEnchantments = {
  classes: () => ({ LeechEnchantment: Leech }),
  stored: () => [
    { id: 'items.weapon.enchantments.Death', restorable: true, cl: Death },
    { id: 'items.weapon.enchantments.Fire', restorable: true, cl: Fire },
    { id: 'items.weapon.enchantments.Horror', restorable: true, cl: Horror },
    { id: 'items.weapon.enchantments.Instability', restorable: true, cl: Instability },
    { id: 'items.weapon.enchantments.Leech', restorable: true, cl: Leech },
    { id: 'items.weapon.enchantments.Luck', restorable: true, cl: Luck },
    { id: 'items.weapon.enchantments.Paralysis', restorable: true, cl: Paralysis },
    { id: 'items.weapon.enchantments.Poison', restorable: true, cl: Poison },
    { id: 'items.weapon.enchantments.Shock', restorable: true, cl: Shock },
    {
      id: 'items.weapon.enchantments.Slowness',
      restorable: true,
      cl: Slowness,
      // 1.9.1 的存档里是旧类名。
      aliases: ['items.weapon.enchantments.Slow'],
    },
    { id: 'items.weapon.enchantments.Tempering', restorable: true, cl: Tempering },
  ],
  register: () => {
    Enchantment.register({
      'items.weapon.enchantments.Death': Death,
      'items.weapon.enchantments.Fire': Fire,
      'items.weapon.enchantments.Horror': Horror,
      'items.weapon.enchantments.Instability': Instability,
      'items.weapon.enchantments.Leech': Leech,
      'items.weapon.enchantments.Luck': Luck,
      'items.weapon.enchantments.Paralysis': Paralysis,
      'items.weapon.enchantments.Poison': Poison,
      'items.weapon.enchantments.Shock': Shock,
      'items.weapon.enchantments.Slowness': Slowness,
      'items.weapon.enchantments.Tempering': Tempering,
    });
  },
} satisfies PackageClasses;
