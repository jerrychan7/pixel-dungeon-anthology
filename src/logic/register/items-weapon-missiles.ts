// 登记这个包的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { CurareDart } from '@logic/items/weapon/missiles/CurareDart';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { IncendiaryDart } from '@logic/items/weapon/missiles/IncendiaryDart';
import { Javelin } from '@logic/items/weapon/missiles/Javelin';
import { Shuriken } from '@logic/items/weapon/missiles/Shuriken';
import { Tamahawk } from '@logic/items/weapon/missiles/Tamahawk';

export const itemsWeaponMissiles = {
  classes: () => ({}),
  stored: () => [
    { id: 'items.weapon.missiles.Boomerang', restorable: true, cl: Boomerang },
    { id: 'items.weapon.missiles.CurareDart', restorable: true, cl: CurareDart },
    { id: 'items.weapon.missiles.Dart', restorable: true, cl: Dart },
    { id: 'items.weapon.missiles.IncendiaryDart', restorable: true, cl: IncendiaryDart },
    { id: 'items.weapon.missiles.Javelin', restorable: true, cl: Javelin },
    { id: 'items.weapon.missiles.Shuriken', restorable: true, cl: Shuriken },
    { id: 'items.weapon.missiles.Tamahawk', restorable: true, cl: Tamahawk },
  ],
  register: () => {},
} satisfies PackageClasses;
