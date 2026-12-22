// 登记 actors.mobs 包里的怪物，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Acidic } from '@logic/actors/mobs/Acidic';
import { Albino } from '@logic/actors/mobs/Albino';
import { Bandit } from '@logic/actors/mobs/Bandit';
import { Bat } from '@logic/actors/mobs/Bat';
import { Brute } from '@logic/actors/mobs/Brute';
import { Crab } from '@logic/actors/mobs/Crab';
import { CursePersonification } from '@logic/actors/mobs/CursePersonification';
import { DM300 } from '@logic/actors/mobs/DM300';
import { Elemental } from '@logic/actors/mobs/Elemental';
import { Eye } from '@logic/actors/mobs/Eye';
import { FetidRat } from '@logic/actors/mobs/FetidRat';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { Golem } from '@logic/actors/mobs/Golem';
import { Goo } from '@logic/actors/mobs/Goo';
import { King, Undead } from '@logic/actors/mobs/King';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Monk } from '@logic/actors/mobs/Monk';
import { Piranha } from '@logic/actors/mobs/Piranha';
import { Rat } from '@logic/actors/mobs/Rat';
import { Scorpio } from '@logic/actors/mobs/Scorpio';
import { Senior } from '@logic/actors/mobs/Senior';
import { Shaman } from '@logic/actors/mobs/Shaman';
import { Shielded } from '@logic/actors/mobs/Shielded';
import { Skeleton } from '@logic/actors/mobs/Skeleton';
import { Spinner } from '@logic/actors/mobs/Spinner';
import { Statue } from '@logic/actors/mobs/Statue';
import { Succubus } from '@logic/actors/mobs/Succubus';
import { Swarm } from '@logic/actors/mobs/Swarm';
import { Tengu } from '@logic/actors/mobs/Tengu';
import { Thief } from '@logic/actors/mobs/Thief';
import { Warlock } from '@logic/actors/mobs/Warlock';
import { Wraith } from '@logic/actors/mobs/Wraith';
import { Yog, RottingFist, BurningFist, Larva } from '@logic/actors/mobs/Yog';
import { Bestiary } from '@logic/actors/mobs/Bestiary';

export const actorsMobs = {
  // 别的文件用 classOf 取的那几个变种。
  classes: () => ({ Acidic, Albino, Bandit, Senior, Shielded }),
  stored: () => [
    { id: 'actors.mobs.Acidic', restorable: true, cl: Acidic },
    { id: 'actors.mobs.Albino', restorable: true, cl: Albino },
    { id: 'actors.mobs.Bandit', restorable: true, cl: Bandit },
    { id: 'actors.mobs.Bat', restorable: true, cl: Bat },
    { id: 'actors.mobs.Brute', restorable: true, cl: Brute },
    { id: 'actors.mobs.Crab', restorable: true, cl: Crab },
    { id: 'actors.mobs.CursePersonification', restorable: true, cl: CursePersonification },
    { id: 'actors.mobs.DM300', restorable: true, cl: DM300 },
    { id: 'actors.mobs.Elemental', restorable: true, cl: Elemental },
    { id: 'actors.mobs.Eye', restorable: true, cl: Eye },
    { id: 'actors.mobs.FetidRat', restorable: true, cl: FetidRat },
    { id: 'actors.mobs.Gnoll', restorable: true, cl: Gnoll },
    { id: 'actors.mobs.Golem', restorable: true, cl: Golem },
    { id: 'actors.mobs.Goo', restorable: true, cl: Goo },
    { id: 'actors.mobs.King', restorable: true, cl: King },
    { id: 'actors.mobs.King.Undead', restorable: true, cl: Undead },
    { id: 'actors.mobs.Mimic', restorable: true, cl: Mimic },
    { id: 'actors.mobs.Monk', restorable: true, cl: Monk },
    { id: 'actors.mobs.Piranha', restorable: true, cl: Piranha },
    { id: 'actors.mobs.Rat', restorable: true, cl: Rat },
    { id: 'actors.mobs.Scorpio', restorable: true, cl: Scorpio },
    { id: 'actors.mobs.Senior', restorable: true, cl: Senior },
    { id: 'actors.mobs.Shaman', restorable: true, cl: Shaman },
    { id: 'actors.mobs.Shielded', restorable: true, cl: Shielded },
    { id: 'actors.mobs.Skeleton', restorable: true, cl: Skeleton },
    { id: 'actors.mobs.Spinner', restorable: true, cl: Spinner },
    { id: 'actors.mobs.Statue', restorable: true, cl: Statue },
    { id: 'actors.mobs.Succubus', restorable: true, cl: Succubus },
    { id: 'actors.mobs.Swarm', restorable: true, cl: Swarm },
    { id: 'actors.mobs.Tengu', restorable: true, cl: Tengu },
    { id: 'actors.mobs.Thief', restorable: true, cl: Thief },
    { id: 'actors.mobs.Warlock', restorable: true, cl: Warlock },
    { id: 'actors.mobs.Wraith', restorable: true, cl: Wraith },
    { id: 'actors.mobs.Yog', restorable: true, cl: Yog },
    { id: 'actors.mobs.Yog.RottingFist', restorable: true, cl: RottingFist },
    { id: 'actors.mobs.Yog.BurningFist', restorable: true, cl: BurningFist },
    { id: 'actors.mobs.Yog.Larva', restorable: true, cl: Larva },
  ],
  register: () => {
    Bestiary.register({
      'actors.mobs.Acidic': Acidic,
      'actors.mobs.Albino': Albino,
      'actors.mobs.Bandit': Bandit,
      'actors.mobs.Bat': Bat,
      'actors.mobs.Brute': Brute,
      'actors.mobs.Crab': Crab,
      'actors.mobs.DM300': DM300,
      'actors.mobs.Elemental': Elemental,
      'actors.mobs.Eye': Eye,
      'actors.mobs.Gnoll': Gnoll,
      'actors.mobs.Golem': Golem,
      'actors.mobs.Goo': Goo,
      'actors.mobs.King': King,
      'actors.mobs.Monk': Monk,
      'actors.mobs.Rat': Rat,
      'actors.mobs.Scorpio': Scorpio,
      'actors.mobs.Senior': Senior,
      'actors.mobs.Shaman': Shaman,
      'actors.mobs.Shielded': Shielded,
      'actors.mobs.Skeleton': Skeleton,
      'actors.mobs.Spinner': Spinner,
      'actors.mobs.Succubus': Succubus,
      'actors.mobs.Swarm': Swarm,
      'actors.mobs.Tengu': Tengu,
      'actors.mobs.Thief': Thief,
      'actors.mobs.Warlock': Warlock,
      'actors.mobs.Yog': Yog,
    });
  },
} satisfies PackageClasses;
