import type { PackageClasses } from '@logic/register-all';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfExperience } from '@logic/items/potions/PotionOfExperience';
import { PotionOfFrost } from '@logic/items/potions/PotionOfFrost';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfInvisibility } from '@logic/items/potions/PotionOfInvisibility';
import { PotionOfLevitation } from '@logic/items/potions/PotionOfLevitation';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { PotionOfMight } from '@logic/items/potions/PotionOfMight';
import { PotionOfMindVision } from '@logic/items/potions/PotionOfMindVision';
import { PotionOfParalyticGas } from '@logic/items/potions/PotionOfParalyticGas';
import { PotionOfPurity } from '@logic/items/potions/PotionOfPurity';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';

export const itemsPotions = {
  classes: () => ({ Potion, PotionOfHealing, PotionOfStrength }),
  stored: () => [
    { id: 'items.potions.PotionOfHealing', restorable: true, cl: PotionOfHealing },
    { id: 'items.potions.PotionOfExperience', restorable: true, cl: PotionOfExperience },
    { id: 'items.potions.PotionOfToxicGas', restorable: true, cl: PotionOfToxicGas },
    { id: 'items.potions.PotionOfLiquidFlame', restorable: true, cl: PotionOfLiquidFlame },
    { id: 'items.potions.PotionOfStrength', restorable: true, cl: PotionOfStrength },
    { id: 'items.potions.PotionOfParalyticGas', restorable: true, cl: PotionOfParalyticGas },
    { id: 'items.potions.PotionOfLevitation', restorable: true, cl: PotionOfLevitation },
    { id: 'items.potions.PotionOfMindVision', restorable: true, cl: PotionOfMindVision },
    { id: 'items.potions.PotionOfPurity', restorable: true, cl: PotionOfPurity },
    { id: 'items.potions.PotionOfInvisibility', restorable: true, cl: PotionOfInvisibility },
    { id: 'items.potions.PotionOfMight', restorable: true, cl: PotionOfMight },
    { id: 'items.potions.PotionOfFrost', restorable: true, cl: PotionOfFrost },
  ],
  // 次序和原版 Potion 的类表相同。
  register: () => {
    Potion.register([
      PotionOfHealing,
      PotionOfExperience,
      PotionOfToxicGas,
      PotionOfLiquidFlame,
      PotionOfStrength,
      PotionOfParalyticGas,
      PotionOfLevitation,
      PotionOfMindVision,
      PotionOfPurity,
      PotionOfInvisibility,
      PotionOfMight,
      PotionOfFrost,
    ]);
  },
} satisfies PackageClasses;
