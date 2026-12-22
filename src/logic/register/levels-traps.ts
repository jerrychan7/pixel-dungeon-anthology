import type { PackageClasses } from '@logic/register-all';
import { AlarmTrap } from '@logic/levels/traps/AlarmTrap';
import { FireTrap } from '@logic/levels/traps/FireTrap';
import { GrippingTrap } from '@logic/levels/traps/GrippingTrap';
import { LightningTrap } from '@logic/levels/traps/LightningTrap';
import { ParalyticTrap } from '@logic/levels/traps/ParalyticTrap';
import { PoisonTrap } from '@logic/levels/traps/PoisonTrap';
import { SummoningTrap } from '@logic/levels/traps/SummoningTrap';
import { ToxicTrap } from '@logic/levels/traps/ToxicTrap';

export const levelsTraps = {
  classes: () => ({
    AlarmTrap,
    FireTrap,
    GrippingTrap,
    LightningTrap,
    ParalyticTrap,
    PoisonTrap,
    SummoningTrap,
    ToxicTrap,
  }),
  stored: () => [],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
