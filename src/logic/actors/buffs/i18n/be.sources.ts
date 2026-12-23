// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': ['shattered', 'actors.buffs.blindness.name'],
  'Burning.burnsUp': ['shattered', 'actors.buffs.burning.burnsup'],
  'Burning.death': ['shattered', 'actors.buffs.burning.ondeath'],
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': ['shattered', 'actors.buffs.charm.name'],
  'Combo.hit': ['shattered', 'actors.buffs.combo.combo'],
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Frost.name': ['shattered', 'actors.buffs.frost.name'],
  'Fury.name': ['shattered', 'actors.buffs.combo$combomove.fury.name'],
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': {
    from: ['shattered', 'actors.buffs.hunger.onhungry'],
    edits: [['ны', 'ныя']],
    reason: '对照英文复查后修改：пры ветлівым «вы» прыметнік павінен быць у множным ліку',
  },
  'Hunger.starving': {
    from: ['shattered', 'actors.buffs.hunger.onstarving'],
    edits: [['ны', 'ныя']],
    reason: '对照英文复查后修改：пры ветлівым «вы» прыметнік павінен быць у множным ліку',
  },
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['да', 'ду']],
    reason: '对照英文复查后修改：граматыка: «ад голада»',
  },
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': ['shattered', 'actors.buffs.light.name'],
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': ['shattered', 'actors.char.kill'],
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': ['shattered', 'actors.buffs.poison.ondeath'],
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': {
    from: ['shattered', 'actors.buffs.roots.name'],
    edits: [['ён', 'ёны']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'Shadows.name': {
    from: ['shattered', 'actors.buffs.shadows.name'],
    edits: [['в', 'у']],
    reason: '对照英文复查后修改：рускі прыназоўнік «в»',
  },
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
