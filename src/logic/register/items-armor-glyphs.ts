// 登记这个包的类，写法见 [在哪里登记](/docs/architecture/logic-core.md#在哪里登记)。

import type { PackageClasses } from '@logic/register-all';
import { Glyph } from '@logic/items/armor/Armor';
import { Affection } from '@logic/items/armor/glyphs/Affection';
import { AntiEntropy } from '@logic/items/armor/glyphs/AntiEntropy';
import { AutoRepair } from '@logic/items/armor/glyphs/AutoRepair';
import { Bounce } from '@logic/items/armor/glyphs/Bounce';
import { Displacement } from '@logic/items/armor/glyphs/Displacement';
import { Entanglement } from '@logic/items/armor/glyphs/Entanglement';
import { Metabolism } from '@logic/items/armor/glyphs/Metabolism';
import { Multiplicity } from '@logic/items/armor/glyphs/Multiplicity';
import { Potential } from '@logic/items/armor/glyphs/Potential';
import { Stench } from '@logic/items/armor/glyphs/Stench';
import { DeferedDamage, Viscosity } from '@logic/items/armor/glyphs/Viscosity';

export const itemsArmorGlyphs = {
  classes: () => ({}),
  stored: () => [
    { id: 'items.armor.glyphs.Affection', restorable: true, cl: Affection },
    { id: 'items.armor.glyphs.AntiEntropy', restorable: true, cl: AntiEntropy },
    { id: 'items.armor.glyphs.AutoRepair', restorable: true, cl: AutoRepair },
    { id: 'items.armor.glyphs.Bounce', restorable: true, cl: Bounce },
    { id: 'items.armor.glyphs.Displacement', restorable: true, cl: Displacement },
    { id: 'items.armor.glyphs.Entanglement', restorable: true, cl: Entanglement },
    { id: 'items.armor.glyphs.Metabolism', restorable: true, cl: Metabolism },
    { id: 'items.armor.glyphs.Multiplicity', restorable: true, cl: Multiplicity },
    { id: 'items.armor.glyphs.Potential', restorable: true, cl: Potential },
    { id: 'items.armor.glyphs.Stench', restorable: true, cl: Stench },
    { id: 'items.armor.glyphs.Viscosity', restorable: true, cl: Viscosity },
    { id: 'items.armor.glyphs.Viscosity.DeferedDamage', restorable: true, cl: DeferedDamage },
  ],
  register: () => {
    Glyph.register({
      'items.armor.glyphs.Affection': Affection,
      'items.armor.glyphs.AntiEntropy': AntiEntropy,
      'items.armor.glyphs.AutoRepair': AutoRepair,
      'items.armor.glyphs.Bounce': Bounce,
      'items.armor.glyphs.Displacement': Displacement,
      'items.armor.glyphs.Entanglement': Entanglement,
      'items.armor.glyphs.Metabolism': Metabolism,
      'items.armor.glyphs.Multiplicity': Multiplicity,
      'items.armor.glyphs.Potential': Potential,
      'items.armor.glyphs.Stench': Stench,
      'items.armor.glyphs.Viscosity': Viscosity,
    });
  },
} satisfies PackageClasses;
