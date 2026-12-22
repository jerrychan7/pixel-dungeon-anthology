import type { PackageClasses } from '@logic/register-all';
import { Alchemy } from '@logic/actors/blobs/Alchemy';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import { Fire } from '@logic/actors/blobs/Fire';
import { Foliage } from '@logic/actors/blobs/Foliage';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Regrowth } from '@logic/actors/blobs/Regrowth';
import { Marked, SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { WaterOfAwareness } from '@logic/actors/blobs/WaterOfAwareness';
import { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { Web } from '@logic/actors/blobs/Web';

export const actorsBlobs = {
  classes: () => ({ Alchemy, Fire, WaterOfAwareness, WaterOfHealth, WaterOfTransmutation }),
  stored: () => [
    { id: 'actors.blobs.Alchemy', restorable: true, cl: Alchemy },
    { id: 'actors.blobs.ConfusionGas', restorable: true, cl: ConfusionGas },
    { id: 'actors.blobs.Fire', restorable: true, cl: Fire },
    { id: 'actors.blobs.Foliage', restorable: true, cl: Foliage },
    { id: 'actors.blobs.ParalyticGas', restorable: true, cl: ParalyticGas },
    { id: 'actors.blobs.Regrowth', restorable: true, cl: Regrowth },
    { id: 'actors.blobs.SacrificialFire', restorable: true, cl: SacrificialFire },
    { id: 'actors.blobs.ToxicGas', restorable: true, cl: ToxicGas },
    { id: 'actors.blobs.WaterOfAwareness', restorable: true, cl: WaterOfAwareness },
    { id: 'actors.blobs.WaterOfHealth', restorable: true, cl: WaterOfHealth },
    { id: 'actors.blobs.WaterOfTransmutation', restorable: true, cl: WaterOfTransmutation },
    { id: 'actors.blobs.Web', restorable: true, cl: Web },
    { id: 'actors.blobs.SacrificialFire.Marked', restorable: true, cl: Marked },
  ],
  register: () => {
    // 这个包没有要登记子类的父类。
  },
} satisfies PackageClasses;
