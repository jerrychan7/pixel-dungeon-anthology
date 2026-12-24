// 登记 actors.buffs 包里的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Amok } from '@logic/actors/buffs/Amok';
import { Awareness } from '@logic/actors/buffs/Awareness';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Combo } from '@logic/actors/buffs/Combo';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Disguise } from '@logic/actors/buffs/Disguise';
import { Frost } from '@logic/actors/buffs/Frost';
import { Fury } from '@logic/actors/buffs/Fury';
import { GasesImmunity } from '@logic/actors/buffs/GasesImmunity';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Levitation } from '@logic/actors/buffs/Levitation';
import { Light } from '@logic/actors/buffs/Light';
import { MindVision } from '@logic/actors/buffs/MindVision';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Rage } from '@logic/actors/buffs/Rage';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Roots } from '@logic/actors/buffs/Roots';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Slow } from '@logic/actors/buffs/Slow';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import { Speed } from '@logic/actors/buffs/Speed';
import { Terror } from '@logic/actors/buffs/Terror';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Weakness } from '@logic/actors/buffs/Weakness';

export const actorsBuffs = {
  classes: () => ({
    Amok,
    Awareness,
    Barkskin,
    Bleeding,
    Blindness,
    Burning,
    Charm,
    Combo,
    Cripple,
    Disguise,
    Frost,
    Fury,
    GasesImmunity,
    Hunger,
    Invisibility,
    Levitation,
    Light,
    MindVision,
    Ooze,
    Paralysis,
    Poison,
    Rage,
    Regeneration,
    Roots,
    Shadows,
    Sleep,
    Slow,
    SnipersMark,
    Speed,
    Terror,
    Vertigo,
    Weakness,
  }),
  stored: () => [
    { id: 'actors.buffs.Amok', restorable: true, cl: Amok },
    { id: 'actors.buffs.Awareness', restorable: true, cl: Awareness },
    { id: 'actors.buffs.Barkskin', restorable: true, cl: Barkskin },
    { id: 'actors.buffs.Bleeding', restorable: true, cl: Bleeding },
    { id: 'actors.buffs.Blindness', restorable: true, cl: Blindness },
    { id: 'actors.buffs.Burning', restorable: true, cl: Burning },
    { id: 'actors.buffs.Charm', restorable: true, cl: Charm },
    { id: 'actors.buffs.Combo', restorable: true, cl: Combo },
    { id: 'actors.buffs.Cripple', restorable: true, cl: Cripple },
    { id: 'actors.buffs.Disguise', restorable: true, cl: Disguise },
    { id: 'actors.buffs.Frost', restorable: true, cl: Frost },
    { id: 'actors.buffs.Fury', restorable: true, cl: Fury },
    { id: 'actors.buffs.GasesImmunity', restorable: true, cl: GasesImmunity },
    { id: 'actors.buffs.Hunger', restorable: true, cl: Hunger },
    { id: 'actors.buffs.Invisibility', restorable: true, cl: Invisibility },
    { id: 'actors.buffs.Levitation', restorable: true, cl: Levitation },
    { id: 'actors.buffs.Light', restorable: true, cl: Light },
    { id: 'actors.buffs.MindVision', restorable: true, cl: MindVision },
    { id: 'actors.buffs.Ooze', restorable: true, cl: Ooze },
    { id: 'actors.buffs.Paralysis', restorable: true, cl: Paralysis },
    { id: 'actors.buffs.Poison', restorable: true, cl: Poison },
    { id: 'actors.buffs.Rage', restorable: true, cl: Rage },
    { id: 'actors.buffs.Regeneration', restorable: true, cl: Regeneration },
    { id: 'actors.buffs.Roots', restorable: true, cl: Roots },
    { id: 'actors.buffs.Shadows', restorable: true, cl: Shadows },
    { id: 'actors.buffs.Sleep', restorable: true, cl: Sleep },
    { id: 'actors.buffs.Slow', restorable: true, cl: Slow },
    { id: 'actors.buffs.SnipersMark', restorable: true, cl: SnipersMark },
    { id: 'actors.buffs.Speed', restorable: true, cl: Speed },
    { id: 'actors.buffs.Terror', restorable: true, cl: Terror },
    { id: 'actors.buffs.Vertigo', restorable: true, cl: Vertigo },
    { id: 'actors.buffs.Weakness', restorable: true, cl: Weakness },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
