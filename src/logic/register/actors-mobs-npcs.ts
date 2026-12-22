// 登记 actors.mobs.npcs 包里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { Blacksmith } from '@logic/actors/mobs/npcs/Blacksmith';
import { Ghost, GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { ImpShopkeeper } from '@logic/actors/mobs/npcs/ImpShopkeeper';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { RatKing } from '@logic/actors/mobs/npcs/RatKing';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Wandmaker } from '@logic/actors/mobs/npcs/Wandmaker';

export const actorsMobsNpcs = {
  classes: () => ({ GhostQuest, ImpQuest }),
  stored: () => [
    { id: 'actors.mobs.npcs.Bee', restorable: true, cl: Bee },
    { id: 'actors.mobs.npcs.Blacksmith', restorable: true, cl: Blacksmith },
    { id: 'actors.mobs.npcs.Ghost', restorable: true, cl: Ghost },
    { id: 'actors.mobs.npcs.Imp', restorable: true, cl: Imp },
    { id: 'actors.mobs.npcs.ImpShopkeeper', restorable: true, cl: ImpShopkeeper },
    { id: 'actors.mobs.npcs.MirrorImage', restorable: true, cl: MirrorImage },
    { id: 'actors.mobs.npcs.RatKing', restorable: true, cl: RatKing },
    { id: 'actors.mobs.npcs.Shopkeeper', restorable: true, cl: Shopkeeper },
    { id: 'actors.mobs.npcs.Wandmaker', restorable: true, cl: Wandmaker },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
