// 每条 pt-BR 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': {
    from: ['shattered', 'actors.buffs.blindness.name'],
    edits: [['cegado', 'cego']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Burning.burnsUp': ['shattered', 'actors.buffs.burning.burnsup'],
  'Burning.death': ['shattered', 'actors.buffs.burning.ondeath'],
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': ['shattered', 'actors.buffs.charm.name'],
  'Combo.hit': ['shattered', 'actors.buffs.combo.combo'],
  'Combo.name': {
    own: '自译，未经母语者审校',
  },
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Disguise.warrior': { own: '自译，未经母语者审校' },
  'Disguise.mage': { own: '自译，未经母语者审校' },
  'Disguise.rogue': { own: '自译，未经母语者审校' },
  'Disguise.huntress': { own: '自译，未经母语者审校' },
  'Frost.name': ['shattered', 'actors.buffs.frost.name'],
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    reason: '更高次序仓库里同一个英文词是连击招式的名字，不是这个状态',
  },
  'GasesImmunity.name': {
    own: '自译，未经母语者审校',
  },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': ['shattered', 'actors.buffs.hunger.onstarving'],
  'Hunger.death': ['shattered', 'actors.buffs.hunger.ondeath'],
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': ['shattered', 'actors.buffs.light.name'],
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': ['remixed', 'Ooze_Death'],
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': ['shattered', 'actors.buffs.poison.ondeath'],
  'Rage.name': {
    own: '自译，未经母语者审校',
  },
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': {
    own: '自译，未经母语者审校',
  },
  'Terror.name': {
    own: '自译，未经母语者审校',
  },
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
