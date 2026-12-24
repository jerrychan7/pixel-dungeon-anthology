// 每条 uk 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': {
    own: '自译，未经母语者审校',
  },
  'Blindness.name': {
    own: '自译，未经母语者审校',
  },
  'Burning.burnsUp': {
    own: '自译，未经母语者审校',
  },
  'Burning.death': {
    own: '自译，未经母语者审校',
  },
  'Burning.name': {
    own: '自译，未经母语者审校',
  },
  'Charm.name': {
    own: '自译，未经母语者审校',
  },
  'Combo.hit': {
    own: '自译，未经母语者审校',
  },
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': {
    own: '自译，未经母语者审校',
  },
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
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['Ви померли ', 'Ти вмираєш ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Hunger.hungryName': {
    own: '自译，未经母语者审校',
  },
  'Hunger.starvingName': {
    own: '自译，未经母语者审校',
  },
  'Invisibility.name': {
    own: '自译，未经母语者审校',
  },
  'Levitation.name': {
    own: '自译，未经母语者审校',
  },
  'Light.name': {
    own: '自译，未经母语者审校',
  },
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': {
    own: '自译，未经母语者审校',
  },
  'Ooze.name': {
    own: '自译，未经母语者审校',
  },
  'Paralysis.name': {
    own: '自译，未经母语者审校',
  },
  'Poison.name': {
    own: '自译，未经母语者审校',
  },
  'Poison.death': {
    from: ['shattered', 'actors.buffs.poison.ondeath'],
    edits: [['Ви померли ', 'Ти вмираєш ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Rage.name': {
    own: '自译，未经母语者审校',
  },
  'Roots.name': {
    own: '自译，未经母语者审校',
  },
  'Shadows.name': {
    own: '自译，未经母语者审校',
  },
  'Slow.name': {
    own: '自译，未经母语者审校',
  },
  'SnipersMark.name': {
    own: '自译，未经母语者审校',
  },
  'Terror.name': {
    own: '自译，未经母语者审校',
  },
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
