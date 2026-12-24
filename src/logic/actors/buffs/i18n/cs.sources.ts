// 每条捷克语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': {
    from: ['shattered', 'actors.buffs.bleeding.ondeath'],
    edits: [['Umíráš na vykrvácení...', 'Zabilo tě vykrvácení...']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Blindness.name': ['shattered', 'actors.buffs.blindness.name'],
  'Burning.burnsUp': {
    from: ['shattered', 'actors.buffs.burning.burnsup'],
    edits: [['Hoří ti %s!', 'Shořel ti předmět: {item}!']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Burning.death': {
    from: ['shattered', 'actors.buffs.burning.ondeath'],
    edits: [['Umíráš na uhoření...', 'Zabil tě oheň...']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': {
    from: ['shattered', 'actors.buffs.charm.name'],
    edits: [['Okouzlený', 'Okouzlení']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Combo.hit': {
    from: ['shattered', 'actors.buffs.combo.combo'],
    edits: [['Kombo %d zásahů!', 'Kombo! Zásahů: {count}']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Disguise.warrior': { own: '自译，未经母语者审校' },
  'Disguise.mage': { own: '自译，未经母语者审校' },
  'Disguise.rogue': { own: '自译，未经母语者审校' },
  'Disguise.huntress': { own: '自译，未经母语者审校' },
  'Frost.name': {
    from: ['shattered', 'actors.buffs.frost.name'],
    edits: [['Zamznutí', 'Zmrazení']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Fury.name': ['shattered', 'actors.buffs.combo$combomove.fury.name'],
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': ['shattered', 'actors.buffs.hunger.onstarving'],
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['Umíráš hlady...', 'Zabil tě hlad...']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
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
  'Poison.death': {
    from: ['shattered', 'actors.buffs.poison.ondeath'],
    edits: [['Umíráš na otravu...', 'Zabil tě jed...']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
