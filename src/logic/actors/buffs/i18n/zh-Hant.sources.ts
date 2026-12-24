// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': ['shattered', 'actors.buffs.blindness.name'],
  'Burning.burnsUp': {
    from: ['shattered', 'actors.buffs.burning.burnsup'],
    edits: [['%s被燒毀了!', '{item}被燒毀了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Burning.death': ['shattered', 'actors.buffs.burning.ondeath'],
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': ['shattered', 'actors.buffs.charm.name'],
  'Combo.hit': {
    from: ['shattered', 'actors.buffs.combo.combo'],
    edits: [['%d連擊!', '{count}連擊！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Disguise.warrior': { own: '没有现成译文，自译' },
  'Disguise.mage': { own: '没有现成译文，自译' },
  'Disguise.rogue': { own: '没有现成译文，自译' },
  'Disguise.huntress': { own: '没有现成译文，自译' },
  'Frost.name': ['shattered', 'actors.buffs.frost.name'],
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    reason: '更高次序仓库里同一个英文词是连击招式的名字，不是这个状态',
  },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': {
    from: ['shattered', 'actors.buffs.hunger.onstarving'],
    edits: [['轆!', '轆！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['餓昏', '餓死']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': ['shattered', 'actors.buffs.light.name'],
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': ['shattered', 'actors.char.kill'],
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': {
    from: ['shattered', 'actors.buffs.paralysis.name'],
    edits: [['麻痹', '麻痺']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': ['shattered', 'actors.buffs.poison.ondeath'],
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Rage.name': { own: '自译，未经母语者审校' },
  'SnipersMark.name': ['shattered', 'actors.buffs.snipersmark.name'],
  'Terror.name': ['shattered', 'actors.buffs.terror.name'],
} satisfies TranslationSources<typeof en>;
