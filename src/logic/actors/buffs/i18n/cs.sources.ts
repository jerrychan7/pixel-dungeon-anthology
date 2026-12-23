// 每条捷克语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': ['shattered', 'actors.buffs.blindness.name'],
  'Burning.burnsUp': {
    from: ['shattered', 'actors.buffs.burning.burnsup'],
    edits: [['Hoří ti %s!', 'Hoří ti: {item}!']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Burning.death': ['shattered', 'actors.buffs.burning.ondeath'],
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': {
    from: ['shattered', 'actors.buffs.charm.name'],
    edits: [['Okouzlený', 'Okouzlení']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Combo.hit': {
    from: ['shattered', 'actors.buffs.combo.combo'],
    edits: [['Kombo %d zásahů!', 'Kombo: {count} zásahů!']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Frost.name': {
    from: ['shattered', 'actors.buffs.frost.name'],
    edits: [['Zamznutí', 'Zmrazení']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Fury.name': ['shattered', 'actors.buffs.combo$combomove.fury.name'],
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': ['shattered', 'actors.buffs.hunger.onstarving'],
  'Hunger.death': ['shattered', 'actors.buffs.hunger.ondeath'],
  'Hunger.hungryName': {
    from: ['shattered', 'actors.buffs.hunger.hungry'],
    edits: [['Hladový', 'Hlad']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Hunger.starvingName': {
    from: ['shattered', 'actors.buffs.hunger.starving'],
    edits: [['Umírání hlady', 'Hladovění']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': ['shattered', 'actors.buffs.light.name'],
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': ['shattered', 'actors.char.kill'],
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': {
    from: ['shattered', 'actors.buffs.paralysis.name'],
    edits: [['Omráčení', 'Paralýza']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': ['shattered', 'actors.buffs.poison.ondeath'],
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
