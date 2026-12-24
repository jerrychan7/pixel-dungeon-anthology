// 每条 pl 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Amok.name': {
    own: '自译，未经母语者审校',
  },
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': {
    own: '自译，未经母语者审校',
  },
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': ['shattered', 'actors.buffs.blindness.name'],
  'Burning.burnsUp': {
    own: '自译，未经母语者审校',
  },
  'Burning.death': {
    own: '自译，未经母语者审校',
  },
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': ['shattered', 'actors.buffs.charm.name'],
  'Combo.hit': ['shattered', 'actors.buffs.combo.combo'],
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Disguise.warrior': { own: '自译，未经母语者审校' },
  'Disguise.mage': { own: '自译，未经母语者审校' },
  'Disguise.rogue': { own: '自译，未经母语者审校' },
  'Disguise.huntress': { own: '自译，未经母语者审校' },
  'Frost.name': {
    own: '自译，未经母语者审校',
  },
  'Fury.name': {
    own: '自译，未经母语者审校',
  },
  'GasesImmunity.name': {
    own: '自译，未经母语者审校',
  },
  'Hunger.hungry': {
    own: '自译，未经母语者审校',
  },
  'Hunger.starving': {
    own: '自译，未经母语者审校',
  },
  'Hunger.death': ['shattered', 'actors.buffs.hunger.ondeath'],
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': ['shattered', 'actors.buffs.light.name'],
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': {
    own: '自译，未经母语者审校',
  },
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': {
    own: '自译，未经母语者审校',
  },
  'Rage.name': {
    own: '自译，未经母语者审校',
  },
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': {
    own: '自译，未经母语者审校',
  },
  'Terror.name': ['shattered', 'actors.buffs.terror.name'],
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
