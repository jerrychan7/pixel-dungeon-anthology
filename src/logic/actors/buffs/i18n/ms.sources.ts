// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': ['remixed', 'AmokBuff_Name'],
  'Barkskin.name': ['remixed', 'BarkskinBuff_Name'],
  'Bleeding.name': ['remixed', 'BleedingBuff_Name'],
  'Bleeding.death': ['remixed', 'Bleeding_Death'],
  'Blindness.name': ['remixed', 'BlindnessBuff_Name'],
  'Burning.burnsUp': ['remixed', 'Burning_Burns'],
  'Burning.death': ['remixed', 'Burning_Death'],
  'Burning.name': ['remixed', 'BurningBuff_Name'],
  'Charm.name': ['remixed', 'CharmBuff_Name'],
  'Combo.hit': {
    from: ['remixed', 'Combo_Combo'],
    edits: [['Kombo %d-pukulan!', 'Kombo {count} pukulan!']],
    reason: '对照英文核对后改正',
  },
  'Combo.name': ['remixed', 'ComboBuff_Name'],
  'Cripple.name': {
    from: ['remixed', 'Char_StaCrippled'],
    edits: [['dilumpuhkan', 'Tempang']],
    reason: 'dilumpuhkan 和 Paralysed 的 lumpuh 同类重名',
  },
  'Frost.name': ['remixed', 'FrostBuff_Name'],
  'Fury.name': ['remixed', 'FuryBuff_Name'],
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
    reason: '句首以外不大写',
  },
  'Ooze.killed': ['remixed', 'DeferedDamage_Killed_Txt'],
  'Ooze.name': ['remixed', 'OozeBuff_Name'],
  'Paralysis.name': {
    from: ['remixed', 'Char_StaParalysed'],
    edits: [['lumpuh', 'Lumpuh']],
    reason: '只改首字母大写',
  },
  'Poison.name': ['remixed', 'PoisonBuff_Name'],
  'Poison.death': ['remixed', 'Poison_Death'],
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': ['remixed', 'RootsBuff_Name'],
  'Shadows.name': {
    from: ['remixed', 'ShadowsBuff_Name'],
    edits: [['Shadowmelded', 'Menyatu dengan bayang']],
    reason: '来源没有翻译',
  },
  'Slow.name': ['remixed', 'SlowBuff_Name'],
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': ['remixed', 'VertigoBuff_Name'],
  'Weakness.name': ['remixed', 'WeaknessBuff_Name'],
} satisfies TranslationSources<typeof en>;
