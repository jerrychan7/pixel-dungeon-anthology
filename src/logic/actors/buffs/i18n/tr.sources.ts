// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': {
    from: ['shattered', 'actors.buffs.bleeding.ondeath'],
    edits: [['ama', ' kaybın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Blindness.name': {
    from: ['shattered', 'actors.buffs.blindness.name'],
    edits: [['lük', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Burning.burnsUp': ['shattered', 'actors.buffs.burning.burnsup'],
  'Burning.death': ['shattered', 'actors.buffs.burning.ondeath'],
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': {
    from: ['shattered', 'actors.buffs.charm.name'],
    edits: [['tutulmu', 'büyülenmi']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Combo.hit': ['shattered', 'actors.buffs.combo.combo'],
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Frost.name': ['shattered', 'actors.buffs.frost.name'],
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    edits: [],
    reason: '次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': ['shattered', 'actors.buffs.hunger.onstarving'],
  'Hunger.death': ['shattered', 'actors.buffs.hunger.ondeath'],
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': {
    from: ['shattered', 'actors.buffs.levitation.name'],
    edits: [['lanmak', 'da']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Light.name': {
    from: ['shattered', 'actors.buffs.light.name'],
    edits: [['tıl', 'n']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': ['shattered', 'actors.char.kill'],
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': ['shattered', 'actors.buffs.poison.ondeath'],
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': {
    from: ['shattered', 'actors.buffs.weakness.name'],
    edits: [['G', 'g']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
