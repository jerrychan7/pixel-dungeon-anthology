// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': {
    from: ['shattered', 'actors.buffs.amok.name'],
    edits: [['amuk', 'Amuk']],
    reason: '对照英文订正并统一术语',
  },
  'Barkskin.name': {
    from: ['shattered', 'actors.buffs.barkskin.name'],
    edits: [['kulit', 'Kulit']],
    reason: '对照英文订正并统一术语',
  },
  'Bleeding.name': {
    from: ['shattered', 'actors.buffs.bleeding.name'],
    edits: [['berdarah', 'Berdarah']],
    reason: '对照英文订正并统一术语',
  },
  'Bleeding.death': { own: '自译，未经母语者审校' },
  'Blindness.name': { own: '自译，未经母语者审校' },
  'Burning.burnsUp': ['shattered', 'actors.buffs.burning.burnsup'],
  'Burning.death': {
    from: ['shattered', 'actors.buffs.burning.ondeath'],
    edits: [['terbakar sampai mati...', 'mati terbakar...']],
    reason: '对照英文订正并统一术语',
  },
  'Burning.name': {
    from: ['shattered', 'actors.buffs.burning.name'],
    edits: [['terbakar', 'Terbakar']],
    reason: '对照英文订正并统一术语',
  },
  'Charm.name': {
    from: ['shattered', 'actors.buffs.charm.name'],
    edits: [['terpesona', 'Terpesona']],
    reason: '对照英文订正并统一术语',
  },
  'Combo.hit': { own: '自译，未经母语者审校' },
  'Combo.name': {
    from: ['shattered', 'actors.buffs.combo.name'],
    edits: [['kombo', 'Kombo']],
    reason: '对照英文订正并统一术语',
  },
  'Cripple.name': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['pincang', 'Pincang']],
    reason: '对照英文订正并统一术语',
  },
  'Frost.name': {
    from: ['shattered', 'actors.buffs.frost.name'],
    edits: [['membeku', 'Membeku']],
    reason: '对照英文订正并统一术语',
  },
  'Fury.name': { own: '自译，未经母语者审校' },
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': ['shattered', 'actors.buffs.hunger.onstarving'],
  'Hunger.death': ['shattered', 'actors.buffs.hunger.ondeath'],
  'Hunger.hungryName': {
    from: ['shattered', 'actors.buffs.hunger.hungry'],
    edits: [['lapar', 'Lapar']],
    reason: '对照英文订正并统一术语',
  },
  'Hunger.starvingName': {
    from: ['shattered', 'actors.buffs.hunger.starving'],
    edits: [['kelaparan', 'Kelaparan']],
    reason: '对照英文订正并统一术语',
  },
  'Invisibility.name': { own: '自译，未经母语者审校' },
  'Levitation.name': {
    from: ['shattered', 'actors.buffs.levitation.name'],
    edits: [['melayang', 'Melayang']],
    reason: '对照英文订正并统一术语',
  },
  'Light.name': { own: '自译，未经母语者审校' },
  'MindVision.name': { own: '自译，未经母语者审校' },
  'Ooze.killed': ['shattered', 'actors.char.kill'],
  'Ooze.name': { own: '自译，未经母语者审校' },
  'Paralysis.name': {
    from: ['shattered', 'actors.buffs.paralysis.name'],
    edits: [['lumpuh', 'Lumpuh']],
    reason: '对照英文订正并统一术语',
  },
  'Poison.name': {
    from: ['shattered', 'actors.buffs.poison.name'],
    edits: [['keracunan', 'Keracunan']],
    reason: '对照英文订正并统一术语',
  },
  'Poison.death': {
    from: ['shattered', 'actors.buffs.poison.ondeath'],
    edits: [['karena racun...', 'keracunan...']],
    reason: '对照英文订正并统一术语',
  },
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': { own: '自译，未经母语者审校' },
  'Shadows.name': {
    from: ['shattered', 'actors.buffs.shadows.name'],
    edits: [['berbaur', 'Menyatu']],
    reason: '对照英文订正并统一术语',
  },
  'Slow.name': {
    from: ['shattered', 'actors.buffs.slow.name'],
    edits: [['melambat', 'Melambat']],
    reason: '对照英文订正并统一术语',
  },
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': {
    from: ['shattered', 'actors.buffs.vertigo.name'],
    edits: [['pusing', 'Pusing']],
    reason: '对照英文订正并统一术语',
  },
  'Weakness.name': {
    from: ['shattered', 'actors.buffs.weakness.name'],
    edits: [['melemah', 'Melemah']],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
