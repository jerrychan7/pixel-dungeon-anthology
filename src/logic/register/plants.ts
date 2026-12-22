import type { PackageClasses } from '@logic/register-all';
import { Dreamweed, DreamweedSeed } from '@logic/plants/Dreamweed';
import { Earthroot, EarthrootArmor, EarthrootSeed } from '@logic/plants/Earthroot';
import { Fadeleaf, FadeleafSeed } from '@logic/plants/Fadeleaf';
import { Firebloom, FirebloomSeed } from '@logic/plants/Firebloom';
import { Icecap, IcecapSeed } from '@logic/plants/Icecap';
import { Rotberry, RotberrySeed } from '@logic/plants/Rotberry';
import { Sorrowmoss, SorrowmossSeed } from '@logic/plants/Sorrowmoss';
import { Sungrass, SungrassHealth, SungrassSeed } from '@logic/plants/Sungrass';

export const plants = {
  classes: () => ({}),
  stored: () => [
    { id: 'plants.Dreamweed', restorable: true, cl: Dreamweed },
    { id: 'plants.Dreamweed.Seed', restorable: true, cl: DreamweedSeed },
    { id: 'plants.Earthroot', restorable: true, cl: Earthroot },
    { id: 'plants.Earthroot.Seed', restorable: true, cl: EarthrootSeed },
    { id: 'plants.Earthroot.Armor', restorable: true, cl: EarthrootArmor },
    { id: 'plants.Fadeleaf', restorable: true, cl: Fadeleaf },
    { id: 'plants.Fadeleaf.Seed', restorable: true, cl: FadeleafSeed },
    { id: 'plants.Firebloom', restorable: true, cl: Firebloom },
    { id: 'plants.Firebloom.Seed', restorable: true, cl: FirebloomSeed },
    { id: 'plants.Icecap', restorable: true, cl: Icecap },
    { id: 'plants.Icecap.Seed', restorable: true, cl: IcecapSeed },
    { id: 'plants.Rotberry', restorable: true, cl: Rotberry },
    { id: 'plants.Rotberry.Seed', restorable: true, cl: RotberrySeed },
    { id: 'plants.Sorrowmoss', restorable: true, cl: Sorrowmoss },
    { id: 'plants.Sorrowmoss.Seed', restorable: true, cl: SorrowmossSeed },
    { id: 'plants.Sungrass', restorable: true, cl: Sungrass },
    { id: 'plants.Sungrass.Seed', restorable: true, cl: SungrassSeed },
    { id: 'plants.Sungrass.Health', restorable: true, cl: SungrassHealth },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
