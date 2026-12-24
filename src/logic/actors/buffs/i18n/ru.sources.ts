// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': {
    from: ['shattered', 'actors.buffs.bleeding.ondeath'],
    edits: [['Вы умерли', 'Ты умираешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Blindness.name': {
    from: ['shattered', 'actors.buffs.blindness.name'],
    edits: [['ослеплен', 'ослеплён']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Burning.burnsUp': ['shattered', 'actors.buffs.burning.burnsup'],
  'Burning.death': {
    from: ['shattered', 'actors.buffs.burning.ondeath'],
    edits: [['Вы сгорели', 'Ты сгораешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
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
  'Frost.name': ['shattered', 'actors.buffs.frost.name'],
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    reason: '更高次序仓库里同一个英文词是连击招式的名字，不是这个状态',
  },
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': {
    from: ['shattered', 'actors.buffs.hunger.onhungry'],
    edits: [['Вы слегка голодны.', 'Тебе хочется есть.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hunger.starving': {
    from: ['shattered', 'actors.buffs.hunger.onstarving'],
    edits: [['Вы очень голодны!', 'Тебя терзает страшный голод!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['Вы умерли', 'Ты умираешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': {
    from: ['shattered', 'actors.buffs.hunger.starving'],
    edits: [['истощен', 'истощён']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': {
    from: ['shattered', 'actors.buffs.light.name'],
    edits: [['освещен', 'освещён']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': {
    from: ['shattered', 'actors.char.kill'],
    edits: [['вас...', 'тебя...']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': {
    from: ['shattered', 'actors.buffs.poison.ondeath'],
    edits: [['Вы умерли', 'Ты умираешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': {
    from: ['shattered', 'actors.buffs.roots.name'],
    edits: [['укоренен', 'укоренён']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': ['shattered', 'actors.buffs.snipersmark.name'],
  'Terror.name': ['shattered', 'actors.buffs.terror.name'],
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
