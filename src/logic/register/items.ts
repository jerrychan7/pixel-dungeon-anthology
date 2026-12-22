// 登记 items 包 里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Amulet } from '@logic/items/Amulet';
import { Ankh } from '@logic/items/Ankh';
import { ArmorKit } from '@logic/items/ArmorKit';
import { Bomb } from '@logic/items/Bomb';
import { Dewdrop } from '@logic/items/Dewdrop';
import { DewVial } from '@logic/items/DewVial';
import { Gold } from '@logic/items/Gold';
import { Heap } from '@logic/items/Heap';
import { Honeypot } from '@logic/items/Honeypot';
import { LloydsBeacon } from '@logic/items/LloydsBeacon';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { Torch } from '@logic/items/Torch';
import { Weightstone } from '@logic/items/Weightstone';

export const items = {
  classes: () => ({ Ankh, Dewdrop, Gold, Heap }),
  stored: () => [
    { id: 'items.Amulet', restorable: true, cl: Amulet },
    { id: 'items.Ankh', restorable: true, cl: Ankh },
    { id: 'items.ArmorKit', restorable: true, cl: ArmorKit },
    { id: 'items.Bomb', restorable: true, cl: Bomb },
    { id: 'items.Dewdrop', restorable: true, cl: Dewdrop },
    { id: 'items.DewVial', restorable: true, cl: DewVial },
    { id: 'items.Gold', restorable: true, cl: Gold },
    { id: 'items.Heap', restorable: true, cl: Heap },
    { id: 'items.Honeypot', restorable: true, cl: Honeypot },
    { id: 'items.LloydsBeacon', restorable: true, cl: LloydsBeacon },
    { id: 'items.TomeOfMastery', restorable: true, cl: TomeOfMastery },
    { id: 'items.Torch', restorable: true, cl: Torch },
    { id: 'items.Weightstone', restorable: true, cl: Weightstone },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
