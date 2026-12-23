// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': { own: '自译，未经母语者审校' },
  'Barkskin.name': ['remixed', 'BarkskinBuff_Name'],
  'Bleeding.name': ['remixed', 'BleedingBuff_Name'],
  'Bleeding.death': ['remixed', 'Bleeding_Death'],
  'Blindness.name': { own: '自译，未经母语者审校' },
  'Burning.burnsUp': ['remixed', 'Burning_Burns'],
  'Burning.death': ['remixed', 'Burning_Death'],
  'Burning.name': ['remixed', 'BurningBuff_Name'],
  'Charm.name': {
    from: ['remixed', 'CharmBuff_Name'],
    edits: [['Dipukau', 'Terpukau']],
    reason: '对照英文订正并统一术语',
  },
  'Combo.hit': {
    from: ['remixed', 'Combo_Combo'],
    edits: [['%d-pukulan!', '{count} pukulan!']],
    reason: '对照英文订正并统一术语',
  },
  'Combo.name': ['remixed', 'ComboBuff_Name'],
  'Cripple.name': { own: '自译，未经母语者审校' },
  'Frost.name': ['remixed', 'FrostBuff_Name'],
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    edits: [['Keberangan', 'Berang']],
    reason: '对照英文订正并统一术语',
  },
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': ['remixed', 'Hunger_Hungry_0'],
  'Hunger.starving': ['remixed', 'Hunger_Starving_0'],
  'Hunger.death': ['remixed', 'Hunger_Death'],
  'Hunger.hungryName': ['remixed', 'HungerBuff_Name1'],
  'Hunger.starvingName': ['remixed', 'HungerBuff_Name2'],
  'Invisibility.name': ['remixed', 'InvisibilityBuff_Name'],
  'Levitation.name': ['remixed', 'LevitationBuff_Name'],
  'Light.name': ['remixed', 'LightBuff_Name'],
  'MindVision.name': {
    from: ['remixed', 'MindVisionBuff_Name'],
    edits: [['Batin', 'batin']],
    reason: '对照英文订正并统一术语',
  },
  'Ooze.killed': ['remixed', 'Ooze_Death'],
  'Ooze.name': ['remixed', 'OozeBuff_Name'],
  'Paralysis.name': { own: '自译，未经母语者审校' },
  'Poison.name': { own: '自译，未经母语者审校' },
  'Poison.death': ['remixed', 'Poison_Death'],
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': { own: '自译，未经母语者审校' },
  'Shadows.name': { own: '自译，未经母语者审校' },
  'Slow.name': { own: '自译，未经母语者审校' },
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': {
    from: ['remixed', 'VertigoBuff_Name'],
    edits: [['Pening Gayat', 'Pening']],
    reason: '对照英文订正并统一术语',
  },
  'Weakness.name': ['remixed', 'WeaknessBuff_Name'],
} satisfies TranslationSources<typeof en>;
