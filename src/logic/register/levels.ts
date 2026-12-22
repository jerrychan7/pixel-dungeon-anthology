// 登记 levels 包里的关卡和房间，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { CavesBossLevel } from '@logic/levels/CavesBossLevel';
import { CavesLevel } from '@logic/levels/CavesLevel';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { CityLevel } from '@logic/levels/CityLevel';
import { DeadEndLevel } from '@logic/levels/DeadEndLevel';
import { HallsBossLevel } from '@logic/levels/HallsBossLevel';
import { HallsLevel } from '@logic/levels/HallsLevel';
import { LastLevel } from '@logic/levels/LastLevel';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { PrisonBossLevel } from '@logic/levels/PrisonBossLevel';
import { PrisonLevel } from '@logic/levels/PrisonLevel';
import { Room } from '@logic/levels/Room';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { SewerLevel } from '@logic/levels/SewerLevel';

export const levels = {
  classes: () => ({}),
  stored: () => [
    { id: 'levels.CavesBossLevel', restorable: true, cl: CavesBossLevel },
    { id: 'levels.CityBossLevel', restorable: true, cl: CityBossLevel },
    { id: 'levels.HallsBossLevel', restorable: true, cl: HallsBossLevel },
    { id: 'levels.PrisonBossLevel', restorable: true, cl: PrisonBossLevel },
    { id: 'levels.SewerBossLevel', restorable: true, cl: SewerBossLevel },
    { id: 'levels.CavesLevel', restorable: true, cl: CavesLevel },
    { id: 'levels.CityLevel', restorable: true, cl: CityLevel },
    { id: 'levels.DeadEndLevel', restorable: true, cl: DeadEndLevel },
    { id: 'levels.HallsLevel', restorable: true, cl: HallsLevel },
    { id: 'levels.LastLevel', restorable: true, cl: LastLevel },
    { id: 'levels.LastShopLevel', restorable: true, cl: LastShopLevel },
    { id: 'levels.PrisonLevel', restorable: true, cl: PrisonLevel },
    { id: 'levels.Room', restorable: true, cl: Room },
    { id: 'levels.SewerLevel', restorable: true, cl: SewerLevel },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
